import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

/** Structural preflight only: browser decoding and visual QA remain mandatory. */
export function verifyWebpContainer(bytes){
 if(bytes.length<20||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP')throw Error('Invalid WebP signature');
 if(bytes.readUInt32LE(4)+8!==bytes.length)throw Error('WebP RIFF length mismatch');
 let image=false,offset=12;
 while(offset<bytes.length){
  if(offset+8>bytes.length)throw Error('Truncated WebP chunk header');
  const kind=bytes.toString('ascii',offset,offset+4),size=bytes.readUInt32LE(offset+4);
  const end=offset+8+size,padded=end+(size%2);
  if(padded>bytes.length)throw Error('Truncated WebP chunk');
  if(size%2&&bytes[end]!==0)throw Error('Invalid WebP padding');
  if(kind==='VP8 '){if(size<10||bytes.toString('hex',offset+11,offset+14)!=='9d012a')throw Error('Invalid VP8 frame header');if(!(bytes.readUInt16LE(offset+14)&0x3fff)||!(bytes.readUInt16LE(offset+16)&0x3fff))throw Error('Invalid VP8 dimensions');image=true;}
  if(kind==='VP8L'){if(size<5||bytes[offset+8]!==0x2f)throw Error('Invalid VP8L frame header');image=true;}
  offset=padded;
 }
 if(!image)throw Error('No supported still-image payload');
}
export async function verifyLoadingArt(root=process.cwd()){
 const source=await readFile(path.join(root,'client/src/lib/loadingScenes.ts'),'utf8');
 const urls=[...new Set([...source.matchAll(/['"](\/lendarios\/loading\/[^'"\s]+\.webp)['"]/g)].map(m=>m[1]))];
 if(!urls.length)throw Error('No loading artwork references found; update the preflight for the catalogue format');
 for(const url of urls){
  if(url.split('/').includes('..'))throw Error('Unsafe loading artwork path');
  try{verifyWebpContainer(await readFile(path.join(root,'client/public',url)));}
  catch(error){throw Error(`${url}: ${error.message}`,{cause:error});}
 }
 return urls.length;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 console.log(`Loading artwork preflight passed: ${await verifyLoadingArt()} unique WebP files (structural checks, not decoding)`);
}
