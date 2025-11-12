window.addEventListener("load", () => {
    const modal = document.getElementById("modal");
    const closeModal = document.getElementById("closeModal");

    modal.style.display = "flex";

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

})

document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // On arrête d'observer une fois visible
                }
            });
        },
        {
            threshold: 0.3 // visible à 30% dans le viewport
        }
    );

    fadeElements.forEach((el) => observer.observe(el));
});