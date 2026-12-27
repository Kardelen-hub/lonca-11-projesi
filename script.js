// MOBİL MENÜ

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#mainNav");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// MENÜ LİNKİNE TIKLANDIĞINDA MENÜYÜ KAPAT

document.querySelectorAll("#mainNav a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});

// ÇOCUKLAR VE VELİLER SEKME SİSTEMİ

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {

        tabButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        tabPanels.forEach((panel) => {
            panel.classList.remove("active");
        });

        button.classList.add("active");

        const targetPanel = document.getElementById(
            button.dataset.target
        );

        if (targetPanel) {
            targetPanel.classList.add("active");
        }
    });
});

// ÖN KAYIT FORMU

const registrationForm = document.querySelector("#registrationForm");
const formMessage = document.querySelector("#formMessage");

if (registrationForm) {

    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        if (formMessage) {
            formMessage.textContent =
                "Form kontrolü tamamlandı. Bu demo sürümünde bilgiler kaydedilmez.";
        }

        registrationForm.reset();
    });
}
