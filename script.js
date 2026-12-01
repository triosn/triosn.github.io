const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.innerHTML = isOpen ? 'CLOSE <b>×</b>' : 'MENU <b>＋</b>';
});
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.innerHTML = 'MENU <b>＋</b>';
}));
document.querySelector("#year").textContent = new Date().getFullYear();

// Ganti URL di bawah dengan profil Behance pribadi Anda, jika sudah tersedia.
const behanceUrl = "https://www.behance.net/triosn";
["behance-link", "behance-social"].forEach(id => {
  const link = document.getElementById(id);
  if (link) link.href = behanceUrl;
});
