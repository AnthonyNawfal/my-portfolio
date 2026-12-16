const revealEls = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15});

revealEls.forEach(function (el) {
    observer.observe(el);
});

const typingEl = document.querySelector("#typing");

if (typingEl) {
    const fullText = typingEl.textContent;
    typingEl.textContent = "";
    let index = 0;

    const typer = setInterval(function () {
        index++;
        typingEl.textContent = fullText.slice(0, index);

        if (index === fullText.length) {
            clearInterval(typer);
        } 
    }, 100);
}