const search = document.getElementById("search"), type = document.getElementById("type");
function show() {
  const q = search.value.trim().toLowerCase();
  const rows = SERVICES.filter(s => (!type.value || s[1] === type.value) && (s[0] + " " + s[2]).toLowerCase().includes(q));
  document.getElementById("resultCount").textContent = rows.length + " options found";
  document.getElementById("list").innerHTML = rows.map(([name, t, area, info, cost, phone]) =>
    `<div class="card directory-card"><h3>${name}</h3><p><b>Type:</b> ${t} | <b>Area:</b> ${area}</p><p>${info}</p><p><b>Cost:</b> ${cost}</p>${phone ? `<p><b>Phone:</b> <a href="tel:${phone}">${phone}</a></p>` : ""}</div>`).join("") || '<p class="empty-state">No matches. Try another word.</p>';
}
search.addEventListener("input", show);
type.addEventListener("change", show);
show();
