document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message!');
    this.reset();
});

const projectTitles = document.querySelectorAll('.card-title');
const portfolioSection = document.getElementById('portfolio');

projectTitles.forEach(function(title) {
    title.addEventListener('click', function() {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        portfolioSection.style.backgroundColor = randomColor;
    });
});