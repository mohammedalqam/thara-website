(() => {
  const bookingCalendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jerusalem" });
  const arabic = new Intl.NumberFormat("ar-PS-u-nu-arab");
  const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹";
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const arrivalError = "اختار تاريخ زيارة من اليوم وطالع.";
  // LTR isolates keep ISO dates ordered in the RTL preview and the WhatsApp draft.
  const messageDate = date => "\u2066" + date + "\u2069";

  function nextDate(date) {
    const day = new Date(date + "T00:00:00Z");
    day.setUTCDate(day.getUTCDate() + 1);
    return day.toISOString().split("T")[0].replace(/^\+0*/, "");
  }

  for (const form of document.querySelectorAll("[data-guest-inquiry]")) {
    const { arrival, departure, guests, villa, guestName, rooms, notes } = form.elements;
    const region = form.closest("[data-inquiry-region]");
    const error = form.querySelector("[data-inquiry-error]");
    const limit = form.querySelector("[data-inquiry-capacity-label]");
    const preview = region.querySelector("[data-inquiry-result]");
    const previewTitle = preview.querySelector("[data-inquiry-focus]");
    const messageField = preview.querySelector("[data-inquiry-message]");
    const channels = preview.querySelector("[data-inquiry-channels]");
    const destinations = [...channels.querySelector("template").content.children];
    const copyStatus = preview.querySelector("[data-inquiry-copy-status]");
    const handoff = preview.querySelector("[data-inquiry-handoff]");
    let draft;

    function syncDates() {
      const today = bookingCalendar.format(new Date());
      arrival.min = today;
      const bookedDate = datePattern.test(arrival.value) && arrival.value >= today ? arrival.value : today;
      departure.min = nextDate(bookedDate);
      return today;
    }

    function selectedCapacity() {
      return Number(villa?.selectedOptions[0]?.dataset.capacity || form.dataset.capacity) || 0;
    }

    function syncCapacity() {
      if (!limit) return;
      const capacity = selectedCapacity();
      limit.hidden = !capacity;
      limit.textContent = capacity ? " · حتى " + arabic.format(capacity) : "";
    }

    function clearPreview() {
      draft = undefined;
      preview.hidden = true;
      delete preview.dataset.villaSlug;
      messageField.value = "";
      copyStatus.textContent = "";
      handoff.hidden = true;
      for (const link of destinations) {
        link.removeAttribute("href");
        link.remove();
      }
    }

    function clearError() {
      error.hidden = true;
      error.textContent = "";
      for (const field of form.querySelectorAll('[aria-invalid="true"]')) {
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    }

    function markError(field, message, focus = true) {
      error.textContent = message;
      error.hidden = false;
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
      if (focus) field.focus();
    }

    function checkFreshDraft(event) {
      if (draft && draft.arrival >= syncDates()) return true;
      event.preventDefault();
      if (draft) {
        clearPreview();
        markError(arrival, arrivalError);
      }
      return false;
    }

    function restoreDateBounds() {
      const today = syncDates();
      if (draft && draft.arrival < today) {
        clearPreview();
        markError(arrival, arrivalError, false);
      }
    }

    form.hidden = false;
    form.noValidate = true;
    syncCapacity();
    syncDates();
    addEventListener("pageshow", restoreDateBounds);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) restoreDateBounds();
    });
    region.addEventListener("focusin", syncDates);
    function updateFields() {
      clearPreview();
      clearError();
      syncDates();
      syncCapacity();
    }
    form.addEventListener("input", updateFields);
    form.addEventListener("change", updateFields);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const previous = draft;
      clearPreview();
      clearError();
      const today = syncDates();
      if (!datePattern.test(arrival.value) || arrival.value < today || !arrival.validity.valid) {
        markError(arrival, arrivalError);
        return;
      }
      if (departure.validity.badInput || (departure.value &&
          (!datePattern.test(departure.value) || !departure.validity.valid))) {
        markError(departure, "اختار تاريخ مغادرة بعد تاريخ الزيارة.");
        return;
      }

      const enteredGuests = guests.value.trim().replace(/[٠-٩۰-۹]/g, digit => String(digits.indexOf(digit) % 10));
      const guestCount = Number(enteredGuests);
      const capacity = selectedCapacity();
      if (!/^\d+$/.test(enteredGuests) || !Number.isSafeInteger(guestCount) ||
          guestCount < 1 || (capacity && guestCount > capacity)) {
        const label = capacity ? "عدد الضيوف لازم يكون عددًا صحيحًا بين ١ و" + arabic.format(capacity) + "." :
          "أدخل عدد ضيوف صحيحًا من ١ وطالع.";
        markError(guests, label);
        return;
      }

      const villaName = form.dataset.villaName || (villa?.value && villa.selectedOptions[0].textContent.trim());
      const message = [
        villaName ? "مرحبًا ثرا، بدي أستفسر عن " + villaName + " في أريحا." : "مرحبًا ثرا، بدي أستفسر عن فلل أريحا.",
        ...(guestName?.value.trim() ? ["الاسم: " + guestName.value.trim()] : []),
        "تاريخ الزيارة: " + messageDate(arrival.value),
        ...(departure.value ? ["تاريخ المغادرة: " + messageDate(departure.value)] : []),
        "عدد الضيوف: " + guestCount,
        ...(rooms?.value ? ["غرف النوم المفضلة: " + rooms.value] : []),
        ...(notes?.value.trim() ? ["ملاحظات: " + notes.value.trim()] : []),
        "ممكن توضحولي التوفر والسعر الإجمالي وشروط الحجز؟",
      ].join("\n");

      draft = { arrival: arrival.value, message };
      messageField.value = draft.message;
      if (villa?.value) preview.dataset.villaSlug = villa.value;
      for (const link of destinations) {
        link.href = "https://wa.me/" + link.dataset.whatsappNumber + "?text=" + encodeURIComponent(draft.message);
      }
      channels.append(...destinations);
      preview.hidden = false;
      if (previous?.message !== message) {
        const slug = villa?.value || region.closest("[data-villa-slug]")?.dataset.villaSlug;
        window.tharaEngagement?.("inquiry_draft", slug);
      }
      previewTitle.scrollIntoView({
        block: "nearest",
        behavior: window.tharaReducedMotion?.() ? "auto" : "smooth",
      });
      previewTitle.focus({ preventScroll: true });
    });

    for (const link of destinations) {
      link.addEventListener("click", event => {
        if (checkFreshDraft(event)) handoff.hidden = false;
      });
    }
    preview.querySelector("[data-inquiry-edit]").addEventListener("click", () => {
      (villa || arrival).focus();
    });
    preview.querySelector("[data-inquiry-copy]").addEventListener("click", async event => {
      if (!checkFreshDraft(event)) return;
      const attempt = draft;
      try {
        await navigator.clipboard.writeText(attempt.message);
        if (draft === attempt) copyStatus.textContent = "تم نسخ رسالة الاستفسار.";
      } catch {
        if (draft !== attempt) return;
        messageField.focus();
        messageField.select();
        copyStatus.textContent = "الرسالة محدّدة. انسخها من الحقل.";
      }
    });
  }
})();
