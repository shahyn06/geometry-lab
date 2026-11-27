/* Geometry Lab shell: workspace (lab topic) switching.
   Topic modules register themselves here as Saeed's content arrives. */
const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];

function setWorkspace(which){
  $$('[data-workspace]').forEach(b=>{
    const on=b.dataset.workspace===which;
    b.setAttribute('aria-selected',String(on));
    b.tabIndex=on?0:-1;
    const panel=document.getElementById(b.getAttribute('aria-controls'));
    if(panel)panel.hidden=!on;
  });
}

$$('[data-workspace]').forEach(b=>b.addEventListener('click',()=>setWorkspace(b.dataset.workspace)));

$('.lab-switch')?.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const tabs=$$('[data-workspace]');
  const current=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true');
  const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(current+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;
  setWorkspace(tabs[next].dataset.workspace);
  tabs[next].focus();
});
