const preloader=document.querySelector('.preloader');
window.addEventListener('load',()=>setTimeout(()=>preloader?.classList.add('hide'),300));
setTimeout(()=>preloader?.classList.add('hide'),2200);

const menuButton=document.querySelector('.menu-button');
const navigation=document.querySelector('.navigation');
menuButton?.addEventListener('click',()=>{
  const isOpen=navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(isOpen));
});
navigation?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const heroVideo=document.querySelector('.hero-video');
if(heroVideo){
  heroVideo.muted=true;
  const playPromise=heroVideo.play();
  if(playPromise?.catch) playPromise.catch(()=>{});
}
