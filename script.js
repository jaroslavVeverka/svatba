// Mobilní menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

// Odpočet do svatby (datum se bere z data-date v index.html)
const cd = document.querySelector(".countdown");
const target = new Date(cd.dataset.date);
function tick() {
  const diff = target - new Date();
  if (diff <= 0) {
    cd.innerHTML = '<p style="font-family:var(--serif);font-size:1.6rem">Je to tady! 💍</p>';
    return;
  }
  document.getElementById("cd-days").textContent = Math.floor(diff / 864e5);
  document.getElementById("cd-hours").textContent = Math.floor(diff / 36e5) % 24;
  document.getElementById("cd-mins").textContent = Math.floor(diff / 6e4) % 60;
}
tick();
setInterval(tick, 30000);

// RSVP: zobrazit jen otázky, které dávají smysl (data-show-if="pole=hodnota").
// Skrytá pole se vypnou – neodesílají se a nejsou povinná.
const form = document.querySelector(".rsvp");
const conditional = [...form.querySelectorAll("[data-show-if]")];
function updateVisibility() {
  conditional.forEach(el => {
    const [name, value] = el.dataset.showIf.split("=");
    const parentHidden = el.parentElement.closest("[data-show-if]")?.hidden;
    const checked = form.querySelector(`[name="${name}"]:checked`);
    const show = !parentHidden && checked?.value === value;
    el.hidden = !show;
    el.querySelectorAll("input, textarea, select").forEach(i => (i.disabled = !show));
  });
}
form.addEventListener("change", updateVisibility);
updateVisibility();

// RSVP: odeslání přes Formspree bez opuštění stránky
const status = form.querySelector(".form-status");
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.action.includes("VLOZ_URL_SKRIPTU")) {
    status.className = "form-status err";
    status.textContent = "Formulář ještě není napojený (chybí URL skriptu).";
    return;
  }
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.className = "form-status";
  status.textContent = "Odesílám…";
  try {
    // URLSearchParams = "jednoduchý" požadavek, který Google Apps Script přijme bez CORS potíží
    const res = await fetch(form.action, {
      method: "POST",
      body: new URLSearchParams(new FormData(form)),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error();
    form.reset();
    updateVisibility();
    status.className = "form-status ok";
    status.textContent = "Děkujeme! Vaše odpověď dorazila. 💚";
  } catch {
    status.className = "form-status err";
    status.textContent = "Něco se pokazilo. Zkuste to prosím znovu, nebo nám napište.";
  } finally {
    btn.disabled = false;
  }
});
