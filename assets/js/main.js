(function () {
  // ---------- 1. Ambil nama tamu dari URL: index.html?to=Nama%20Tamu ----------
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get("to") || params.get("nama") || "";
  const guestName = rawName.trim()
    ? decodeURIComponent(rawName).replace(/\+/g, " ")
    : CONFIG.defaultGuestName;

  document.querySelectorAll("#coverGuestName, #guestNameIntro, #guestNameRsvp").forEach((el) => {
    if (el) el.textContent = guestName;
  });

  // ---------- 2. Isi data acara dari CONFIG ----------
  document.getElementById("coverChildName").textContent = CONFIG.childNickname;
  document.getElementById("childNameMain").textContent = CONFIG.childName;
  document.getElementById("childParents").textContent = "Putri dari " + CONFIG.parentNames;
  document.getElementById("openingVerse").textContent = CONFIG.openingVerse;
  document.getElementById("invitationMessage").textContent = CONFIG.invitationMessage;
  document.getElementById("closingMessage").textContent = CONFIG.closingMessage;

  document.getElementById("eventVenue").textContent = CONFIG.venueName;
  document.getElementById("eventAddress").textContent = CONFIG.address;
  document.getElementById("eventTime").textContent =
    CONFIG.timeStart + (CONFIG.timeEnd ? " - " + CONFIG.timeEnd : "");
  document.getElementById("eventTimezone").textContent = CONFIG.timezone || "";
  document.getElementById("mapsLink").href = CONFIG.mapsUrl;

  const eventDateTime = new Date(CONFIG.eventDate + "T" + CONFIG.timeStart + ":00");
  document.getElementById("eventDateLong").textContent = eventDateTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // ---------- 3. Tombol konfirmasi WhatsApp ----------
  const waMessage = `Assalamu'alaikum, saya *${guestName}* mengonfirmasi kehadiran pada acara Khitanan ${CONFIG.childNickname}.`;
  const waNumberClean = CONFIG.waNumber.replace(/[^\d]/g, "");
  document.getElementById("waBtn").href =
    `https://wa.me/${waNumberClean}?text=${encodeURIComponent(waMessage)}`;

  // ---------- 4. Cover: tombol buka undangan ----------
  const cover = document.getElementById("cover");
  const openBtn = document.getElementById("openBtn");
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      cover.classList.add("hidden");
      document.body.style.overflow = "auto";
    });
  }

  // ---------- 5. Countdown ----------
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDateTime.getTime() - now;

    const els = {
      d: document.getElementById("cdDays"),
      h: document.getElementById("cdHours"),
      m: document.getElementById("cdMinutes"),
      s: document.getElementById("cdSeconds"),
    };

    if (distance <= 0) {
      els.d.textContent = els.h.textContent = els.m.textContent = els.s.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    els.d.textContent = String(days).padStart(2, "0");
    els.h.textContent = String(hours).padStart(2, "0");
    els.m.textContent = String(minutes).padStart(2, "0");
    els.s.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------- 6. Update judul tab ----------
  document.title = `Undangan Khitanan ${CONFIG.childNickname}`;
})();
