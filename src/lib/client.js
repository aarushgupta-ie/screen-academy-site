import {state,esc,formExtras,formTypeOptions,filterFellows,filterMembers,filterFilm,filterMasterclasses,searchAll,closeLayers,modalConfirm,hcGo,hcStep,hcPause,hcBoot} from './site.js';
Object.assign(window,{hcGo,hcStep,hcPause});
document.addEventListener('click',e=>{const open=e.target.closest('[data-search-open]');if(open){document.getElementById('search-layer')?.classList.add('open');document.getElementById('search-input')?.focus();return;}if(e.target.closest('[data-search-close]')){closeLayers();return;}if(e.target.closest('[data-dialog-close]')){closeLayers();return;}if(e.target.closest('[data-mobile-toggle]')){const nav=document.getElementById('mobile-nav');const v=nav.classList.toggle('open');e.target.closest('button').setAttribute('aria-expanded',String(v));return;}const fb=e.target.closest('[data-film-city]');if(fb){state.filmCity=fb.dataset.filmCity;filterFilm();return;}if(e.target.matches('#search-layer')||e.target.matches('#dialog-layer')){closeLayers();return;}if(e.target.closest('.mobile-nav a')){closeLayers();}});
document.addEventListener('input',e=>{if(e.target.id==='fellow-search'){state.fellowQ=e.target.value;filterFellows();}if(e.target.id==='member-search'){state.memberQ=e.target.value;filterMembers();}if(e.target.id==='search-input'){searchAll(e.target.value);}});
document.addEventListener('change',e=>{const v=e.target.value;switch(e.target.id){case 'fellow-year':state.fellowYear=v;filterFellows();break;case 'fellow-institute':state.fellowInstitute=v;filterFellows();break;case 'fellow-discipline':state.fellowDiscipline=v;filterFellows();break;case 'member-craft':state.memberCraft=v;filterMembers();break;case 'session-craft':state.sessionCraft=v;filterMasterclasses();break;case 'enquiry-type':state.formType=v;document.getElementById('conditional-fields').innerHTML=`<div class="form-grid">${formExtras(v)}</div>`;break;}});
const FORM_ENDPOINT=import.meta.env.PUBLIC_FORM_ENDPOINT||'';
const formStart=Date.now();
function formStatus(form,msg){const box=form.querySelector('#form-status');if(!box)return;box.hidden=!msg;box.innerHTML=msg||'';}
document.addEventListener('submit',async e=>{const form=e.target;if(!form.matches('[data-enquiry-form]'))return;e.preventDefault();
formStatus(form,'');
if(!form.checkValidity()){form.classList.add('was-validated');const bad=form.querySelector(':invalid');bad?.focus();formStatus(form,'Please complete the highlighted fields.');return;}
const btn=form.querySelector('[data-submit]');const label=btn.textContent;btn.disabled=true;btn.textContent='Sending…';form.setAttribute('aria-busy','true');
const fd=new FormData(form);fd.set('elapsed',String(Date.now()-formStart));let from='';try{from=document.referrer?new URL(document.referrer).pathname:'';}catch(_){}fd.set('page',from||'(direct)');
const fail=(m)=>{btn.disabled=false;btn.textContent=label;form.removeAttribute('aria-busy');formStatus(form,m);};
if(!FORM_ENDPOINT){console.error('PUBLIC_FORM_ENDPOINT is not set – see SETUP-FORMS.md');fail('Sorry, the enquiry form isn’t connected yet. Please try again later.');return;}
try{const res=await fetch(FORM_ENDPOINT,{method:'POST',body:new URLSearchParams(fd)});const out=await res.json().catch(()=>({ok:false}));
if(!out.ok){fail(out.error==='too_fast'?'That was quick! Please check your details and press Send again.':'Sorry, something went wrong sending your enquiry. Please check your details and try again.');return;}}
catch(_){fail('We couldn’t reach our server. Please check your internet connection and try again.');return;}
try{sessionStorage.setItem('sa-enquiry',JSON.stringify({name:String(fd.get('name')||'').trim(),type:String(fd.get('enquiryType')||'General enquiry')}));}catch(_){}
location.href='/thank-you';});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLayers();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('search-layer')?.classList.add('open');document.getElementById('search-input')?.focus();}});
function preselectEnquiry(){const sel=document.getElementById('enquiry-type');if(!sel)return;const t=new URLSearchParams(location.search).get('type');if(t&&formTypeOptions.includes(t)){sel.value=t;state.formType=t;document.getElementById('conditional-fields').innerHTML=`<div class="form-grid">${formExtras(t)}</div>`;}}
function personaliseThanks(){const t=document.getElementById('ty-title');if(!t)return;let d=null;try{d=JSON.parse(sessionStorage.getItem('sa-enquiry')||'null');}catch(_){}if(!d)return;const first=(d.name||'').split(' ')[0];if(first)t.textContent=`Thank you, ${first}.`;document.getElementById('ty-copy').textContent=`Your ${d.type.toLowerCase()} has been received. The right Academy team will reply by email, usually within 5 working days.`;}
function boot(){hcBoot();preselectEnquiry();personaliseThanks();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
