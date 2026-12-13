(() => {
  const labels = { all: "すべて", male: "男性", female: "女性", other: "その他" };
  const requestedGender = new URLSearchParams(window.location.search).get("gender");
  const initialGender = Object.hasOwn(labels, requestedGender) ? requestedGender : "all";

  document.querySelectorAll("[data-works]").forEach((section) => {
    const filters = section.querySelector("[data-works-filters]");
    const buttons = [...section.querySelectorAll("[data-gender-filter]")];
    const items = [...section.querySelectorAll("[data-work-gender]")];
    const moreLink = section.querySelector("[data-works-more]");
    const status = section.querySelector("[data-works-status]");
    if (!filters || buttons.length === 0 || items.length === 0) return;

    const applyFilter = (gender) => {
      let visibleCount = 0;
      items.forEach((item) => {
        const value = ["male", "female"].includes(item.dataset.workGender) ? item.dataset.workGender : "other";
        const visible = gender === "all" || value === gender;
        item.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      buttons.forEach((button) => {
        const active = button.dataset.genderFilter === gender;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (moreLink) {
        moreLink.href = gender === "all" ? "works.html" : `works.html#gender=${gender}`;
      }
      if (status) status.textContent = `${labels[gender]}：${visibleCount}件を表示`;
      const empty = section.querySelector("[data-works-empty]");
      if (empty) empty.hidden = visibleCount > 0;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.genderFilter));
    });
    applyFilter(initialGender);
    filters.hidden = false;
  });
})();
