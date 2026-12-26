/* Ramin Sadat - manual product store
   Matched to current index.html IDs: storeGrid, storeSearch, storeCategory.
*/
(() => {
  "use strict";
  document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.getElementById("storeGrid");
    if (!grid) return;
    const search = document.getElementById("storeSearch");
    const categorySelect = document.getElementById("storeCategory");
    let products = [];
    const el = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const safeUrl = (value) => {
      try {
        const url = new URL(value);
        return ["https:", "http:"].includes(url.protocol) ? url.href : "";
      } catch { return ""; }
    };
    function render() {
      const query = (search?.value || "").trim().toLocaleLowerCase("fa");
      const category = categorySelect?.value || "همه";
      const shown = products.filter((p) => {
        const categoryOK = category === "همه" || p.category === category;
        const searchable = `${p.name || ""} ${p.description || ""} ${p.category || ""}`.toLocaleLowerCase("fa");
        return categoryOK && searchable.includes(query);
      });
      grid.replaceChildren();
      if (!shown.length) {
        grid.append(el("p", "store-empty", products.length
          ? "محصولی با این جست‌وجو یا دسته‌بندی پیدا نشد."
          : "هنوز محصولی ثبت نشده است. محصولات بعداً در همین بخش نمایش داده می‌شوند."));
        return;
      }
      shown.forEach((p) => {
        const card = el("article", "store-card");
        const photo = el("div", "store-photo");
        const imageUrl = safeUrl(p.image || "");
        if (imageUrl) {
          const image = el("img");
          image.src = imageUrl; image.alt = p.name || "تصویر محصول"; image.loading = "lazy";
          photo.append(image);
        } else photo.append(el("span", "store-placeholder", "تصویر محصول"));
        const body = el("div", "store-card-body");
        body.append(el("span", "store-category", p.category || "محصول"));
        body.append(el("h3", "", p.name || "محصول بدون نام"));
        body.append(el("p", "", p.description || ""));
        if (p.price) body.append(el("strong", "store-price", p.price));
        const actions = el("div", "store-actions");
        const productUrl = safeUrl(p.url || "");
        if (productUrl) {
          const link = el("a", "store-link", "مشاهده محصول ↗");
          link.href = productUrl; link.target = "_blank";
          link.rel = "nofollow sponsored noopener noreferrer";
          actions.append(link);
        } else actions.append(el("span", "store-empty", "لینک محصول هنوز ثبت نشده است."));
        body.append(actions); card.append(photo, body); grid.append(card);
      });
    }
    try {
      const response = await fetch("./products.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      products = Array.isArray(data) ? data : (Array.isArray(data.products) ? data.products : []);
      render();
    } catch (error) {
      console.error("Ramin Sadat store:", error);
      grid.replaceChildren(el("p", "store-empty", "بارگذاری محصولات انجام نشد. فایل products.json را در ریشهٔ مخزن بررسی کنید."));
    }
    search?.addEventListener("input", render);
    categorySelect?.addEventListener("change", render);
  });
})();
