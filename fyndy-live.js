// Live FYNDY: the head turns and the eyes follow the pointer, and the face changes like the
// character sheet (smile, happy, wink, surprised, thinking). Without this script the still images remain.
(() => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const INK = "#2a1710";

  // Face drawings, in the coordinates of the 910 x 1170 artwork.
  const eye = (x) => `<ellipse cx="${x}" cy="429" rx="42" ry="52" fill="${INK}"/><circle cx="${x + 14}" cy="408" r="14" fill="#fff"/><circle cx="${x - 16}" cy="452" r="6" fill="#fff" opacity=".7"/>`;
  const arc = (x) => `<path d="M${x - 44} 444 Q${x} 388 ${x + 44} 444" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>`;
  const brow = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>`;
  const smile = `<path d="M457 474 Q501 516 545 474" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  const grin = `<path d="M450 466 Q501 476 552 466 Q544 540 501 540 Q458 540 450 466Z" fill="#5a1d17"/><path d="M470 522 Q501 500 532 522 Q518 540 501 540 Q484 540 470 522Z" fill="#f0626a"/>`;

  const FACES = {
    smile: { eyes: eye(374) + eye(626), mouth: smile },
    happy: { eyes: arc(374) + arc(626), mouth: grin },
    wink: { eyes: eye(374) + arc(626), mouth: grin },
    surprised: { eyes: eye(374) + eye(626), mouth: `<ellipse cx="501" cy="498" rx="28" ry="34" fill="#5a1d17"/>`, brows: brow("M340 344 Q374 322 408 340") + brow("M592 340 Q626 322 660 344") },
    thinking: { eyes: eye(374) + eye(626), mouth: `<path d="M468 500 Q501 478 536 496" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`, brows: brow("M332 346 L418 368") + brow("M588 350 Q630 328 668 346") },
    blink: { eyes: `<path d="M334 432h80M586 432h80" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>` },
  };

  const layer = (name) => `<img src="assets/fyndy-live/${name}.webp" width="560" height="720" alt="">`;

  const build = (home) => {
    const node = document.createElement("div");
    node.className = `${home.className} fy--live`;
    node.setAttribute("aria-hidden", "true");
    node.innerHTML = `<div class="fy-rig"><div class="fy-body">${layer("body")}</div><div class="fy-head">${layer("head")}<svg viewBox="0 0 910 1170"><g class="fy-brows"></g><g class="fy-eyes"></g><g class="fy-mouth"></g></svg></div></div>`;
    home.replaceWith(node);
    return node;
  };

  // The chat button shows the same living face, zoomed in on the head.
  const chatHome = document.querySelector(".chat-toggle .chat-avatar");
  if (chatHome) chatHome.className = "fy-mini";
  const homes = [...document.querySelectorAll("img[data-fyndy-live]")];
  if (chatHome) homes.push(chatHome);

  const buddies = homes.map((home) => {
    const node = build(home);
    return (node.fyndy = {
      node,
      head: node.querySelector(".fy-head"),
      eyes: node.querySelector(".fy-eyes"),
      mouth: node.querySelector(".fy-mouth"),
      brows: node.querySelector(".fy-brows"),
      face: "", held: "", until: 0, seen: false,
      mood: "", heading: 0, // set by fyndy-walk.js
    });
  });
  // The still action poses (running, working, idea) lean towards the pointer.
  const poses = [...document.querySelectorAll("img.fy")].map((node) => ({ node, seen: false }));
  const all = [...buddies, ...poses];
  if (!all.length) return;

  const show = (buddy, face) => {
    if (buddy.face === face) return;
    buddy.face = face;
    const drawing = FACES[face];
    buddy.eyes.innerHTML = drawing.eyes;
    if (face === "blink") return;
    buddy.mouth.innerHTML = drawing.mouth;
    buddy.brows.innerHTML = drawing.brows || "";
  };
  buddies.forEach((buddy) => show(buddy, "smile"));
  if (calm.matches) return;

  const watcher = new IntersectionObserver((entries) => entries.forEach((entry) => {
    all.find((item) => item.node === entry.target).seen = entry.isIntersecting;
  }));
  all.forEach((item) => watcher.observe(item.node));

  let pointer = null, movedAt = 0, fast = 0, overControl = false;
  const track = (event) => {
    const now = performance.now();
    if (pointer && now - movedAt < 100) {
      const speed = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) / Math.max(16, now - movedAt);
      if (speed > 3.5) fast = now + 700;
    }
    pointer = { x: event.clientX, y: event.clientY };
    movedAt = now;
    overControl = !!event.target.closest?.("a, button, .course-card");
  };
  addEventListener("pointermove", track, { passive: true });
  addEventListener("pointerdown", (event) => {
    track(event);
    // A tap or click on FYNDY earns a wink and a hop.
    buddies.forEach((buddy) => {
      const box = buddy.node.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) return;
      buddy.held = "wink";
      buddy.until = performance.now() + 1100;
      buddy.node.firstElementChild.animate([{ translate: "0 0" }, { translate: "0 -14%" }, { translate: "0 0" }], { duration: 450, easing: "ease-out" });
    });
  }, { passive: true });

  const clamp = (value) => Math.max(-1, Math.min(1, value));
  const IDLE = ["thinking", "smile", "wink", "smile", "happy", "smile"];
  let nextBlink = 2500;

  const frame = (now) => {
    const idle = !pointer || now - movedAt > 3500;
    const blinking = now > nextBlink;
    if (now > nextBlink + 130) nextBlink = now + 2200 + Math.random() * 3000;

    buddies.forEach((buddy, index) => {
      if (!buddy.seen) return;
      const box = buddy.node.getBoundingClientRect();
      const cx = box.left + box.width / 2, cy = box.top + box.height * 0.36;
      const dx = idle ? (buddy.heading ? buddy.heading * 260 : Math.sin(now / 1400 + index) * 160) : pointer.x - cx;
      const dy = idle ? 0 : pointer.y - cy;
      const lookX = clamp(dx / 320), lookY = clamp(dy / 320);
      buddy.head.style.transform = `translate(${lookX * 2.2}%, ${lookY * 1.1}%) rotate(${lookX * 6}deg)`;
      buddy.eyes.style.transform = buddy.mouth.style.transform = buddy.brows.style.transform = `translate(${lookX * 30}px, ${lookY * 22}px)`;

      let face = "smile";
      const distance = Math.hypot(dx, dy);
      if (buddy.mood) face = buddy.mood;
      else if (now < buddy.until) face = buddy.held;
      else if (idle) face = IDLE[Math.floor(now / 2600 + index * 2) % IDLE.length];
      else if (distance < box.width * 0.28) face = "surprised";
      else if (distance < box.width * 1.1) face = "happy";
      else if (now < fast) face = "surprised";
      else if (overControl) face = "wink";
      else if (lookY < -0.75) face = "thinking";
      if (blinking && (face === "smile" || face === "thinking" || face === "surprised")) show(buddy, "blink");
      else {
        if (buddy.face === "blink") buddy.face = "";
        show(buddy, face);
      }
    });

    poses.forEach((pose) => {
      if (!pose.seen) return;
      const box = pose.node.getBoundingClientRect();
      const lean = idle ? Math.sin(now / 900) * 0.4 : clamp((pointer.x - box.left - box.width / 2) / 320);
      pose.node.style.rotate = `${lean * 8}deg`;
    });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
