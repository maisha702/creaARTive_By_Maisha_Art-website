// -------------------------------
// Smooth Scroll for Header Navigation Links
// -------------------------------
document.querySelectorAll('header nav ul li a').forEach(link => {
    if (link.getAttribute('href').startsWith('#')) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetID = this.getAttribute('href');
            const targetSection = document.querySelector(targetID);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// -------------------------------
// Hero Section Button Scroll (Home Page Only)
// -------------------------------
const heroBtn = document.querySelector('.hero-content .btn');
if (heroBtn) {
    heroBtn.addEventListener('click', () => {
        const gallerySection = document.querySelector('#gallery');
        if (gallerySection) {
            gallerySection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// -------------------------------
// Redirect to Details Page with Artwork Info (Home Page Only)
// -------------------------------
document.querySelectorAll('.product-card .buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        const params = [
            'name', 'img', 'price', 'material', 'theme', 'availability', 'delivery'
        ].map(key => `${key}=${encodeURIComponent(card.dataset[key])}`).join('&');

        window.location.href = `details.html?${params}`;
    });
});

// -------------------------------
// Populate Artwork Details on Details Page
// -------------------------------
function getQueryParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split("&");
    pairs.forEach(pair => {
        const [key, value] = pair.split("=");
        if (key && value) params[key] = decodeURIComponent(value);
    });
    return params;
}

const params = getQueryParams();

if (params.name) document.getElementById('art-name').textContent = params.name;
if (params.img) document.getElementById('art-image').src = params.img;
if (params.price) document.getElementById('art-price').textContent = params.price;
if (params.material) document.getElementById('art-material').textContent = params.material;
if (params.theme) document.getElementById('art-theme').textContent = params.theme;
if (params.availability) document.getElementById('art-availability').textContent = params.availability;
if (params.delivery) document.getElementById('art-delivery').textContent = params.delivery;

// -------------------------------
// Fade-in on Scroll for Cards, About, Details, Forms
// -------------------------------
const faders = document.querySelectorAll(
    '.product-card, .about-container, .product-details, .custom-size-section, .form-section'
);

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// -------------------------------
// Details Page: Toggle Custom Size Inputs
// -------------------------------
const sizeSelect = document.getElementById('size');
const customSizeFields = document.getElementById('custom-size-fields');
if (sizeSelect && customSizeFields) {
    sizeSelect.addEventListener('change', () => {
        customSizeFields.style.display = (sizeSelect.value === 'custom') ? 'flex' : 'none';
    });
}

// -------------------------------
// Floating Chat Box Toggle
// -------------------------------
const chatHeader = document.getElementById('chat-header');
const chatContent = document.getElementById('chat-content');
if (chatHeader && chatContent) {
    chatHeader.addEventListener('click', () => {
        chatContent.classList.toggle('hidden');
    });
}

// -------------------------------
// Optional: Social Icon Hover Animation
// -------------------------------
const socialIcons = document.querySelectorAll('.social-icons a img');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => icon.style.transform = 'scale(1.2)');
    icon.addEventListener('mouseleave', () => icon.style.transform = 'scale(1)');
});

// -------------------------------
// Confirm Order Button with Size Info (Details Page)
// -------------------------------
const purchaseForm = document.getElementById('purchaseForm');
if (purchaseForm) {
    purchaseForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const custName = document.getElementById('cust-name').value;
        const artName = document.getElementById('art-name').textContent;
        const artPrice = document.getElementById('art-price').textContent;

        let selectedSize = sizeSelect.value;
        if (selectedSize === 'custom') {
            const width = document.getElementById('custom-width').value;
            const height = document.getElementById('custom-height').value;
            if (width && height) {
                selectedSize = `Custom Size: ${width}" x ${height}"`;
            } else {
                selectedSize = "Custom Size (not specified)";
            }
        } else if (selectedSize === 'small') selectedSize = 'Small (12"x12")';
        else if (selectedSize === 'medium') selectedSize = 'Medium (18"x18")';
        else if (selectedSize === 'large') selectedSize = 'Large (24"x24")';

        alert(`Thank you, ${custName}!\n\nOrder Details:\nArtwork: ${artName}\nPrice: ${artPrice}\nSelected Size: ${selectedSize}\n\nWe will contact you soon 💕`);

        // Optionally, reset the form
        purchaseForm.reset();
        customSizeFields.style.display = 'none';
    });
}
