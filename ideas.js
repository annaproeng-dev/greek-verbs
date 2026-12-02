'use strict';
const form=document.getElementById('ideaForm');
const statusNode=document.getElementById('formStatus');
let category='idea';
const copy={idea:['Что добавим в тренажёр?','Как это поможет тебе заниматься?','Отправить идею →'],bug:['Что пошло не так?','Что ты делал(а), что ожидал(а) и что произошло? Укажи устройство и браузер.','Сообщить об ошибке →'],wish:['Что хочется улучшить?','Расскажи, как сделать занятия удобнее для тебя.','Отправить пожелание →']};
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{
  category=button.dataset.category;
  document.querySelectorAll('[data-category]').forEach(item=>{item.classList.toggle('selected',item===button);item.setAttribute('aria-pressed',String(item===button));});
  document.getElementById('formHeading').textContent=copy[category][0];
  document.getElementById('titleLabel').textContent=category==='bug'?'Коротко о проблеме':category==='wish'?'Коротко о пожелании':'Коротко об идее';
  form.elements.title.placeholder=category==='bug'?'Например, не воспроизводится звук':category==='wish'?'Например, удобнее выбирать тему':'Например, больше упражнений на аорист';
  form.elements.message.placeholder=category==='bug'?'Опиши шаги, чтобы я могла повторить ошибку.':category==='wish'?'Что сделало бы занятия комфортнее?':'Расскажи, что хочется сделать и как ты представляешь эту возможность.';
  document.getElementById('detailLabel').textContent=copy[category][1];
  form.querySelector('[type=submit]').textContent=copy[category][2];
}));
form.addEventListener('submit',async event=>{
  event.preventDefault();if(!form.reportValidity())return;
  const submit=form.querySelector('[type=submit]');submit.disabled=true;statusNode.textContent='';
  try{
    const payload=Object.fromEntries(new FormData(form));payload.category=category;
    const response=await fetch('/api/ideas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(!response.ok)throw new Error(response.status===429?'Слишком много сообщений. Попробуй отправить позже.':'Не удалось отправить. Текст остался в форме — попробуй ещё раз.');
    form.hidden=true;const success=document.getElementById('success');success.hidden=false;success.focus();form.reset();
  }catch(error){statusNode.textContent=error.message==='Failed to fetch'?'Нет связи с сервером. Текст остался в форме — попробуй ещё раз.':error.message;}
  finally{submit.disabled=false;}
});
document.getElementById('again').addEventListener('click',()=>{document.getElementById('success').hidden=true;form.hidden=false;document.getElementById('ideaTitle').focus();});
async function loadInbox(){
  try{
    const account=await fetch('/api/auth').then(r=>r.json());if(account.user?.role!=='owner')return;
    const response=await fetch('/api/ideas');if(!response.ok)return;const data=await response.json();
    document.getElementById('inbox').hidden=false;const list=document.getElementById('ideaList');
    if(!data.ideas.length)list.textContent='Пока нет сообщений.';
    for(const item of data.ideas){const article=document.createElement('article');for(const [tag,text] of [['small',new Date(item.createdAt*1000).toLocaleString('ru-RU')+' · '+({idea:'Идея',bug:'Ошибка',wish:'Пожелание'}[item.category])],['h3',item.title],['p',item.message],['p',item.contact]]){const el=document.createElement(tag);el.textContent=text;article.append(el);}list.append(article);}
  }catch(_){}
}
loadInbox();
