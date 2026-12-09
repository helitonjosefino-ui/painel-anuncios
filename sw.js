self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={title:'Contas de anúncio',body:''};
  try{d=e.data.json()}catch(x){try{d.body=e.data.text()}catch(y){}}
  e.waitUntil(self.registration.showNotification(d.title||'Contas de anúncio',{body:d.body||'',icon:'icon.svg',badge:'icon.svg',tag:String(Date.now())}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}));
});
