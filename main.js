const $ = (s) => document.querySelector(s);
"Секој знак е".split(" ").forEach((w, i) => {
  const s = document.createElement("span");
  s.textContent = w;
  s.style.animationDelay = 0.15 * i + "s";
  $("#h1").append(s);
});
const e = document.createElement("span");
e.innerHTML = "<em>приказна.</em>";
e.style.animationDelay = ".5s";
$("#h1").append(e);
$("#yr").textContent = new Date().getFullYear();
const io = new IntersectionObserver(
  (a) =>
    a.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach((n) => io.observe(n));
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement,
      p = h.scrollTop / (h.scrollHeight - h.clientHeight);
    $("#bar").style.width = p * 100 + "%";
    const r = $("#steps").getBoundingClientRect(),
      v = Math.min(
        1,
        Math.max(
          0,
          (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.2),
        ),
      );
    $("#steps").style.setProperty("--p", v * 100 + "%");
  },
  { passive: true },
);
addEventListener("pointermove", (ev) => {
  const g = $("#glow");
  g.style.left = ev.clientX + "px";
  g.style.top = ev.clientY + "px";
});
document.querySelectorAll(".card").forEach((c) => {
  c.addEventListener("pointermove", (ev) => {
    const r = c.getBoundingClientRect(),
      x = (ev.clientX - r.left) / r.width - 0.5,
      y = (ev.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  c.addEventListener("pointerleave", () => (c.style.transform = ""));
});
const P = {
  heart:
    "M150 300C60 235 45 170 80 125C110 90 145 100 150 135C155 100 190 90 220 125C255 170 240 235 150 300Z",
  circle: "M150 55a105 105 0 1 0 .1 0Z",
  tag: "M70 60h160a14 14 0 0 1 14 14v200a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14V74a14 14 0 0 1 14-14Z",
  star: "M150 50l30 80 85 4-67 53 23 82-71-48-71 48 23-82-67-53 85-4z",
};
let sh = "heart",
  co = "#ff3b30";
function up() {
  const p = $("#shp");
  p.setAttribute("d", P[sh]);
  p.setAttribute("fill", co);
  p.setAttribute("fill-opacity", co == "#f5f5f5" ? ".35" : ".85");
  const t = $("#pt"),
    v = $("#tx").value || "jenesign";
  t.textContent = v;
  t.setAttribute(
    "font-size",
    Math.max(14, Math.min(30, (230 / Math.max(v.length, 4)) * 1.5)),
  );
  t.setAttribute("y", sh == "tag" ? 190 : sh == "star" ? 205 : 200);
}
function grp(id, fn) {
  document.querySelectorAll("#" + id + " button").forEach(
    (b) =>
      (b.onclick = () => {
        document
          .querySelectorAll("#" + id + " button")
          .forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        fn(b.dataset.v);
        up();
      }),
  );
}
grp("sh", (v) => (sh = v));
grp("co", (v) => (co = v));
$("#tx").oninput = up;
up();
document.querySelectorAll(".ph").forEach((f) => {
  const o = () => {
    $("#lb img").src = f.querySelector("img").src;
    $("#lb").classList.add("on");
  };
  f.onclick = o;
  f.onkeydown = (e) => {
    if (e.key == "Enter") o();
  };
});
$("#lb").onclick = () => $("#lb").classList.remove("on");
addEventListener("keydown", (e) => {
  if (e.key == "Escape") $("#lb").classList.remove("on");
});
