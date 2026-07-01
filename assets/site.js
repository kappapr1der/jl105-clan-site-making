(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem("jl105-lang");
  const preferred = stored === "en" ? "en" : "ru";

  function setLanguage(lang) {
    root.lang = lang;
    document.querySelectorAll("[data-ru][data-en]").forEach((node) => {
      node.textContent = node.dataset[lang];
    });
    document.querySelectorAll("[data-set-lang]").forEach((button) => {
      button.classList.toggle("active", button.dataset.setLang === lang);
    });
    localStorage.setItem("jl105-lang", lang);
  }

  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.setLang));
  });

  setLanguage(preferred);
})();
