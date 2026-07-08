const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const contactForm = document.querySelector("[data-contact-form]");

window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true }
);

menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
  menuToggle.classList.toggle("open");
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.classList.remove("open");
  });
});

document.querySelectorAll(".faq-list article button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest("article");
    item.classList.toggle("open");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Invitation enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nEvent: ${data.get("event")}\n\nMessage:\n${data.get("message")}`
  );
  window.location.href = `mailto:hello@theshaadiscrolls.com?subject=${subject}&body=${body}`;
  const button = contactForm.querySelector("button");
  const original = button.textContent;
  button.textContent = "Opening Email...";
  setTimeout(() => {
    button.textContent = original;
  }, 2500);
});
