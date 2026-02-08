// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.onclick = () => {
  navLinks.classList.toggle("active");
};

const li = document.getElementsByTagName("li");
Array.from(li).forEach((item) => {
  item.onclick = () => {
    navLinks.classList.remove("active");
  };
});

// DARK/LIGHT TOGGLE
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light")
    ? "☀️"
    : "🌙";
});

// TYPING ANIMATION
const typingText = ["Frontend Developer", "JavaScript Expert", "UI/UX Lover"];
let index = 0,
  charIndex = 0;
const typingElement = document.getElementById("typing");
function type() {
  if (charIndex < typingText[index].length) {
    typingElement.textContent += typingText[index].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}
function erase() {
  if (charIndex > 0) {
    typingElement.textContent = typingText[index].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    index = (index + 1) % typingText.length;
    setTimeout(type, 300);
  }
}
document.addEventListener("DOMContentLoaded", type);

// SCROLLREVEAL
ScrollReveal().reveal(".section", {
  distance: "60px",
  duration: 1000,
  easing: "ease-in-out",
  origin: "bottom",
  interval: 200,
});
ScrollReveal().reveal(".project", {
  distance: "50px",
  duration: 800,
  easing: "ease-in-out",
  origin: "bottom",
  interval: 100,
});
ScrollReveal().reveal(".timeline-item.left", {
  origin: "left",
  distance: "100px",
  duration: 1000,
  easing: "ease-in-out",
  interval: 200,
});
ScrollReveal().reveal(".timeline-item.right", {
  origin: "right",
  distance: "100px",
  duration: 1000,
  easing: "ease-in-out",
  interval: 200,
});

// 3D TILT PROJECT CARDS
VanillaTilt.init(document.querySelectorAll(".project"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.3,
});

// GITHUB PROJECTS AUTO-LOAD
const githubProjects = document.getElementById("githubProjects");
fetch("https://api.github.com/users/paulsontiti/repos")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((repo) => {
      const div = document.createElement("div");
      // Assign category based on name for filter
      let category = "web";
      if (repo.name.toLowerCase().includes("ai")) category = "ai";
      div.className = `project ${category}`;
      div.innerHTML = `
            <h3>${repo.name}</h3>
            <p>${repo.description || "No description"}</p>
            <a href="${repo.html_url}" target="_blank" class="btn">View Repo</a>
        `;
      githubProjects.appendChild(div);
    });
    VanillaTilt.init(document.querySelectorAll(".project"), {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.3,
    });
  });

// PROJECT FILTERS
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      const projects = document.querySelectorAll(".project");
      projects.forEach((project) => {
        if (filter === "all") project.classList.remove("hide");
        else if (project.classList.contains(filter))
          project.classList.remove("hide");
        else project.classList.add("hide");
      });
    });
  });
});

// PARTICLES HERO BACKGROUND
particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    color: { value: "#d41837" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 5 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ff0019",
      opacity: 0.4,
      width: 3,
    },
    move: { enable: true, speed: 2 },
  },
  interactivity: {
    detect_on: "canvas",
    events: { onhover: { enable: true, mode: "repulse" } },
  },
});

// SKILL BAR FILL
const skillSections = document.querySelectorAll(".skill");
const skillPercent = { html: 95, css: 90, js: 85, react: 80 };
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progress = entry.target.querySelector(".progress");
        const span = progress.querySelector(".percent");
        let target = 0;
        if (progress.classList.contains("html")) target = skillPercent.html;
        if (progress.classList.contains("css")) target = skillPercent.css;
        if (progress.classList.contains("js")) target = skillPercent.js;
        if (progress.classList.contains("react")) target = skillPercent.react;
        let width = 0;
        const interval = setInterval(() => {
          if (width >= target) clearInterval(interval);
          else {
            width++;
            progress.style.width = width + "%";
            span.textContent = width + "%";
          }
        }, 15);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);
skillSections.forEach((skill) => observer.observe(skill));
