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

// RSVP: skrýt detaily, když host nepřijde
const form = document.querySelector(".rsvp");
const ifYes = form.querySelector(".if-yes");
form.querySelectorAll('input[name="ucast"]').forEach(r =>
  r.addEventListener("change", () => ifYes.classList.toggle("hidden", r.value === "Ne" && r.checked))
);

// RSVP: odeslání přes Formspree bez opuštění stránky
const status = form.querySelector(".form-status");
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.action.includes("VAS_FORMSPREE_ID")) {
    status.className = "form-status err";
    status.textContent = "Formulář ještě není napojený (chybí Formspree ID).";
    return;
  }
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.className = "form-status";
  status.textContent = "Odesílám…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error();
    form.reset();
    ifYes.classList.remove("hidden");
    status.className = "form-status ok";
    status.textContent = "Děkujeme! Vaše odpověď dorazila. 💚";
  } catch {
    status.className = "form-status err";
    status.textContent = "Něco se pokazilo. Zkuste to prosím znovu, nebo nám napište.";
  } finally {
    btn.disabled = false;
  }
});
