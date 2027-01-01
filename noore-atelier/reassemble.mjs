
import fs from 'fs'; import path from 'path';
const manifest=JSON.parse(fs.readFileSync('bin-manifest.json','utf8'));
for(const [rel,chunks] of manifest){
  const b64=chunks.map(c=>fs.readFileSync(c,'utf8')).join('');
  fs.mkdirSync(path.dirname(rel),{recursive:true});
  fs.writeFileSync(rel,Buffer.from(b64,'base64'));
}
console.log('reassembled',manifest.length,'binary files');
