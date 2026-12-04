

const products = [
  {
    id: 1,
    name: "Lenovo ThinkPad L570",
    category: "laptop",
    categoryName: "لپ‌تاپ استوک",
    description: "لپ‌تاپ مناسب کارهای روزمره، اداری و دانشجویی",
    price: 30000000,

    specifications: {
        "پردازنده": "Intel Core i5-7200U",
        "رم": "4GB",
        "حافظه": "500GB HDD",
        "مدل": "ThinkPad L570",
        "وضعیت": "استوک"
    },

    image: "images/thinkpad-1.jpg",

    gallery: [
        "images/thinkpad-1.jpg",
        "images/thinkpad-2.jpg",
        "images/thinkpad-3.jpg",
        "images/thinkpad-4.jpg"
    ]
},
    {
        id: 2,
        name: "Microsoft Surface Pro 7+",
        category: "laptop",
        categoryName: "لپ‌تاپ استوک",
        description: "لپ‌تاپ لمسی مایکروسافت",
        image: "images/surface-1.jpg",
        gallery: [
            "images/surface-1.jpg",
            "images/surface-2.jpg",
            "images/surface-3.jpg",
            "images/surface-4.jpg"
        ]
    },
    {
        id: 3,
        name: "انواع آیفون استوک",
        category: "iphone",
        categoryName: "آیفون استوک",
        description: "گوشی‌های آیفون استوک"
    },
    {
        id: 4,
        name: "انواع هارد استوک",
        category: "hard",
        categoryName: "هارد استوک",
        description: "انواع هارد و حافظه"
    }
];


let selectedCategory = "all";

function showProducts() {
    const productList = document.getElementById("productList");
    const searchInput = document.getElementById("productSearch");

    if (!productList) return;

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>محصولی پیدا نشد!</p>";
        return;
    }

    productList.innerHTML = filteredProducts.map(product => `
        <article class="product-card">
           
<div class="product-picture">
    ${
        product.image
        ? `<img src="${product.image}" alt="${product.name}" class="product-card-image">`
        : `<span class="product-emoji">${product.category === "laptop" ? "💻" : product.category === "iphone" ? "📱" : "💾"}</span>`
    }

    <span class="product-category">${product.categoryName}</span>
</div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-bottom">
                    <span class="price-label">استعلام قیمت</span>
                    <button class="product-button"
                        onclick="showProductDetails('${product.name}')">
                        مشاهده محصول
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

function showProductDetails(name) {
    const product = products.find(item => item.name === name);

    if (!product) return;

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = "product.html";
}

document.getElementById("productSearch").addEventListener("input", showProducts);

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", function () {
        selectedCategory = this.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        showProducts();
    });
});

showProducts();

function selectCategory(category) {
    selectedCategory = category;

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.remove("active");
        
        if (button.dataset.category === category) {
            button.classList.add("active");
        }
    });

    showProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

/* PREMIUM SCROLL ANIMATIONS */


/* DIFFERENT SCROLL ANIMATIONS */

function setupScrollAnimations() {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    function prepareElements(root) {

        const categories = root.querySelectorAll(".category-card");

        categories.forEach((element, index) => {
            if (element.dataset.animated) return;

            const effects = [
                "reveal-right",
                "reveal-bottom",
                "reveal-left"
            ];

            element.classList.add(effects[index % effects.length]);
            element.dataset.animated = "true";
            observer.observe(element);
        });

        const products = root.querySelectorAll(".product-card");

        products.forEach((element, index) => {
            if (element.dataset.animated) return;

            const effects = [
                "reveal-zoom",
                "reveal-bottom",
                "reveal-flip"
            ];

            element.classList.add(effects[index % effects.length]);
            element.dataset.animated = "true";
            observer.observe(element);
        });

        const otherElements = root.querySelectorAll(
            ".features-grid > div, .about-section .container, footer .container"
        );

        otherElements.forEach((element, index) => {
            if (element.dataset.animated) return;

            const effects = [
                "reveal-right",
                "reveal-left",
                "reveal-bottom"
            ];

            element.classList.add(effects[index % effects.length]);
            element.dataset.animated = "true";
            observer.observe(element);
        });
    }

    prepareElements(document);

    const productList = document.getElementById("productList");

    if (productList) {
        const mutationObserver = new MutationObserver(() => {
            prepareElements(productList);
        });

        mutationObserver.observe(productList, {
            childList: true
        });
    }
}

setupScrollAnimations();

/* Floating purple particles */
function createParticles() {
    const container = document.getElementById("particles");

    if (!container) return;

    // جلوگیری از ساخته شدن دوباره ذرات
    if (container.children.length > 0) return;

    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        const size = Math.random() * 5 + 2;
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 15;

        particle.style.left = Math.random() * 100 + "%";
        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.animationDuration = duration + "s";
        particle.style.animationDelay = "-" + delay + "s";

        container.appendChild(particle);
    }
}

createParticles();
