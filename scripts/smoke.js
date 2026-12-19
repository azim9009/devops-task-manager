// Проверка опубликованной версии в собственной новой демосессии.
const assert = require('node:assert/strict');
async function smoke(base) {
  const url = new URL(base);
  let cookie = '';
  async function send(path, method='GET', body, status=200) {
    const r=await fetch(new URL(path,url),{
      method, redirect:'error', headers:{cookie,'Content-Type':'application/json'},
      body: body ? JSON.stringify(body) : undefined,signal:AbortSignal.timeout(12000)
    });
    cookie = r.headers.get('set-cookie')?.split(';')[0] || cookie;
    assert.equal(r.status,status,path);
    if (path==='/') return r.text();
    if (status!==204) return r.json();
  }
  assert.equal((await send('/health')).demo,true);
  assert.match(await send('/'),/Task Manager/);
  const initial=await send('/api/tasks');
  assert.ok(cookie);
  const task=await send('/api/tasks','POST',{title:'Проверка CI'},201);
  const path='/api/tasks/'+task.id;
  try {
    assert.equal((await send(path)).title,task.title);
    assert.equal((await send(path,'PUT',{title:'Проверка PUT'})).title,'Проверка PUT');
    assert.equal((await send(path+'/status','PATCH',{status:'Выполнено'})).status,'Выполнено');
    assert.equal((await send('/api/statistics')).total,initial.length+1);
  } finally { await send(path,'DELETE',null,204); }
  await send(path,'GET',null,404);
  console.log('Демо: HTML и все маршруты API проверены');
}
smoke(process.argv[2]).catch(()=>{console.error('Ошибка проверки демоверсии');process.exit(1);});
