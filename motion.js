// All the movement on the page. Everything still works with animations turned off.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pins = [...document.querySelectorAll("[data-pin]")], onPin = {};
{
  const rise = "main h2, .item, .two > *, #board li, tbody tr";
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll(rise).forEach((el) => {
    if (el.closest("[data-pin]") || (el.matches("h2") && el.closest(".two"))) return;
    el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 4);
    el.classList.add("rise"); seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  // Each [data-pin] section gets --p, from 0 to 1 as you scroll through it
  const scrolled = () => pins.forEach((el) => {
    const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    el.style.setProperty("--p", p.toFixed(4)); onPin[el.id]?.(p);
  });
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); addEventListener("load", scrolled);

  const hero = document.querySelector(".hero");
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // Items fly to the basket
  document.addEventListener("added", ({ detail: img }) => {
    const open = document.getElementById("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
{
  const $ = (id) => document.getElementById(id);
  const steps = [[0, "Pick", "Red ones, off the tree this week."], [0.25, "Cut", "One clean cut. Check for worms."], [0.48, "Press", "Cold steel, slow and heavy. No heat, so it still tastes like an apple."], [0.68, "Bottle", "Four apples go in. The lid goes on before the air gets to it."]];
  let was;
  onPin.press = (v) => {
    const s = steps.filter(([a]) => (still ? 1 : v) >= a).pop(); if (s === was) return; was = s;
    $("ph").textContent = s[1]; $("pt").textContent = s[2];
    if (!still) $("ph").animate([{ transform: "translateY(40px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 350, easing: "cubic-bezier(.2,.9,.2,1)" });
  };
}
