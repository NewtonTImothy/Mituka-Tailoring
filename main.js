/**
 * Mituka Tailoring & Ticketing - Main JavaScript
 * Handles navigation, mobile menu, form submission, and interactive features
 */

// ============================================
// Mobile Menu Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});

// ============================================
// Smooth Scrolling for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Active Navigation Link Highlighting
// ============================================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.clientHeight;
        
        if (sectionTop <= 100 && sectionTop + sectionHeight > 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============================================
// Contact Form Handling
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            message: document.getElementById('message').value
        };
        
        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission (in a real application, this would send to a server)
        console.log('Form submitted:', formData);
        
        // Show success message
        showNotification('Thank you! Your message has been sent. We will get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// Notification System
// ============================================
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Append to body
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ============================================
// Service Card Interactive Effects
// ============================================
document.querySelectorAll('.service-card').forEach(card => {
    // Add click effect (but not on the button)
    card.addEventListener('click', function(e) {
        // Don't trigger if clicking on the button or details section
        if (e.target.classList.contains('view-details-btn') || 
            e.target.closest('.view-details-btn') || 
            e.target.closest('.service-details')) {
            return;
        }
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
    
    // Add keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            this.click();
        }
    });
});

// ============================================
// Service Data with Brands and Details
// ============================================
const serviceData = {
    'airline-ticketing': {
        title: 'Airline Ticketing',
        description: 'Book your flights with ease. We offer domestic and international airline ticketing services with competitive prices and expert travel consultations.',
        brands: [
            {
                name: 'Domestic Airlines',
                products: [
                    { name: 'Air Niugini - Domestic Flights', brand: 'Air Niugini', price: 'Service Fee: K25.00', details: 'All PNG destinations including Port Moresby, Lae, Mount Hagen, and regional routes.' },
                    { name: 'PNG Air - Domestic Flights', brand: 'PNG Air', price: 'Service Fee: K25.00', details: 'Comprehensive domestic network covering major cities and remote locations.' },
                    { name: 'HeviLift - Charter Services', brand: 'HeviLift', price: 'Service Fee: K30.00', details: 'Charter flights and cargo services available upon request.' }
                ]
            },
            {
                name: 'International Airlines',
                products: [
                    { name: 'International Flights', brand: 'Multiple Carriers', price: 'Service Fee: K50.00', details: 'Bookings with Qantas, Virgin Australia, Fiji Airways, and other international carriers.' },
                    { name: 'Group Bookings (5+ passengers)', brand: 'All Airlines', price: 'Service Fee: K20.00 per person', details: 'Special rates for group travel with additional discounts available.' },
                    { name: 'Travel Consultations', brand: 'Expert Service', price: 'K30.00 per session', details: 'Professional travel advice, itinerary planning, and visa information.' },
                    { name: 'Visa Processing Assistance', brand: 'Full Service', price: 'K75.00', details: 'Complete visa application support for Australia, New Zealand, and other destinations.' }
                ]
            }
        ],
        footerNote: 'We work with major airlines including Air Niugini, PNG Air, and international carriers. Contact us for the best deals and travel packages. All bookings include customer support and assistance.'
    },
    'tailoring': {
        title: 'Tailoring Services',
        description: 'Professional tailoring services for all your clothing needs. Custom fits, alterations, and traditional attire with expert craftsmanship.',
        brands: [
            {
                name: 'Custom Suits',
                products: [
                    { name: '2-Piece Suit - Standard Fabric', brand: 'Local Fabrics', price: 'From K350.00', details: 'Professional suits in standard fabrics. Includes jacket and pants with free fittings.' },
                    { name: '2-Piece Suit - Premium Wool', brand: 'Italian Wool Collection', price: 'From K450.00', details: 'High-quality Italian wool fabric. Available in navy, charcoal, and black.' },
                    { name: '3-Piece Suit - Standard', brand: 'Local Fabrics', price: 'From K450.00', details: 'Complete 3-piece suit including vest. Perfect for formal occasions.' },
                    { name: '3-Piece Suit - Premium', brand: 'Italian Wool Collection', price: 'From K550.00', details: 'Premium 3-piece suits with Italian wool fabric and fine tailoring.' }
                ]
            },
            {
                name: 'Alterations & Repairs',
                products: [
                    { name: 'Dress Alterations', brand: 'All Types', price: 'K25.00 - K80.00', details: 'Hemming, taking in/out, sleeve adjustments, and complete dress alterations.' },
                    { name: 'Shirt Alterations', brand: 'All Types', price: 'K15.00 - K45.00', details: 'Collar adjustments, sleeve shortening, and body fitting for all shirt types.' },
                    { name: 'Pants Alterations', brand: 'All Types', price: 'K20.00 - K60.00', details: 'Hemming, waist adjustments, and leg alterations for all pants.' },
                    { name: 'Hemming Service', brand: 'Quick Service', price: 'K10.00 - K25.00', details: 'Fast hemming service for pants, skirts, and dresses.' }
                ]
            },
            {
                name: 'Specialty Tailoring',
                products: [
                    { name: 'Uniform Tailoring', brand: 'Corporate & School', price: 'K120.00 - K250.00', details: 'Custom uniforms for businesses and schools. Bulk orders available with discounts.' },
                    { name: 'Traditional Meri Blaus', brand: 'PNG Traditional Wear', price: 'From K180.00', details: 'Traditional PNG meri blaus with modern designs and authentic patterns.' },
                    { name: 'Wedding Dresses', brand: 'Custom Design', price: 'From K500.00', details: 'Beautiful custom wedding dresses with fittings and consultations included.' },
                    { name: 'Traditional Attire', brand: 'PNG Cultural Wear', price: 'From K200.00', details: 'Authentic PNG traditional clothing for special occasions and cultural events.' }
                ]
            }
        ],
        footerNote: 'All custom tailoring includes free fittings. Premium fabrics available at additional cost. Rush orders (24-48 hours) available with 20% surcharge. We use quality threads and professional techniques for lasting results.'
    },
    'stationery': {
        title: 'Stationery & Office Supplies',
        description: 'Complete range of office and school supplies. Everything you need for your business or studies with competitive pricing.',
        brands: [
            {
                name: 'Writing Instruments',
                products: [
                    { name: 'Premium Pen Sets', brand: 'Parker & Pilot', price: 'K25.00 - K85.00', details: 'High-quality pen sets from Parker and Pilot brands. Perfect for gifts and professional use.' },
                    { name: 'Standard Pens & Pencils', brand: 'Bic, Papermate, Faber-Castell', price: 'K1.50 - K15.00', details: 'Wide selection of pens, pencils, and mechanical pencils from trusted brands.' },
                    { name: 'Executive Notebooks', brand: 'Moleskine & Leuchtturm', price: 'K35.00 - K120.00', details: 'Premium notebooks and journals from Moleskine and Leuchtturm brands.' }
                ]
            },
            {
                name: 'Office Supplies',
                products: [
                    { name: 'Office Supplies', brand: 'Various Brands', price: 'K2.50 - K150.00', details: 'Complete range including staplers, paper clips, folders, binders, and more.' },
                    { name: 'File Folders', brand: 'Standard & Premium', price: 'K8.00 - K25.00', details: 'File folders in various sizes and colors for office organization.' },
                    { name: 'Business Cards', brand: 'Custom Printing', price: 'K85.00 (100 pcs)', details: 'Professional business card printing with various paper options and finishes.' }
                ]
            },
            {
                name: 'School Materials',
                products: [
                    { name: 'Exercise Books', brand: 'Various Sizes', price: 'K3.00 - K8.00', details: 'Exercise books in A4 and A5 sizes, ruled and unruled options available.' },
                    { name: 'School Stationery Sets', brand: 'Complete Sets', price: 'K15.00 - K45.00', details: 'Complete school stationery sets including pens, pencils, erasers, and rulers.' }
                ]
            },
            {
                name: 'Printing & Binding Services',
                products: [
                    { name: 'Printing Services (B&W)', brand: 'Per Page', price: 'K0.50', details: 'High-quality black and white printing on standard paper.' },
                    { name: 'Printing Services (Color)', brand: 'Per Page', price: 'K2.00', details: 'Vibrant color printing for documents, photos, and presentations.' },
                    { name: 'Photocopying', brand: 'Per Page', price: 'K0.30', details: 'Fast and reliable photocopying service.' },
                    { name: 'Binding Services', brand: 'Various Styles', price: 'K15.00 - K45.00', details: 'Professional binding services including spiral, thermal, and hardcover binding.' },
                    { name: 'Laminating', brand: 'Per Sheet', price: 'K5.00', details: 'Protect your documents with our laminating service. Various sizes available.' }
                ]
            }
        ],
        footerNote: 'Bulk orders available with discounts. We stock major brands including Bic, Pilot, Parker, Moleskine, and local suppliers. Custom printing available for business needs.'
    },
    'cafe': {
        title: 'Café Menu',
        description: 'Relax and enjoy freshly brewed coffee, light meals, and snacks in our cozy café. Fresh ingredients daily.',
        brands: [
            {
                name: 'Beverages',
                products: [
                    { name: 'Fresh Coffee (Regular)', brand: 'Goroka Highlands Coffee', price: 'K5.00', details: 'Locally sourced premium coffee beans, freshly brewed daily.' },
                    { name: 'Fresh Coffee (Large)', brand: 'Goroka Highlands Coffee', price: 'K7.00', details: 'Large cup of our signature coffee blend.' },
                    { name: 'Cappuccino', brand: 'Premium Blend', price: 'K8.00 - K10.00', details: 'Rich espresso with steamed milk and foam. Available in regular and large sizes.' },
                    { name: 'Latte', brand: 'Premium Blend', price: 'K8.00 - K10.00', details: 'Smooth espresso with steamed milk. Perfect for coffee lovers.' },
                    { name: 'Soft Drinks', brand: 'Coca-Cola, Sprite, Fanta', price: 'K3.00 - K5.00', details: 'Cold soft drinks from major brands.' },
                    { name: 'Juice & Smoothies', brand: 'Fresh Daily', price: 'K6.00 - K10.00', details: 'Fresh fruit juices and smoothies made daily with local fruits.' }
                ]
            },
            {
                name: 'Food & Snacks',
                products: [
                    { name: 'Light Meals (Sandwiches)', brand: 'Fresh Daily', price: 'K12.00 - K18.00', details: 'Fresh sandwiches with various fillings including chicken, ham, and vegetarian options.' },
                    { name: 'Artisan Pastries', brand: 'Fresh Daily', price: 'K6.00 - K12.00', details: 'Freshly baked pastries, cakes, and sweet treats made daily in-house.' },
                    { name: 'Local Dishes', brand: 'Traditional PNG', price: 'K15.00 - K25.00', details: 'Authentic PNG dishes including mumu, kaukau, and traditional stews.' }
                ]
            }
        ],
        footerNote: 'We serve fresh, locally sourced ingredients. Daily specials available. Catering services for events available upon request. All food prepared fresh daily.'
    },
    'gift-shop': {
        title: 'Gift Shop',
        description: 'Find the perfect gift for any occasion. Local crafts, souvenirs, and unique items from Papua New Guinea.',
        brands: [
            {
                name: 'Traditional Crafts',
                products: [
                    { name: 'Traditional Bilum Collection', brand: 'Handcrafted PNG', price: 'K25.00 - K150.00', details: 'Handcrafted traditional bilums in various sizes, colors, and patterns. Authentic PNG craftsmanship.' },
                    { name: 'Wooden Carving Sets', brand: 'Eastern Highlands Crafts', price: 'K35.00 - K200.00', details: 'Hand-carved wooden items including masks, bowls, decorative pieces, and traditional artifacts.' },
                    { name: 'Traditional Jewelry', brand: 'PNG Artisan', price: 'K15.00 - K85.00', details: 'Authentic PNG jewelry including shell necklaces, traditional beads, and handcrafted accessories.' }
                ]
            },
            {
                name: 'Souvenirs & Gifts',
                products: [
                    { name: 'Souvenirs & Postcards', brand: 'PNG Collection', price: 'K5.00 - K25.00', details: 'Beautiful postcards, keychains, and small souvenirs featuring PNG culture and scenery.' },
                    { name: 'Coffee Gift Sets', brand: 'Goroka Highlands Coffee', price: 'K45.00 - K120.00', details: 'Premium coffee gift sets perfect for gifts. Includes locally sourced coffee beans and accessories.' },
                    { name: 'Traditional Bags', brand: 'Handcrafted PNG', price: 'K30.00 - K100.00', details: 'Traditional woven bags and modern designs incorporating PNG patterns.' },
                    { name: 'Special Occasion Gifts', brand: 'Curated Collection', price: 'K50.00 - K300.00', details: 'Curated gift sets for birthdays, weddings, and special occasions. Gift wrapping included.' }
                ]
            },
            {
                name: 'Services',
                products: [
                    { name: 'Gift Wrapping Service', brand: 'Professional Service', price: 'K5.00 - K15.00', details: 'Beautiful gift wrapping service for all purchases. Various wrapping styles available.' }
                ]
            }
        ],
        footerNote: 'Authentic PNG handicrafts and souvenirs. Perfect for gifts, corporate presents, or personal collections. Gift wrapping available for all purchases. All items are authentic and locally sourced.'
    },
    'transportation': {
        title: 'Hire Cars & Transportation',
        description: 'Reliable transportation services for your travel needs around Goroka and beyond. Professional drivers and well-maintained vehicles.',
        brands: [
            {
                name: 'Vehicle Hire',
                products: [
                    { name: 'Car Hire - Sedan (Per Day)', brand: 'Toyota, Nissan', price: 'K150.00 - K200.00', details: 'Comfortable sedans perfect for city travel. Includes insurance and basic maintenance.' },
                    { name: 'Car Hire - SUV/4WD (Per Day)', brand: 'Toyota Landcruiser, Nissan Patrol', price: 'K250.00 - K350.00', details: 'Reliable 4WD vehicles for rough terrain and long-distance travel. Fully equipped.' }
                ]
            },
            {
                name: 'Transportation Services',
                products: [
                    { name: 'Airport Transfers (One Way)', brand: 'Professional Service', price: 'K80.00 - K120.00', details: 'Reliable airport transfer service. Meet and greet service available.' },
                    { name: 'City Tours (Half Day)', brand: 'Guided Tours', price: 'K200.00 - K300.00', details: 'Half-day guided tours of Goroka and surrounding areas. Professional guides included.' },
                    { name: 'City Tours (Full Day)', brand: 'Guided Tours', price: 'K350.00 - K500.00', details: 'Full-day comprehensive tours including lunch. Visit major attractions and cultural sites.' },
                    { name: 'Long Distance Travel', brand: 'Per Kilometer', price: 'K2.50 - K3.50', details: 'Long-distance travel services. Fuel costs included. Professional drivers available.' },
                    { name: 'Hourly Rate (With Driver)', brand: 'Flexible Service', price: 'K50.00 per hour', details: 'Flexible hourly hire with professional driver. Minimum 2 hours.' },
                    { name: 'Event Transportation', brand: 'Custom Service', price: 'Quote on request', details: 'Custom transportation solutions for events, weddings, and corporate functions.' }
                ]
            }
        ],
        footerNote: 'All vehicles are fully insured and regularly serviced. Professional, licensed drivers available. Fuel costs included in daily rates. Advance booking recommended. 24/7 emergency support available.'
    }
};

// ============================================
// Full-Page Service Modal
// ============================================
const serviceModal = document.getElementById('serviceModal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

// Image galleries for each service
const serviceImages = {
    'airline-ticketing': [
        'images/services/airline-ticketing.jpg',
        'images/gallery/airline-ticketing-1.jpg',
        'images/gallery/airline-ticketing-2.jpg'
    ],
    'tailoring': [
        'images/services/tailoring.jpg',
        'images/gallery/tailoring-1.jpg',
        'images/gallery/tailoring-2.jpg',
        'images/gallery/tailoring-3.jpg'
    ],
    'stationery': [
        'images/services/stationery.jpg',
        'images/gallery/stationery-1.jpg',
        'images/gallery/stationery-2.jpg'
    ],
    'cafe': [
        'images/services/cafe.jpg',
        'images/gallery/cafe-1.jpg',
        'images/gallery/cafe-2.jpg',
        'images/gallery/cafe-3.jpg'
    ],
    'gift-shop': [
        'images/services/gift-shop.jpg',
        'images/gallery/gift-shop-1.jpg',
        'images/gallery/gift-shop-2.jpg',
        'images/gallery/gift-shop-3.jpg'
    ],
    'transportation': [
        'images/services/transportation.jpg',
        'images/gallery/transportation-1.jpg',
        'images/gallery/transportation-2.jpg'
    ]
};

function openServiceModal(serviceId) {
    const service = serviceData[serviceId];
    if (!service) return;

    let html = `
        <h2>${service.title}</h2>
        <p class="modal-description">${service.description}</p>
    `;

    // Add image gallery if images exist
    if (serviceImages[serviceId] && serviceImages[serviceId].length > 0) {
        html += `
            <div class="modal-image-gallery">
                <h3>Gallery</h3>
                <div class="gallery-grid">
        `;
        
        serviceImages[serviceId].forEach((imagePath, index) => {
            html += `
                <div class="gallery-item" data-image="${imagePath}" data-index="${index}">
                    <img src="${imagePath}" alt="${service.title} - Image ${index + 1}" onerror="this.parentElement.style.display='none'">
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    }

    html += `
        <div class="modal-brands-section">
            <h3>Products & Services</h3>
    `;

    service.brands.forEach(brandCategory => {
        html += `
            <div class="brand-category">
                <h4>${brandCategory.name}</h4>
                <div class="modal-product-list">
        `;

        brandCategory.products.forEach(product => {
            html += `
                <div class="modal-product-item">
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-brand">Brand: ${product.brand}</div>
                        <div class="product-details">${product.details}</div>
                    </div>
                    <div class="product-price">${product.price}</div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="modal-footer-note">
            <p>${service.footerNote}</p>
        </div>
    `;

    modalContent.innerHTML = html;
    serviceModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add click handlers for gallery images
    setupGalleryHandlers(serviceId);
}

function closeServiceModal() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event listeners for modal
document.querySelectorAll('.view-details-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const serviceId = this.getAttribute('data-service');
        openServiceModal(serviceId);
    });
});

if (modalClose) {
    modalClose.addEventListener('click', closeServiceModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', closeServiceModal);
}

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && serviceModal.classList.contains('active')) {
        closeServiceModal();
    }
    if (e.key === 'Escape' && imageLightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// ============================================
// Image Lightbox Functionality
// ============================================
const imageLightbox = document.getElementById('imageLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
let currentImageIndex = 0;
let currentImageArray = [];

function setupGalleryHandlers(serviceId) {
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length === 0) return;
    
    currentImageArray = serviceImages[serviceId] || [];
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const imagePath = this.getAttribute('data-image');
            openLightbox(imagePath, index);
        });
    });
}

function openLightbox(imagePath, index) {
    currentImageIndex = index;
    lightboxImage.src = imagePath;
    imageLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateLightboxNav();
}

function closeLightbox() {
    imageLightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNextImage() {
    if (currentImageArray.length === 0) return;
    currentImageIndex = (currentImageIndex + 1) % currentImageArray.length;
    lightboxImage.src = currentImageArray[currentImageIndex];
    updateLightboxNav();
}

function showPrevImage() {
    if (currentImageArray.length === 0) return;
    currentImageIndex = (currentImageIndex - 1 + currentImageArray.length) % currentImageArray.length;
    lightboxImage.src = currentImageArray[currentImageIndex];
    updateLightboxNav();
}

function updateLightboxNav() {
    if (currentImageArray.length <= 1) {
        lightboxPrev.style.display = 'none';
        lightboxNext.style.display = 'none';
    } else {
        lightboxPrev.style.display = 'flex';
        lightboxNext.style.display = 'flex';
    }
}

// Lightbox event listeners
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

if (imageLightbox) {
    imageLightbox.addEventListener('click', function(e) {
        if (e.target === imageLightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    if (!imageLightbox.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') {
        showPrevImage();
    } else if (e.key === 'ArrowRight') {
        showNextImage();
    }
});

// Make product images clickable
document.addEventListener('click', function(e) {
    if (e.target.closest('.product-image-holder img')) {
        const img = e.target.closest('.product-image-holder img');
        if (img.src && !img.src.includes('data:image/svg')) {
            openLightbox(img.src, 0);
        }
    }
});

// ============================================
// Scroll to Top Functionality (Optional Enhancement)
// ============================================
let scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #228B22;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 1000;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
`;

scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.backgroundColor = '#0033CC';
    this.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.backgroundColor = '#228B22';
    this.style.transform = 'scale(1)';
});

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

// ============================================
// Form Input Animations
// ============================================
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
    
    // Check if input has value on load (for autofill)
    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});

// ============================================
// Lazy Loading Animation for Service Cards
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ============================================
// Console Welcome Message
// ============================================
console.log('%cWelcome to Mituka Tailoring & Ticketing!', 'color: #228B22; font-size: 20px; font-weight: bold;');
console.log('%cServing Goroka with excellence.', 'color: #0033CC; font-size: 14px;');

