(() => {
  const form = document.getElementById("ownersForm");
  if (!form) return;
  const preview = document.getElementById("ownersContactPicker");
  const previewTitle = preview.querySelector("[data-owner-preview-title]");
  const messageField = preview.querySelector("[data-owner-message]");
  const copyStatus = preview.querySelector("[data-owner-copy-status]");
  const channels = preview.querySelector("[data-owner-channels]");
  const destinations = [...channels.querySelector("template").content.children];
  let draft;

  form.hidden = false;
  form.addEventListener("invalid", event => {
    const extra = event.target.closest("details");
    if (extra) extra.open = true;
  }, true);

  form.addEventListener("input", event => {
    event.target.setCustomValidity?.("");
    draft = undefined;
    preview.hidden = true;
    messageField.value = "";
    copyStatus.textContent = "";
    for (const link of destinations) {
      link.removeAttribute("href");
      link.remove();
    }
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of [form.elements.name, form.elements.location]) {
      field.setCustomValidity(field.value.trim() ? "" : "عبّي هذا الحقل قبل تجهيز الرسالة.");
    }
    if (!form.reportValidity()) return;

    const value = (name, fallback = "غير محدد") => form.elements[name].value.trim() || fallback;
    const ltr = name => {
      const text = value(name, "");
      return text ? "\u2066" + text + "\u2069" : "غير محدد";
    };
    const services = new FormData(form).getAll("ownersService").join("، ");
    const message = `مرحباً THARA،
بدي أستفسر عن التعاون بخصوص فيلا.

الاسم: ${value("name")}
رقم الهاتف: ${ltr("phone")}
اسم الفيلا: ${value("villaName")}
الموقع: ${value("location")}
عدد الغرف: ${ltr("rooms")}
حالة الفيلا: ${value("status")}
الخدمات المطلوبة: ${services || "غير محدد"}
رابط الفيلا: ${ltr("social")}

التفاصيل:
${value("details", "لا توجد تفاصيل إضافية")}`;

    draft = { message };
    messageField.value = draft.message;
    copyStatus.textContent = "";
    for (const link of destinations) {
      link.href = "https://wa.me/" + link.dataset.ownerNumber + "?text=" + encodeURIComponent(draft.message);
    }
    channels.append(...destinations);
    preview.hidden = false;
    previewTitle.scrollIntoView({ behavior: window.tharaReducedMotion() ? "auto" : "smooth", block: "nearest" });
    previewTitle.focus({ preventScroll: true });
  });

  preview.querySelector("[data-owner-edit]").addEventListener("click", () => form.elements.name.focus());
  preview.querySelector("[data-owner-copy]").addEventListener("click", async () => {
    const attempt = draft;
    if (!attempt) return;
    try {
      await navigator.clipboard.writeText(attempt.message);
      if (draft === attempt) copyStatus.textContent = "تم نسخ رسالة التعاون.";
    } catch {
      if (draft !== attempt) return;
      messageField.focus();
      messageField.select();
      copyStatus.textContent = "الرسالة محدّدة. انسخها من الحقل.";
    }
  });
})();
