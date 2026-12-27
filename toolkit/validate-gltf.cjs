const fs=require('node:fs'), path=require('node:path'), validator=require('gltf-validator');
const targets=process.argv.slice(2);
if(!targets.length) targets.push(process.env.FBB_VERSION||'v101');
function files(p){if(!fs.existsSync(p))throw Error('Missing: '+p);return fs.statSync(p).isDirectory()?fs.readdirSync(p).flatMap(n=>files(path.join(p,n))):/\.(glb|gltf)$/i.test(p)?[p]:[];}
(async()=>{let errs=0;const models=targets.flatMap(files);for(const file of models){
  const report=await validator.validateBytes(new Uint8Array(fs.readFileSync(file)),{uri:path.basename(file),externalResourceFunction:async uri=>{const base=path.resolve(path.dirname(file)),resolved=path.resolve(base,decodeURIComponent(uri));if(!resolved.startsWith(base+path.sep))throw Error('External path blocked');return new Uint8Array(fs.readFileSync(resolved));}});
  console.log(file,JSON.stringify(report.issues));errs+=report.issues.numErrors;
}console.log('Models:',models.length,'errors:',errs);process.exitCode=errs?1:0;})().catch(e=>{console.error(e);process.exitCode=1;});