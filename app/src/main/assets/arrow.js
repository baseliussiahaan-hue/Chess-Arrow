(() => {
  const BUTTON_ID = "cb-arrow-btn";
  const BOARD_SELECTOR = "wc-chess-board, chess-board";
  document.getElementById(BUTTON_ID)?.remove();

  let arrowMode = false;
  let dragging = false;
  let dragged = false;
  let originX = 0, originY = 0, left0 = 0, top0 = 0;

  const button = document.createElement("button");
  button.id = BUTTON_ID;
  button.type = "button";
  button.textContent = "♟ ARROW: OFF";
  Object.assign(button.style, {
    position: "fixed", right: "16px", bottom: "88px", zIndex: "2147483647",
    padding: "13px 19px", border: "1px solid #454b50", borderRadius: "14px",
    background: "linear-gradient(145deg,#252a30,#111519)", color: "#d7e0e5",
    font: "900 13px Arial,sans-serif", letterSpacing: "1.3px",
    boxShadow: "0 5px 20px #0009", touchAction: "none", userSelect: "none"
  });

  function paintButton() {
    button.textContent = arrowMode ? "➤ ARROW: ON" : "♟ ARROW: OFF";
    button.style.background = arrowMode
      ? "linear-gradient(135deg,#00c78b,#087b64)"
      : "linear-gradient(145deg,#252a30,#111519)";
    button.style.color = arrowMode ? "#fff" : "#d7e0e5";
    button.style.borderColor = arrowMode ? "#52ffc4" : "#454b50";
    button.style.boxShadow = arrowMode
      ? "0 0 18px #00e5a055,0 4px 15px #0009" : "0 5px 20px #0009";
  }

  function pointFromTouch(t) { return { clientX: t.clientX, clientY: t.clientY }; }

  function sendRightMouse(type, point) {
    const target = document.elementFromPoint(point.clientX, point.clientY)
      || document.querySelector(BOARD_SELECTOR);
    if (!target) return;
    const data = {
      bubbles: true, cancelable: true, view: window, button: 2,
      buttons: type === "up" ? 0 : 2,
      clientX: point.clientX, clientY: point.clientY,
      pointerId: 1, pointerType: "mouse", isPrimary: true
    };
    target.dispatchEvent(new PointerEvent("pointer" + type, data));
    target.dispatchEvent(new MouseEvent("mouse" + type, data));
  }

  function boardFor(event) {
    return event.target?.closest?.(BOARD_SELECTOR) || null;
  }

  function suppressRealMouseEvents(event) {
    if (arrowMode && event.isTrusted && boardFor(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  button.addEventListener("touchstart", event => {
    event.stopPropagation();
    const touch = event.touches[0], rect = button.getBoundingClientRect();
    dragging = true; dragged = false;
    originX = touch.clientX; originY = touch.clientY;
    left0 = rect.left; top0 = rect.top;
  }, { passive: false });

  button.addEventListener("touchmove", event => {
    if (!dragging) return;
    event.preventDefault(); event.stopPropagation();
    const touch = event.touches[0];
    const dx = touch.clientX - originX, dy = touch.clientY - originY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) dragged = true;
    if (!dragged) return;
    button.style.left = Math.max(5, Math.min(innerWidth - button.offsetWidth - 5, left0 + dx)) + "px";
    button.style.top = Math.max(5, Math.min(innerHeight - button.offsetHeight - 5, top0 + dy)) + "px";
    button.style.right = "auto"; button.style.bottom = "auto";
  }, { passive: false });

  button.addEventListener("touchend", event => {
    event.stopPropagation();
    if (dragging && !dragged) { arrowMode = !arrowMode; paintButton(); }
    dragging = false;
  }, { passive: false });

  ["pointerdown","pointermove","pointerup","mousedown","mouseup","click","contextmenu"]
    .forEach(name => document.addEventListener(name, suppressRealMouseEvents, { capture: true, passive: false }));

  document.addEventListener("touchstart", event => {
    if (!arrowMode || !boardFor(event)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    sendRightMouse("down", pointFromTouch(event.touches[0]));
  }, { capture: true, passive: false });

  document.addEventListener("touchmove", event => {
    if (!arrowMode || !boardFor(event)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    sendRightMouse("move", pointFromTouch(event.touches[0]));
  }, { capture: true, passive: false });

  document.addEventListener("touchend", event => {
    if (!arrowMode || !boardFor(event)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    sendRightMouse("up", pointFromTouch(event.changedTouches[0]));
  }, { capture: true, passive: false });

  (document.body || document.documentElement).appendChild(button);
  paintButton();
  window.__chessArrowInstalled = true;
})();