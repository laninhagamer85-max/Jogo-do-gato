import {describe,it,expect,vi} from 'vitest';
const loaded=vi.hoisted(()=>[] as string[]);
vi.mock('../sites-backend/lib/journey-api',()=>{loaded.push('journey');return {journeyApi:vi.fn(()=>new Response('journey'))};});
vi.mock('../sites-backend/lib/multiplayer-api',()=>{loaded.push('multiplayer');return {multiplayerApi:vi.fn(()=>new Response('multiplayer'))};});
import worker from '../sites-backend/worker';

describe('Worker defers game API initialization',()=>{
 it('serves the home without importing the API graph',async()=>{
  expect(loaded).toEqual([]);
  const fetch=vi.fn(async()=>new Response('static'));
  const request=new Request('https://example.test/');
  const response=await worker.fetch(request,{ASSETS:{fetch}} as never,{} as never);
  expect(await response.text()).toBe('static');expect(fetch).toHaveBeenCalledWith(request);
  expect(loaded).toEqual([]);
 });
 it('loads journey only when requested, passing the original request and bindings',async()=>{
  const request=new Request('https://example.test/api/journey');const env={} as never;
  expect(await (await worker.fetch(request,env,{} as never)).text()).toBe('journey');
  const {journeyApi}=await import('../sites-backend/lib/journey-api');
  expect(journeyApi).toHaveBeenCalledWith(request,env);expect(loaded).toEqual(['journey']);
 });
 it('loads multiplayer only for its route',async()=>{
  const request=new Request('https://example.test/api/multiplayer/status');const env={} as never;
  expect(await (await worker.fetch(request,env,{} as never)).text()).toBe('multiplayer');
  const {multiplayerApi}=await import('../sites-backend/lib/multiplayer-api');
  expect(multiplayerApi).toHaveBeenCalledWith(request,env);expect(loaded).toEqual(['journey','multiplayer']);
 });
});
