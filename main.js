"use strict";
const toggle=document.querySelector(".nav-toggle");
const menu=document.querySelector("#nav-links");
function closeMenu(){menu.classList.remove("open");toggle.setAttribute("aria-expanded","false")}
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
menu.addEventListener("click",e=>{if(e.target.closest("a")) closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){closeMenu();toggle.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest(".nav")&&menu.classList.contains("open"))closeMenu()});
const sections=[...document.querySelectorAll(".section[id]")];
const nav=[...menu.querySelectorAll("a[href^='#']")];
let ticking=false;
function setActive(){let active=null;for(const s of sections){if(s.getBoundingClientRect().top<=112)active=s.id}for(const a of nav){const current=a.hash==="#"+active;a.classList.toggle("active",current);if(current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")}ticking=false}
window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(setActive);ticking=true}},{passive:true});window.addEventListener("resize",setActive);setActive();
