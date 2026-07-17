// Text that will be typed into the SABULA heading
const text = "ISABABI SABULA LULENZI";
let i = 0;

// This function types one character at a time into the heading
function typeWriter() {
    const target = document.getElementById("SABULA");
    if (target && i < text.length) {
        target.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100); // wait 100ms before typing the next character
    }
}

// Start the typing effect when the page finishes loading
window.onload = typeWriter;

// Select the two divs that should appear/disappear smoothly
const divs = document.querySelectorAll(".card, .car");

// Create an observer that watches when the divs enter or leave the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // If the div is visible, add the show class
            entry.target.classList.add("show");
        } else {
            // If the div has left the screen, remove the show class
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.3 // start showing when 30% of the div is visible
});

// Start observing each div
divs.forEach((div) => observer.observe(div));