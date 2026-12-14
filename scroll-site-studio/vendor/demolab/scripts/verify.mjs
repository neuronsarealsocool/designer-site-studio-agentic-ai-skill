// Scroll Site Studio offline adapter checks. SPDX-License-Identifier: Apache-2.0
import sharp from 'sharp';
import {generateImage,resumeImage} from './replicate.mjs';
import {cleanRgbaLayer,exportBasePlate,inspectAlphaBounds} from './layer_pipeline.mjs';
import {readFile,mkdtemp} from 'node:fs/promises';
import assert from 'node:assert/strict';
if (process.argv[2] !== '--offline') throw Error('Run node verify.mjs --offline in the private tools directory.');
const folder=await mkdtemp('qa-');
const file=folder+'/out.png', plate=folder+'/ref.png';
const model='google/nano-banana-3';
process.env.REPLICATE_API_TOKEN='stub';
let calls=[], fail=true;
const bytes=await sharp({create:{width:180,height:320,channels:4,background:'#00000000'}}).composite([{input:{create:{width:100,height:100,channels:4,background:'#cc3322'}},gravity:'south'}]).png().toBuffer();
await sharp({create:{width:180,height:320,channels:3,background:'#111111'}}).png().toFile(plate);
const properties={image_input:{type:'array'},transparent_background:{type:'boolean'},resolution:{},aspect_ratio:{},thinking_level:{},output_format:{},prompt:{}};
globalThis.fetch=async (url,opts)=>{
 const u=String(url);
 calls.push(opts.method??'GET');
 if(u==='https://replicate.delivery/mock.png'){
   assert.equal(opts.headers,undefined);
   return new Response(bytes);
 }
 assert.equal(opts.headers.Authorization,'Bearer stub');
 if(u.endsWith('/models/'+model))return Response.json({is_official:true,latest_version:{id:'schema',openapi_schema:{components:{schemas:{Input:{properties,required:['prompt']},Output:{format:'uri'}}}}}});
 if(u.endsWith('/files')){
   assert.ok(opts.body.get('content').size>0);
   return Response.json({urls:{get:'https://api.replicate.com/v1/files/mock?private'}});
 }
 if(u.endsWith('/predictions')){
   let input=JSON.parse(opts.body).input;
   assert.equal(input.image_input.length,1);
   assert.equal(input.transparent_background,true);
   assert.equal(input.aspect_ratio,'9:16');
   return Response.json({id:'testID',version:'test'});
 }
 if(u.endsWith('/predictions/testID')){
  if(fail)throw Error('interrupted');
  return Response.json({id:'testID',model,status:'succeeded',output:'https://replicate.delivery/mock.png'});
 }
 throw Error('Unexpected route');
};
const options={ratio:'9:16',background:'transparent',ref:[plate]};
await generateImage('Test',file,options);
assert.equal(calls.length,0);
await generateImage('Test',file,{...options,check:true});
assert.deepEqual(calls,['GET']);
await assert.rejects(generateImage('Test',file,{...options,submit:true}),/interrupted/);
assert.ok(!(await readFile(file+'.prediction.json','utf8')).includes('?private'));
await assert.rejects(generateImage('Test',file,{...options,submit:true}),/exists/);
fail=false;
await resumeImage(file);
assert.equal(calls.filter(v=>v==='POST').length,2);
await assert.rejects(generateImage('Test',file,{...options,submit:true}),/exists/);
assert.equal(calls.filter(v=>v==='POST').length,2);
await cleanRgbaLayer(file,folder+'/layer.webp');
await inspectAlphaBounds(folder+'/layer.webp');
await assert.rejects(cleanRgbaLayer(plate,folder+'/invalid.webp'),/alpha channel/);
await exportBasePlate(plate,folder+'/base.webp');
for(const name of ['layer','base']){
 const info=await sharp(folder+'/'+name+'.webp').metadata();
 assert.deepEqual([info.width,info.height],[180,320]);
}
console.log('PASS mocked transport, reservation, resume, alpha and native size.',folder);

