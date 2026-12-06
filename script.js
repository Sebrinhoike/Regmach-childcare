document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });

  // 2. Programme Age-Group Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const programmeCards = document.querySelectorAll(".programme-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.getAttribute("data-filter");

      programmeCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (selectedCategory === "all" || selectedCategory === cardCategory) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 3. Parent FAQ Accordion
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const parentItem = question.parentElement;
      const symbol = question.querySelector("span");
      const isOpen = parentItem.classList.toggle("open");
      symbol.textContent = isOpen ? "−" : "?";
    });
  });

  // 4. Tour Booking Form Validation & Confirmation
  const tourForm = document.getElementById("tourForm");
  const formFeedback = document.getElementById("formFeedback");

  tourForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("parentName").value.trim();
    const ageGroup = document.getElementById("childAge").value;
    const visitDate = document.getElementById("visitDate").value;

    if (!name || !ageGroup || !visitDate) {
      formFeedback.style.color = "#c0392b";
      formFeedback.textContent = "Please complete all required fields.";
      return;
    }

    formFeedback.style.color = "#2f7a5b";
    formFeedback.textContent = `Thank you, ${name}! Your tour request for the ${ageGroup} programme on ${visitDate} has been received.`;
    tourForm.reset();
  });

  // 5. Dynamic Footer Year
  document.getElementById("year").textContent = new Date().getFullYear();
});
