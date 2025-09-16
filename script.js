document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("toggle-contrast");
    const themeLink = document.getElementById("theme-link");
  
    // Проверяем сохранённый режим
    const highContrastOn = localStorage.getItem("highContrast") === "true";
  
    if (highContrastOn) {
      enableHighContrast();
    } else {
      disableHighContrast();
    }
  
    toggleBtn.addEventListener("click", () => {
      if (toggleBtn.getAttribute("aria-pressed") === "true") {
        disableHighContrast();
      } else {
        enableHighContrast();
      }
    });
  
    function enableHighContrast() {
      // Подключаем дополнительный файл стилей
      if (!document.getElementById("high-contrast-style")) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "styles-high-contrast.css";
        link.id = "high-contrast-style";
        document.head.appendChild(link);
      }
      toggleBtn.setAttribute("aria-pressed", "true");
      toggleBtn.textContent = "Обычная версия";
      toggleBtn.setAttribute("aria-label", "Отключить версию для слабовидящих");
      localStorage.setItem("highContrast", "true");
    }
  
    function disableHighContrast() {
      const highContrastLink = document.getElementById("high-contrast-style");
      if (highContrastLink) {
        highContrastLink.remove();
      }
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.textContent = "Версия для слабовидящих";
      toggleBtn.setAttribute("aria-label", "Включить версию для слабовидящих");
      localStorage.setItem("highContrast", "false");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    // ... существующий код переключения контраста ...
  
    updateProfileLink();
  });
  
  function updateProfileLink() {
    const profileLink = document.getElementById("profile-link");
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user && profileLink) {
      profileLink.style.display = "inline";
    } else if (profileLink) {
      profileLink.style.display = "none";
    }
  }
  