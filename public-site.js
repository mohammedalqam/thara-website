(() => {
  document.documentElement.classList.add("public-js");
  const number = new Intl.NumberFormat("ar-PS-u-nu-arab");
  const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jerusalem" }).format(new Date());
  const whatsapp = (phone, message) => "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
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
    const departure = form.elements.departure;
    const guests = form.elements.guests;
    const error = form.querySelector("[data-inquiry-error]");
    const result = document.querySelector("[data-inquiry-result]");
    const primary = result.querySelector("[data-inquiry-primary]");
    const alt = document.querySelector("[data-inquiry-alternate]");
    const baseAlt = alt.href;
    const manual = result.querySelector("[data-inquiry-copy-fallback]");
    const copyStatus = result.querySelector("[data-inquiry-copy-status]");
    let message = "";

    function setDateBounds() {
      arrival.min = today();
      departure.min = arrival.value >= arrival.min ? arrival.value : arrival.min;
    }

    function clearFormState() {
      for (const field of [arrival, departure, guests]) field.removeAttribute("aria-invalid");
      error.hidden = true;
      result.hidden = true;
      manual.hidden = true;
      copyStatus.textContent = "";
      alt.href = baseAlt;
      message = "";
    }

    function alertField(field, text) {
      error.textContent = text;
      error.hidden = false;
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }

    form.hidden = false;
    form.noValidate = true;
    setDateBounds();
    form.addEventListener("input", () => {
      setDateBounds();
      clearFormState();
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      clearFormState();
      setDateBounds();
      if (!arrival.validity.valid) {
        alertField(arrival, "اختار تاريخ زيارة من اليوم وطالع.");
        return;
      }
      if (departure.value && (!departure.validity.valid || departure.value <= arrival.value)) {
        alertField(departure, "اختار تاريخ مغادرة بعد تاريخ الزيارة.");
        return;
      }
      if (!guests.validity.valid) {
        alertField(guests, "عدد الضيوف لازم يكون بين ١ و" + number.format(Number(guests.max)) + ".");
        return;
      }
      message = [
        "مرحبًا ثرا، بدي أستفسر عن " + form.dataset.villaName + " في أريحا.",
        "تاريخ الزيارة: " + arrival.value,
        ...(departure.value ? ["تاريخ المغادرة: " + departure.value] : []),
        "عدد الضيوف: " + guests.value,
        "ممكن تأكدولي التوفر والسعر وشروط الحجز؟",
      ].join("\n");
      primary.href = whatsapp(form.dataset.primaryNumber, message);
      alt.href = whatsapp(form.dataset.altNumber, message);
      result.hidden = false;
      primary.focus();
    });

    result.querySelector("[data-inquiry-copy]").addEventListener("click", async () => {
      const draft = message;
      try {
        await navigator.clipboard.writeText(draft);
        if (draft === message) copyStatus.textContent = "تم نسخ رسالة الاستفسار.";
      } catch {
        if (draft !== message) return;
        manual.hidden = false;
        const field = manual.querySelector("textarea");
        field.value = draft;
        field.focus();
        field.select();
        copyStatus.textContent = "انسخ نص الرسالة من الحقل.";
      }
    });
  }

  const gallery = document.querySelector("[data-public-gallery]");
  const photos = [...document.querySelectorAll("[data-gallery-photo]")];
  if (gallery && typeof gallery.showModal === "function" && photos.length) {
    const image = gallery.querySelector("[data-gallery-image]");
    const caption = gallery.querySelector("[data-gallery-caption]");
    let index = 0;
    let opener;
    function showPhoto(position) {
      index = (position + photos.length) % photos.length;
      image.src = photos[index].href;
      image.alt = photos[index].querySelector("img").alt;
      caption.textContent = number.format(index + 1) + " / " + number.format(photos.length);
    }
    photos.forEach((link, position) => link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(position);
      gallery.showModal();
    }));
    gallery.querySelector("[data-gallery-close]").addEventListener("click", () => gallery.close());
    gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => showPhoto(index - 1));
    gallery.querySelector("[data-gallery-next]").addEventListener("click", () => showPhoto(index + 1));
    gallery.addEventListener("click", event => { if (event.target === gallery) gallery.close(); });
    gallery.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") showPhoto(index + 1);
      if (event.key === "ArrowRight") showPhoto(index - 1);
    });
    gallery.addEventListener("close", () => opener?.focus());
  }

  // The event payload contains only the action and the catalog slug. No analytics service is called here.
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[data-track]");
    if (!link) return;
    document.dispatchEvent(new CustomEvent("thara:engagement", {
      detail: { action: link.dataset.track, villa: link.closest("[data-villa-slug]")?.dataset.villaSlug },
    }));
  });
})();
