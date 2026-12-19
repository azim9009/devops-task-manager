import { request } from './api.js';

const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
// Данные из формы и базы вставляем только как текст, в том числе в атрибутах.
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const statuses = ['К выполнению', 'В процессе', 'Выполнено'];
const priorities = ['Низкий', 'Средний', 'Высокий'];
const categories = ['Учёба', 'Работа', 'Личные', 'DevOps', 'Другое'];
const pages = {
  home: ['Главная', 'house'], all: ['Все задачи', 'list-todo'], today: ['Сегодня', 'calendar-days'],
  next: ['Предстоящие', 'calendar-clock'], doing: ['В процессе', 'timer'],
  done: ['Выполненные', 'circle-check-big'], late: ['Просроченные', 'alarm-clock'],
  stats: ['Статистика', 'chart-no-axes-column'], settings: ['Настройки', 'settings']
};
const filters = {status: '', category: '', priority: '', sort: 'Сначала ближайшие'};
const modal = $('#modal');
const search = $('#search');
let name = localStorage.getItem('name') || 'azim9009';
let dark = localStorage.getItem('theme') === 'dark';
let tasks = [], page, toastTimer, busy = false, filtersOpen = false;
function today(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
function dateLabel(date) {
  if (!date) return 'Без срока';
  if (date === today()) return 'Сегодня';
  if (date === today(1)) return 'Завтра';
  if (date === today(-1)) return 'Вчера';
  return new Date(date + 'T12:00').toLocaleDateString('ru',{day:'numeric',month:'short',year: date.slice(0,4) === today().slice(0,4) ? undefined : 'numeric'});
}
const done = t => t.status === statuses[2];
const late = t => !done(t) && t.dueDate && t.dueDate < today();
const due = (a,b) => (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99');
function subset(key) {
  const tests = {
    today: t => t.dueDate === today() && !done(t),
    next: t => t.dueDate > today() && !done(t), doing: t => t.status === statuses[1],
    done, late, active: t => !done(t)
  };
  return tests[key] ? tasks.filter(tests[key]) : tasks;
}

function applyTheme() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  localStorage.setItem('theme',dark ? 'dark' : 'light');
}
function notify(message) {
  clearTimeout(toastTimer);
  $('#toast').textContent = message;
  $('#toast').hidden = false;
  toastTimer = setTimeout(() => $('#toast').hidden = true, 2800);
}
function showError(err) {
  $('#error').hidden = false;
  $('#error').innerHTML = esc(err.message) + ' <button id="retry">Повторить</button>';
}
async function load() {
  try {
    tasks = await request('/api/tasks');
    $('#error').hidden = true;
    render();
  } catch (err) {
    showError(err);
    render();
  }
}

function navigation() {
  $('#nav').innerHTML = Object.entries(pages).map(([key,[label,glyph]]) => {
    const heading = {home:'Меню',doing:'По статусу', stats:'Дополнительно'}[key];
    const count = ['home','stats','settings'].includes(key) ? '' : `<small>${subset(key).length}</small>`;
    return `${heading ? '<h3>'+heading+'</h3>' : ''}<a href="#${key}" class="${page===key?'selected':''} ${key}">${icon(glyph)}${label}${count}</a>`;
  }).join('');
  $('.avatar').textContent = Array.from(name)[0].toUpperCase();
  $('#username').textContent = name;
}
function metrics() {
  return '<div class="metrics">' + [
    ['all','Всего задач','layers-3'], ['active','Активные','clock-3'],
    ['done','Выполнено','circle-check-big'], ['late','Просрочено','triangle-alert']
  ].map(([key,label,glyph],i)=>`<button data-go="${key}" class="panel metric"><span class="tint c${i}">${icon(glyph)}</span><span>${label}<b>${subset(key).length}</b></span></button>`).join('')+'</div>';
}

function progress() {
  const n = tasks.length;
  const counts = statuses.map(s=>tasks.filter(t=>t.status===s).length);
  const percent = n ? Math.round(counts[2]*100/n) : 0;
  let start = 0;
  const arcs = [2,1,0].map(i=>{
    const size = counts[i]*100/(n || 1);
    const arc = `<circle class="arc a${i}" cx="60" cy="60" r="51" pathLength="100" stroke-dasharray="${size} 100" stroke-dashoffset="-${start}"/>`;
    start += size;
    return arc;
  }).join('');
  return `<section class="panel progress"><h2>Мой прогресс</h2>
    <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51"/>${arcs}</svg><b>${percent}%</b><span>выполнено</span></div>
    ${[2,1,0].map(i=>`<div class="legend"><span class="dot a${i}"></span>${statuses[i]}<strong>${counts[i]}</strong></div>`).join('')}
    </section>`;
}
function breakdown() {
  return '<section class="panel breakdown"><h2>По категориям</h2>'+categories.map((c,i)=>{
    const count = tasks.filter(t=>t.category===c).length;
    return `<button data-cat="${i}"><span class="dot cat${i}"></span>${c}<strong>${count}</strong>${icon('chevron-right')}</button>`;
  }).join('')+'</section>';
}

function rows(items) {
  if (!items.length) return `<div class="empty">${icon('inbox')}<b>Задач нет</b><span>Добавьте задачу или выберите другой раздел</span></div>`;
  return items.map(t=>`<article data-id="${t.id}" class="${done(t)?'complete':''}">
    <input type="checkbox" aria-label="${done(t)?'Вернуть в работу':'Завершить'}: ${esc(t.title)}" ${done(t)?'checked':''}>
    <button class="task" data-action="view"><strong>${esc(t.title)}</strong>
      <span class="meta"><span class="tag cat${categories.indexOf(t.category)}">${esc(t.category)}</span>
      <span class="date ${late(t)?'red':t.dueDate===today()?'accent':''}">${icon('calendar')}${dateLabel(t.dueDate)}</span>
      ${page==='home'?'':`<span>${t.status}</span>`}</span></button>
    <span class="priority p${priorities.indexOf(t.priority)}" title="${t.priority} приоритет">${icon('flag')}<span>${t.priority}</span></span>
    <button class="icon" data-action="edit" aria-label="Изменить задачу ${esc(t.title)}">${icon('ellipsis')}</button>
  </article>`).join('');
}
function dashboard() {
  const text = new Date().toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  return `<section class="hero"><h1>Привет, ${esc(name)}!</h1><div>${icon('calendar-days')}${text[0].toUpperCase()+text.slice(1)}</div></section>
    ${metrics()}<div class="columns"><section class="panel"><div class="sectionHead"><h2>Ближайшие задачи</h2>
    <button class="link" data-go="all">Все задачи ${icon('arrow-right')}</button></div>
    ${rows([...subset('today'),...subset('next')].sort(due).slice(0,7))}</section>
    <div class="stack">${progress()}${breakdown()}</div></div>`;
}
const options = (arr,current) => arr.map(s=>`<option ${s===current?'selected':''}>${s}</option>`).join('');
function filterBar() {
  return `<div class="toolbar"><button class="secondary" id="filters" aria-expanded="${filtersOpen}">${icon('list-filter')}Фильтры</button>
    <select aria-label="Сортировка" data-filter="sort">${options(['Сначала ближайшие','Сначала новые','Сначала старые','По приоритету','Сначала дальние'],filters.sort)}</select>
    <button class="link" id="reset">Сбросить</button></div>
    <div class="toolbar" ${filtersOpen?'':'hidden'}>${[['status','Все статусы',statuses],['category','Все категории',categories],['priority','Все приоритеты',priorities]].map(([key,label,arr])=>
    `<select aria-label="${label}" data-filter="${key}"><option value="">${label}</option>${options(arr,filters[key])}</select>`).join('')}</div>`;
}
function filtered() {
  const q = search.value.toLowerCase().trim();
  const items = subset(page).filter(t=> (t.title+' '+t.description).toLowerCase().includes(q) &&
    ['status','category','priority'].every(k=>!filters[k] || t[k]===filters[k]));
  const sorts = {
    'Сначала новые': (a,b)=>b.createdAt.localeCompare(a.createdAt)||b.id-a.id,
    'Сначала старые': (a,b)=>a.createdAt.localeCompare(b.createdAt)||a.id-b.id,
    'По приоритету': (a,b)=>priorities.indexOf(b.priority)-priorities.indexOf(a.priority),
    'Сначала дальние': (a,b)=> (b.dueDate||'').localeCompare(a.dueDate||'')
  };
  return items.sort(sorts[filters.sort] || due);
}
function render() {
  navigation();
  let html;
  const title = page==='active' ? 'Активные' : pages[page][0];
  if (page==='home') html=dashboard();
  else if (page==='stats') html=metrics()+'<div class="columns equal">'+progress()+breakdown()+'</div>';
  else if (page==='settings') html=`<form class="panel preferences" id="prefs"><label>Отображаемое имя<input name="name" required maxlength="32" value="${esc(name)}"></label>
    <label class="switch"><input type="checkbox" name="dark" ${dark?'checked':''}>Тёмная тема</label>
    <button class="primary">Сохранить</button></form>`;
  else html = filterBar()+'<section class="panel">'+rows(filtered())+'</section>';
  $('#content').innerHTML = (page==='home'?'':'<h1>'+title+'</h1>')+html;
}

// Один dialog обслуживает просмотр, форму и отдельное подтверждение удаления.
function openTask(mode, t = {}) {
  const caption = {view:'Задача',edit:'Изменить задачу',add:'Новая задача',remove:'Удалить задачу?'}[mode];
  const cancel = '<button type="button" class="secondary" data-action="close">Отмена</button>';
  let body;
  if (mode==='remove') body=`<p>«${esc(t.title)}» будет удалена без возможности восстановления.</p><footer>${cancel}<button class="danger">Удалить</button></footer>`;
  else if (mode==='view') body=`<h2>${esc(t.title)}</h2><p>${esc(t.description || 'Нет описания')}</p>
    <p>${t.category} · ${t.status} · ${t.priority} приоритет</p>
    <p>Срок: ${t.dueDate || 'не задан'}<br>Создано: ${new Date(t.createdAt).toLocaleString('ru')}<br>Изменено: ${new Date(t.updatedAt).toLocaleString('ru')}</p>
    <footer><button type="button" class="red" data-action="remove">Удалить</button><button type="button" class="primary" data-action="edit">Изменить</button></footer>`;
  else body=`<label>Название<input autofocus required maxlength="120" name="title" placeholder="Что нужно сделать?" value="${esc(t.title || '')}"></label>
    <label>Описание<textarea name="description" maxlength="2000" rows="3">${esc(t.description || '')}</textarea></label>
    <div class="grid"><label>Категория<select name="category">${options(categories,t.category || 'Учёба')}</select></label>
    <label>Приоритет<select name="priority">${options(priorities,t.priority || priorities[1])}</select></label>
    <label>Статус<select name="status">${options(statuses,t.status)}</select></label>
    <label>Срок<input type="date" name="dueDate" value="${t.id ? t.dueDate || '' : today()}"></label></div>
    <footer>${t.id?'<button type="button" data-action="remove" class="icon red" aria-label="Удалить">'+icon('trash-2')+'</button>':''}
    ${cancel}<button class="primary">${t.id?'Сохранить':'Создать'}</button></footer>`;
  modal.innerHTML=`<form id="editor" data-id="${t.id||''}" data-mode="${mode}">
    <div class="sectionHead"><h2 id="caption">${caption}</h2><button type="button" data-action="close" aria-label="Закрыть" class="icon">${icon('x')}</button></div>
    ${body}<div role="alert" class="red"></div></form>`;
  if (!modal.open) modal.showModal();
  modal.querySelector('[autofocus]')?.focus();
}

// Повторное нажатие во время сохранения не должно создавать дубликат.
async function save(path, method, body, message) {
  if (busy) return render();
  busy=true;
  try {
    await request('/api/tasks'+path,method,body);
    modal.close();
    await load();
    notify(message);
  } catch (err) {
    if (modal.open) modal.querySelector('[role=alert]').textContent=err.message;
    else { showError(err); render(); }
  } finally { busy=false; }
}
function reset() {
  Object.assign(filters,{status:'',category:'',priority:'',sort:'Сначала ближайшие'});
  search.value='';
  filtersOpen=false;
}
function route() {
  const key=location.hash.slice(1);
  page=Object.hasOwn(pages,key)||key==='active'?key:'home';
  document.body.classList.remove('open');
  $('#shade').hidden=true;
  if (modal.open) modal.close();
  reset();
  render();
}
function go(key) {
  // pushState сохраняет переходы в истории браузера без второго сброса фильтров.
  if (location.hash!=='#'+key) history.pushState(null,'','#'+key);
  route();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if (!el) return;
  if (el.matches('a')) { event.preventDefault(); return go(el.hash.slice(1)); }
  if (el.dataset.go) return go(el.dataset.go);
  if (el.dataset.cat) {
    go('all'); filtersOpen=true; filters.category=categories[el.dataset.cat]; return render();
  }
  const action=el.dataset.action;
  if (action==='close') return modal.close();
  if (action) return openTask(action,tasks.find(t=>t.id===Number(el.closest('[data-id]').dataset.id)));
  switch(el.id) {
    case 'menu': case 'shade':
      $('#shade').hidden=!document.body.classList.toggle('open'); break;
    case 'theme': dark=!dark; applyTheme(); render(); break;
    case 'add': openTask('add'); break;
    case 'filters': filtersOpen=!filtersOpen; render(); break;
    case 'reset': reset(); render(); break;
    case 'retry': load(); break;
  }
});
document.addEventListener('change',event=>{
  const el=event.target;
  if (el.dataset.filter) { filters[el.dataset.filter]=el.value; render(); }
  if (el.matches('article input')) {
    const status = el.checked ? statuses[2] : statuses[1];
    save('/'+el.closest('article').dataset.id+'/status','PATCH',{status},el.checked?'Задача выполнена':'Задача возвращена в работу');
  }
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.target;
  const data=Object.fromEntries(new FormData(form));
  if (form.id==='prefs') {
    if (!data.name.trim()) return notify('Введите имя');
    name=data.name.trim(); localStorage.setItem('name',name);
    dark=Boolean(data.dark); applyTheme(); render(); return notify('Настройки сохранены');
  }
  const {mode,id}=form.dataset;
  if (mode==='remove') return save('/'+id,'DELETE',null,'Задача удалена');
  if (!data.title.trim()) { form.querySelector('[role=alert]').textContent='Введите название'; return; }
  data.dueDate=data.dueDate || null;
  save(id?'/'+id:'',id?'PUT':'POST',data,id?'Изменения сохранены':'Задача создана');
});
search.addEventListener('input',()=>{
  const value=search.value;
  if (['home','stats','settings'].includes(page)) { go('all'); search.value=value; }
  render();
});
document.addEventListener('keydown',event=>{
  if (event.key==='/' && !modal.open && !event.target.matches('input,select,textarea')) {
    event.preventDefault(); search.focus();
  }
  if (event.key==='Escape' && !$('#shade').hidden) $('#shade').click();
});
window.addEventListener('online',load);
window.addEventListener('offline',()=>showError(new Error('Соединение потеряно')));
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
applyTheme();
route();
$('#content').innerHTML='<p role="status">Загружаем задачи…</p>';
request('/health').then(info=>$('#demo').hidden=!info.demo).catch(()=>{});
load();
// Локальная копия доступных пользователю задач для разбора на занятии.
if (document.querySelector('#profile')) {
  const button=document.createElement('button');
  button.className='secondary';
  button.textContent='Скачать JSON';
  button.addEventListener('click',()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(tasks,null,2)],{type:'application/json'}));
    const a=document.createElement('a');
    a.href=url; a.download='tasks.json'; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  document.querySelector('#sidebar').insertBefore(button,document.querySelector('#profile'));
}
