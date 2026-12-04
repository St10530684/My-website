// 1. MENU TOGGLE - keep yours, just made safe
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. YEAR
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 3. CONTACT FORM - with validation + success message
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("formMessage");

    if (name === "" || !email.includes("@") || !email.includes(".")) {
      event.preventDefault(); // STOP - don't send if invalid
      msg.textContent = "Please enter a valid name and email address.";
      msg.style.color = "red";
      return;
    }
    // If valid, LET it send to FormSubmit
    msg.textContent = `Thank you, ${name}! Sending your message...`;
    msg.style.color = "green";
  });
}


// 4. SEARCH - works with YOUR gallery (images, not divs)
const searchBox = document.getElementById("searchBox");
if (searchBox) {
  searchBox.addEventListener("input", function() {
    let word = this.value.toLowerCase().trim();
    document.querySelectorAll(".gallery-grid img").forEach(img => {
      let text = (img.alt + " " + img.src).toLowerCase();
      img.style.display = text.includes(word) ? "block" : "none";
    });
  });
}

// 5. LIGHTBOX - works with YOUR gallery
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
if (lightbox && lightboxImg) {
  document.querySelectorAll(".gallery-grid img").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.style.display = "flex";
    });
  });
  const closeBtn = document.getElementById("lightboxClose");
  if (closeBtn) closeBtn.addEventListener("click", () => lightbox.style.display = "none");
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });
}