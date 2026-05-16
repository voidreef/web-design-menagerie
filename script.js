const $=(q,c=document)=>c.querySelector(q);const $$=(q,c=document)=>[...c.querySelectorAll(q)];
function trail(){document.addEventListener('pointermove',e=>{const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),700)})}
function randomizeCards(){ $$('.card').forEach((card,i)=>{card.style.rotate=((i%2?1:-1)*Math.random()*1.2)+'deg'})}
randomizeCards();
