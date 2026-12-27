(() => {
  const ID = "cb-arrow-btn";
  if (document.getElementById(ID)) return;

  let enabled = false, start = null, arrows = [];
  const btn = document.createElement("button");
  btn.id = ID;
  btn.textContent = "➤ ARROW OFF";
  Object.assign(btn.style, {
    position: "fixed", right: "18px", bottom: "90px", zIndex: "2147483647",
    padding: "12px 16px", border: "2px solid #81b64c", borderRadius: "24px",
    background: "#262421", color: "#fff", font: "bold 14px Arial",
    boxShadow: "0 3px 12px #0008", touchAction: "none", cursor: "pointer"
  });
  document.body.appendChild(btn);

  let moved = false, dragX = 0, dragY = 0;
  btn.addEventListener("pointerdown", e => {
    moved = false; dragX = e.clientX - btn.offsetLeft; dragY = e.clientY - btn.offsetTop;
    btn.setPointerCapture(e.pointerId);
  });
  btn.addEventListener("pointermove", e => {
    if (e.buttons) {
      const x = Math.max(4, Math.min(innerWidth - btn.offsetWidth - 4, e.clientX - dragX));
      const y = Math.max(4, Math.min(innerHeight - btn.offsetHeight - 4, e.clientY - dragY));
      if (Math.abs(x-btn.offsetLeft)+Math.abs(y-btn.offsetTop)>4) moved = true;
      btn.style.left = x+"px"; btn.style.top = y+"px"; btn.style.right="auto"; btn.style.bottom="auto";
    }
  });
  btn.addEventListener("pointerup", () => {
    if (!moved) {
      enabled = !enabled;
      btn.textContent = enabled ? "➤ ARROW ON" : "➤ ARROW OFF";
      btn.style.background = enabled ? "#81b64c" : "#262421";
      btn.style.color = enabled ? "#17210f" : "#fff";
    }
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
  Object.assign(svg.style,{position:"fixed",inset:"0",width:"100vw",height:"100vh",zIndex:"2147483646",pointerEvents:"none",overflow:"visible"});
  svg.innerHTML = '<defs><marker id="cb-arrow-head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#e34b4b"/></marker></defs>';
  document.body.appendChild(svg);

  function clear(){ svg.querySelectorAll(".cb-arrow-line").forEach(n=>n.remove()); }
  function draw(x1,y1,x2,y2){
    const line=document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1",x1);line.setAttribute("y1",y1);line.setAttribute("x2",x2);line.setAttribute("y2",y2);
    line.setAttribute("stroke","#e34b4b");line.setAttribute("stroke-width","8");line.setAttribute("stroke-linecap","round");
    line.setAttribute("marker-end","url(#cb-arrow-head)");line.setAttribute("opacity",".9");line.setAttribute("class","cb-arrow-line");svg.appendChild(line);
  }
  document.addEventListener("pointerdown",e=>{
    if(!enabled || e.target===btn || btn.contains(e.target)) return;
    start={x:e.clientX,y:e.clientY};
  },true);
  document.addEventListener("pointerup",e=>{
    if(!enabled || !start) return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.hypot(dx,dy)>25){ draw(start.x,start.y,e.clientX,e.clientY); }
    start=null;
  },true);
  // Tap the board's empty space to clear existing arrows.
  document.addEventListener("dblclick",e=>{if(enabled && !btn.contains(e.target)) clear();},true);
  window.__chessArrowInstalled=true;
})();