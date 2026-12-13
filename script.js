
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#mainNav");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}


document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});


const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    tabPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const targetPanel = document.getElementById(btn.dataset.target);
    if (targetPanel) {
      targetPanel.classList.add("active");
    }
  });
});


const registrationForm = document.querySelector("#registrationForm");
const formMessage = document.querySelector("#formMessage");

if (registrationForm) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formMessage) {
      formMessage.textContent =
        "Başvurunuz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.";
    }

    registrationForm.reset();
  });
}
