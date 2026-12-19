const {test,beforeEach,afterEach} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const request = require('supertest');
const {createApp} = require('../src/app');
let app, api;

// Изоляция: каждый тест получает новую базу в памяти.
beforeEach(async()=>{
  app=await createApp({filename:':memory:',seed:false});
  api=request(app);
});
afterEach(()=>app.locals.close());
const add = (fields={})=>api.post('/api/tasks').send({title:'Сдать отчёт',...fields}).expect(201);

test('Главная страница HTML',()=>api.get('/').expect(200,/Task Manager/));
test('Проверка доступности',()=>api.get('/health').expect(200).expect(r=>assert.equal(r.body.status,'ok')));
test('Пустой список',()=>api.get('/api/tasks').expect(200,[]));
test('Одна задача',async()=>{
  const {body}=await add();
  await api.get('/api/tasks/1').expect(200,body);
});
test('Создание и поля по умолчанию',async()=>{
  const {body}=await add();
  assert.equal(body.status,'К выполнению');
  assert.equal(body.priority,'Средний');
  assert.ok(Date.parse(body.createdAt));
});
test('Редактирование с сохранением даты создания',async()=>{
  const {body}=await add();
  const r=await api.put('/api/tasks/1').send({title:'Новое',dueDate:'2031-01-01'}).expect(200);
  assert.equal(r.body.createdAt,body.createdAt);
  assert.equal(r.body.title,'Новое');
  assert.equal(r.body.dueDate,'2031-01-01');
});
test('Удаление и повторное чтение',async()=>{
  await add();
  await api.delete('/api/tasks/1').expect(204);
  await api.get('/api/tasks/1').expect(404);
});
test('Смена статуса и возврат',async()=>{
  await add();
  for (const status of ['Выполнено','В процессе']) {
    const r=await api.patch('/api/tasks/1/status').send({status}).expect(200);
    assert.equal(r.body.status,status);
  }
});
test('Пустое название',()=>api.post('/api/tasks').send({title:'  '}).expect(400));
test('Неверный ID',()=>api.get('/api/tasks/12abc').expect(400));
test('Несуществующая задача',()=>api.get('/api/tasks/987').expect(404));
test('Ошибочный приоритет',()=>api.post('/api/tasks').send({title:'Тест',priority:'Срочно'}).expect(400));
test('Сочетание фильтров и поиска по описанию',async()=>{
  await add({category:'DevOps',description:'Контейнер'});
  await add({category:'Работа',description:'Контейнер'});
  const r=await api.get('/api/tasks').query({q:'конт',category:'DevOps',priority:'Средний'}).expect(200);
  assert.deepEqual(r.body.map(t=>t.id),[1]);
});
test('Статистика исключает завершённые из просроченных',async()=>{
  await add({dueDate:'2024-01-01'});
  await add({dueDate:'2024-01-01',status:'Выполнено'});
  await add({dueDate:'2024-02-01'});
  await api.get('/api/statistics?today=2024-02-01').expect(200,{total:3,active:2,done:1,overdue:1,percent:33});
});
test('Диск: перезапуск и удаление всех примеров',async t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tm-'));
  const filename=path.join(dir,'test.sqlite');
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  for (const expected of [14,15,0]) {
    const instance=await createApp({filename});
    try {
      const agent=request(instance);
      const items=(await agent.get('/api/tasks').expect(200)).body;
      assert.equal(items.length,expected);
      if (expected===14) await agent.post('/api/tasks').send({title:'Запись'}).expect(201);
      if (expected===15) for (const item of items) await agent.delete('/api/tasks/'+item.id).expect(204);
    } finally { await instance.locals.close(); }
  }
});
test('Не существует 30 февраля',()=>api.post('/api/tasks').send({title:'x',dueDate:'2026-02-30'}).expect(400));
test('Недопустимый статус',()=>api.patch('/api/tasks/1/status').send({status:'?' }).expect(400));
test('Некорректный JSON',()=>api.post('/api/tasks').type('json').send('{').expect(400));
test('SQL и HTML остаются текстом',async()=>{
  const title="<b>текст</b>'; DROP TABLE tasks;--";
  await add({title});
  assert.equal((await api.get('/api/tasks').expect(200)).body[0].title,title);
});
test('Демо: другой клиент не читает и не удаляет запись',async()=>{
  const demo=await createApp({filename:':memory:',demo:true,seed:false});
  try {
    const a=request.agent(demo), b=request.agent(demo);
    await a.post('/api/tasks').send({title:'A'}).expect(201);
    await b.get('/api/tasks').expect(200,[]);
    await b.delete('/api/tasks/1').expect(404);
    await a.get('/api/tasks/1').expect(200);
  } finally { await demo.locals.close(); }
});
test('Недоступный Redis не блокирует базу',async()=>{
  const instance=await createApp({filename:':memory:',redis:'redis://127.0.0.1:1',seed:false});
  try { await request(instance).get('/api/tasks').expect(200,[]); }
  finally { await instance.locals.close(); }
});

test('CI demo: health contract',()=>api.get('/health').expect(503));
