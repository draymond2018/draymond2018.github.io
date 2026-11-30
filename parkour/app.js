'use strict';
const menuButton=document.querySelector('.menu-toggle');
const mobileMenu=document.querySelector('#mobile-nav');
function closeMenu(){if(!menuButton||!mobileMenu)return;mobileMenu.hidden=true;menuButton.setAttribute('aria-expanded','false');}
menuButton?.addEventListener('click',()=>{const opened=menuButton.getAttribute('aria-expanded')==='true';mobileMenu.hidden=opened;menuButton.setAttribute('aria-expanded',String(!opened));});
mobileMenu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton?.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});
window.matchMedia('(min-width:951px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
const tabs=[...document.querySelectorAll('[role="tab"]')];
function selectTab(tab,focus=false){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;});if(focus)tab.focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectTab(tabs[next],true);});});
const box=document.querySelector('#lightbox');let trigger;
document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{if(!box)return;trigger=button;const img=box.querySelector('img');img.src=button.dataset.zoom;img.alt=button.dataset.caption;document.querySelector('#lightbox-caption').textContent=button.dataset.caption;box.showModal();document.documentElement.classList.add('no-scroll');}));
document.querySelector('#lightbox-close')?.addEventListener('click',()=>box.close());
box?.addEventListener('click',e=>{const r=box.getBoundingClientRect();if(e.target===box&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))box.close();});
box?.addEventListener('close',()=>{document.documentElement.classList.remove('no-scroll');trigger?.focus({preventScroll:true});});

