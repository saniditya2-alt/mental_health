const search = document.getElementById("search"), type = document.getElementById("type");
const languageRegion = document.getElementById("languageRegion");
const regionNote = document.getElementById("regionNote");

const LANGUAGE_REGIONS = {
  hi: ["All India", "Delhi", "Madhya Pradesh", "Rajasthan", "Gujarat"],
  kn: ["All India", "Bengaluru", "Yelahanka", "Karnataka"],
  ta: ["All India", "Tamil Nadu", "Puducherry"],
  te: ["All India", "Andhra Pradesh", "Telangana"],
  ml: ["All India", "Kerala"],
  mr: ["All India", "Maharashtra"],
  bn: ["All India", "West Bengal"],
  gu: ["All India", "Gujarat"],
  en: null
};

const REGION_LABELS = {
  hi: "Showing listed support services in North/Central regions and all-India options. Confirm that Hindi is available.",
  kn: "Showing listed services in Karnataka and all-India options. Confirm that Kannada is available.",
  ta: "Showing listed services in Tamil Nadu/Puducherry and all-India options. Confirm that Tamil is available.",
  te: "Showing listed services in Andhra Pradesh/Telangana and all-India options. Confirm that Telugu is available.",
  ml: "Showing listed services in Kerala and all-India options. Confirm that Malayalam is available.",
  mr: "Showing listed services in Maharashtra and all-India options. Confirm that Marathi is available.",
  bn: "Showing listed services in West Bengal and all-India options. Confirm that Bengali is available.",
  gu: "Showing listed services in Gujarat and all-India options. Confirm that Gujarati is available.",
  en: "Showing support numbers from across India. Ask the service about available languages."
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
  document.getElementById("list").innerHTML = rows.map(([name, t, area, info, cost, phone, source]) =>
    `<div class="card directory-card"><h3>${name}</h3><p><b>Type:</b> ${t} | <b>Area:</b> ${area}</p><p>${info}</p><p><b>Cost:</b> ${cost}</p>${phone ? `<p><b>Phone:</b> <a href="tel:${phone}">${phone}</a></p>` : ""}${source ? `<p class="directory-source">Number listed by: <a href="${source}" target="_blank" rel="noopener noreferrer">${source === AASRA_DIRECTORY ? "AASRA directory (confirm with provider)" : "service website"}</a></p>` : ""}</div>`).join("") || '<p class="empty-state">No matches. Try another word.</p>';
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
