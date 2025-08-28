// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Pricing Toggle Functionality
const pricingToggle = document.getElementById("pricing-toggle");
const monthlyPrices = document.querySelectorAll(".monthly-price");
const yearlyPrices = document.querySelectorAll(".yearly-price");
const toggleOptions = document.querySelectorAll(".toggle-option");

pricingToggle.addEventListener("change", function () {
  if (this.checked) {
    monthlyPrices.forEach((price) => price.classList.add("hidden"));
    yearlyPrices.forEach((price) => price.classList.remove("hidden"));
    toggleOptions[0].classList.remove("active");
    toggleOptions[1].classList.add("active");
  } else {
    monthlyPrices.forEach((price) => price.classList.remove("hidden"));
    yearlyPrices.forEach((price) => price.classList.add("hidden"));
    toggleOptions[0].classList.add("active");
    toggleOptions[1].classList.remove("active");
  }
});

// Testimonial Slider
const testimonials = document.querySelectorAll(".testimonial");
const indicators = document.querySelectorAll(".indicator");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((testimonial) => testimonial.classList.remove("active"));
  indicators.forEach((indicator) => indicator.classList.remove("active"));

  testimonials[index].classList.add("active");
  indicators[index].classList.add("active");
  currentTestimonial = index;
}

// Next testimonial
nextBtn.addEventListener("click", () => {
  let nextIndex = currentTestimonial + 1;
  if (nextIndex >= testimonials.length) nextIndex = 0;
  showTestimonial(nextIndex);
});

// Previous testimonial
prevBtn.addEventListener("click", () => {
  let prevIndex = currentTestimonial - 1;
  if (prevIndex < 0) prevIndex = testimonials.length - 1;
  showTestimonial(prevIndex);
});

// Indicator click
indicators.forEach((indicator) => {
  indicator.addEventListener("click", () => {
    const index = parseInt(indicator.getAttribute("data-index"));
    showTestimonial(index);
  });
});

// Auto-rotate testimonials
setInterval(() => {
  let nextIndex = currentTestimonial + 1;
  if (nextIndex >= testimonials.length) nextIndex = 0;
  showTestimonial(nextIndex);
}, 5000);

// Sticky Navigation on Scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  header.classList.toggle("sticky", window.scrollY > 0);
});

// Add sticky class to header
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  header.classList.toggle("sticky", window.scrollY > 0);
});

// Add CSS for sticky header
const style = document.createElement("style");
style.textContent = `
    .header.sticky {
        position: fixed;
        background-color: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        animation: slideDown 0.3s ease;
    }
    
    @keyframes slideDown {
        from { transform: translateY(-100%); }
        to { transform: translateY(0); }
    }
`;
document.head.appendChild(style);
