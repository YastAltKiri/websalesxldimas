// Nomor WhatsApp sales, format internasional tanpa "+".
const NOMOR_WA = "6281210525017";

for (const a of document.querySelectorAll("[data-wa]")) {
  a.href = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(a.dataset.wa)}`;
}

const video = document.getElementById("hero-video");
const jeda = document.getElementById("jeda");
const label = () => {
  jeda.ariaLabel = video.paused ? "Putar video" : "Jeda video";
  jeda.classList.toggle("berhenti", video.paused);
};
video.addEventListener("play", label);
video.addEventListener("pause", label);
jeda.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.autoplay = false;
  video.pause();
}
label();

const popup = document.getElementById("popup");
const videoLengkap = document.getElementById("video-lengkap");
let heroBerputar = false;
document.getElementById("tonton").addEventListener("click", () => {
  heroBerputar = !video.paused;
  video.pause();
  popup.showModal();
  videoLengkap.currentTime = 0;
  videoLengkap.play().catch(() => {}); // bila browser menolak, kontrol video tetap tersedia
});
// "close" juga terpicu oleh tombol Esc dan tombol kembali di Android
popup.addEventListener("close", () => {
  videoLengkap.pause();
  if (heroBerputar) video.play();
});
