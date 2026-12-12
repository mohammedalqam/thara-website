(() => {
  function openLinkedAnswer() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!(target instanceof HTMLDetailsElement)) return;
    target.open = true;
    target.scrollIntoView({ block: "start" });
  }

  openLinkedAnswer();
  addEventListener("hashchange", openLinkedAnswer);
})();
