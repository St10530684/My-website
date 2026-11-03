const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
 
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
 
document.getElementById("year").textContent = new Date().getFullYear();
 
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  document.getElementById("formMessage").textContent =
    `Thank you, ${name}! Your message has been prepared. This demo form does not send emails yet.`;
  event.target.reset();
});
