document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu-btn"), nav=document.querySelector(".site-header nav");
menu.addEventListener("click",()=>{
  nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",nav.classList.contains("open"));
});
document.querySelectorAll(".site-header nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
