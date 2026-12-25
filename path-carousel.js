(() => {
  const deck=document.getElementById('path-deck');
  if(!deck)return;
  const cards=[...deck.querySelectorAll('.path-card')];
  const dots=[...document.querySelectorAll('[data-path-index]')];
  const previous=document.getElementById('path-previous');
  const next=document.getElementById('path-next');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let index=2, frame=0, initialized=false, pointer=null, suppressClick=false, wheelTotal=0, wheelTime=0, wheelLock=0;
  function centerDistance(card){const r=card.getBoundingClientRect(),v=deck.getBoundingClientRect();return r.left+r.width/2-v.left-v.width/2;}
  function paint(){
    frame=0;
    const width=cards[0].offsetWidth+parseFloat(getComputedStyle(deck).columnGap||0);
    let nearest=0, shortest=Infinity;
    for(let i=0;i<cards.length;i++){
      const distance=centerDistance(cards[i]);
      const progress=Math.min(2.5,Math.abs(distance)/width);
      if(Math.abs(distance)<shortest){shortest=Math.abs(distance);nearest=i;}
      cards[i].style.setProperty('--path-scale',String(Math.max(.71,1-progress*.15)));
      cards[i].style.setProperty('--path-opacity',String(Math.max(.22,1-progress*.32)));
      cards[i].style.setProperty('--path-blur',Math.min(2.2,progress*.85)+'px');
      cards[i].style.setProperty('--path-rotate',Math.max(-9,Math.min(9,distance/width*5))+'deg');
    }
    index=nearest;
    cards.forEach((card,i)=>{card.classList.toggle('is-active',i===index);card.setAttribute('aria-hidden',String(i!==index));card.querySelector('a').tabIndex=i===index?0:-1;});
    dots.forEach((dot,i)=>{dot.setAttribute('aria-pressed',String(i===index));});
    previous.disabled=index===0;next.disabled=index===cards.length-1;
    const announcement=document.getElementById('path-announcement');
    const text=cards[index].getAttribute('aria-label')+', מסלול '+(index+1)+' מתוך '+cards.length;
    if(announcement.textContent!==text)announcement.textContent=text;
  }
  function select(target,smooth=true){
    clearTimeout(resizeTimer);
    const card=cards[Math.max(0,Math.min(cards.length-1,target))];
    if(!card)return;
    deck.scrollBy({left:centerDistance(card),behavior:smooth&&!reduced.matches?'smooth':'instant'});
    if(!smooth)paint();
  }
  deck.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(paint);},{passive:true});
  previous.addEventListener('click',()=>select(index-1));
  next.addEventListener('click',()=>select(index+1));
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>select(i)));
  deck.addEventListener('keydown',event=>{
    if(event.target!==deck)return;
    const target=event.key==='ArrowLeft'?index+1:event.key==='ArrowRight'?index-1:event.key==='Home'?0:event.key==='End'?cards.length-1:null;
    if(target!==null){event.preventDefault();select(target);}
  });
  deck.addEventListener('wheel',event=>{
    // Let trackpads scroll horizontally natively; a mouse wheel moves one card.
    if(Math.abs(event.deltaX)>Math.abs(event.deltaY)||event.ctrlKey)return;
    const direction=Math.sign(event.deltaY);
    if(!direction || (direction<0&&index===0)||(direction>0&&index===cards.length-1))return;
    event.preventDefault();
    const now=performance.now();if(now<wheelLock)return;
    if(now-wheelTime>180)wheelTotal=0;wheelTime=now;
    wheelTotal+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?deck.clientHeight:1);
    if(Math.abs(wheelTotal)>35){select(index+Math.sign(wheelTotal));wheelTotal=0;wheelLock=now+460;}
  },{passive:false});
  deck.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch'||event.button!==0)return;
    pointer={id:event.pointerId,x:event.clientX,left:deck.scrollLeft,dragging:false};
  });
  deck.addEventListener('pointermove',event=>{
    if(!pointer||event.pointerId!==pointer.id)return;
    const distance=event.clientX-pointer.x;
    if(!pointer.dragging&&Math.abs(distance)<7)return;
    if(!pointer.dragging){pointer.dragging=true;deck.classList.add('is-dragging');deck.setPointerCapture(event.pointerId);}
    event.preventDefault();deck.scrollLeft=pointer.left-distance;
  });
  function endDrag(event){
    if(!pointer||event.pointerId!==pointer.id)return;
    const dragged=pointer.dragging;pointer=null;
    if(deck.hasPointerCapture(event.pointerId))deck.releasePointerCapture(event.pointerId);
    deck.classList.remove('is-dragging');
    if(dragged){suppressClick=true;paint();select(index);setTimeout(()=>suppressClick=false,0);}
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])deck.addEventListener(type,endDrag);
  window.addEventListener('pointerup',endDrag);
  deck.addEventListener('click',event=>{
    if(suppressClick){event.preventDefault();return;}
    const card=event.target.closest('.path-card');if(!card)return;
    const selected=cards.indexOf(card);
    if(selected!==index){event.preventDefault();select(selected);}
  });
  let resizeTimer;
  new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>select(initialized?index:2,false),60);}).observe(deck);
  // Start on Rambam even if the browser restored a previous deck scroll offset.
  select(2,false);
  requestAnimationFrame(()=>{select(2,false);initialized=true;});
})();
