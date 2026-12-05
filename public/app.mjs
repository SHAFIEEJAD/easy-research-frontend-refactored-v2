import {createClient} from './api.mjs';
const api = createClient();
const byId = id => document.getElementById(id);
const [en,ar] = await Promise.all(['en','ar'].map(lang=>fetch('/'+lang+'.json').then(r=>r.json())));
let saved;
try { saved=localStorage.getItem('lang'); } catch {}
const message=key=>(arabic?ar:en)[key];
let arabic = saved!=='en', user = null, page = 'discover', revision = 0;
const captions=new Map();
function say(en,ar) {
  const pair=[en,ar];
  captions.set(en,pair);
  captions.set(ar,pair);
  return pair[Number(arabic)];
}
const views = {discover:['Discover papers','اكتشف الأبحاث'], library:['Article library','مكتبة المقالات'], glossary:['Arabic glossary','قاموس عربي'], login:['Sign in','تسجيل الدخول'], register:['Create account','إنشاء حساب']};
const title = key => say(...views[key]);
function element(tag, text) {
  const node = document.createElement(tag);
  if(['p','h2','dt','dd','pre'].includes(tag)) node.dir='auto';
  if (text !== undefined) node.textContent = text;
  return node;
}
function button(label, action) {
  const node = element('button', label);
  node.type = 'button';
  node.onclick = () => run(node, action);
  return node;
}
async function run(control, action) {
  const active = revision;
  control.disabled = true;
  byId('status').textContent = '';
  try { await action(); } catch (error) {
    if (active === revision) byId('status').textContent = message(error.key || 'failed');
    if (user && !api.signedIn()) { user = null; navigate('login'); }
  } finally { control.disabled = false; }
}
function form(fields, caption, submit) {
  const box = element('form');
  for (const [name, label, type, limit, value = ''] of fields) {
    const wrapper = element('label',label), input = element(type === 'area' ? 'textarea' : 'input');
    if (type !== 'area') input.type = type;
    input.dir=['email','tel','password'].includes(type)?'ltr':'auto'; input.name = name; input.required = true; input.maxLength = limit; input.value = value;
    if (/password/.test(name) && page === 'register') input.minLength = 12;
    wrapper.append(input); box.append(wrapper);
  }
  const go = element('button',caption); go.type = 'submit'; box.append(go);
  box.onsubmit = event => {event.preventDefault(); run(go, () => submit(Object.fromEntries(new FormData(box))));};
  return box;
}
function navigation(next) {
  document.documentElement.lang = arabic ? 'ar' : 'en';
  document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  const view = byId('view'), nav = byId('nav');
  nav.replaceChildren(); nav.setAttribute('aria-label',message('navigation')); document.querySelector('.eyebrow').textContent='Easy Research · '+message('workspace'); byId('status').textContent = ''; byId('heading').textContent = title(next);
  for (const key of ['discover','library','glossary',...(user ? [] : ['login','register'])]) nav.append(button(title(key),()=>navigate(key)));
  if (user) nav.append(button(say('Sign out','خروج'),async()=>{await api.logout();user=null;navigate('discover');}));
  nav.append(button(arabic?'English':'العربية',()=>{arabic=!arabic;try{localStorage.setItem('lang',arabic?'ar':'en')}catch{}
    navigation(page);
    // Keep draft inputs and results intact when changing language.
    for(const el of view.querySelectorAll('button,label,section')) {
      const text=el.firstChild;
      if(text?.nodeType===Node.TEXT_NODE && captions.has(text.data))
        text.data=captions.get(text.data)[Number(arabic)];
    }
  }));
}
function navigate(next) {
  revision++; page = next;
  navigation(next);
  const view = byId('view');
  view.replaceChildren();
  const output = element('section');
  if (next === 'discover') view.append(form([['query',say('Paper title or topic','العنوان أو الموضوع'),'search',200]],say('Search CORE','بحث'),async fields=>{
    const records = await api.search(fields.query);
    output.replaceChildren(...records.map(record=>card(record,false,output)));
    if (!records.length) output.textContent=say('No papers found.','لا توجد نتائج.');
  }));
  if (next === 'library') {
    async function list(number) {
      const result = await api.list(number);
      output.replaceChildren(...result.data.map(record=>card(record,true,output)));
      if (!result.data.length) output.textContent=say('The library is empty.','المكتبة فارغة.');
      if (number>1) output.append(button(say('Previous','السابق'),()=>list(number-1)));
      if (number<result.last_page) output.append(button(say('Next','التالي'),()=>list(number+1)));
    }
    if(user) view.append(button(say('New public article','مقال عام جديد'),()=>editor(output)));
    list(1).catch(error=>output.textContent=message(error.key || 'failed'));
  }
  if (next === 'glossary') {
    if (!user) view.append(button(title('login'),()=>navigate('login')));
    else view.append(form([['article',say('Article text','نص المقال'),'area',50000]],say('Build glossary','إنشاء قاموس'),async fields=>{
      const result = await api.translate(fields.article);
      const terms = element('dl');
      for (const item of result.terms) terms.append(element('dt',item.word),element('dd',item.translation));
      output.replaceChildren(element('p',result.article),terms);
    }));
  }
  if (next === 'login' || next === 'register') {
    const fields = next==='register' ? [['firstname',say('First name','الاسم الأول'),'text',100],['lastname',say('Last name','اسم العائلة'),'text',100],['phone',say('Phone','الهاتف'),'tel',30]] : [];
    fields.push(['email',say('Email','البريد الإلكتروني'),'email',255],['password',say('Password','كلمة المرور'),'password',72]);
    if(next==='register') fields.push(['password_confirmation',say('Confirm password','تأكيد كلمة المرور'),'password',72]);
    view.append(form(fields,title(next),async data=>{user=await api[next](data);navigate('library');}));
  }
  view.append(output);
}
function editor(output, record = null) {
  output.replaceChildren(form([['title',say('Title','العنوان'),'text',255,record?.title],['fullText',say('Public article text','نص المقال العام'),'area',1000000,record?.fullText]],say('Save publicly','حفظ علني'),async fields=>{
    if(record) await api.update(record.id,fields); else await api.create(fields);
    navigate('library');
  }));
}
function card(record, local, output) {
  const box=element('article');
  box.append(element('h2',record.title),element('small',(record.authors || []).map(author=>typeof author==='string'?author:author?.name).filter(Boolean).join(', ')),element('p',record.description || ''));
  if(local) box.append(button(say('Read article','قراءة المقال'),async()=>{
    const full=await api.show(record.id);
    output.replaceChildren(element('h2',full.title),element('p',full.fullText || full.description));
    if(user && user.id===full.user_id) output.append(button(say('Edit','تعديل'),()=>editor(output,full)),button(say('Delete','حذف'),async()=>{
      if(confirm(say('Delete this article?','حذف هذا المقال؟'))) {await api.remove(full.id);navigate('library');}
    }));
  }));
  return box;
}
navigate('discover');
