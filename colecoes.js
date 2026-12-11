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
  "Camisa Branca com Botoes.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "Colete Em Croche Cor Cru Pelo de Gato.jpeg": { name: "Tomiko", phone: "5543998256103" },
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
  "Tapete Cor Cru com Faixa Verde.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "Tapete com Barbante Cru Com Faixa Verde .jpeg": { name: "Tomiko", phone: "5543998256103" },
  "Tapete Roxo com 2 Flores.jpeg": { name: "Tomiko", phone: "5543998256103" },
  "Jogo de Tapete 3 Pecas Verde.jpeg": { name: "Maria Angela", phone: "5543998410806" },
  "Jogo de Tapete 3 Pecas Vermelho.jpeg": { name: "Maria Angela", phone: "5543998410806" }
};

document.querySelectorAll(".product-card img").forEach((image) => {
  const photoName = decodeURIComponent(image.getAttribute("src").split("/").pop());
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

    const photoName = decodeURIComponent(image.getAttribute("src").split("/").pop());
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
const newPhotoNames = new Set([
  "Jogo de Tapete 3 Pecas Verde.jpeg",
  "Jogo de Tapete 3 Pecas Vermelho.jpeg",
  "SacolinhaParaPapelHigienico.jpeg",
  "SacolinhaParaPastaDeDente.jpeg",
  "Camisa Branca Feminina Branca.jpeg",
  "Camisa Branca com Botoes.jpeg",
  "Colete Em Croche Cor Cru Pelo de Gato.jpeg",
  "Tapete Cor Cru com Faixa Verde.jpeg",
  "Tapete com Barbante Cru Com Faixa Verde .jpeg",
  "Tapete Roxo com 2 Flores.jpeg"
]);

productCards.forEach((card) => {
  card.dataset.category = card.dataset.category || "croche";

  const availability = document.createElement("span");
  availability.className = "product-card__availability";
  availability.textContent = "Sob encomenda";
  card.appendChild(availability);

  const photoName = decodeURIComponent(card.querySelector("img")?.getAttribute("src")?.split("/").pop() || "");
  if (!newPhotoNames.has(photoName)) return;

  card.dataset.new = "true";
  card.classList.add("product-card--new");
  const badge = document.createElement("span");
  badge.className = "product-card__badge";
  badge.textContent = "Novidade";
  card.prepend(badge);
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
      const isVisible = selectedCategory === "all"
        ? true
        : selectedCategory === "novidades"
          ? card.dataset.new === "true"
          : card.dataset.category === selectedCategory;
      card.hidden = !isVisible;
      if (isVisible) visibleProducts += 1;
    });

    if (categoryEmpty) categoryEmpty.hidden = visibleProducts > 0;
  });
});

const productLightbox = document.createElement("dialog");
productLightbox.className = "product-lightbox";
productLightbox.setAttribute("aria-labelledby", "product-lightbox-title");
productLightbox.innerHTML = `
  <button class="product-lightbox__close" type="button" aria-label="Fechar foto ampliada">&times;</button>
  <div class="product-lightbox__content">
    <img class="product-lightbox__image" alt="">
    <div class="product-lightbox__details">
      <p class="eyebrow">Detalhes da peça</p>
      <h2 id="product-lightbox-title"></h2>
      <p class="product-lightbox__price">Preço: sob consulta</p>
      <a class="button product-lightbox__contact" target="_blank" rel="noopener noreferrer">Falar com a artesã no WhatsApp ↗</a>
    </div>
  </div>
`;
document.body.appendChild(productLightbox);

const lightboxImage = productLightbox.querySelector(".product-lightbox__image");
const lightboxTitle = productLightbox.querySelector("#product-lightbox-title");
const lightboxContact = productLightbox.querySelector(".product-lightbox__contact");

document.querySelectorAll(".product-card img").forEach((image) => {
  image.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const productCard = image.closest(".product-card");
    const productLink = image.closest("a");
    const productName = productCard?.querySelector("figcaption")?.textContent
      .replace("Preço: sob consulta", "")
      .trim();

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = productName;
    const whatsappBase = productLink?.href.split("?")[0];
    const whatsappNumber = whatsappBase?.split("/").pop();
    const whatsappMessage = encodeURIComponent(`Tenho interesse em: ${productName}`);
    lightboxContact.href = whatsappNumber
      ? `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`
      : "contato.html";
    productLightbox.showModal();
  });
});

productLightbox.querySelector(".product-lightbox__close").addEventListener("click", () => {
  productLightbox.close();
});

productLightbox.addEventListener("click", (event) => {
  if (event.target === productLightbox) productLightbox.close();
});
