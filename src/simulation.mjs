// Educational PlaceOrder model. Fixtures illustrate workflow bindings, not shared mock state.
export const interfaces=[
  ['Location','gRPC · Protobuf'],['Products','GraphQL · SDL'],['Order messages','Kafka · AsyncAPI'],['Warehouse','REST · OpenAPI'],['Dispatch','REST · OpenAPI']
];
export function executePlaceOrder({emptyProducts=false,replyRequestId='60183442-7e36-4a13-91c3-30e9a5ec9e1c',dispatchStatus='OUT_FOR_DELIVERY'}={}){
  const steps=[];
  const add=(id,service,action,request,response,pass=true)=>steps.push({id,service,action,request,response,pass});
  const location={userId:42,locationCode:emptyProducts?'DEL':'BLR'};
  add('getUserLocation',0,'Look up the user’s location',{userEmail:emptyProducts?'del@specmatic.io':'blr@specmatic.io'},location);
  const products=emptyProducts?[]:[{productId:101,inventory:2}];
  add('queryProducts',1,'Query products for that location',{locationCode:location.locationCode},{products});
  if(!products.length)return {steps,pass:true,endedEarly:true,skipped:['createOrderSend','createOrderReceive','reserveInventory','dispatchOrder']};
  const product=products[0];
  const requestId='60183442-7e36-4a13-91c3-30e9a5ec9e1c';
  add('createOrderSend',2,'Send the order request',{requestId,userId:location.userId,productId:product.productId,inventory:product.inventory},{sent:true,requestId});
  const order={orderId:7001,status:'PENDING'};
  add('createOrderReceive',2,'Match the order reply',{correlationId:requestId,timeoutMs:6000},{requestId:replyRequestId,...order},replyRequestId===requestId);
  if(replyRequestId!==requestId)return {steps,pass:false,error:'Reply request ID does not match the sent request; downstream operations remain blocked.'};
  add('reserveInventory',3,'Reserve inventory',{orderId:order.orderId},{statusCode:200});
  add('dispatchOrder',4,'Accept and dispatch the order',{orderId:order.orderId},{statusCode:200,status:dispatchStatus},dispatchStatus==='OUT_FOR_DELIVERY');
  return {steps,pass:dispatchStatus==='OUT_FOR_DELIVERY',error:dispatchStatus==='OUT_FOR_DELIVERY'?null:'Dispatch must return OUT_FOR_DELIVERY.'};
}
