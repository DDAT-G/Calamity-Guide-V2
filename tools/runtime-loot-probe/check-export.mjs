import fs from 'node:fs';
import {indexEvidence} from './index-evidence.mjs';
const path=process.argv[2];if(!path)throw Error('Usage: node tools/runtime-loot-probe/check-export.mjs loot-probe.json [catalog-data.json]');
const data=JSON.parse(fs.readFileSync(path,'utf8'));
const catalog=JSON.parse(fs.readFileSync(process.argv[3]||'preview/catalog-data.json','utf8'));
const output=indexEvidence(data,catalog);
fs.writeFileSync(path+'.index.json',JSON.stringify(output,null,2));
console.log(JSON.stringify(output.summary,null,2));if(output.summary.blockers.length)process.exitCode=1;
