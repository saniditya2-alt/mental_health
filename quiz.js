const form = document.getElementById("quiz"), out = document.getElementById("result");
function progress() {
  const n = form.querySelectorAll("input:checked").length;
  document.getElementById("progressBar").style.width = (n / 8 * 100) + "%";
  form.querySelectorAll(".choice").forEach(c => c.classList.toggle("is-selected", c.querySelector("input").checked));
  document.getElementById("count").textContent = n + " of 8 answered";
}
form.addEventListener("change", progress);
form.addEventListener("reset", () => { out.hidden = true; setTimeout(progress); });
form.addEventListener("submit", e => {
  e.preventDefault();
  const score = [...form.querySelectorAll("input:checked")].reduce((s, i) => s + Number(i.value), 0);
  const [level, text] =
    score <= 7 ? ["Low concern", "Keep up the things that help you: rest, movement and talking to people you trust. Check in again if things change."] :
    score <= 15 ? ["Moderate concern", "It may help to talk to someone you trust, or a counsellor or doctor. You can call Tele-MANAS on 14416."] :
    ["High concern", "You have been carrying a lot. Please speak to a doctor or counsellor soon. Call Tele-MANAS on 14416 today."];
  out.innerHTML = `<h2>${level}</h2><p>${text}</p><p>This is not a diagnosis. If you feel unsafe or think about harming yourself, call <a href="tel:112">112</a> or <a href="tel:14416">14416</a> now.</p><a class="button-link" href="directory.html">Find support</a>`;
  out.hidden = false;
  out.scrollIntoView({ behavior: "smooth" });
});
