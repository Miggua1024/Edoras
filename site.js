'use strict';
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
const en={home:"Home",film:"Film",atlas:"Atlas",craft:"Making of",watch:"Watch film",enter:"Explore",dawn:"Dawn",day:"Daylight",dusk:"Dusk",roll:"I　·　THE FILM",movie:"The Wind Over the Mark",filmnote:"Play film　·　01:01",valley:"First light",gate:"South Gate",hall:"The Golden Hall",night:"Hearths at dusk",ii:"II　·　THE ATLAS",chart:"A map of Edoras",chartcopy:"White flowers line the road. Horses graze below the walls. Pass through the South Gate and follow the woodsmoke uphill. At the last bend, look up for the golden horses on the roof of Meduseld.",openmap:"Open the living map",cairn:"Barrows",south:"Gate",market:"Market",palace:"Meduseld",iii:"III　·　BEHIND THE SCENES",making:"Building Edoras",blueprint:"View the site plan",tools:"Modelling & rendering",shots:"Shots",frames:"Frames",master:"Master resolution",fan:"An independent, unofficial fan project inspired by Middle-earth.",ack:"Credits & sources",top:"Back to the hill ↑",direct:"Open the film directly",back:"Return",creators:"A film by Miggua1024, made with Blender, Codex and Sound. The illustrated map and cover were made with the help of AI. Inspired by J. R. R. Tolkien’s Rohan and the depiction of Edoras in The Lord of the Rings films.",edition:"This web edition runs at 1600 × 670, 24 fps, in stereo. The hall, settlement, river and hills have been adapted for the film."};
const essays=[
 [489,["孤丘上的王城","A city on a hill"],["山丘的轮廓取自新西兰的星期日山。我们用激光测高数据搭起山体，再为房屋削出缓坡。总景里，从南门到王座约有 366 米。沿着这条路走，金殿一次次隐入屋脊，直到最后十六级石阶前才现出全貌。","The contours began with a lidar survey of Mount Sunday, New Zealand. We cut terraces for the houses. On the 366-metre walk from the gate to the throne, the hall keeps slipping behind rooftops. It comes fully into view at the last sixteen steps."]],
 [1040,["马眼之间的一剪","A cut between two horses"],["屋脊上的双马，在殿里又出现了一次。第 43 秒左右，留意酒角上的金马。切到王座扶手时，木马的眼睛落在画面里的同一个位置。两件相隔数米的器物，靠这一剪连在了一起。","The horses on the gable appear again inside the hall. Around the forty-third second, watch the eye of the gold horse on the drinking horn. The cut brings a carved horse into view on the arm of the throne. Its eye lands in the same spot."]],
 [916,["门闩响过之后","Beyond the door"],["听一听第 35 秒。门闩先响，厚重的木门随后向内打开。越过门槛，山风退远，火塘的噼啪声浮到近处。剪辑时，配乐、环境、火声和动作声分别放在四条轨道上。","Listen around the thirty-fifth second. The latch sounds before the doors swing in. As the camera crosses the threshold, the mountain wind recedes and the hearth comes into earshot. Music, ambience, fire and Foley were mixed on four separate tracks."]]
];
const lang=$('lang'), place=$('world'), reel=$('cinema'), player=$('movie'), still=document.querySelector('#landscape img'), loop=document.querySelector('#landscape video'), motion=$('motion'), thumbs=all('.shifts button'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let english=new URL(location.href).searchParams.get('lang')==='en',index=0,leaf=0,paused=reduced.matches||!!navigator.connection?.saveData,inView=true;
const words=all('[data-t]').map(el=>[el,el.textContent]);
const labels=thumbs.map(b=>b.querySelector('span')),sets=['dawn','day','dusk'];
function translate(){
 document.documentElement.lang=english?'en':'zh-CN';
 document.title=english?'EDORAS · The Wind Over the Mark | Miggua1024':'EDORAS · 长风过洛汗 | Miggua1024';
 lang.setAttribute('aria-label',english?'切换为中文':'English');
 for(const [el,text] of words)el.textContent=english?en[el.dataset.t]:text;
 all('.close').forEach(el=>el.setAttribute('aria-label',english?'Close':'关闭'));
 $('last').setAttribute('aria-label',english?'Previous story':'上一篇');
 $('next').setAttribute('aria-label',english?'Next story':'下一篇');
 document.querySelector('.scroll').setAttribute('aria-label',english?'Scroll down':'向下浏览');
 $('shotName').textContent=labels[index].textContent;
 story(leaf);syncMotion()
}
lang.onclick=()=>{
 english=!english;translate();
 const u=new URL(location.href);if(english)u.searchParams.set('lang','en');else u.searchParams.delete('lang');
 try{history.replaceState(null,'',u)}catch{}
};
function story(i){
 leaf=(i+essays.length)%essays.length;
 const [img,heading,paragraph]=essays[leaf];
 $('page').textContent='0'+(leaf+1);
 $('subject').textContent=heading[+english];$('prose').textContent=paragraph[+english];
 const plate=document.querySelector('.plates img');
 plate.src='media/'+img+'.webp';plate.alt=heading[+english];
 $('plan').hidden=leaf!==0
}
$('last').onclick=()=>story(leaf-1);$('next').onclick=()=>story(leaf+1);
function syncMotion(){
 motion.setAttribute('aria-label',english?(paused?'Play scene':'Pause scene'):(paused?'播放动态':'暂停动态'));
 motion.querySelector('use').setAttribute('href',paused?'#play':'#pause');
 if(paused||!inView||document.hidden||document.querySelector('dialog[open]')){loop.pause();return}
 const src='media/'+sets[index]+'.mp4';
 if(loop.getAttribute('src')!==src){loop.src=src;loop.muted=true;loop.loop=true}
 loop.play().catch(e=>{if(e.name==='NotAllowedError'){paused=true;syncMotion()}})
}
motion.onclick=()=>{paused=!paused;syncMotion()};
document.addEventListener('visibilitychange',syncMotion);
loop.onplaying=()=>{loop.style.opacity='';loop.classList.add('playing')};
loop.onerror=()=>{loop.style.opacity=0;paused=true;syncMotion()};
thumbs.forEach((btn,i)=>btn.onclick=()=>{
 if(index===i)return;
 index=i;loop.pause();loop.classList.remove('playing');loop.style.opacity=0;
 still.src='media/'+sets[i]+'.webp';
 $('shotName').textContent=labels[i].textContent;$('number').textContent='0'+(i+1);
 thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 if(!reduced.matches)$('landscape').animate([{opacity:.45},{opacity:1}],{duration:750});
 syncMotion()
});
function popup(d){d.showModal();syncMotion()}
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.onclose=()=>{
  if(d===reel)player.pause();
  if(d===place)d.querySelector('iframe').removeAttribute('src');
  syncMotion()
 }
}
all('[data-watch]').forEach(link=>link.onclick=e=>{
 e.preventDefault();popup(reel);$('filmError').hidden=true;
 if(!player.getAttribute('src'))player.src='media/the-wind-over-the-mark.mp4';
 player.currentTime=Number(link.dataset.watch);
 player.play().catch(()=>{if(player.error)$('filmError').hidden=false})
});
player.onerror=()=>{$('filmError').hidden=false};
all('[data-place]').forEach(link=>link.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();const f=place.querySelector('iframe');
 f.src='map.html?place='+link.dataset.place+(english?'&lang=en':'');
 popup(place);
});
addEventListener('message',e=>{if(e.source===place.querySelector('iframe').contentWindow&&e.data==='closeAtlas')place.close()});
$('creditBtn').onclick=()=>popup($('credits'));
const links=all('nav a'), sections=links.map(b=>document.querySelector(b.hash));
function scrollState(){
 document.querySelector('header').classList.toggle('down',scrollY>55);
 const here=sections.reduce((a,el,i)=>el.getBoundingClientRect().top<=innerHeight*.42?i:a,0);
 links.forEach((a,i)=>{a.classList.toggle('active',i===here);if(i===here)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 const visible=$('home').getBoundingClientRect().bottom>0;
 if(visible!==inView){inView=visible;syncMotion()}
}
addEventListener('scroll',scrollState,{passive:true});
scrollState();translate();
