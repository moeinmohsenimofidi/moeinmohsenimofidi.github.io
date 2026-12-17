const el=s=>document.querySelector(s)
el('.brand').textContent='M. Mohsenimofidi'
el('#bio').innerHTML='I study how developers configure coding agents and what happens when the instructions they write fall out of date.'
el('#group').innerHTML='<a href="https://se-uhd.de/">Software Engineering Group</a> · Heidelberg University'
el('.pf-main').prepend(el('#role'))
el('.pf-side').append(el('#contact'))
el('.pf-main').append(el('.pf-btns'))
el('.pf-btns').innerHTML='<a href="#publications">Publications ↓</a> <a href="#theses">Thesis opportunities ↓</a>'
el('.colophon').before(el('#contact'),el('.logos'))
el('.topnav-in').insertAdjacentHTML('beforeend','<button id="theme" aria-label="Toggle dark mode">☾</button>')
el('#theme').onclick=e=>e.target.textContent=document.body.classList.toggle('dark')?'☀':'☾'
const topics=[
['Agent configuration','How do developers configure coding agents?','AgentTorrent','Explore the instructions, skills and settings that developers commit to GitHub repositories.','https://se-uhd.de/agenttorrent/','Explore dataset','AGENTS.md','settings.json','SKILL.md'],
['Agent planning','How do agents plan a coding task?','Agent plans in open source','Our ESEM study examines the plans that coding agents leave in open-source repositories.','https://doi.org/10.4230/LIPIcs.ESEM.2026.54','Read paper','issue','plan.md','commit'],
['Context drift','When do instructions become outdated?','Context drift','A project switches test runners, but AGENTS.md still names the old command. I study how to detect mismatches like this.','#theses','For students','AGENTS.md','test script','mismatch']]
el('#research h2').insertAdjacentHTML('afterend','<button id="motion">Ⅱ Pause background</button>')
el('#motion').onclick=e=>{window.paused=!window.paused;e.target.textContent=window.paused?'▷ Resume background':'Ⅱ Pause background'}
el('#map').innerHTML='<div class="tree">'+topics.map((t,i)=>'<button>'+t[0]+'</button>').join('')+'</div><div id="detail" aria-live="polite"></div>'
const nodes=[...document.querySelectorAll('.tree button')]
nodes.forEach((b,i)=>b.onclick=()=>{
 nodes.forEach(n=>n.setAttribute('aria-pressed',n===b))
 const [name,q,title,desc,url,label,...files]=topics[i]
 el('#detail').innerHTML='<div class="files">'+files.join(' · ')+'</div><h4>'+q+'</h4><p><strong>'+title+'</strong> — '+desc+'</p><a href="'+url+'">'+label+' ↗</a>'
})
nodes[0].click()
el('#publications h2').insertAdjacentHTML('afterend','<div class="filters"><select aria-label="Filter papers"><option>All publications</option><option>Agent planning</option><option>Configuration and context</option><option>Trust</option></select> <button>Compact view</button></div>')
el('.filters select').onchange=e=>{
 const re=[/./,/plans/i,/configur|context|agents.md|agenttorrent/i,/trust/i][e.target.selectedIndex]
 document.querySelectorAll('.pub').forEach(p=>p.hidden=!re.test(p.querySelector('.title').textContent))
 document.querySelectorAll('#publications > h3').forEach(h=>{let p=h.nextElementSibling;if(!p?.matches('.pub'))return;while(p?.matches('.pub')&&p.hidden)p=p.nextElementSibling;h.hidden=!p?.matches('.pub')})
}
el('.filters button').onclick=e=>e.target.textContent=el('#publications').classList.toggle('compact')?'Detailed view':'Compact view'
el('#theses').insertAdjacentHTML('beforeend','<details><summary>Where can I find current courses?</summary><a href="#teaching">Browse teaching by semester</a></details><details><summary>How do I apply for a thesis?</summary>Follow the <a href="'+SITE.theses.guidelines+'">group guidelines</a> for the required documents and application contact.</details>')
