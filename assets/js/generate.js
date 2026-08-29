(function () {
  const baseUrlInput = document.getElementById("baseUrl");
  const guestListInput = document.getElementById("guestList");
  const generateBtn = document.getElementById("generateBtn");
  const resultList = document.getElementById("resultList");
  const emptyHint = document.getElementById("emptyHint");
  const bulkActions = document.getElementById("bulkActions");
  const copyAllBtn = document.getElementById("copyAllBtn");

  // Auto-fill base URL: alamat sekarang, arahkan ke index.html
  const currentDir = window.location.href.replace(/generate\.html.*$/, "");
  baseUrlInput.value = currentDir + "index.html";

  let generatedLinks = []; // { name, url }

  function buildLink(baseUrl, name) {
    const url = new URL(baseUrl);
    url.searchParams.set("to", name);
    return url.toString();
  }

  function formattedEventDate() {
    const dt = new Date(CONFIG.eventDate + "T" + CONFIG.timeStart + ":00");
    return dt.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // Pesan undangan islami yang elegan, dipakai untuk tombol salin & bagikan WhatsApp.
  function buildInvitationMessage(name, url) {
    const time = CONFIG.timeStart + (CONFIG.timeEnd ? " - " + CONFIG.timeEnd : "");
    return [
      "Assalamu'alaikum Warahmatullahi Wabarakatuh",
      "",
      `Kepada Yth. Bapak/Ibu/Saudara/i *${name}*`,
      "",
      "Dengan mengucap syukur kehadirat Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk berkenan hadir serta memberikan doa restu pada acara Khitanan ananda kami:",
      "",
      `*${CONFIG.childName}*`,
      "",
      `🗓️ ${formattedEventDate()}`,
      `🕐 Pukul ${time} ${CONFIG.timezone || ""}`.trim(),
      `📍 ${CONFIG.venueName}, ${CONFIG.address}`,
      "",
      "Berikut undangan digital lengkapnya, mohon dibuka ya:",
      url,
      "",
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.",
      "",
      "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
    ].join("\n");
  }

  function render() {
    resultList.innerHTML = "";

    if (generatedLinks.length === 0) {
      emptyHint.style.display = "block";
      bulkActions.style.display = "none";
      return;
    }

    emptyHint.style.display = "none";
    bulkActions.style.display = "flex";

    generatedLinks.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "result-item";

      const waText = encodeURIComponent(buildInvitationMessage(item.name, item.url));

      row.innerHTML = `
        <div class="result-item__info">
          <div class="result-item__name">${escapeHtml(item.name)}</div>
          <div class="result-item__link">${escapeHtml(item.url)}</div>
        </div>
        <div class="result-item__actions">
          <button class="icon-btn" data-copy-index="${index}" title="Salin pesan undangan">
            <img class="icon icon--sm" src="assets/img/icons/clipboard.svg" alt="Salin" />
          </button>
          <a class="icon-btn" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener" title="Bagikan via WhatsApp">
            <img class="icon icon--sm" src="assets/img/icons/mobile.svg" alt="Bagikan" />
          </a>
        </div>
      `;

      resultList.appendChild(row);
    });

    resultList.querySelectorAll("[data-copy-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-copy-index"));
        const item = generatedLinks[idx];
        copyText(buildInvitationMessage(item.name, item.url), btn);
      });
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function copyText(text, btnEl) {
    navigator.clipboard.writeText(text).then(() => {
      if (btnEl) {
        const icon = btnEl.querySelector("img");
        const originalSrc = icon ? icon.getAttribute("src") : null;
        if (icon) icon.setAttribute("src", "assets/img/icons/check.svg");
        btnEl.classList.add("copied");
        setTimeout(() => {
          if (icon && originalSrc) icon.setAttribute("src", originalSrc);
          btnEl.classList.remove("copied");
        }, 1200);
      }
    });
  }

  generateBtn.addEventListener("click", () => {
    let baseUrl = baseUrlInput.value.trim();
    if (!baseUrl) {
      alert("Isi alamat website undangan terlebih dahulu.");
      return;
    }
    if (!/^https?:\/\//i.test(baseUrl)) {
      baseUrl = "https://" + baseUrl;
    }

    const names = guestListInput.value
      .split("\n")
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    if (names.length === 0) {
      alert("Isi minimal satu nama tamu.");
      return;
    }

    try {
      generatedLinks = names.map((name) => ({ name, url: buildLink(baseUrl, name) }));
      render();
    } catch (e) {
      alert("Alamat website tidak valid. Contoh yang benar: https://undangan-kamu.vercel.app/");
    }
  });

  copyAllBtn.addEventListener("click", () => {
    const all = generatedLinks
      .map((item) => buildInvitationMessage(item.name, item.url))
      .join("\n\n— — — — —\n\n");
    const label = copyAllBtn.querySelector(".label");
    navigator.clipboard.writeText(all).then(() => {
      const icon = copyAllBtn.querySelector("img");
      if (icon) icon.setAttribute("src", "assets/img/icons/check.svg");
      if (label) label.textContent = "Tersalin!";
      setTimeout(() => {
        if (icon) icon.setAttribute("src", "assets/img/icons/clipboard.svg");
        if (label) label.textContent = "Salin Semua Pesan";
      }, 1200);
    });
  });

  render();
})();
