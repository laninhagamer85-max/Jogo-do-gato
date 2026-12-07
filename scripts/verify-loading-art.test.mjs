import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {verifyLoadingArt,verifyWebpContainer} from './verify-loading-art.mjs';
const real=await readFile('client/public/lendarios/loading/leaf-moose-portrait-v1.webp');
test('all production loading references pass structural preflight',async()=>assert.ok(await verifyLoadingArt()>20));
test('rejects truncated bytes and a forged container size',()=>{
 assert.throws(()=>verifyWebpContainer(real.subarray(0,real.length-1)),/length/);
 const bad=Buffer.from(real);bad.writeUInt32LE(0xffffffff,16);assert.throws(()=>verifyWebpContainer(bad),/Truncated/);
});
test('rejects a non-WebP and an empty payload',()=>{
 assert.throws(()=>verifyWebpContainer(Buffer.from('<html>Not found</html>')),/signature/);
 const empty=Buffer.alloc(20);empty.write('RIFF');empty.writeUInt32LE(12,4);empty.write('WEBP',8);empty.write('JUNK',12);assert.throws(()=>verifyWebpContainer(empty),/payload/);
});
test('missing referenced orientation names the asset; duplicate URLs need only one file',async()=>{
 const root=await mkdtemp(path.join(tmpdir(),'loading-preflight-'));
 try{
  await mkdir(path.join(root,'client/src/lib'),{recursive:true});await mkdir(path.join(root,'client/public/lendarios/loading'),{recursive:true});
  await writeFile(path.join(root,'client/src/lib/loadingScenes.ts'),"const scene={portrait:'/lendarios/loading/test.webp',landscape:'/lendarios/loading/test.webp'};");
  await assert.rejects(verifyLoadingArt(root),/test.webp.*ENOENT/);
  await writeFile(path.join(root,'client/public/lendarios/loading/test.webp'),real);
  assert.equal(await verifyLoadingArt(root),1);
  await writeFile(path.join(root,'client/src/lib/loadingScenes.ts'),'const scenes=[];');
  await assert.rejects(verifyLoadingArt(root),/No loading artwork/);
 }finally{await rm(root,{recursive:true,force:true});}
});

test('rejects zero dimensions in the current VP8 assets',()=>{
 const bad=Buffer.from(real);assert.equal(bad.toString('ascii',12,16),'VP8 ');bad.writeUInt16LE(0,26);
 assert.throws(()=>verifyWebpContainer(bad),/dimensions/);
});
