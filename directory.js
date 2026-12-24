const search = document.getElementById("search"), type = document.getElementById("type");
const languageRegion = document.getElementById("languageRegion");
const regionNote = document.getElementById("regionNote");

const LANGUAGE_REGIONS = {
  hi: ["All India", "North and Central India"],
  kn: ["All India", "Bengaluru", "Yelahanka", "Karnataka"],
  ta: ["All India", "Tamil Nadu"],
  te: ["All India", "Andhra Pradesh", "Telangana"],
  en: ["All India", "Bengaluru", "Yelahanka"]
};

const REGION_LABELS = {
  hi: "Hindi support is shown for all-India services and Hindi-speaking regions.",
  kn: "Kannada support is shown for all-India services and Karnataka/Bengaluru areas.",
  ta: "Tamil support is shown for all-India services. Confirm Tamil availability before calling.",
  te: "Telugu support is shown for all-India services. Confirm Telugu availability before calling.",
  en: "English support is shown for all-India services and Bengaluru/Yelahanka options."
};

function show() {
  const q = search.value.trim().toLowerCase();
  const allowedAreas = LANGUAGE_REGIONS[languageRegion.value];
  const rows = SERVICES.filter(s => {
    const matchesType = !type.value || s[1] === type.value;
    const matchesSearch = (s[0] + " " + s[2]).toLowerCase().includes(q);
    const matchesRegion = !allowedAreas || allowedAreas.includes(s[2]);
    return matchesType && matchesSearch && matchesRegion;
  });
  document.getElementById("resultCount").textContent = rows.length + " options found";
  document.getElementById("list").innerHTML = rows.map(([name, t, area, info, cost, phone]) =>
    `<div class="card directory-card"><h3>${name}</h3><p><b>Type:</b> ${t} | <b>Area:</b> ${area}</p><p>${info}</p><p><b>Cost:</b> ${cost}</p>${phone ? `<p><b>Phone:</b> <a href="tel:${phone}">${phone}</a></p>` : ""}</div>`).join("") || '<p class="empty-state">No matches. Try another word.</p>';
  regionNote.textContent = REGION_LABELS[languageRegion.value] || "";
}
search.addEventListener("input", show);
type.addEventListener("change", show);
languageRegion.addEventListener("change", show);
window.addEventListener("languagechange", event => {
  languageRegion.value = event.detail.language;
  show();
});
if (window.I18N) {
  languageRegion.value = window.I18N.language;
}
show();
