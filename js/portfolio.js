document.addEventListener("DOMContentLoaded", function () {
  // Manejo del tema oscuro/claro
  const toggleThemeBtn = document.getElementById("toggleTheme");
  const themeIcon = toggleThemeBtn.querySelector("img");

  // Cargar tema preferido
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.classList.toggle("dark-theme", savedTheme === "dark");
  updateThemeIcon(savedTheme);

  toggleThemeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    const theme = isDark ? "dark" : "light";
    localStorage.setItem("theme", theme);
    updateThemeIcon(theme);
    updateSocialIcons(theme);
  });

  function updateThemeIcon(theme) {
    themeIcon.src = `assets/theme_${theme}.png`;
    themeIcon.alt = `Icono de tema ${theme}`;
  }

  // Manejo de pestañas
  const portfolioBtn = document.getElementById("portfolioBtn");
  const skillsBtn = document.getElementById("skillsBtn");
  const portfolioSection = document.getElementById("portfolioSection");
  const skillsSection = document.getElementById("skillsSection");

  // Función para cambiar pestañas
  function switchTab(tab) {
    if (tab === "portfolio") {
      portfolioSection.classList.add("active");
      skillsSection.classList.remove("active");
      portfolioBtn.classList.add("active");
      skillsBtn.classList.remove("active");
    } else {
      skillsSection.classList.add("active");
      portfolioSection.classList.remove("active");
      skillsBtn.classList.add("active");
      portfolioBtn.classList.remove("active");
    }
  }

  portfolioBtn.addEventListener("click", () => switchTab("portfolio"));
  skillsBtn.addEventListener("click", () => switchTab("skills"));

  // Año actual en el footer
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Actualizar imágenes según el tema
  function updateSocialIcons(theme) {
    document.querySelectorAll(".social-links img").forEach((img) => {
      const platform = img.alt.toLowerCase();
      img.src = `assets/${platform}_${theme}.png`;
    });
  }

  // Inicializar
  updateSocialIcons(savedTheme);
});

/*
// click for buttons
const portfolio = document.querySelector('#portfolio');
const portfolioBtn = document.querySelector('#portfolio-btn');
const skills = document.querySelector('#skills');
const skillsBtn = document.querySelector('#skills-btn');

const fechaP = document.querySelector('footer p');
const fecha = new Date();
fechaP.innerHTML += fecha.getFullYear();

portfolioBtn.addEventListener('click', (event) => {
    skills.style.display = 'none';
    portfolio.style.display = 'flex';
    skillsBtn.classList.remove('active-btn');
    portfolioBtn.classList.add('active-btn');
});

skillsBtn.addEventListener('click', (event) => {
    portfolio.style.display = 'none';
    skills.style.display = 'flex';
    portfolioBtn.classList.remove('active-btn');
    skillsBtn.classList.add('active-btn');
});

// Light and Dark Mode
document.addEventListener('DOMContentLoaded', () => {
    const toggleThemeButton = document.querySelector('#toggleTheme');
    const themeIcon = document.querySelectorAll('img[alt="theme icon"]');
    const githubLogo = document.querySelectorAll('img[alt="github logo"]');
    const linkedinLogo = document.querySelectorAll('img[alt="linkedin logo"]');
    const emailLogo = document.querySelectorAll('img[alt="email logo"]');

    const lightLogos = {
        github: "assets/github_light.png",
        linkedin: "assets/linkedin_light.png",
        email: "assets/email_light.png",
        theme: "assets/theme_light.png",
    };
    const darkLogos = {
        github: "assets/github_dark.png",
        linkedin: "assets/linkedin_dark.png",
        email: "assets/email_dark.png",
        theme: "assets/theme_dark.png",
    };

    function setTheme(isDark) {
        themeIcon.forEach(icon => {
            icon.src = isDark ? darkLogos.theme : lightLogos.theme;
        });
        githubLogo.forEach(icon => {
            icon.src = isDark ? darkLogos.github : lightLogos.github;
        });
        linkedinLogo.forEach(icon => {
            icon.src = isDark ? darkLogos.linkedin : lightLogos.linkedin;
        });
        emailLogo.forEach(icon => {
            icon.src = isDark ? darkLogos.email : lightLogos.email;
        });
    }

    toggleThemeButton.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('isDark', isDark);
        setTheme(isDark);
    });

    const loadTheme = () => {
        const isDark = localStorage.getItem('isDark') === 'true';
        document.body.classList.toggle('dark-theme', isDark);
        setTheme(isDark);
    };

    loadTheme();
});*/
