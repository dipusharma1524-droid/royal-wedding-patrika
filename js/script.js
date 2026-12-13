/* =====================================================================
   PHOTO CONFIGURATION (CODE-ONLY)
   Apni photos 'images/' folder me rakhein aur yahan file path daal dein.
   Jab tak path khali ('') rahega, royal gold placeholder dikhega.
   ===================================================================== */
const PATRIKA_PHOTOS = {
  bride: "images/neha.jpg",
  groom: "images/rahul.jpg",
  couple: "images/couple.jpg",
  bhanji1: "images/kriti.jpg",
  bhanji2: "images/shanvi.jpg",
  family: [
    {
      src: "images/nathuni-sharma.jpg",
      caption: "स्व. श्री नथुनी शर्मा — जिनकी उँगली थामकर हमने चलना सीखा, आज हर खुशी में उनकी कमी और आशीर्वाद दोनों साथ हैं।"
    },
    { src: "images/family-1.jpg", caption: "Sharma Family" },
    { src: "images/family-2.jpg", caption: "Blessings of Elders" },
    { src: "images/family-3.jpg", caption: "Happy Moments" },
    { src: "images/family-4.jpg", caption: "Cherished Memories" },
    { src: "images/family-5.jpg", caption: "Together Forever" }
  ]
};

const WEDDING_DATE_ISO = "2027-04-18T19:00:00+05:30";
const WHATSAPP_NUMBER = "918709215588";

/* ==================== AUDIO (TEMPLE BELL + SHEHNAI.MP3) ==================== */
let audioCtx = null;
let isMusicPlaying = false;

const bgMusic = document.getElementById("bgMusic") || new Audio("audio/shehnai.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.7;

function playTempleBell() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    [528, 1056, 1584].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.15 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 2.7);
    });
  } catch (e) {}
}

function startAmbientMusic() {
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isMusicPlaying = true;
        const btn = document.getElementById("musicToggle");
        if (btn) btn.textContent = "🔊 Music";
      })
      .catch(err => {
        console.error("Audio play failed:", err);
        showToast("Tap 🔊 Music button to start song");
      });
  }
}

function stopAmbientMusic() {
  bgMusic.pause();
  isMusicPlaying = false;
  const btn = document.getElementById("musicToggle");
  if (btn) btn.textContent = "🔇 Mute";
}

/* ==================== MARIGOLD CONFETTI ==================== */
function burstMarigold() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff9900", "#ffcc00", "#e65c00", "#d4af37", "#fff0b3"];
  const petals = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 180,
    r: 5 + Math.random() * 7,
    vy: 2 + Math.random() * 3.2,
    vx: (Math.random() - 0.5) * 2.2,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.12,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    frames++;
    if (frames < 190) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ==================== SHAHI SCROLL OPENING ==================== */
function openShahiScroll() {
  const scrollStage = document.getElementById("scrollStage");
  const gateOverlay = document.getElementById("gateOverlay");
  const patrikaApp = document.getElementById("patrikaApp");

  if (!scrollStage || scrollStage.classList.contains("unrolled")) return;

  playTempleBell();
  startAmbientMusic();
  scrollStage.classList.add("unrolled");
  burstMarigold();

  setTimeout(() => {
    gateOverlay.classList.add("walkthrough");
    patrikaApp.classList.remove("hidden");
  }, 2200);

  setTimeout(() => {
    gateOverlay.classList.add("hidden");
  }, 3300);
}

const openScrollBtn = document.getElementById("openScrollBtn");
const scrollStageEl = document.getElementById("scrollStage");
if (openScrollBtn) openScrollBtn.addEventListener("click", (e) => { e.stopPropagation(); openShahiScroll(); });
if (scrollStageEl) scrollStageEl.addEventListener("click", openShahiScroll);

const musicToggleBtn = document.getElementById("musicToggle");
if (musicToggleBtn) {
  musicToggleBtn.addEventListener("click", () => {
    if (isMusicPlaying) stopAmbientMusic();
    else startAmbientMusic();
  });
}

/* ==================== 7-PAGE NAVIGATION ==================== */
let currentPage = 0;
const pages = document.querySelectorAll(".patrika-page");
const tabBtns = document.querySelectorAll(".tab-btn");
const prevBtn = document.getElementById("prevPageBtn");
const nextBtn = document.getElementById("nextPageBtn");
const indicator = document.getElementById("pageIndicator");

function goToPage(index) {
  if (index < 0 || index >= pages.length) return;
  currentPage = index;

  pages.forEach((p, i) => p.classList.toggle("active", i === index));
  tabBtns.forEach((t, i) => {
    t.classList.toggle("active", i === index);
    if (i === index) t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) nextBtn.disabled = index === pages.length - 1;
  if (indicator) indicator.textContent = `${index + 1} / ${pages.length}`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabBtns.forEach(btn => btn.addEventListener("click", () => goToPage(Number(btn.dataset.page))));
if (prevBtn) prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
if (nextBtn) nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
goToPage(0);

/* ==================== INTERACTIVE DIYA DATE REVEAL & ICS ==================== */
const revealDateBtn = document.getElementById("revealDateBtn");
if (revealDateBtn) {
  revealDateBtn.addEventListener("click", () => {
    revealDateBtn.classList.add("hidden");
    document.getElementById("revealedDate").classList.remove("hidden");
    playTempleBell();
    burstMarigold();
  });
}

const saveCalendarBtn = document.getElementById("saveCalendarBtn");
if (saveCalendarBtn) {
  saveCalendarBtn.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "DTSTART:20270418T133000Z",
      "DTEND:20270418T183000Z",
      "SUMMARY:Wedding Ceremony - Neha Weds Rahul",
      "LOCATION:Babu Parsauni, P/S Chautarwa, Bihar",
      "DESCRIPTION:Cordially invited by the Sharma Family.",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "neha-rahul-wedding.ics";
    link.click();
    showToast("Calendar event saved!");
  });
}

/* ==================== LIVE COUNTDOWN ==================== */
function updateCountdown() {
  const target = new Date(WEDDING_DATE_ISO).getTime();
  const diff = Math.max(0, target - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const dEl = document.getElementById("cdDays");
  if (!dEl) return;
  dEl.textContent = String(days).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ==================== PHOTO RENDERING & LIGHTBOX ==================== */
const PLACEHOLDER_SVG = `
  <svg class="placeholder-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="24" r="11" stroke="#9c7417" stroke-width="2.5"/>
    <path d="M14 52 C14 40, 50 40, 50 52" stroke="#9c7417" stroke-width="2.5" stroke-linecap="round"/>
  </svg>
`;

function renderPhotoBox(elementId, src, caption) {
  const box = document.getElementById(elementId);
  if (!box) return;
  if (src) {
    box.innerHTML = `<img src="${src}" alt="${caption}" loading="lazy" />`;
    box.addEventListener("click", () => openLightbox(src, caption));
  } else {
    box.innerHTML = PLACEHOLDER_SVG;
  }
}

function initPhotos() {
  renderPhotoBox("bridePhotoBox", PATRIKA_PHOTOS.bride, "Neha Kumari");
  renderPhotoBox("groomPhotoBox", PATRIKA_PHOTOS.groom, "Rahul Sharma");
  renderPhotoBox("couplePhotoBox", PATRIKA_PHOTOS.couple, "Neha Weds Rahul");
  renderPhotoBox("bhanji1PhotoBox", PATRIKA_PHOTOS.bhanji1, "कृति कुमारी");
  renderPhotoBox("bhanji2PhotoBox", PATRIKA_PHOTOS.bhanji2, "शान्वी कुमारी (रीति कुमारी)");

  const gallery = document.getElementById("familyGallery");
  if (!gallery) return;
  gallery.innerHTML = "";
  PATRIKA_PHOTOS.family.forEach(item => {
    const card = document.createElement("div");
    card.className = "family-photo-card";
    card.innerHTML = `
      <div class="family-photo-thumb">
        ${item.src ? `<img src="${item.src}" alt="${item.caption}" loading="lazy" />` : PLACEHOLDER_SVG}
      </div>
      <p>${item.caption}</p>
    `;
    if (item.src) {
      card.addEventListener("click", () => openLightbox(item.src, item.caption));
    }
    gallery.appendChild(card);
  });
}

function openLightbox(src, caption) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  document.getElementById("lightbox").classList.remove("hidden");
}

const closeLightboxBtn = document.getElementById("closeLightbox");
if (closeLightboxBtn) {
  closeLightboxBtn.addEventListener("click", () => {
    document.getElementById("lightbox").classList.add("hidden");
  });
}
const lightboxEl = document.getElementById("lightbox");
if (lightboxEl) {
  lightboxEl.addEventListener("click", e => {
    if (e.target.id === "lightbox") e.currentTarget.classList.add("hidden");
  });
}

initPhotos();

/* ==================== COPY ADDRESS & WHATSAPP RSVP + THANK YOU ==================== */
const copyAddressBtn = document.getElementById("copyAddressBtn");
if (copyAddressBtn) {
  copyAddressBtn.addEventListener("click", () => {
    const addr = document.getElementById("venueAddressText").textContent;
    navigator.clipboard.writeText(addr).then(() => showToast("Address copied!"));
  });
}

const rsvpForm = document.getElementById("rsvpForm");
const rsvpThankYouBox = document.getElementById("rsvpThankYouBox");
const tyGuestName = document.getElementById("tyGuestName");
const sendAnotherRsvpBtn = document.getElementById("sendAnotherRsvpBtn");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", e => {
    e.preventDefault();
    const nameInput = document.getElementById("guestName");
    const wishInput = document.getElementById("guestWish");
    const name = nameInput.value.trim();
    const countEl = document.getElementById("guestCount");
    const countLine = countEl ? `%0A*Guests:* ${encodeURIComponent(countEl.value)}` : "";
    const wish = wishInput.value.trim() || "Wishing Neha & Rahul a very happy married life!";

    const msg = `॥ श्री गणेशाय नमः ॥%0A*Wedding RSVP (Neha Weds Rahul)*%0A%0A*Name:* ${encodeURIComponent(name)}${countLine}%0A*Blessings:* ${encodeURIComponent(wish)}`;

    burstMarigold();
    showToast("🙏 धन्यवाद! शुभ आशीर्वाद के लिए आभार।");

    if (tyGuestName) tyGuestName.textContent = `आदरणीय ${name} जी,`;
    if (rsvpThankYouBox) {
      rsvpForm.classList.add("hidden");
      rsvpThankYouBox.classList.remove("hidden");
    }

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  });
}

if (sendAnotherRsvpBtn && rsvpForm && rsvpThankYouBox) {
  sendAnotherRsvpBtn.addEventListener("click", () => {
    rsvpForm.reset();
    rsvpThankYouBox.classList.add("hidden");
    rsvpForm.classList.remove("hidden");
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2500);
}

/* ==================== 6 PREMIUM UPGRADES LOGIC ==================== */

// 1. VIP Personalized Guest Name (?guest=Ramesh+Sharma+Ji)
(function initVipGuest() {
  const params = new URLSearchParams(window.location.search);
  const guestName = params.get("guest");
  if (!guestName || !guestName.trim()) return;

  const cleanName = guestName.trim();
  const text = `॥ विशेष आमंत्रण: श्री ${cleanName} एवं परिवार ॥`;

  const scrollBanner = document.getElementById("vipGuestBannerScroll");
  const cardBanner = document.getElementById("vipGuestBannerCard");
  if (scrollBanner) {
    scrollBanner.textContent = text;
    scrollBanner.classList.remove("hidden");
  }
  if (cardBanner) {
    cardBanner.textContent = text;
    cardBanner.classList.remove("hidden");
  }
})();

// 2. Mobile Left / Right Finger Swipe Navigation
(function initSwipeNav() {
  const wrapper = document.querySelector(".pages-wrapper");
  if (!wrapper) return;
  let startX = 0;
  let startY = 0;

  wrapper.addEventListener("touchstart", e => {
    startX = e.changedTouches[0].screenX;
    startY = e.changedTouches[0].screenY;
  }, { passive: true });

  wrapper.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].screenX - startX;
    const dy = e.changedTouches[0].screenY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToPage(currentPage + 1); // Swipe Left -> Next
      else goToPage(currentPage - 1);        // Swipe Right -> Prev
    }
  }, { passive: true });
})();

// 3. Subtle Floating Gold Dust Sparkles
(function initGoldDust() {
  const canvas = document.getElementById("goldDustCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const dust = Array.from({ length: 32 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1 + Math.random() * 2.2,
    vy: -0.25 - Math.random() * 0.45,
    vx: (Math.random() - 0.5) * 0.3,
    alpha: 0.2 + Math.random() * 0.55
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dust.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -5) { d.y = canvas.height + 5; d.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 227, 156, ${d.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

// 4. Music Button Glow Sync
if (typeof bgMusic !== "undefined") {
  bgMusic.addEventListener("play", () => {
    const btn = document.getElementById("musicToggle");
    if (btn) btn.classList.add("playing");
  });
  bgMusic.addEventListener("pause", () => {
    const btn = document.getElementById("musicToggle");
    if (btn) btn.classList.remove("playing");
  });
}

// 5. Floating Pushp Varsha (Flower Shower) Button
const pushpBtn = document.getElementById("pushpVarshaBtn");
if (pushpBtn) {
  pushpBtn.addEventListener("click", () => {
    burstMarigold();
    showToast("🌸 पुष्प वर्षा!");
  });
}