import {describe,it,expect,vi} from 'vitest';
import {recoverRetiredChunk,installChunkRecovery} from './chunkRecovery';

function setup() {
 const entries=new Map<string,string>();
 const storage={getItem:(key:string)=>entries.get(key)??null,setItem:(key:string,value:string)=>{entries.set(key,value);}};
 const reload=vi.fn();
 return {entries,reload,env:{online:true,pathname:'/jogar/',version:'1.0.223',storage,reload}};
}
describe('retired chunk recovery',()=>{
 it('reloads once and keeps unrelated session data',()=>{const {env,entries,reload}=setup();entries.set('account-test','preserved');expect(recoverRetiredChunk(env)).toBe(true);expect(recoverRetiredChunk(env)).toBe(false);expect(reload).toHaveBeenCalledTimes(1);expect(entries.get('account-test')).toBe('preserved');});
 it('allows one recovery for each later release',()=>{const {env,reload}=setup();recoverRetiredChunk(env);expect(recoverRetiredChunk({...env,version:'1.0.224'})).toBe(true);expect(reload).toHaveBeenCalledTimes(2);});
 it('does not reuse the historical route-only guard',()=>{const {env,entries}=setup();entries.set('lendarios:chunk-retry:/jogar/','1');expect(recoverRetiredChunk(env)).toBe(true);});
 it('does not reload while offline',()=>{const {env,reload,entries}=setup();expect(recoverRetiredChunk({...env,online:false})).toBe(false);expect(reload).not.toHaveBeenCalled();expect(entries.size).toBe(0);});
 it.each(['read','write'])('does not reload when storage %s is denied',which=>{const {env,reload}=setup();const storage={getItem:()=>{if(which==='read')throw Error('denied');return null;},setItem:()=>{throw Error('denied');}};expect(recoverRetiredChunk({...env,storage})).toBe(false);expect(reload).not.toHaveBeenCalled();});
 it('keeps Vite cancellation false, preserving its rejection for React',()=>{const {env,reload}=setup();const target=new EventTarget();installChunkRecovery(target,()=>env);const event=new Event('vite:preloadError',{cancelable:true});expect(target.dispatchEvent(event)).toBe(true);expect(event.defaultPrevented).toBe(false);expect(reload).toHaveBeenCalledTimes(1);});
 it('preserves rejection when obtaining storage throws',()=>{const target=new EventTarget();installChunkRecovery(target,()=>{throw Error('denied');});const event=new Event('vite:preloadError',{cancelable:true});expect(target.dispatchEvent(event)).toBe(true);expect(event.defaultPrevented).toBe(false);});
});
