// Jerico's portfolio contact and profile links.
const PROFILE = {
  email: "jericochrish@gmail.com",
  linkedin: "https://www.linkedin.com/in/jerico-m-qwdqjbdf/",
  github: "https://github.com/jeric0-dev"
};

document.getElementById("email-link").href = `mailto:${PROFILE.email}`;
document.getElementById("linkedin-link").href = PROFILE.linkedin;
document.getElementById("github-link").href = PROFILE.github;
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
