const products = [
    {
        id: 1,
        title: "Starter Website Template",
        category: "template",
        description: "A beautifully designed, responsive website template perfect for startups and small businesses. Built with clean HTML, CSS, and JavaScript.",
        price: 29,
        oldPrice: 49,
        icon: "🌐",
        color: "linear-gradient(135deg, #6c5ce7, #a29bfe)",
        badge: "sale",
        rating: 4.9,
        reviews: 128,
        features: ["Responsive design", "10+ pre-built pages", "SEO optimized", "Easy customization", "Free lifetime updates"]
    },
    {
        id: 2,
        title: "Social Media Toolkit",
        category: "toolkit",
        description: "Complete set of 500+ social media templates for Instagram, Twitter, Facebook, and LinkedIn. Editable in Canva and Figma.",
        price: 39,
        oldPrice: null,
        icon: "📱",
        color: "linear-gradient(135deg, #00cec9, #81ecec)",
        badge: "bestseller",
        rating: 4.8,
        reviews: 256,
        features: ["500+ templates", "Canva & Figma files", "All major platforms", "Commercial license", "Monthly new additions"]
    },
    {
        id: 3,
        title: "Marketing Mastery E-Book",
        category: "ebook",
        description: "Learn proven marketing strategies used by Fortune 500 companies. 250+ pages of actionable insights and real-world case studies.",
        price: 19,
        oldPrice: null,
        icon: "📚",
        color: "linear-gradient(135deg, #fdcb6e, #f39c12)",
        badge: null,
        rating: 4.7,
        reviews: 89,
        features: ["250+ pages", "Real case studies", "Actionable strategies", "Bonus worksheets", "PDF + EPUB formats"]
    },
    {
        id: 4,
        title: "UI/UX Design Course",
        category: "course",
        description: "Master UI/UX design from scratch. 40+ hours of video content covering Figma, user research, prototyping, and portfolio building.",
        price: 79,
        oldPrice: 129,
        icon: "🎨",
        color: "linear-gradient(135deg, #ff6b6b, #ee5a24)",
        badge: "sale",
        rating: 4.9,
        reviews: 312,
        features: ["40+ hours of video", "Figma masterclass", "Real-world projects", "Certificate included", "Community access"]
    },
    {
        id: 5,
        title: "Notion Productivity System",
        category: "template",
        description: "The ultimate Notion workspace for managing projects, habits, finances, and goals. Used by 10,000+ professionals worldwide.",
        price: 24,
        oldPrice: null,
        icon: "📋",
        color: "linear-gradient(135deg, #a29bfe, #6c5ce7)",
        badge: "bestseller",
        rating: 4.9,
        reviews: 478,
        features: ["All-in-one workspace", "50+ templates included", "Video tutorials", "Free updates forever", "Mobile friendly"]
    },
    {
        id: 6,
        title: "Brand Identity Kit",
        category: "toolkit",
        description: "Create a stunning brand identity with 200+ logo templates, brand guidelines, color palettes, and typography kits.",
        price: 49,
        oldPrice: 79,
        icon: "✨",
        color: "linear-gradient(135deg, #fd79a8, #e84393)",
        badge: "new",
        rating: 4.8,
        reviews: 167,
        features: ["200+ logo templates", "Brand guidelines", "Color palettes", "Font pairings", "AI-powered generator"]
    },
    {
        id: 7,
        title: "Freelancer's Guide to Success",
        category: "ebook",
        description: "Everything you need to know about building a profitable freelance business. From pricing to client management to scaling.",
        price: 15,
        oldPrice: null,
        icon: "💼",
        color: "linear-gradient(135deg, #00b894, #00cec9)",
        badge: null,
        rating: 4.6,
        reviews: 73,
        features: ["180+ pages", "Pricing strategies", "Client templates", "Tax guide included", "Bonus video series"]
    },
    {
        id: 8,
        title: "Full-Stack Developer Bootcamp",
        category: "course",
        description: "Go from zero to job-ready developer. 60+ hours covering React, Node.js, databases, deployment, and interview prep.",
        price: 99,
        oldPrice: null,
        icon: "💻",
        color: "linear-gradient(135deg, #0984e3, #74b9ff)",
        badge: "new",
        rating: 4.8,
        reviews: 521,
        features: ["60+ hours of content", "10+ projects", "React & Node.js", "Job interview prep", "Lifetime access"]
    },
    {
        id: 9,
        title: "Email Marketing Templates",
        category: "template",
        description: "60 high-converting email templates for welcome sequences, launches, newsletters, and abandoned cart recovery.",
        price: 34,
        oldPrice: 54,
        icon: "📧",
        color: "linear-gradient(135deg, #fdcb6e, #e17055)",
        badge: "sale",
        rating: 4.7,
        reviews: 194,
        features: ["60 email templates", "Copywriting guide", "A/B test tips", "Mailchimp compatible", "ConvertKit compatible"]
    }
];

let cart = [];
let currentFilter = "all";

const productsGrid = document.getElementById("products-grid");
const cartCount = document.getElementById("cart-count");
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartFooter = document.getElementById("cart-footer");
const cartTotal = document.getElementById("cart-total");
const cartOverlay = document.getElementById("cart-overlay");
const modal = document.getElementById("product-modal");
const toast = document.getElementById("toast");

function renderProducts(filter = "all") {
    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
    productsGrid.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}" onclick="openModal(${p.id})">
            <div class="product-image" style="background: ${p.color}">
                ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ""}
                <span>${p.icon}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${p.category}</div>
                <div class="product-title">${p.title}</div>
                <div class="product-desc">${p.description}</div>
                <div class="product-footer">
                    <div class="product-price">
                        $${p.price}${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ""}
                    </div>
                    <div class="product-rating">★ ${p.rating}</div>
                </div>
            </div>
        </div>
    `).join("");
}

function openModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    document.getElementById("modal-image").style.background = p.color;
    document.getElementById("modal-image").innerHTML = `<span>${p.icon}</span>`;
    document.getElementById("modal-category").textContent = p.category;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-description").textContent = p.description;
    document.getElementById("modal-price").textContent = `$${p.price}`;
    document.getElementById("modal-features").innerHTML = p.features.map(f => `<li>${f}</li>`).join("");
    document.getElementById("modal-add-cart").onclick = () => {
        addToCart(p.id);
        modal.classList.remove("active");
    };
    modal.classList.add("active");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    if (cart.find(c => c.id === id)) {
        showToast("Already in your cart!");
        return;
    }
    cart.push(product);
    updateCart();
    showToast(`"${product.title}" added to cart`);
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.length;
    if (cart.length === 0) {
        cartItems.innerHTML = `<div class="cart-empty"><p>Your cart is empty</p></div>`;
        cartFooter.style.display = "none";
        return;
    }
    cartItems.innerHTML = cart.map(p => `
        <div class="cart-item">
            <div class="cart-item-icon" style="background: ${p.color}">${p.icon}</div>
            <div class="cart-item-details">
                <strong>${p.title}</strong>
                <span>$${p.price}</span>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${p.id})">&times;</button>
        </div>
    `).join("");
    const total = cart.reduce((sum, p) => sum + p.price, 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
    cartFooter.style.display = "block";
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

document.getElementById("hamburger").addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("active");
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderProducts(currentFilter);
    });
});

document.getElementById("cart-btn").addEventListener("click", () => {
    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");
});

function closeCart() {
    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");
}

document.getElementById("cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("modal-close").addEventListener("click", () => modal.classList.remove("active"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, p) => sum + p.price, 0);
    showToast(`Checkout: $${total.toFixed(2)} — Thank you!`);
    cart = [];
    updateCart();
    closeCart();
});

document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
    });
});

renderProducts();
updateCart();
