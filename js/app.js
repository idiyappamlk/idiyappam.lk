/* idiyappam.lk - Application JavaScript */

// 1. BUSINESS CONFIGURATION
const CONFIG = {
  whatsappNumber: "94729996800",
  whatsappDisplay: "072 999 6800",
  facebookUrl: "https://www.facebook.com/idiyappam.lk",
  tiktokUrl: "", // Add TikTok link here (e.g., "https://www.tiktok.com/@idiyappam.lk")
  instagramUrl: "", // Add Instagram link here (e.g., "https://www.instagram.com/idiyappam.lk")
  defaultOrderMsg: "Hello idiyappam.lk, I would like to place an order.",
  deliveryCheckMsg: "Hello idiyappam.lk, I would like to check whether delivery is available to my area.",
  reviewMsg: "Hello idiyappam.lk, I would like to share a review about my order."
};

// 2. MEAL PACKAGES DATA ARRAY
// Easily edit or add new packages here.
const MEAL_PACKAGES = [
  {
    id: "pol-sambol",
    name: "String Hoppers with Pol Sambol",
    tag: "Popular",
    description: "16 fresh string hoppers served with homemade pol sambol.",
    price: "LKR 150",
    image: "assets/images/pol-sambol.webp"
  },
  {
    id: "dhal-curry",
    name: "String Hoppers with Dhal Curry",
    tag: "Complete Meal",
    description: "16 fresh string hoppers with pol sambol and one portion of dhal curry.",
    price: "LKR 200",
    image: "assets/images/dhal-meal.webp"
  },
  {
    id: "chicken-curry",
    name: "Chicken Curry Meal Package",
    tag: "Premium",
    description: "Fresh string hoppers served with pol sambol and Sri Lankan chicken curry.",
    price: "LKR 450",
    image: "assets/images/chicken-meal.webp"
  },
  {
    id: "family-meal",
    name: "Family Meal Package",
    tag: "Family",
    description: "A convenient family-sized string hopper package prepared according to your required quantity.",
    price: "Price on request",
    image: "assets/images/family-meal.webp"
  },
  {
    id: "office-meal",
    name: "Office Meal Package",
    tag: "Office",
    description: "Grouped office meal orders with scheduled delivery and simple WhatsApp coordination.",
    price: "From LKR 200",
    image: "assets/images/office-meal.webp"
  },
  {
    id: "bulk-orders",
    name: "Meeting and Bulk Orders",
    tag: "Bulk Orders",
    description: "Suitable for meetings, functions, boarding houses, offices, and orders of 100 or more string hoppers.",
    price: "From LKR 5 each plus delivery",
    image: "assets/images/bulk-orders.webp"
  }
];

// Helper to generate WhatsApp link
function getWhatsAppLink(messageText) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
}

// 3. INITIALIZE WEBSITE FUNCTIONS
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderMealPackages();
  initScrollAnimations();
  updateFooterYear();
  setupDynamicLinks();
});

// 4. MOBILE NAVIGATION LOGIC
function initNavigation() {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("mobile-nav-toggle");
  const mobileMenu = document.getElementById("mobile-nav-container");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  // Sticky header scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
    
    // Active link highlighting on scroll
    updateActiveLinkOnScroll();
  });

  // Mobile menu toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      mobileMenu.classList.toggle("open");
      
      // Prevent body scrolling when menu is open
      if (!isExpanded) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      });
    });

    // Close menu if user clicks outside of the menu container
    document.addEventListener("click", (e) => {
      if (mobileMenu.classList.contains("open") && 
          !mobileMenu.contains(e.target) && 
          !navToggle.contains(e.target)) {
        navToggle.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }
}

// Active Nav Link highlight on Scroll
function updateActiveLinkOnScroll() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPosition = window.scrollY + 100; // Offset for header height

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      const activeMobileLink = document.querySelector(`.mobile-nav-link[href="#${sectionId}"]`);
      
      document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(lnk => lnk.classList.remove("active"));
      
      if (activeLink) activeLink.classList.add("active");
      if (activeMobileLink) activeMobileLink.classList.add("active");
    }
  });
}

// 5. RENDER MEAL CARDS DYNAMICALLY
function renderMealPackages() {
  const container = document.getElementById("meals-grid");
  if (!container) return;

  container.innerHTML = MEAL_PACKAGES.map(pkg => {
    // Dynamic WhatsApp order message configuration
    const orderMessage = `Hello idiyappam.lk, I would like to order the ${pkg.name}. Please send me the available delivery times.`;
    const orderLink = getWhatsAppLink(orderMessage);

    return `
      <article class="meal-card reveal">
        <div class="meal-img-container">
          <img 
            src="${pkg.image}" 
            alt="${pkg.name} package" 
            class="meal-img" 
            loading="lazy" 
            width="360" 
            height="220"
          >
          ${pkg.tag ? `<span class="meal-tag">${pkg.tag}</span>` : ""}
        </div>
        <div class="meal-card-content">
          <h3 class="meal-name">${pkg.name}</h3>
          <p class="meal-desc">${pkg.description}</p>
          <div class="meal-footer">
            <span class="meal-price" aria-label="Price: ${pkg.price}">${pkg.price}</span>
            <a 
              href="${orderLink}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn btn-primary btn-card"
              aria-label="Order ${pkg.name} package via WhatsApp"
            >
              Order This Package
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 6. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          // Once animated, no need to watch again
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add("active"));
  }
}

// 7. FOOTER YEAR UPDATE
function updateFooterYear() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// 8. SETUP DYNAMIC LINKS
function setupDynamicLinks() {
  // Set Phone Number Text & href
  const phoneLinks = document.querySelectorAll(".tel-link");
  phoneLinks.forEach(link => {
    link.href = `tel:+94729996800`;
    if (link.classList.contains("tel-text")) {
      link.textContent = CONFIG.whatsappDisplay;
    }
  });

  // Main WhatsApp Button Order Links
  const orderWhatsAppLinks = document.querySelectorAll(".order-now-link");
  const mainOrderLink = getWhatsAppLink(CONFIG.defaultOrderMsg);
  orderWhatsAppLinks.forEach(link => {
    link.href = mainOrderLink;
  });

  // Delivery WhatsApp Availability Link
  const deliveryCheckLink = document.getElementById("delivery-check-link");
  if (deliveryCheckLink) {
    deliveryCheckLink.href = getWhatsAppLink(CONFIG.deliveryCheckMsg);
  }

  // Review Order Link
  const reviewLink = document.getElementById("review-whatsapp-link");
  if (reviewLink) {
    reviewLink.href = getWhatsAppLink(CONFIG.reviewMsg);
  }

  // Social Links
  const facebookLinks = document.querySelectorAll(".fb-link");
  facebookLinks.forEach(link => {
    link.href = CONFIG.facebookUrl;
  });

  const tiktokLinks = document.querySelectorAll(".tiktok-link");
  tiktokLinks.forEach(link => {
    if (CONFIG.tiktokUrl) {
      link.href = CONFIG.tiktokUrl;
      link.classList.remove("disabled-placeholder");
    } else {
      link.href = "javascript:void(0)";
      link.classList.add("disabled-placeholder");
      link.setAttribute("title", "TikTok coming soon!");
      link.setAttribute("aria-disabled", "true");
    }
  });

  const instagramLinks = document.querySelectorAll(".insta-link");
  instagramLinks.forEach(link => {
    if (CONFIG.instagramUrl) {
      link.href = CONFIG.instagramUrl;
      link.classList.remove("disabled-placeholder");
    } else {
      link.href = "javascript:void(0)";
      link.classList.add("disabled-placeholder");
      link.setAttribute("title", "Instagram coming soon!");
      link.setAttribute("aria-disabled", "true");
    }
  });
}
