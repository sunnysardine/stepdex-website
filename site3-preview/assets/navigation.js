(()=>{
const nav=document.getElementById('links'), menu=document.querySelector('.sd-toggle'), groups=[...nav.querySelectorAll('details')];
function closeGroups(except){for(const g of groups)if(g!==except)g.open=false}
function show(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));if(!open)closeGroups()}
menu.onclick=()=>show(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))show(false);else if(e.target.closest('summary'))closeGroups(e.target.closest('details'))};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const g=groups.find(d=>d.open);if(g){g.open=false;g.querySelector('summary').focus()}else if(nav.classList.contains('open')){show(false);menu.focus()}});
for(const event of ['click','focusin'])document.addEventListener(event,e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))show(false);else if(event==='focusin')closeGroups(e.target.closest('details'))});
matchMedia('(max-width:900px)').addEventListener('change',()=>show(false));
})();