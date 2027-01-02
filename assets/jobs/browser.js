(() => {
 const {jobs,countries}=window.ZRA_JOBS;
 const flags=Object.fromEntries(countries.map(c=>[c.name,c.flag]));
 const $=id=>document.getElementById(id);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const wa=j=>'https://wa.me/256706037712?text='+encodeURIComponent(`Hello ZRA Tour & Travel, I am interested in the ${j.title} role in ${j.country}. Job reference: ${j.id}. Please confirm the current employer offer, salary, hours, accommodation, eligibility and full costs.\n\nMy nationality:\nCurrent country:\nRelevant experience:\nI can send my CV.`);
 let active=new URLSearchParams(location.search).get('country')||'All countries';
 if(!countries.some(c=>c.name===active))active='All countries';
 let lastTrigger;
 $('country-filters').innerHTML=['All countries',...countries.map(c=>c.name)].map(c=>`<button class="z-filter" type="button" data-country="${esc(c)}" aria-pressed="${c===active}">${flags[c]||'🌍'} ${esc(c)}</button>`).join('');
 $('sector').innerHTML='<option value="">All job types</option>'+[...new Set(jobs.map(j=>j.sector))].sort().map(s=>`<option>${esc(s)}</option>`).join('');
 $('role-count').textContent=jobs.length;
 function render(){
  if(['Germany','Romania','Denmark'].includes(active)){
   $('results').textContent=active+' · Eligibility enquiries only';
   $('job-grid').innerHTML=`<div class="z-empty"><h2>${esc(active)}: eligibility enquiry only</h2><p>${active==='Denmark'?'Employer offer and permit route pending. No confirmed vacancy or salary. No deposit requested.':'Current employer offers, salaries and contract terms are pending confirmation. No payment is requested for an eligibility enquiry.'}</p><a class="z-button" href="/programmes/#${active.toLowerCase()}">View eligibility information ↗</a></div>`;
   document.querySelectorAll('[data-country]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.country===active)));
   return;
  }
  const q=$('search').value.trim().toLowerCase(),sector=$('sector').value;
  const shown=jobs.filter(j=>(active==='All countries'||j.country===active)&&(!sector||j.sector===sector)&&(!q||`${j.title} ${j.country} ${j.sector} ${j.duties}`.toLowerCase().includes(q)));
  $('results').textContent=`${shown.length} ${shown.length===1?'role':'roles'}${active==='All countries'?' across '+countries.length+' countries':' in '+active}`;
  $('job-grid').innerHTML=shown.length?shown.map(j=>j.country==='Denmark'?`<article class="z-jobcard"><img class="z-jobphoto" src="/assets/jobs/${j.image}.webp" alt="Illustrative cleaning workplace" loading="lazy" width="900" height="600"><div class="z-jobbody"><div class="z-cardcountry">🇩🇰 Denmark</div><h2>${esc(j.title)} · enquiry only</h2><p class="z-pay">Employer offer and permit route pending</p><p class="z-desc">No confirmed vacancy. No deposit requested.</p><span class="z-sector">Eligibility enquiry</span><div class="z-cardactions"><a class="z-button" href="/programmes/#denmark">View eligibility information ↗</a></div></div></article>`:`<article class="z-jobcard"><img class="z-jobphoto" src="/assets/jobs/${j.image}.webp" alt="${esc(j.sector)} work illustrated by workers in ZRA uniform" loading="lazy" width="900" height="600"><div class="z-jobbody"><div class="z-cardcountry">${flags[j.country]} ${esc(j.country)}${j.location?' · '+esc(j.location):''}</div><h2>${esc(j.title)}</h2><p class="z-pay">${esc(j.pay)}</p><p class="z-desc">${esc(j.duties)}</p><span class="z-sector">${esc(j.sector)}</span><div class="z-cardactions"><button class="z-button outline" type="button" data-details="${j.id}" aria-label="View details for ${esc(j.title)} in ${esc(j.country)}">View job details</button><a class="z-button" href="${esc(wa(j))}" target="_blank" rel="noopener">I want this job ↗</a></div></div></article>`).join(''):'<div class="z-empty"><h2>No roles match these filters</h2><p>Try another job title or country, or clear the filters below.</p><button class="z-button outline" type="button" data-reset>Show all roles</button></div>';
  document.querySelectorAll('[data-country]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.country===active)));
 }
 function reset(){active='All countries';$('search').value='';$('sector').value='';history.replaceState(null,'','/jobs/');render();}
 $('country-filters').addEventListener('click',e=>{const b=e.target.closest('[data-country]');if(!b)return;active=b.dataset.country;history.replaceState(null,'',active==='All countries'?'/jobs/':'/jobs/?country='+encodeURIComponent(active));render();});
 $('search').addEventListener('input',render);$('sector').addEventListener('change',render);$('reset').addEventListener('click',reset);
 $('job-grid').addEventListener('click',e=>{if(e.target.closest('[data-reset]'))return reset();const b=e.target.closest('[data-details]');if(!b)return;const j=jobs.find(j=>j.id===b.dataset.details);lastTrigger=b;
  $('detail-image').src='/assets/jobs/'+j.image+'.webp';$('detail-image').alt=j.sector+' workplace illustration';$('detail-country').textContent=flags[j.country]+' '+j.country+(j.location?' · '+j.location:'');$('detail-title').textContent=j.title;
  const sections=[['Quoted pay',j.pay+(j.payNote?' — '+j.payNote:'')],['Duties',j.duties],['Requirements',j.requirements],['Working hours',j.hours],['Contract, permit & residence',j.duration],['Accommodation & meals',j.housing],['Documents',j.documents],...(j.timing?[['Processing estimate',j.timing]]:[]),['Package & payment details','Request an individual written quotation and payment schedule after eligibility review. Confirm visa, residence, courier, airfare and living costs separately.']];
  $('detail-grid').innerHTML=sections.map(([h,t])=>`<div class="z-detail${h==='Quoted pay'?' full':''}"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join('');$('detail-apply').href=wa(j);$('job-dialog').showModal();
 });
 $('close-dialog').addEventListener('click',()=>$('job-dialog').close());$('job-dialog').addEventListener('close',()=>lastTrigger?.focus());$('job-dialog').addEventListener('click',e=>{if(e.target===$('job-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
 render();
})();
