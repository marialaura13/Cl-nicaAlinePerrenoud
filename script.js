const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const galleryItems = document.querySelectorAll(".gallery-card");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const procedureItems = document.querySelectorAll(".procedure-item");
const procedureImage = document.getElementById("procedureImage");
const procedureTitle = document.getElementById("procedureTitle");
const procedureText = document.getElementById("procedureText");

const toggleHeaderBackground = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

const toggleMenu = () => {
  mainNav.classList.toggle("open");
  menuToggle.classList.toggle("open");
};

const updateProcedure = (item) => {
  const image = item.dataset.image;
  const title = item.dataset.title;
  const text = item.dataset.text;

  procedureItems.forEach((button) => button.classList.toggle("active", button === item));
  if (procedureImage && procedureTitle && procedureText) {
    procedureImage.src = image;
    procedureImage.alt = title;
    procedureTitle.textContent = title;
    procedureText.textContent = text;
  }
};

const openLightbox = (src, alt = "Imagem ampliada") => {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("visible");
  lightbox.setAttribute("aria-hidden", "false");
};

const closeLightbox = () => {
  lightbox.classList.remove("visible");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
};

menuToggle.addEventListener("click", toggleMenu);
window.addEventListener("scroll", toggleHeaderBackground);
window.addEventListener("load", toggleHeaderBackground);

procedureItems.forEach((item) => {
  item.addEventListener("mouseenter", () => updateProcedure(item));
  item.addEventListener("focus", () => updateProcedure(item));
  item.addEventListener("click", (event) => {
    event.preventDefault();
    updateProcedure(item);
  });
});

if (procedureItems.length > 0) {
  updateProcedure(procedureItems[0]);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const fullSrc = item.dataset.full;
    const alt = item.querySelector("img")?.alt || "Imagem ampliada";
    openLightbox(fullSrc, alt);
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightboxBackdrop.addEventListener("click", closeLightbox);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
    }
  });
});
