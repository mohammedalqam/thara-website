(() => {
  const filters = document.querySelector("[data-villa-filters]");
  const cards = [...document.querySelectorAll(".public-villa-card[data-villa-slug]")];
  const fields = [...filters.querySelectorAll("select")];
  const tools = document.querySelector("[data-catalog-tools]");
  const count = document.querySelector("[data-villa-count]");
  const active = document.querySelector("[data-catalog-active]");
  const empty = document.querySelector("[data-villa-empty]");
  const relax = document.querySelector("[data-catalog-relax]");
  const open = document.querySelector("[data-catalog-open]");
  const activeCount = document.querySelector("[data-catalog-active-count]");
  const dialog = document.querySelector("#catalogDialog");
  const inline = document.querySelector("[data-catalog-inline]");
  const mobile = matchMedia("(max-width: 639px)");
  const nativeDialog = typeof dialog.showModal === "function";
  const number = new Intl.NumberFormat("ar-PS-u-nu-arab");
  const plural = new Intl.PluralRules("ar");

  const fieldNames = { guests: "عدد الضيوف", rooms: "غرف النوم", feature: "المرافق" };
  const clearPriority = ["feature", "rooms", "guests"];

  function supportedValue(field, value) {
    const trimmed = value?.trim() || "";
    const normalized = field.name === "feature" ? trimmed :
      trimmed.replace(/[٠-٩۰-۹]/g, digit => String("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10));
    return [...field.options].some(option => option.value === normalized) ? normalized : "";
  }

  function matches(card, { guests, rooms, feature }) {
    return Number(card.dataset.capacity) >= Number(guests || 0) &&
      (!rooms || card.dataset.rooms === rooms) &&
      (!feature || card.dataset.features.split("|").includes(feature));
  }

  function resultText(total) {
    const label = { zero: "صفر نتائج", one: "فيلا واحدة", two: "فيلتان" };
    const category = plural.select(total);
    return label[category] || number.format(total) + (category === "few" ? " فلل" : " فيلا");
  }

  function render(selected) {
    let visible = 0;
    for (const card of cards) {
      card.hidden = !matches(card, selected);
      if (!card.hidden) visible++;
    }
    const announcement = resultText(visible);
    if (count.textContent !== announcement) count.textContent = announcement;
    empty.hidden = visible !== 0;

    const chosen = fields.filter(field => selected[field.name]);
    active.replaceChildren(...chosen.map(field => {
      const button = document.createElement("button");
      const label = fieldNames[field.name] + " · " + field.selectedOptions[0].textContent;
      button.type = "button";
      button.className = "catalog-chip";
      button.dataset.catalogRemove = field.name;
      button.setAttribute("aria-label", "إزالة فلتر " + label);
      button.append(label + " ");
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "×";
      button.append(icon);
      return button;
    }));
    active.hidden = chosen.length === 0;
    activeCount.hidden = chosen.length === 0;
    activeCount.textContent = chosen.length ? number.format(chosen.length) : "";

    const remove = visible ? undefined : clearPriority.find(key => selected[key] &&
      cards.some(card => matches(card, { ...selected, [key]: "" })));
    relax.hidden = !remove;
    relax.dataset.catalogRemove = remove || "";
    relax.textContent = remove ? "أزل فلتر " + fieldNames[remove] : "";
  }

  function apply(selected) {
    const url = new URL(location.href);
    for (const field of fields) {
      const value = selected[field.name] || "";
      field.value = value;
      const current = url.searchParams.getAll(field.name);
      if (value && (current.length !== 1 || current[0] !== value)) url.searchParams.set(field.name, value);
      if (!value && current.length) url.searchParams.delete(field.name);
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url);
    render(selected);
  }

  function restore() {
    const query = new URLSearchParams(location.search);
    const selected = Object.fromEntries(fields.map(field => [field.name, supportedValue(field, query.get(field.name))]));
    apply(selected);
  }

  const selections = () => Object.fromEntries(new FormData(filters));

  function updateFilterLayout() {
    const useDialog = nativeDialog && mobile.matches;
    tools.classList.toggle("catalog-dialog-ready", useDialog);
    open.hidden = !useDialog;
    if (!useDialog && dialog.open) dialog.close();
  }

  if (nativeDialog) {
    open.addEventListener("click", () => {
      dialog.querySelector("[data-catalog-dialog-form]").append(filters);
      dialog.showModal();
      fields[0].focus();
    });
    dialog.querySelector("[data-catalog-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      inline.append(filters);
      restore();
      (open.hidden ? fields[0] : open).focus();
    });
    mobile.addEventListener("change", updateFilterLayout);
  }

  filters.addEventListener("change", () => {
    if (!dialog.open) apply(selections());
  });
  filters.addEventListener("submit", event => {
    event.preventDefault();
    apply(selections());
    if (dialog.open) dialog.close();
  });
  filters.addEventListener("reset", event => {
    event.preventDefault();
    for (const field of fields) field.value = "";
    if (!dialog.open) apply({});
  });

  active.addEventListener("click", event => {
    const button = event.target.closest("[data-catalog-remove]");
    if (!button) return;
    const index = [...active.children].indexOf(button);
    apply({ ...selections(), [button.dataset.catalogRemove]: "" });
    (active.children[Math.min(index, active.children.length - 1)] || count).focus();
  });
  relax.addEventListener("click", () => {
    apply({ ...selections(), [relax.dataset.catalogRemove]: "" });
    count.focus();
  });
  empty.querySelector("[data-villa-clear]").addEventListener("click", () => {
    apply({});
    count.focus();
  });

  document.querySelector(".public-card-grid").addEventListener("click", event => {
    const link = event.target.closest("a[data-track='villa_open']");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const source = new URL(location.href);
    source.hash = "";
    try {
      sessionStorage.setItem("thara-catalog-return", JSON.stringify({
        source: source.href,
        villa: link.closest("[data-villa-slug]").dataset.villaSlug,
      }));
    } catch { /* The referral URL still carries the active filters. */ }
  });

  restore();
  updateFilterLayout();
  tools.hidden = false;
  addEventListener("pageshow", restore);
  addEventListener("popstate", restore);
})();
