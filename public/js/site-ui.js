/**
 * Site-wide UI interactions for arizkinewbie.com.
 * Externalized so CSP script-src requires zero 'unsafe-inline'.
 */
(() => {
  if (typeof window === "undefined") return;
  if (window.__siteUiInitialized) return;
  window.__siteUiInitialized = true;

  const isEn = document.documentElement.lang === "en";

  // A. Press thumbnail error fallback (replaces inline onerror=)
  const hideBrokenThumb = (img) => {
    const thumb = img.closest(".press-thumb");
    if (thumb) thumb.style.display = "none";
  };

  document.addEventListener(
    "error",
    (e) => {
      if (e.target instanceof HTMLImageElement && e.target.closest(".press-thumb")) {
        hideBrokenThumb(e.target);
      }
    },
    true
  );

  document.querySelectorAll(".press-thumb img").forEach((img) => {
    if (img instanceof HTMLImageElement && img.complete && img.naturalWidth === 0) {
      hideBrokenThumb(img);
    }
  });

  // B. Navigation popover, mobile drawer, keyboard Escape, and desktop scroll backdrop
  document.addEventListener("click", (e) => {
    const target = e.target instanceof HTMLElement ? e.target : null;
    const moreBtn = target?.closest("[data-more-toggle]");
    const popover = document.getElementById("menu-lainnya");

    if (moreBtn instanceof HTMLElement && popover) {
      e.stopPropagation();
      const willOpen = !popover.classList.contains("open");
      popover.classList.toggle("open", willOpen);
      popover.setAttribute("aria-hidden", String(!willOpen));
      moreBtn.setAttribute("aria-expanded", String(willOpen));
      return;
    }

    if (popover?.classList.contains("open") && !target?.closest("#menu-lainnya")) {
      popover.classList.remove("open");
      popover.setAttribute("aria-hidden", "true");
      document.querySelector("[data-more-toggle]")?.setAttribute("aria-expanded", "false");
    }

    const btn = target?.closest("[data-menu-toggle]");
    if (btn instanceof HTMLElement) {
      e.stopPropagation();
      const nav = document.getElementById(btn.getAttribute("aria-controls") ?? "");
      if (!nav) return;
      const willOpen = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(willOpen));
      nav.classList.toggle("open", willOpen);
      nav.inert = !willOpen;
      return;
    }

    const openNav = document.querySelector(".nav-main.open");
    if (openNav && !target?.closest(".nav-main") && !target?.closest("[data-menu-toggle]")) {
      const toggleBtn = document.querySelector("[data-menu-toggle]");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
      openNav.classList.remove("open");
      openNav.inert = true;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const popover = document.getElementById("menu-lainnya");
    const moreBtn = document.querySelector("[data-more-toggle]");
    if (popover?.classList.contains("open")) {
      popover.classList.remove("open");
      popover.setAttribute("aria-hidden", "true");
      if (moreBtn instanceof HTMLElement) {
        moreBtn.setAttribute("aria-expanded", "false");
        moreBtn.focus();
      }
    }
    const openNav = document.querySelector(".nav-main.open");
    const btn = document.querySelector("[data-menu-toggle]");
    if (openNav && openNav.classList.contains("open")) {
      if (btn instanceof HTMLElement) {
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
      openNav.classList.remove("open");
      openNav.inert = true;
    }
  });

  window.matchMedia("(min-width:1024px)").addEventListener("change", (e) => {
    if (!e.matches) return;
    const openNav = document.querySelector(".nav-main.open");
    const btn = document.querySelector("[data-menu-toggle]");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (openNav) {
      openNav.classList.remove("open");
      openNav.inert = false;
    }
  });

  const updateScrolled = () => {
    const bar = document.querySelector(".bar");
    if (bar) bar.classList.toggle("bar--scrolled", window.scrollY > 24);
  };
  updateScrolled();
  window.addEventListener("scroll", updateScrolled, { passive: true });

  // C. News year filter (/berita/ and /en/berita/)
  const newsGrid = document.getElementById("news-grid");
  const newsButtons = document.querySelectorAll(".filter-pill");
  if (newsGrid && newsButtons.length > 0) {
    const newsCards = newsGrid.querySelectorAll(".press-card");
    const countEl = document.getElementById("news-count");

    newsButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const yr = btn.getAttribute("data-year") || "all";
        newsButtons.forEach((b) => b.classList.remove("filter-pill--active"));
        btn.classList.add("filter-pill--active");

        let visible = 0;
        newsCards.forEach((card) => {
          const show = yr === "all" || card.getAttribute("data-year") === yr;
          card.style.display = show ? "flex" : "none";
          if (show) visible += 1;
        });

        if (countEl) {
          countEl.textContent = isEn
            ? `Showing ${visible} articles`
            : `Menampilkan ${visible} berita`;
        }
      });
    });
  }

  // D. Policy briefs category filter (/pemikiran/ and /en/pemikiran/)
  const briefsGrid = document.getElementById("briefs-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (briefsGrid && filterBtns.length > 0) {
    const briefCards = briefsGrid.querySelectorAll(".brief-card");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
        btn.classList.add("filter-btn--active");

        const filter = btn.getAttribute("data-filter") ?? "all";
        briefCards.forEach((card) => {
          if (filter === "all" || card.getAttribute("data-category") === filter) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // E. Interactive WhatsApp Message Builder (/kontak/ and /en/kontak/)
  const btnSend = document.getElementById("btn-send-wa");
  const needPills = document.querySelectorAll("#need-options .option-pill");
  const timePills = document.querySelectorAll("#time-options .option-pill");
  if (btnSend instanceof HTMLAnchorElement && needPills.length > 0 && timePills.length > 0) {
    let selectedNeed =
      document.querySelector("#need-options .option-pill--active")?.getAttribute("data-val") ?? "";
    let selectedTime =
      document.querySelector("#time-options .option-pill--active")?.getAttribute("data-val") ?? "";

    const inpName = document.getElementById("inp-name");
    const inpOrg = document.getElementById("inp-org");
    const inpNote = document.getElementById("inp-note");

    const updateWaLink = () => {
      const name = inpName instanceof HTMLInputElement ? inpName.value.trim() : "";
      const org = inpOrg instanceof HTMLInputElement ? inpOrg.value.trim() : "";
      const note = inpNote instanceof HTMLTextAreaElement ? inpNote.value.trim() : "";

      let text = isEn
        ? `Hi Arizki, I would like to discuss ${selectedNeed}.\n`
        : `Halo Arizki, saya ingin berdiskusi mengenai ${selectedNeed}.\n`;
      text += isEn
        ? `Target timeline: ${selectedTime}.\n`
        : `Target waktu: ${selectedTime}.\n`;
      if (name) text += isEn ? `Name: ${name}\n` : `Nama: ${name}\n`;
      if (org) text += isEn ? `Organization: ${org}\n` : `Institusi/Perusahaan: ${org}\n`;
      if (note) text += isEn ? `Topic/Note: ${note}\n` : `Catatan/Topik: ${note}\n`;

      btnSend.href = `https://wa.me/6282289486808?text=${encodeURIComponent(text)}`;
    };

    needPills.forEach((p) => {
      p.addEventListener("click", () => {
        needPills.forEach((x) => x.classList.remove("option-pill--active"));
        p.classList.add("option-pill--active");
        selectedNeed = p.getAttribute("data-val") ?? "";
        updateWaLink();
      });
    });

    timePills.forEach((p) => {
      p.addEventListener("click", () => {
        timePills.forEach((x) => x.classList.remove("option-pill--active"));
        p.classList.add("option-pill--active");
        selectedTime = p.getAttribute("data-val") ?? "";
        updateWaLink();
      });
    });

    inpName?.addEventListener("input", updateWaLink);
    inpOrg?.addEventListener("input", updateWaLink);
    inpNote?.addEventListener("input", updateWaLink);

    updateWaLink();
  }
})();
