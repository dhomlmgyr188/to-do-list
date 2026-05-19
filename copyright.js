export function initCopyrightYear() {
    const years = document.querySelectorAll(".year");

    years.forEach((year) => {
        year.textContent = `© ${new Date().getFullYear()}`;
    });
}