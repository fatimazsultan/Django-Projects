// ===============================
// FADE IN ON SCROLL
// ===============================

const fadeElements = document.querySelectorAll('.fade-in');

function checkScroll() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add('show');
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);


// ===============================
// HERO BUTTON SCROLL TO MENU
// ===============================

const orderBtn = document.querySelector('.btn');
const menuSection = document.querySelector('.menu');

orderBtn.addEventListener('click', () => {
    menuSection.scrollIntoView({ behavior: "smooth" });
});


// ===============================
// SEARCH FILTER FUNCTION
// ===============================

const searchInput = document.querySelector('.search-section input');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('keyup', () => {
    const searchValue = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const drinkName = card.innerText.toLowerCase();

        if (drinkName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});


// ===============================
// FORM SUBMIT POPUP
// ===============================

const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // stop page refresh
    alert("🎉 Thank you! Your order has been submitted successfully!");
    form.reset();
});