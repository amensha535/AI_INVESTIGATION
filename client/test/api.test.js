import test from 'node:test';
import assert from 'node:assert/strict';
import { api } from '../src/api.js';

test('history requests include the anonymous session cookie',async()=>{
  const original=globalThis.fetch;let captured;
  globalThis.fetch=async(url,options)=>{captured={url,options};return{ok:true,json:async()=>({cases:[]})};};
  try{
    await api.history(3);
    assert.match(captured.url,/\/cases\/history\?page=3$/);
    assert.equal(captured.options.credentials,'include');
  }finally{globalThis.fetch=original;}
});

test('case creation sends structured JSON and preserves server errors',async()=>{
  const original=globalThis.fetch;let captured;
  globalThis.fetch=async(url,options)=>{captured={url,options};return{ok:false,json:async()=>({error:{message:'Generation failed safely.'}})};};
  try{
    await assert.rejects(api.create({scenario:'A sufficiently long fictional scenario for testing.'}),/Generation failed safely/);
    assert.equal(captured.options.method,'POST');
    assert.equal(captured.options.headers['Content-Type'],'application/json');
    assert.equal(JSON.parse(captured.options.body).scenario,'A sufficiently long fictional scenario for testing.');
  }finally{globalThis.fetch=original;}
});
