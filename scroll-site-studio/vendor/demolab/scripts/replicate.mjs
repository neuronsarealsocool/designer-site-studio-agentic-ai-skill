// Scroll Site Studio adaptation for DemoLab. SPDX-License-Identifier: Apache-2.0
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { dirname, extname } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import sharp from 'sharp';

const model = 'google/nano-banana-3';
const types = {png:'image/png', jpeg:'image/jpeg', webp:'image/webp'};
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]+$/.test(id);

async function api(route, body) {
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) throw Error('Set REPLICATE_API_TOKEN in the environment. Never put it in a prompt.');
  const headers = { Authorization: 'Bearer ' + token, 'User-Agent': 'scroll-site-studio/0.5.0' };
  const multipart = body instanceof FormData;
  if (body && !multipart) headers['Content-Type'] = 'application/json';
  const response = await fetch('https://api.replicate.com/v1/' + route, {
    method: body ? 'POST' : 'GET', headers, redirect:'error', signal:AbortSignal.timeout(90000),
    body: multipart ? body : JSON.stringify(body)
  });
  if (!response.ok) throw Error('Replicate ' + route + ' HTTP ' + response.status);
  return response.json();
}

async function checkSchema(input) {
  const metadata = await api('models/' + model);
  const version = metadata.latest_version;
  const schemas = version.openapi_schema.components.schemas;
  const fields = schemas.Input.properties;
  if (!metadata.is_official || !version.id || schemas.Output.format !== 'uri' ||
      fields.image_input?.type !== 'array' || fields.transparent_background?.type !== 'boolean')
    throw Error('Model contract changed. Inspect its schema before generating.');
  for (const name of schemas.Input.required || []) {
    if (!(name in input)) throw Error('Missing required field: ' + name);
  }
  for (const [key, value] of Object.entries(input)) {
    const field = fields[key];
    const ref = field?.allOf?.[0]?.$ref ?? field?.$ref;
    const options = ref ? schemas[ref.split('/').pop()] : field;
    if (!options || (options.enum && !options.enum.includes(value)))
      throw Error('Unsupported input: ' + key);
  }
  return version.id;
}

async function upload(file) {
  const form = new FormData();
  form.append('content', new Blob([file.bytes], {type:types[file.format]}), 'reference.'+file.format);
  const url = (await api('files',form)).urls?.get;
  if (!url || new URL(url).protocol !== 'https:') throw Error('Invalid reference upload result.');
  return url;
}

async function saveOutput(out, record) {
  if (record.model !== model || !validId(record.id))
    throw Error('No saved prediction ID. Check Replicate history before any further submission.');
  for (let attempt=0; attempt<180; attempt++) {
    const job = await api('predictions/' + record.id);
    if (job.id !== record.id || job.model !== model) throw Error('Unexpected prediction identity.');
    if (['starting','processing'].includes(job.status)) { await delay(3000); continue; }
    if (job.status !== 'succeeded') throw Error('Prediction ' + record.id + ': ' + job.status);
    const url = new URL(job.output);
    if (url.protocol !== 'https:' || !/^(?:[a-z0-9-]+\.)*replicate\.delivery$/.test(url.hostname))
      throw Error('Unexpected output host. Inspect prediction manually.');
    const response = await fetch(url,{redirect:'error',signal:AbortSignal.timeout(90000)});
    if (!response.ok) throw Error('Image download HTTP ' + response.status);
    const bytes = Buffer.from(await response.arrayBuffer());
    const image = sharp(bytes);
    const info = await image.metadata();
    if (info.format !== 'png') throw Error('Expected PNG. Inspect the prediction.');
    await writeFile(out, bytes, {flag:'wx'});
    console.log('Saved',out,info.width+'x'+info.height);
    if (record.input.transparent_background) {
      const alpha = info.hasAlpha && (await image.stats()).channels.at(-1);
      if (!alpha || alpha.min === 255 || alpha.max === 0)
        throw Error('Saved output lacks usable transparency. Review locally before continuing.');
    }
    return;
  }
  throw Error('Still waiting. Use resume with the same --out path.');
}

export async function resumeImage(out) {
  const record = JSON.parse(await readFile(out+'.prediction.json','utf8'));
  await saveOutput(out,record);
}

export async function generateImage(prompt,out,options) {
  if (options.check && options.submit) throw Error('Choose either --check or --submit.');
  const {background='opaque', size='1K', ratio='16:9', thinking='high',ref=[]} = options;
  if (!['opaque','transparent'].includes(background) || !['minimal','high'].includes(thinking) ||
      !['1K','2K','4K','8K'].includes(size) || !/^\d+:\d+$/.test(ratio) || extname(out).toLowerCase()!=='.png')
    throw Error('Check --background, --thinking, --size, --ratio and .png output.');
  const files = [];
  for (const path of ref) {
    const bytes = await readFile(path);
    const {format} = await sharp(bytes).metadata();
    if (!Object.hasOwn(types,format)) throw Error('Reference must be JPEG, WebP or PNG.');
    files.push({bytes,format});
  }
  const input = {prompt, resolution:size, aspect_ratio:ratio, thinking_level:thinking,
    transparent_background:background==='transparent',output_format:'png',image_input:[]};
  const plan = {model,input,references:files.length};
  if (!options.submit) {
    if (options.check) plan.schemaVersion = await checkSchema(input);
    console.log(JSON.stringify({...plan,mode:options.check?'schema check':'offline plan'},null,2));
    return;
  }
  const sidecar = out+'.prediction.json';
  for (const file of [out, sidecar]) {
    if (await stat(file).catch(e=>{if(e.code!=='ENOENT') throw e;}))
      throw Error('Output or prediction record exists. Resume or select a new approved output.');
  }
  plan.schemaVersion = await checkSchema(input);
  await mkdir(dirname(out),{recursive:true});
  const refs = [];
  for (const file of files) refs.push(await upload(file));
  // Exclusive reservation precedes the single billable call. No automatic POST retries.
  await writeFile(sidecar,JSON.stringify({...plan,status:'submission unconfirmed'}),{flag:'wx',mode:0o600});
  let job;
  try {
    job = await api('models/'+model+'/predictions',{input:{...input,image_input:refs}});
    if (!validId(job.id)) throw Error('Missing prediction ID.');
  } catch (e) {
    throw Error(e.message + ' Check Replicate history before retrying. Reservation retained.');
  }
  console.log('Prediction ID:',job.id);
  const record = {...plan,id:job.id,version:job.version};
  await writeFile(sidecar,JSON.stringify(record,null,2),{mode:0o600});
  await saveOutput(out,record);
}
