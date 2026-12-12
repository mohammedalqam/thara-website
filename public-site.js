(() => {
  const root = document.documentElement;
  root.classList.add("public-js");
  const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const motionToggle = document.querySelector("[data-motion-toggle]");
  try {
    if (localStorage.getItem("thara-motion") === "reduced") root.dataset.motion = "reduced";
  } catch { /* The setting works for the current page without storage. */ }
  window.tharaReducedMotion = () => Boolean(motion?.matches || root.dataset.motion === "reduced");
  if (motionToggle) {
    function updateMotion() {
      const reduced = window.tharaReducedMotion();
      root.classList.toggle("motion-ready", !reduced);
      motionToggle.setAttribute("aria-pressed", String(reduced));
      motionToggle.disabled = Boolean(motion?.matches);
      motionToggle.textContent = motion?.matches ? "الحركة مخففة" : reduced ? "تفعيل الحركة" : "تقليل الحركة";
      document.dispatchEvent(new Event("thara:motionchange"));
    }
    motionToggle.addEventListener("click", () => {
      const choice = window.tharaReducedMotion() ? "full" : "reduced";
      root.dataset.motion = choice;
      try { localStorage.setItem("thara-motion", choice); } catch { /* Keep the current choice. */ }
      updateMotion();
    });
    motion?.addEventListener?.("change", updateMotion);
    motionToggle.hidden = false;
    updateMotion();
  }

  const menuButton = document.getElementById("menuButton");
  const nav = document.getElementById("mainNav");
  if (menuButton && nav) {
    const header = menuButton.closest("header");
    const menuOpen = () => nav.classList.contains("active");
    function setMenu(open) {
      nav.classList.toggle("active", open);
      menuButton.classList.toggle("active", open);
      document.body.classList.toggle("menu-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    }
    menuButton.addEventListener("click", () => setMenu(!menuOpen()));
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });
    header.addEventListener("focusout", event => {
      if (event.relatedTarget && !header.contains(event.relatedTarget) && menuOpen()) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuOpen()) {
        setMenu(false);
        menuButton.focus();
      }
    });
    document.addEventListener("click", event => {
      if (menuOpen() && !header.contains(event.target)) setMenu(false);
    });
    addEventListener("resize", () => {
      if (innerWidth > 704 && menuOpen()) setMenu(false);
    });
  }

  const otherContacts = document.querySelector("details.whatsapp-picker");
  if (otherContacts) {
    document.addEventListener("click", event => {
      if (otherContacts.open && !otherContacts.contains(event.target)) otherContacts.open = false;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && otherContacts.open) {
        otherContacts.open = false;
        if (otherContacts.contains(document.activeElement)) otherContacts.querySelector("summary").focus();
      }
    });
  }

  const actions = new Set(["catalog_open", "villa_open", "inquiry_draft", "whatsapp_open", "owner_whatsapp_open"]);
  window.tharaEngagement = (action, villa) => {
    if (!actions.has(action)) return;
    const detail = { action };
    if (villa) detail.villa = villa;
    document.dispatchEvent(new CustomEvent("thara:engagement", { detail }));
  };

  const number = new Intl.NumberFormat("ar-PS-u-nu-arab");
  const back = document.querySelector("[data-back-to-villas]");
  if (back && document.referrer) {
    const source = new URL(document.referrer);
    const href = new URL(back.href);
    if (source.origin === location.origin && source.pathname === href.pathname) {
      for (const field of ["guests", "rooms", "feature"]) {
        if (source.searchParams.has(field)) href.searchParams.set(field, source.searchParams.get(field));
      }
      try {
        const previous = JSON.parse(sessionStorage.getItem("thara-catalog-return"));
        const villa = document.querySelector(".public-detail").dataset.villaSlug;
        if (previous?.source === source.href && previous.villa === villa) href.hash = "villa-" + villa;
      } catch { /* The filtered catalog link is usable without storage. */ }
      back.href = href.href;
    }
  }

  const form = document.querySelector("[data-villa-inquiry]");
  if (form) {
    const arrival = form.elements.arrival;
    const dock = document.querySelector("[data-villa-mobile-action]");
    const headingAction = document.querySelector("[data-villa-heading-action]");
    const inquiry = form.closest("#inquire");
    if (dock && headingAction && inquiry && "IntersectionObserver" in window) {
      function updateDock() {
        const panel = inquiry.getBoundingClientRect();
        const pastHeading = headingAction.getBoundingClientRect().bottom <= 70;
        const panelVisible = panel.top < innerHeight - 70 && panel.bottom > 70;
        dock.hidden = !pastHeading || panelVisible;
      }
      const observer = new IntersectionObserver(updateDock, { rootMargin: "-70px 0px -70px" });
      observer.observe(headingAction);
      observer.observe(inquiry);
      document.body.classList.add("villa-dock-ready");
      dock.querySelector("[data-villa-jump]").addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        if (location.hash !== "#inquire") history.pushState(history.state, "", "#inquire");
        inquiry.scrollIntoView({ block: "start" });
        arrival.focus({ preventScroll: true });
      });
    }
  }

  const share = document.querySelector("[data-villa-share]");
  if (share) {
    const field = share.querySelector("input[readonly]");
    const button = share.querySelector("[data-villa-copy-link]");
    const status = share.querySelector("[data-villa-share-status]");
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = "تم نسخ رابط الفيلا.";
      } catch {
        field.focus();
        field.select();
        status.textContent = "الرابط محدّد. انسخه من الحقل.";
      }
    });
  }

  const gallery = document.querySelector("[data-public-gallery]");
  const photos = [...document.querySelectorAll("[data-gallery-photo]")];
  if (gallery && typeof gallery.showModal === "function" && photos.length) {
    const image = gallery.querySelector("[data-gallery-image]");
    const caption = gallery.querySelector("[data-gallery-caption]");
    const error = gallery.querySelector("[data-gallery-error]");
    const stage = gallery.querySelector("[data-gallery-stage]");
    const closeButton = gallery.querySelector("[data-gallery-close]");
    const expand = document.querySelector("[data-gallery-open]");
    const fadeDuration = Number.parseFloat(getComputedStyle(gallery).getPropertyValue("--motion-feedback"));
    const closeTapWindow = 500;
    let index = 0;
    let revision = 0;
    let opener;
    let touch;
    let fade;
    let lastSwipe = -Infinity;
    let closeTouch;

    async function loadPhoto(src) {
      const pending = new Image();
      pending.src = src;
      await pending.decode();
      return pending.src;
    }

    async function showPhoto(position) {
      fade?.cancel();
      index = (position + photos.length) % photos.length;
      const request = ++revision;
      const tile = photos[index];
      const preview = tile.querySelector("img");
      const label = number.format(index + 1) + " من " + number.format(photos.length);
      let source;
      try {
        source = await loadPhoto(tile.href);
      } catch {
        if (request !== revision) return;
        try {
          source = await loadPhoto(preview.currentSrc || preview.src);
        } catch { /* Keep the viewer open and let the visitor move to another photo. */ }
      }
      if (request !== revision || !gallery.open) return;
      const wasShowing = !image.hidden;
      error.hidden = Boolean(source);
      image.hidden = !source;
      caption.textContent = label + (source ? " · " + preview.alt : " · الصورة غير متوفرة");
      if (!source) return;
      image.src = source;
      image.alt = preview.alt;
      if (wasShowing && !window.tharaReducedMotion() && !document.hidden && fadeDuration > 0) {
        fade = image.animate?.([{ opacity: .7 }, { opacity: 1 }], { duration: fadeDuration });
      }
    }

    function openGallery(trigger, position) {
      opener = trigger;
      const preview = photos[position].querySelector("img");
      if (preview.complete && preview.naturalWidth) {
        image.src = preview.currentSrc || preview.src;
        image.alt = preview.alt;
        image.hidden = false;
      }
      gallery.showModal();
      showPhoto(position);
    }

    if (expand) {
      expand.hidden = false;
      expand.setAttribute("aria-haspopup", "dialog");
      expand.addEventListener("click", () => openGallery(expand, 0));
    }
    photos.forEach((link, position) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        openGallery(link, position);
      });
    });
    function stopFade() { fade?.cancel(); }
    motion?.addEventListener?.("change", stopFade);
    document.addEventListener("thara:motionchange", stopFade);
    document.addEventListener("visibilitychange", stopFade);
    addEventListener("pagehide", stopFade);
    closeButton.addEventListener("click", () => gallery.close());
    // A rapid tap after a swipe may deliver touch events without a synthesized click.
    closeButton.addEventListener("touchstart", event => {
      closeTouch = event.touches.length === 1 && performance.now() - lastSwipe < closeTapWindow
        ? event.touches[0] : undefined;
    }, { passive: true });
    closeButton.addEventListener("touchmove", event => {
      const finger = event.touches[0];
      if (closeTouch && (event.touches.length !== 1 ||
          Math.hypot(finger.clientX - closeTouch.clientX, finger.clientY - closeTouch.clientY) > 12)) {
        closeTouch = undefined;
      }
    }, { passive: true });
    closeButton.addEventListener("touchcancel", () => { closeTouch = undefined; }, { passive: true });
    closeButton.addEventListener("touchend", event => {
      const start = closeTouch;
      closeTouch = undefined;
      const finger = event.changedTouches[0];
      if (!start || performance.now() - lastSwipe >= closeTapWindow ||
          !event.cancelable || event.touches.length || finger?.identifier !== start.identifier ||
          Math.hypot(finger.clientX - start.clientX, finger.clientY - start.clientY) > 12 ||
          !closeButton.contains(document.elementFromPoint(finger.clientX, finger.clientY))) return;
      event.preventDefault();
      gallery.close();
    }, { passive: false });
    gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => showPhoto(index - 1));
    gallery.querySelector("[data-gallery-next]").addEventListener("click", () => showPhoto(index + 1));
    gallery.addEventListener("click", event => {
      if (event.target !== gallery) return;
      const { left, right, top, bottom } = gallery.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) gallery.close();
    });
    gallery.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      showPhoto(index + (event.key === "ArrowLeft" ? 1 : -1));
    });
    stage.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" && event.isPrimary) touch = { x: event.clientX, y: event.clientY };
    });
    stage.addEventListener("pointerup", event => {
      if (!touch || !event.isPrimary || event.pointerType !== "touch") return;
      const dx = event.clientX - touch.x;
      const dy = event.clientY - touch.y;
      touch = undefined;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
        lastSwipe = performance.now();
        showPhoto(index + (dx < 0 ? 1 : -1));
      }
    });
    stage.addEventListener("pointercancel", () => { touch = undefined; });
    gallery.addEventListener("close", () => {
      revision++;
      stopFade();
      touch = undefined;
      lastSwipe = -Infinity;
      closeTouch = undefined;
      image.hidden = true;
      image.removeAttribute("src");
      caption.textContent = "";
      error.hidden = true;
      opener?.focus({ preventScroll: true });
    });
  }

  // Emit only the action and a public catalog slug. Nothing is sent to an analytics service.
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");
    if (event.defaultPrevented || !link) return;
    let action = link.dataset.track;
    if (!action && link.origin === location.origin && link.pathname.endsWith("/villas.html")) action = "catalog_open";
    window.tharaEngagement(action, link.closest("[data-villa-slug]")?.dataset.villaSlug);
  });
  document.addEventListener("submit", event => {
    if (!event.defaultPrevented && event.target.matches("form[data-catalog-entry]")) {
      window.tharaEngagement("catalog_open");
    }
  });
})();
