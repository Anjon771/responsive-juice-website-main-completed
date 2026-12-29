{
  const $ = (id) => document.getElementById(id), PRICE = 12, DAYS = 30, APPLES = 4;
  const show = (n) => {
    const all = n * DAYS;
    $("seg").innerHTML = [1, 2, 3].map((k) => `<button type="button" aria-pressed="${k === n}" aria-label="${k} a day">${k}</button>`).join("");
    $("cost").textContent = "$" + (all * PRICE).toLocaleString("en-US");
    $("cnt").textContent = `for ${all} bottles, made from about ${all * APPLES} apples.`;
    $("crate").style.setProperty("--c", n === 1 ? 10 : 15); $("crate").style.setProperty("--h", (n === 1 ? 126 : n === 2 ? 96 : 66) + "px");
    $("crate").innerHTML = Array.from({ length: all }, (_, i) => `<img src="img/bottle.webp" alt="" style="--n:${i}">`).join("");
  };
  $("seg").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const n = +b.textContent; show(n); $("seg").children[n - 1].focus(); };
  show(1);
}
