"use strict";

const crochetToggle = document.querySelector("#croche");
const crochetGallery = document.querySelector("#croche-galeria");
const crochetAction = crochetToggle?.querySelector("[data-crochet-action]");

if (crochetToggle && crochetGallery && crochetAction) {
  crochetToggle.addEventListener("click", () => {
    const isExpanded = crochetToggle.getAttribute("aria-expanded") === "true";
    crochetToggle.setAttribute("aria-expanded", String(!isExpanded));
    crochetGallery.hidden = isExpanded;
    crochetAction.textContent = isExpanded ? "Ver fotos" : "Ocultar fotos";

    if (!isExpanded) {
      crochetGallery.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

const artisanByPhoto = {
  "BlusaEmCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "blusinhaAzulemcroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "blusinhaBrancaCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "CaminhoFeitoComComLacresCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "TapeteDuplaFaceCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "TapeteMonoFaceCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "TapeteEmCrocheCoracao.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "TapeteEmCrocheCoracaoMulticores.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "TapeteEmLequeRoxo.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "CamisaDeCroche.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "SacolinhaParaPapelHigienico.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "Camisa Branca Feminina Branca.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "JogoDeBanheiroAzul.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogodeBanheiroCroche.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogoDeCozinha3PecasVermelho.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogoDeCozinhaAmarelo.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogoDeCozinhaDuplaFaceMarron.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogodeCozinhaDuplaFacePretoComCru.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogodeCozinhaPretoeBranco.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "JogodeCozinhaTunisianoAzul.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "TapetesEmDuasPecasAmareloECru.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "TapetesEmDuasPecasCrucomVerde.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "Jogo de Tapete 3 Pecas Verde.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "Jogo de Tapete 3 Pecas Vermelho.jpeg": { name: "Maria Angela", phone: "5543998410806" }
};

document.querySelectorAll(".product-card img").forEach((image) => {
  const photoName = image.getAttribute("src").split("/").pop();
  const artisan = artisanByPhoto[photoName];

  if (!artisan) return;

  const productName = image.closest(".product-card")?.querySelector("figcaption")?.textContent.trim();
  const message = encodeURIComponent(`Tenho interesse em: ${productName}`);
  const link = document.createElement("a");

  link.href = `https://wa.me/${artisan.phone}?text=${message}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Falar com ${artisan.name} sobre ${productName}`);
  image.parentNode.insertBefore(link, image);
  link.appendChild(image);
});

setTimeout(() => {
  document.querySelectorAll(".product-card img").forEach((image) => {
    if (image.parentElement?.tagName === "A") return;

    const photoName = image.getAttribute("src").split("/").pop();
    const artisan = artisanByPhoto[photoName];
    if (!artisan) return;

    const productName = image.closest(".product-card")?.querySelector("figcaption")?.textContent.trim();
    const link = document.createElement("a");
    link.href = `https://wa.me/${artisan.phone}?text=${encodeURIComponent(`Tenho interesse em: ${productName}`)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Falar com ${artisan.name} sobre ${productName}`);
    image.parentNode.insertBefore(link, image);
    link.appendChild(image);
  });
}, 0);

const productCards = [...document.querySelectorAll(".product-card")];
const categoryFilters = [...document.querySelectorAll(".category-filter")];
const categoryEmpty = document.querySelector(".category-empty");

productCards.forEach((card) => {
  card.dataset.category = card.dataset.category || "croche";
});

categoryFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedCategory = filterButton.dataset.filter;
    let visibleProducts = 0;

    categoryFilters.forEach((button) => {
      const isActive = button === filterButton;
      button.classList.toggle("category-filter--active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    productCards.forEach((card) => {
      const isVisible = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !isVisible;
      if (isVisible) visibleProducts += 1;
    });

    if (categoryEmpty) categoryEmpty.hidden = visibleProducts > 0;
  });
});
