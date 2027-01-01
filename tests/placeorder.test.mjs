import test from 'node:test';
import assert from 'node:assert/strict';
import {executePlaceOrder} from '../src/simulation.mjs';
test('PlaceOrder carries workflow outputs across protocol boundaries',()=>{
  const result=executePlaceOrder();
  assert.equal(result.pass,true);
  assert.equal(result.steps.length,6);
  const [location,products,send,receive,reserve,dispatch]=result.steps;
  assert.equal(products.request.locationCode,location.response.locationCode);
  assert.equal(send.request.userId,location.response.userId);
  assert.equal(send.request.productId,products.response.products[0].productId);
  assert.equal(send.request.inventory,products.response.products[0].inventory);
  assert.equal(receive.request.correlationId,send.response.requestId);
  assert.equal(reserve.request.orderId,receive.response.orderId);
  assert.equal(dispatch.request.orderId,receive.response.orderId);
  assert.equal(dispatch.response.status,'OUT_FOR_DELIVERY');
});
test('no products ends successfully before any order is sent',()=>{
  const result=executePlaceOrder({emptyProducts:true});
  assert.equal(result.pass,true);
  assert.equal(result.endedEarly,true);
  assert.deepEqual(result.steps.map(s=>s.id),['getUserLocation','queryProducts']);
  assert.deepEqual(result.skipped,['createOrderSend','createOrderReceive','reserveInventory','dispatchOrder']);
});
test('an unrelated Kafka reply cannot feed downstream calls',()=>{
  const result=executePlaceOrder({replyRequestId:'another-request'});
  assert.equal(result.pass,false);
  assert.equal(result.steps.at(-1).id,'createOrderReceive');
  assert.equal(result.steps.at(-1).pass,false);
  assert.match(result.error,/does not match/);
});
test('HTTP success without the dispatch business outcome fails',()=>{
  const result=executePlaceOrder({dispatchStatus:'PENDING'});
  assert.equal(result.pass,false);
  assert.equal(result.steps.at(-1).response.statusCode,200);
  assert.equal(result.steps.at(-1).pass,false);
});
