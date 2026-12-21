
const categories = ["Tất cả", ...new Set(PRODUCTS.map(p => p.category))];

let selected = "Tất cả";
let cart = [];
let visibleCount = 0;

const grid = document.getElementById("productGrid");
const filters = document.getElementById("filters");
const search = document.getElementById("search");

const drawer = document.getElementById("cartDrawer");
const scrim = document.getElementById("scrim");

// =========================================
// PRODUCT IMAGE LIGHTBOX
// =========================================

// CREATE LIGHTBOX
const lightbox = document.createElement("div");
lightbox.id = "productLightbox";

lightbox.innerHTML = `
    <div class="lightbox-frame">
        <button class="lightbox-close" aria-label="Đóng">
            ×
        </button>

        <img src="" alt="">
    </div>
`;

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector("img");
const closeLightbox = lightbox.querySelector(".lightbox-close");

// CLICK PRODUCT IMAGE
grid.addEventListener("click", function(e) {
    const img = e.target.closest(".product-image img");

    if (!img) return;

    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
});

// CLOSE LIGHTBOX
function hideLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

// CLICK CLOSE BUTTON
closeLightbox.addEventListener("click", hideLightbox);

// CLICK OUTSIDE IMAGE
lightbox.addEventListener("click", function(e) {
    if (e.target === lightbox) {
        hideLightbox();
    }
});

// PRESS ESC TO CLOSE
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        hideLightbox();
    }
});

// =========================================
// SEE MORE / SHOW LESS BUTTONS
// =========================================

const moreWrap = document.createElement("div");
moreWrap.className = "product-more-wrap";

const moreButton = document.createElement("button");
moreButton.className = "product-more";
moreButton.innerHTML = 'SEE MORE <span>✦</span>';

const lessButton = document.createElement("button");
lessButton.className = "product-less";
lessButton.innerHTML = 'SHOW LESS <span>↑</span>';

moreWrap.append(moreButton, lessButton);
grid.insertAdjacentElement("afterend", moreWrap);

// Số sản phẩm trong 2 dòng
function getPageSize() {
    const columns = getComputedStyle(grid)
        .gridTemplateColumns
        .split(/\s+/)
        .filter(Boolean).length;

    return columns * 2;
}

// =========================================
// RENDER FILTERS
// =========================================

function renderFilters() {
    filters.innerHTML = categories.map(category => `
        <button
            class="filter ${category === selected ? "active" : ""}"
            data-cat="${category}"
        >
            ${category}
        </button>
    `).join("");

    filters.querySelectorAll("button").forEach(button => {
        button.onclick = () => {
            selected = button.dataset.cat;
            visibleCount = 0;

            renderFilters();
            renderProducts();
        };
    });
}

// =========================================
// RENDER PRODUCTS
// =========================================

function renderProducts() {
    const q = search.value.toLocaleLowerCase("vi");

    const list = PRODUCTS.filter(product =>
        (selected === "Tất cả" || product.category === selected) &&
        product.name.toLocaleLowerCase("vi").includes(q)
    );

    const pageSize = getPageSize();

    if (visibleCount === 0) {
        visibleCount = pageSize;
    }

    const displayedProducts = list.slice(0, visibleCount);

    grid.innerHTML = displayedProducts.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img
                    loading="lazy"
                    src="${product.image}"
                    alt="${product.name}"
                >
            </div>

            <div class="product-info">
                <small>${product.category}</small>
                <h3>${product.name}</h3>
            </div>
        </article>
    `).join("");

    // Empty message
    document.getElementById("empty").hidden = list.length > 0;

    // SEE MORE
    moreButton.style.display =
        list.length > visibleCount ? "inline-flex" : "none";

    // SHOW LESS
    lessButton.style.display =
        visibleCount > pageSize ? "inline-flex" : "none";

    // Wrapper hiển thị khi có ít nhất một nút
    moreWrap.style.display =
        (list.length > visibleCount || visibleCount > pageSize)
            ? "flex"
            : "none";
}

// =========================================
// LOAD MORE
// =========================================

moreButton.onclick = () => {
    visibleCount += getPageSize();
    renderProducts();
};

// =========================================
// SHOW LESS
// =========================================

lessButton.onclick = () => {
    visibleCount = getPageSize();
    renderProducts();

    document.getElementById("shop").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};

// =========================================
// SEARCH
// =========================================

search.addEventListener("input", () => {
    visibleCount = 0;
    renderProducts();
});

// =========================================
// INITIALIZE
// =========================================

renderFilters();
renderProducts();
updateCart();
