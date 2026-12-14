#!/usr/bin/env python3
"""Copy the optional DemoLab Node tools to a new private work directory."""
import argparse
from pathlib import Path
import shutil
import sys

sys.dont_write_bytecode = True
from common import ROOT, digest, read_json


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dest', required=True, type=Path)
    dest = parser.parse_args().dest.expanduser().resolve()
    if dest.exists() or dest.is_relative_to(ROOT):
        parser.error('Choose a new work folder outside the skill and deploy directory.')
    component = next(item for item in read_json(ROOT / 'vendor-manifest.json')['components']
                     if item['id'] == 'demolab')
    src = ROOT / component['path']
    paths = {p: sha for p, sha in component['files'].items()
             if p.startswith('scripts/') or p == 'LICENSE'}
    if not paths or any(digest(src / p) != sha for p, sha in paths.items()):
        parser.error('DemoLab tool files differ from the package manifest.')
    dest.mkdir(parents=True)
    for p in paths:
        shutil.copyfile(src / p, dest / Path(p).name)
    print('Tools copied to', dest)
    print('In that directory run npm ci, then node layer_pipeline.mjs --help.')


if __name__ == '__main__':
    main()

