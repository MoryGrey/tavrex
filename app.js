(() => {
  const STORAGE_KEY = "tavrexSession";

  const initLucide = () => {
    if (window.lucide?.createIcons) {
      window.lucide.createIcons({
        attrs: {
          "stroke-width": "1.6",
        },
      });
    }
  };

  const initAccordion = () => {
    const items = Array.from(document.querySelectorAll("[data-acc]"));
    for (const item of items) {
      const btn = item.querySelector("[data-acc-btn]");
      if (!btn) continue;
      btn.addEventListener("click", () => {
        const isOpen = item.getAttribute("data-open") === "true";
        for (const other of items) other.setAttribute("data-open", "false");
        item.setAttribute("data-open", isOpen ? "false" : "true");
      });
    }
    if (items[0]) items[0].setAttribute("data-open", "true");
  };

  const initAuthModal = () => {
    const modal = document.getElementById("auth-modal");
    const openBtn = document.getElementById("open-auth-modal");
    const closeBtn = document.getElementById("close-auth-modal");
    const form = document.getElementById("auth-form");
    const errEl = document.getElementById("auth-error");

    if (!modal || !openBtn || !form) return;

    const open = () => {
      modal.hidden = false;
      if (window.lockBody) window.lockBody();
      else document.body.style.overflow = "hidden";
      const first = form.querySelector("input");
      first?.focus();
      initLucide();
    };

    const close = () => {
      modal.hidden = true;
      if (window.unlockBody) window.unlockBody();
      else document.body.style.overflow = "";
      if (errEl) {
        errEl.classList.add("hidden");
        errEl.textContent = "";
      }
    };

    openBtn.addEventListener("click", open);
    closeBtn?.addEventListener("click", close);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const tid = String(fd.get("tid") || "")
        .trim()
        .replace(/\s+/g, "");
      const fio = String(fd.get("fio") || "").trim();

      if (!tid || !fio) return;

      if (tid !== "2006") {
        if (errEl) {
          errEl.textContent = "Демо-доступ: введите TAVREX ID 2006.";
          errEl.classList.remove("hidden");
        }
        return;
      }

      try {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            id: tid,
            name: fio,
            at: Date.now(),
          })
        );
      } catch {
        /* ignore */
      }

      window.location.href = "./dashboard.html";
    });
  };

  const boot = () => {
    initAccordion();
    initAuthModal();
    initLucide();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
