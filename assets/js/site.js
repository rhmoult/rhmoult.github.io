async function include(selector, url){
  const el = document.querySelector(selector);
  if(!el) return;
  try{
    const res = await fetch(url, {cache:"no-store"});
    el.innerHTML = await res.text();
    const y = el.querySelector('#y');
    if (y) y.textContent = new Date().getFullYear();
    // mark current nav link
    const here = location.pathname.replace(/\/+$/,'').replace(/\/index\.html$/,'') || '/';
    el.querySelectorAll('nav a').forEach(a=>{
      const href = new URL(a.href);
      const p = href.pathname.replace(/\/+$/,'').replace(/\/index\.html$/,'') || '/';
      if (p === here) a.setAttribute('aria-current','page');
    });
  }catch(e){ console.error('include failed', url, e); }
}
document.addEventListener('DOMContentLoaded', ()=>{
  // Absolute paths so pages in subfolders (e.g. /writing/) load the partials too.
  include('header','/partials/header.html');
  include('footer','/partials/footer.html');
});
