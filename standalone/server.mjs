import {createServer} from 'node:http';
import {WebSocketServer,WebSocket} from 'ws';
import {pathToFileURL} from 'node:url';

const ops={
  host:new Set(['mode','start','step','resumed','restart']),
  guest:new Set(['keys','resume','req']),
  both:new Set(['pick','ready','again','ping','pong','bye','sig'])
};
const other=side=>side==='host'?'guest':'host';
const send=(ws,data)=>{if(ws?.readyState===WebSocket.OPEN)ws.send(JSON.stringify(data))};

export function createRelay(){
  const rooms=new Map();
  const server=createServer((req,res)=>{
    res.setHeader('Cache-Control','no-store');
    if(req.url==='/health'||req.url==='/')return res.end('woxiao-duel-v3');
    res.writeHead(404).end();
  });
  const wss=new WebSocketServer({noServer:true,maxPayload:24576,perMessageDeflate:false});
  server.on('upgrade',(req,socket,head)=>{
    const match=/^\/v3\/([a-f0-9]{8})\/(host|guest)$/.exec(req.url);
    if(!match||!['https://woxiao498.github.io','null'].includes(req.headers.origin)||wss.clients.size>=64)
      return socket.destroy();
    socket.setNoDelay?.(true);
    wss.handleUpgrade(req,socket,head,ws=>attach(ws,match[1],match[2]));
  });
  function finish(room){
    if(rooms.get(room.code)!==room)return;
    rooms.delete(room.code);
    clearTimeout(room.timer);
    for(const ws of [room.host,room.guest]){
      send(ws,['bye']);
      ws?.close(1000,'ended');
    }
  }
  function expiry(room,ms){
    clearTimeout(room.timer);
    room.timer=setTimeout(()=>finish(room),ms);
    room.timer.unref();
  }
  function attach(ws,code,side){
    const authTimer=setTimeout(()=>ws.terminate(),6000);
    const reject=why=>{send(ws,['error',why]);ws.close(4000,why)};
    let room,count=0,start=Date.now();
    ws.on('error',()=>ws.terminate());
    ws.on('close',()=>{
      clearTimeout(authTimer);
      if(!room||rooms.get(code)!==room||room[side]!==ws)return;
      room[side]=null;
      send(room[other(side)],['lost']);
      expiry(room,22000);
    });
    ws.on('message',(buf,binary)=>{
      if(ws.readyState!==WebSocket.OPEN)return;
      if(binary||buf.length>16384)return ws.close(1009);
      let msg;
      try{msg=JSON.parse(buf.toString())}catch{return ws.close(1003)}
      if(!Array.isArray(msg))return ws.close(1003);
      const [op,key,resume,caps]=msg;
      if(!room){
        if(op!=='hello'||typeof key!=='string'||!/^[a-f0-9]{32}$/.test(key)||typeof resume!=='boolean')return reject('invalid');
        let candidate=rooms.get(code);
        if(!candidate){
          if(side!=='host'||resume)return reject('missing');
          if(rooms.size>=24)return reject('busy');
          candidate={code,keys:{}};
          rooms.set(code,candidate);
        }else if(candidate.keys[side]){
          if(!resume||candidate.keys[side]!==key)return reject('busy');
        }else if(resume||side!=='guest'||candidate.host?.readyState!==WebSocket.OPEN)return reject('missing');
        clearTimeout(authTimer);
        room=candidate;
        const old=room[side];
        ws.p2p=caps==='p2p';
        room[side]=ws;
        room.keys[side]=key;
        old?.close(4001,'replaced');
        const partner=room[other(side)];
        if(partner?.readyState!==WebSocket.OPEN){
          send(ws,[resume?'waiting':'created']);
          return expiry(room,resume?22000:300000);
        }
        clearTimeout(room.timer);
        const ev=resume?'back':'paired';
        const event=ws.p2p&&partner.p2p?[ev,'sig']:[ev];
        send(ws,event);send(partner,event);
        return;
      }
      if(room[side]!==ws||rooms.get(code)!==room)return;
      if(!ops[side].has(op)&&!ops.both.has(op))return ws.close(1008);
      if(op!=='sig'&&buf.length>4096)return ws.close(1009);
      if(Date.now()-start>=1000){start=Date.now();count=0}
      if(++count>480)return ws.close(1008);
      if(op==='bye')return finish(room);
      const target=room[other(side)];
      if(target?.bufferedAmount>262144)return target.terminate();
      send(target,msg);
    });
  }
  const heartbeat=setInterval(()=>{
    for(const ws of wss.clients){
      if(ws.alive===false){ws.terminate();continue}
      if(ws.alive===undefined)ws.on('pong',()=>{ws.alive=true});
      ws.alive=false;ws.ping();
    }
  },15000);
  heartbeat.unref();
  server.once('close',()=>{clearInterval(heartbeat);wss.close()});
  return server;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  createRelay().listen(Number(process.env.PORT||8080),'0.0.0.0');
}
