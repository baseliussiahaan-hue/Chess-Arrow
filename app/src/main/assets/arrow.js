(() => {
const old=document.getElementById('cb-arrow-btn');
if(old)old.remove();

let mode=false,drag=false,moved=false;
let sx=0,sy=0,bx=0,by=0;

const btn=document.createElement('button');
btn.id='cb-arrow-btn';
btn.innerHTML='♟ ARROW: OFF';

Object.assign(btn.style,{
 position:'fixed',
 bottom:'90px',
 right:'16px',
 zIndex:'2147483647',
 padding:'13px 20px',
 border:'1px solid #454b50',
 borderRadius:'14px',
 background:'linear-gradient(145deg,#252a30,#111519)',
 color:'#d7e0e5',
 fontSize:'13px',
 fontWeight:'900',
 letterSpacing:'1.5px',
 fontFamily:'Arial,sans-serif',
 boxShadow:'0 5px 20px #0009',
 touchAction:'none',
 userSelect:'none',
 transition:'all .25s'
});

function update(){
 btn.innerHTML=mode?'➤ ARROW: ON':'♟ ARROW: OFF';
 btn.style.background=mode
 ?'linear-gradient(135deg,#00c78b,#087b64)'
 :'linear-gradient(145deg,#252a30,#111519)';
 btn.style.color=mode?'#ffffff':'#d7e0e5';
 btn.style.borderColor=mode?'#52ffc4':'#454b50';
 btn.style.boxShadow=mode
 ?'0 0 18px #00e5a055,0 4px 15px #0009'
 :'0 5px 20px #0009';
}

btn.addEventListener('touchstart',e=>{
 e.stopPropagation();
 const t=e.touches[0],r=btn.getBoundingClientRect();
 drag=true;moved=false;
 sx=t.clientX;sy=t.clientY;
 bx=r.left;by=r.top;
},{passive:false});

btn.addEventListener('touchmove',e=>{
 if(!drag)return;
 e.preventDefault();e.stopPropagation();
 const t=e.touches[0];
 const dx=t.clientX-sx,dy=t.clientY-sy;
 if(Math.abs(dx)>6||Math.abs(dy)>6)moved=true;
 if(moved){
 btn.style.left=Math.max(5,Math.min(innerWidth-btn.offsetWidth-5,bx+dx))+'px';
 btn.style.top=Math.max(5,Math.min(innerHeight-btn.offsetHeight-5,by+dy))+'px';
 btn.style.right='auto';btn.style.bottom='auto';
 }
},{passive:false});

btn.addEventListener('touchend',e=>{
 e.stopPropagation();
 if(drag&&!moved){
 mode=!mode;
 update();
 }
 drag=false;
});

const fire=(type,t)=>{
 const el=document.elementFromPoint(t.clientX,t.clientY)||
 document.querySelector('wc-chess-board,chess-board');
 if(!el)return;
 const opts={
 bubbles:true,cancelable:true,view:window,
 button:2,buttons:type==='up'?0:2,
 clientX:t.clientX,clientY:t.clientY,
 pointerId:1,pointerType:'mouse',isPrimary:true
 };
 el.dispatchEvent(new PointerEvent('pointer'+type,opts));
 el.dispatchEvent(new MouseEvent('mouse'+type,opts));
};

const getBoard=e=>e.target&&e.target.closest&&
 e.target.closest('wc-chess-board,chess-board');

const blockGhost=e=>{
 if(mode&&e.isTrusted&&getBoard(e)){
 e.preventDefault();
 e.stopImmediatePropagation();
 }
};

['pointerdown','pointermove','pointerup',
'mousedown','mouseup','click','contextmenu'].forEach(ev=>
 document.addEventListener(ev,blockGhost,{passive:false,capture:true})
);

document.addEventListener('touchstart',e=>{
 if(!mode||!getBoard(e))return;
 e.preventDefault();e.stopImmediatePropagation();
 fire('down',e.touches[0]);
},{passive:false,capture:true});

document.addEventListener('touchmove',e=>{
 if(!mode||!getBoard(e))return;
 e.preventDefault();e.stopImmediatePropagation();
 fire('move',e.touches[0]);
},{passive:false,capture:true});

document.addEventListener('touchend',e=>{
 if(!mode||!getBoard(e))return;
 e.preventDefault();e.stopImmediatePropagation();
 fire('up',e.changedTouches[0]);
},{passive:false,capture:true});

document.body.appendChild(btn);
})();