document.addEventListener("DOMContentLoaded", function () {
  // HERO BACKGROUND CAROUSEL
  const slides = document.querySelectorAll(".hero-slide");
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");
  const dotsContainer = document.getElementById("heroDots");
  let currentSlide = 0;
  let slideInterval;

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement("div");
    dot.classList.add("hero-dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".hero-dot");

  function goToSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");
    currentSlide = index;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
    resetInterval();
  }

  function nextSlide() {
    let next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    goToSlide(next);
  }

  function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = slides.length - 1;
    goToSlide(prev);
  }

  function resetInterval() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetInterval();
    });
    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetInterval();
    });
  }

  // Start auto-rotation
  resetInterval();


  // 1. SWIPER.JS - Travel Experiences Carousel (No navigation)
  if (typeof Swiper !== "undefined") {
    new Swiper(".swiper-container", {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
      // Remove navigation and pagination
      navigation: false,
      pagination: false,
    });
  }

  // 2. LEAFLET.JS - Interactive Travel Map
  const mapElement = document.getElementById("travelMap");
  if (mapElement && typeof L !== "undefined") {
    // Initialize map with a world view
    const map = L.map("travelMap").setView([20, 0], 2);

    // Add tile layer with custom style
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CartoDB',
        subdomains: "abcd",
        maxZoom: 19,
      },
    ).addTo(map);

    // Custom destinations with vibrant popups
    const destinations = [
      {
        lat: 3.2028,
        lng: 73.2207,
        name: "🇲🇻 Maldives",
        desc: "Turquoise paradise with overwater bungalows",
      },
      {
        lat: 46.8182,
        lng: 8.2275,
        name: "🇨🇭 Swiss Alps",
        desc: "Majestic peaks and alpine adventures",
      },
      {
        lat: 35.6895,
        lng: 139.6917,
        name: "🇯🇵 Tokyo",
        desc: "Neon nights meet ancient traditions",
      },
      {
        lat: -1.2864,
        lng: 36.8172,
        name: "🇰🇪 Kenya",
        desc: "Epic safaris and vibrant culture",
      },
      {
        lat: -33.8688,
        lng: 151.2093,
        name: "🇦🇺 Sydney",
        desc: "Iconic harbor and golden beaches",
      },
      {
        lat: 41.9028,
        lng: 12.4964,
        name: "🇮🇹 Rome",
        desc: "Ancient history meets la dolce vita",
      },
      {
        lat: 19.076,
        lng: 72.8777,
        name: "🇮🇳 Mumbai",
        desc: "Bollywood glamour and coastal charm",
      },
      {
        lat: 37.7749,
        lng: -122.4194,
        name: "🇺🇸 San Francisco",
        desc: "Golden Gate and eclectic neighborhoods",
      },
    ];

    // Create markers with custom popups
    destinations.forEach((dest) => {
      const marker = L.marker([dest.lat, dest.lng]).addTo(map);
      marker.bindPopup(`
        <div style="font-family: 'Inter', sans-serif; padding: 0.5rem;">
          <strong style="color: #397aab; font-size: 1rem;">${dest.name}</strong>
          <p style="margin: 0.5rem 0; font-size: 0.85rem;">${dest.desc}</p>
          <button onclick="alert('Explore ${dest.name} with Get Lost Travel!')" 
            style="background: #f14d39; color: white; border: none; padding: 0.25rem 1rem; border-radius: 20px; cursor: pointer; font-size: 0.75rem;">
            Discover →
          </button>
        </div>
      `);
    });

    // Add a zoom control
    map.zoomControl.setPosition("bottomright");
  }

  // 3. PHOTOSWIPE - Community Gallery Lightbox
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1509321528270-797a4f7c1485?w=1200&h=800&fit=crop",
      title: "Santorini Sunset, Greece",
      location: "🇬🇷 Santorini",
    },
    {
      src: "https://images.unsplash.com/photo-1662657080109-d531980fd806?w=1200&h=800&fit=crop",
      title: "Bagan Temples, Myanmar",
      location: "🇲🇲 Bagan",
    },
    {
      src: "https://images.unsplash.com/photo-1696860345557-f9375320c597?w=1200&h=800&fit=crop",
      title: "Lake Bled, Slovenia",
      location: "🇸🇮 Lake Bled",
    },
    {
      src: "https://images.unsplash.com/photo-1488415032361-b7e238421f1b?w=1200&h=800&fit=crop",
      title: "Northern Lights, Iceland",
      location: "🇮🇸 Iceland",
    },
    {
      src: "https://images.unsplash.com/photo-1662638178895-eefbe64bb2cc?w=1200&h=800&fit=crop",
      title: "Tuscany Countryside",
      location: "🇮🇹 Tuscany",
    },
    {
      src: "https://images.unsplash.com/photo-1664659457647-cadc312ba59d?w=1200&h=800&fit=crop",
      title: "Machu Picchu, Peru",
      location: "🇵🇪 Machu Picchu",
    },
  ];

  const galleryGrid = document.getElementById("galleryGrid");
  if (galleryGrid) {
    // Build gallery HTML
    galleryImages.forEach((img) => {
      const galleryItem = document.createElement("div");
      galleryItem.className = "gallery-item";
      galleryItem.innerHTML = `
        <img src="${img.src}" alt="${img.title}" loading="lazy">
        <div class="gallery-overlay">
          <strong>${img.title}</strong>
          <p style="font-size: 0.75rem; margin-top: 0.25rem;">${img.location}</p>
        </div>
      `;
      galleryGrid.appendChild(galleryItem);
    });

    // Initialize PhotoSwipe Lightbox
    if (typeof PhotoSwipeLightbox !== "undefined") {
      const lightbox = new PhotoSwipeLightbox({
        gallery: "#galleryGrid",
        children: ".gallery-item",
        pswpModule: PhotoSwipe,
        bgOpacity: 0.9,
        showHideAnimationType: "zoom",
      });
      lightbox.init();

      // Add click handler for images
      document.querySelectorAll(".gallery-item").forEach((item, index) => {
        item.addEventListener("click", () => {
          lightbox.loadAndOpen(index);
        });
      });
    }
  }

  // 4. COUNTUP.JS - Animated Statistics
  if (typeof countUp !== "undefined") {
    const statsSection = document.querySelector(".stats-counter");
    let animated = false;

    const startCounters = () => {
      if (animated) return;
      animated = true;

      new countUp.CountUp("statDestinations", 124, { duration: 2.5 }).start();
      new countUp.CountUp("statTrips", 15800, { duration: 2.5 }).start();
      new countUp.CountUp("statTravelersCount", 12450, {
        duration: 2.5,
      }).start();
      new countUp.CountUp("statRating", 4.9, {
        duration: 2,
        decimalPlaces: 1,
        suffix: "★",
      }).start();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );

    if (statsSection) observer.observe(statsSection);
  } else {
    const setFallbackNumbers = () => {
      const stats = [
        { id: "statDestinations", value: 124 },
        { id: "statTrips", value: 15800 },
        { id: "statTravelersCount", value: 12450 },
        { id: "statRating", value: 4.9 },
      ];
      stats.forEach((stat) => {
        const el = document.getElementById(stat.id);
        if (el)
          el.textContent = stat.value + (stat.id === "statRating" ? "★" : "");
      });
    };
    setFallbackNumbers();
  }


  // ADDITIONAL INTERACTIVITY

  // Smooth scroll for navigation buttons
  const exploreBtn = document.getElementById("heroExploreBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      document
        .getElementById("experiences")
        .scrollIntoView({ behavior: "smooth" });
    });
  }

  const navCta = document.getElementById("navCtaBtn");
  if (navCta) {
    navCta.addEventListener("click", () => {
      document
        .getElementById("community")
        .scrollIntoView({ behavior: "smooth" });
    });
  }

  // Newsletter form validation
  const newsletterForm = document.getElementById("newsletterForm");
  const formMessage = document.getElementById("formMessage");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("emailInput").value.trim();
      const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;

      if (!email) {
        showMessage("Please enter your email address", "error");
      } else if (!emailRegex.test(email)) {
        showMessage("Please enter a valid email address", "error");
      } else {
        showMessage(
          `Thanks for subscribing! Your journey begins soon ✨`,
          "success",
        );
        document.getElementById("emailInput").value = "";
        setTimeout(() => {
          formMessage.style.opacity = "0";
        }, 4000);
      }
    });
  }

  function showMessage(msg, type) {
    formMessage.textContent = msg;
    formMessage.style.opacity = "1";
    formMessage.style.color = type === "error" ? "#f14d39" : "#397aab";
    setTimeout(() => {
      if (formMessage.textContent === msg) {
        formMessage.style.opacity = "0";
      }
    }, 3500);
  }

  // Sticky navigation background on scroll
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";
    }
  });

  console.log("Get Lost Travel — Ready for adventure! 🌍✨");
});
