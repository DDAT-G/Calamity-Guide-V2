// Regenerate the independent catalog audit mirror; no browser data is modified.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=process.cwd(), input=path.join(root,'preview/catalog-data.json'), out=path.join(root,'catalog-audit');
const raw=fs.readFileSync(input),d=JSON.parse(raw.toString('utf8'));
const bytes=s=>Buffer.byteLength(s,'utf8');
function partition(data, limit=650000) {
 const files={}, sections={};
 const serialize=x=>JSON.stringify(x)+"\n";
 function save(name,value){const content=serialize(value),size=bytes(content);if(size>limit)throw Error("oversize "+name+" "+size);files[name]=content;return {path:name,bytes:size,count:Object.keys(value).length}}
 for(const [section,value] of Object.entries(data)){
  if(value===null||typeof value!=="object"||Array.isArray(value)){sections[section]={kind:"value",value};continue}
  if(!/^[A-Za-z0-9_-]+$/.test(section))throw Error("invalid section "+section);
  let chunk=Object.create(null),n=3,parts=[];
  function flush(){const name=section+"/part-"+String(parts.length+1).padStart(3,"0")+".json";parts.push(save(name,chunk));chunk=Object.create(null);n=3}
  for(const [id,record] of Object.entries(value)){
   const cost=bytes(JSON.stringify(id))+1+bytes(JSON.stringify(record))+1;
   if(cost+3>limit)throw Error("record exceeds cap: "+section+"/"+id);
   if(n+cost>limit&&Object.keys(chunk).length)flush();
   chunk[id]=record;n+=cost;
  }
  if(Object.keys(chunk).length||!parts.length)flush();
  sections[section]={kind:"object",count:Object.keys(value).length,parts};
 }
 return {files,sections};
}
const limit=650000,{files,sections}=partition(d,limit);
const restored={};
for(const [k,v] of Object.entries(sections)){if(v.kind==='value')restored[k]=v.value;else{const target=Object.create(null);for(const p of v.parts){const o=JSON.parse(files[p.path]);if(bytes(files[p.path])!==p.bytes||Object.keys(o).length!==p.count)throw Error('bad shard '+p.path);for(const [id,x] of Object.entries(o)){if(Object.hasOwn(target,id))throw Error('duplicate '+id);target[id]=x}}if(Object.keys(target).length!==v.count)throw Error('count '+k);restored[k]=target}}
if(JSON.stringify(restored)!==JSON.stringify(d))throw Error('roundtrip mismatch');
const names={};for(const section of ['items','npcs']){const data={};for(const [id,x] of Object.entries(d[section]))data[id]={ko:x.ko??null,en:x.en??null,raw:x.raw??null,categories:x.categories??null};names[section]=data}
const compact=partition(names,limit);
for(const [p,c] of Object.entries(compact.files))files['name-index/'+p]=c;
const manifest={schema:1,source:{path:'preview/catalog-data.json',gitBlob:crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex'),bytes:raw.length,sha256:crypto.createHash('sha256').update(raw).digest('hex'),version:d.version,tml:d.tml},maxPartBytes:limit,sections,nameIndex:compact.sections,validation:{method:'parse original JSON, partition by top-level section and ID, rebuild and compare canonical JSON',semanticRoundTrip:true,originalByteSerializationPreserved:false}};
files['manifest.json']=JSON.stringify(manifest,null,2)+'\n';
// Do not delete anything outside this dedicated generated directory. Remove only stale generated parts.
fs.mkdirSync(out,{recursive:true});
for(const [p,c] of Object.entries(files)){const dest=path.join(out,p);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,c,'utf8')}
function cleanup(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,e.name);if(e.isDirectory())cleanup(full);else if(/^part-\d+\.json$/.test(e.name)&&!Object.hasOwn(files,path.relative(out,full).split(path.sep).join('/')))fs.unlinkSync(full)}}
cleanup(out);
console.log('Catalog audit mirror:',Object.keys(files).length,'JSON files; verified semantic roundtrip.');
