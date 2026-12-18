const menu = document.querySelector(".menu"), links = document.querySelector("#links");
const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
menu.onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = () => setMenu(false);
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

const hero = document.querySelector(".hero"), video = hero.querySelector(".bg");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
else {
  const fx = hero.querySelector(".fx"), count = innerWidth < 700 ? 10 : 24;
  for (let n = 0; n < count; n++) {
    const p = document.createElement("i");
    p.textContent = n % 2 ? "♥" : "✦";
    p.style.cssText = `left:${Math.random() * 100}%;font-size:${10 + Math.random() * 18}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 15}s`;
    fx.append(p);
  }
  hero.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    hero.querySelectorAll("[data-depth]").forEach(el => {
      el.style.setProperty("--x", `${x * el.dataset.depth}px`);
      el.style.setProperty("--y", `${y * el.dataset.depth}px`);
    });
  });
  const copy = hero.querySelector(".copy");
  addEventListener("scroll", () => { if (innerWidth > 900 && scrollY < innerHeight) copy.style.translate = `0 ${scrollY * .18}px`; }, { passive: true });
  new IntersectionObserver(([e]) => e.isIntersecting ? video.play().catch(() => {}) : video.pause()).observe(hero);
}

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));
if (!still) {
  const snow = document.querySelector(".snow");
  for (let n = 0; n < (innerWidth < 700 ? 18 : 45); n++) {
    const f = document.createElement("i");
    f.textContent = "❄";
    f.style.cssText = `left:${Math.random() * 100}%;font-size:${8 + Math.random() * 14}px;animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 15}s`;
    snow.append(f);
  }
  document.querySelectorAll(".tilt").forEach(c => {
    c.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect();
      c.style.transform = `perspective(700px) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 8}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 8}deg)`;
    });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });
}
