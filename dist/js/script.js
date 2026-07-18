const menu = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

// Fungsi untuk menutup menu dan mengembalikan ikon
const closeMenu = () => {
  navbar.classList.remove("active");
  menu.className = "fa-solid fa-bars";
};

menu.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menu.className = navbar.classList.contains("active")
    ? "fa-solid fa-x"
    : "fa-solid fa-bars";
});

document
  .querySelectorAll(".navbar a")
  .forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("scroll", closeMenu);

// Fungsi untuk mengatur tema gelap dan terang
const themeToggle = document.querySelector("#theme-toggle");

function FirstTheme() {
  const saveTheme = localStorage.getItem("apply-theme");

  const themeLight = window.matchMedia("(prefers-color-scheme: dark").matches;

  if (saveTheme === "dark" || (!saveTheme && themeLight)) {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.classList.replace("fa-moon", "fa-sun");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.classList.replace("fa-sun", "fa-moon");
  }
}

FirstTheme();

themeToggle.addEventListener("click", () => {
  const rootElement = document.documentElement;

  if (rootElement.getAttribute("data-theme") === "dark") {
    rootElement.removeAttribute("data-theme");
    themeToggle.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("apply-theme", "light");
  } else {
    rootElement.setAttribute("data-theme", "dark");
    themeToggle.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("apply-theme", "dark");
  }
});

// Fungsi untuk mengatur tombol scroll
const scrollUp = document.querySelector(".scroll-up");

window.onscroll = () => {
  if (window.scrollY > 500) {
    scrollUp.classList.add("scroll-active");
  } else {
    scrollUp.classList.remove("scroll-active");
  }
};

// Fungsi untuk Contact Form
const contactForm = document.getElementById("formContact");
const submitBtn = contactForm.querySelector(".btn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  contactForm.classList.remove("was-validated");

  if (!contactForm.checkValidity()) {
    contactForm.classList.add("was-validated");
    return;
  }

  submitBtn.innerText = "Sending...";
  submitBtn.disabled = true;

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    number: document.getElementById("number").value,
    subject: document.getElementById("subject")?.value || "",
    message: document.querySelector('textarea[name="message"]').value,
    honeypot: document.getElementById("honeypot").value,
  };

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      swal({
        title: "success",
        text: "Message sent successfully! I will contact you soon.",
        icon: "success",
      });
      contactForm.reset();
    } else {
      swal({
        title: "Error!",
        text: "Server error. Please try again later.",
        icon: "error",
      });
    }
  } catch (error) {
    swal({
      title: "Network Error!",
      text: "Network error. Please check your internet connection.",
      icon: "warning",
    });
  } finally {
    submitBtn.innerText = "Send Message";
    submitBtn.disabled = false;
  }
});

// Fungsi untuk tombol read more di hp
const readMoreBtn = document.getElementById("readMoreBtn");
const aboutText = document.getElementById("aboutText");

if (readMoreBtn && aboutText) {
  readMoreBtn.addEventListener("click", () => {
    aboutText.classList.toggle("expanded");

    if (aboutText.classList.contains("expanded")) {
      readMoreBtn.textContent = "Read Less";
    } else {
      readMoreBtn.textContent = "Read More";

      aboutText.scrollIntoView({ behavior: "smooth" });
    }
  });
}
