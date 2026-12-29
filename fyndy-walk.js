// The first-screen FYNDY strolls along the bottom of the screen. Grab it, drag or throw it anywhere:
// it falls back to the floor and carries on walking. Runs after fyndy-live.js.
(() => {
  const node = document.querySelector(".fy--hero.fy--live");
  if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = node.closest(".hero");
  const buddy = node.fyndy;
  const rig = node.firstElementChild;

  // On narrow screens the walker keeps its own strip above the headline.
  const lane = document.createElement("div");
  lane.className = "fy-lane";
  node.replaceWith(lane);
  node.classList.replace("fy--hero", "fy--walker");
  document.body.append(node);

  // Cut the legs away from the torso so they can step.
  const body = node.querySelector(".fy-body");
  const torso = body.firstElementChild;
  torso.className = "fy-torso";
  ["left", "right"].forEach((side) => {
    const leg = torso.cloneNode();
    leg.className = `fy-leg fy-leg--${side}`;
    body.prepend(leg);
  });

  const SPEED = 70; // walking, px per second
  const GRAVITY = 2400;
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

  // Positions are page coordinates of the walker's top-left corner.
  const floor = () => {
    const height = node.offsetHeight;
    if (lane.offsetHeight) return lane.getBoundingClientRect().bottom + scrollY - height;
    return Math.min(hero.getBoundingClientRect().bottom + scrollY, innerHeight) - height - 6;
  };
  const right = () => document.documentElement.clientWidth - node.offsetWidth - 8;

  let x = right() - 20, y = floor(), vx = 0, vy = 0;
  let direction = -1, state = "walk", until = 0, restAt = performance.now() + 4000, last = performance.now();
  let grip = null;

  const inside = (event) => {
    if (event.target.closest?.("a, button, input, select, textarea, label, dialog, .chat-panel")) return false;
    const box = node.getBoundingClientRect();
    return event.clientX > box.left && event.clientX < box.right && event.clientY > box.top && event.clientY < box.bottom;
  };
  const rest = (now, ms, mood) => { state = "rest"; until = now + ms; buddy.mood = mood; };

  addEventListener("pointerdown", (event) => {
    if (event.button || !inside(event)) return;
    event.preventDefault();
    grip = { id: event.pointerId, dx: event.pageX - x, dy: event.pageY - y, trail: [[event.timeStamp, event.pageX, event.pageY]], moved: false };
    state = "held";
    vx = vy = 0;
  });
  // Stops a finger drag on FYNDY from scrolling the page instead.
  addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    if (inside({ target: event.target, clientX: touch.clientX, clientY: touch.clientY })) event.preventDefault();
  }, { passive: false });
  addEventListener("pointermove", (event) => {
    if (!grip) {
      document.documentElement.classList.toggle("fy-can-grab", inside(event));
      return;
    }
    if (event.pointerId !== grip.id) return;
    x = event.pageX - grip.dx;
    y = event.pageY - grip.dy;
    grip.trail.push([event.timeStamp, event.pageX, event.pageY]);
    while (grip.trail.length > 2 && event.timeStamp - grip.trail[0][0] > 90) grip.trail.shift();
    grip.moved = true;
    document.documentElement.classList.add("fy-grabbing");
  });
  const release = (event) => {
    if (!grip || event.pointerId !== grip.id) return;
    const [t0, x0, y0] = grip.trail[0];
    const [t1, x1, y1] = grip.trail[grip.trail.length - 1];
    // Only a flick throws it; holding still before letting go just drops it.
    if (t1 > t0 && event.timeStamp - t1 < 80) {
      const seconds = Math.max(t1 - t0, 16) / 1000;
      vx = clamp((x1 - x0) / seconds, -2200, 2200);
      vy = clamp((y1 - y0) / seconds, -2200, 2200);
    }
    state = grip.moved ? "fly" : "rest";
    until = performance.now() + 1200;
    buddy.mood = grip.moved ? "surprised" : "";
    grip = null;
    document.documentElement.classList.remove("fy-grabbing");
  };
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);

  const frame = (now) => {
    const step = Math.min((now - last) / 1000, 0.04);
    last = now;
    const ground = floor();
    let tilt = 0;

    if (state === "held") {
      buddy.mood = "surprised";
      tilt = clamp((x - (grip.lastX ?? x)) * 1.4, -25, 25);
      grip.lastX = x;
    } else if (state === "fly") {
      vy += GRAVITY * step;
      x += vx * step;
      y += vy * step;
      tilt = clamp(vx / 40, -35, 35);
      if (x < 8 || x > right()) { vx *= -0.6; x = clamp(x, 8, right()); }
      if (y < 0) { y = 0; vy = Math.abs(vy) * 0.5; }
      if (y >= ground && vy >= 0) {
        y = ground;
        if (vy > 500) { vy *= -0.4; vx *= 0.7; }
        else { vx = vy = 0; rest(now, 1400, "thinking"); }
      }
    } else {
      y += (ground - y) * Math.min(1, step * 8);
      if (state === "rest") {
        if (now > until) { state = "walk"; buddy.mood = ""; restAt = now + 4000 + Math.random() * 5000; }
      } else {
        buddy.mood = "";
        x += direction * SPEED * step;
        if (x <= 8) direction = 1;
        if (x >= right()) direction = -1;
        x = clamp(x, 8, right());
        if (now > restAt) rest(now, 1600, Math.random() < 0.5 ? "wink" : "happy");
      }
    }

    const walking = state === "walk";
    buddy.heading = walking ? direction : 0;
    node.classList.toggle("is-walking", walking);
    node.classList.toggle("is-loose", state === "held" || state === "fly");
    node.style.transform = `translate(${x}px, ${y}px)`;
    rig.style.rotate = `${tilt}deg`;
    requestAnimationFrame(frame);
  };
  addEventListener("resize", () => { x = clamp(x, 8, right()); });
  requestAnimationFrame(frame);
})();
