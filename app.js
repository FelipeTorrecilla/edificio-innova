document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       SCROLLED NAVBAR TRANSITION
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    function checkScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Check immediately on load


    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .btn-nav');
    
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });


    /* ==========================================================================
       SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* ==========================================================================
       STATS COUNTER ANIMATION
       ========================================================================== */
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const countStats = (entry, observer) => {
        const target = entry.target;
        const targetNumber = parseInt(target.getAttribute('data-target'), 10);
        let currentNumber = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / targetNumber), 15);
        
        const counterInterval = setInterval(() => {
            currentNumber += 1;
            target.textContent = currentNumber;
            
            if (currentNumber >= targetNumber) {
                target.textContent = targetNumber;
                clearInterval(counterInterval);
            }
        }, stepTime);
        
        observer.unobserve(target);
    };
    
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countStats(entry, observer);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(number => {
        statsObserver.observe(number);
    });


    /* ==========================================================================
       AMENITIES ACCORDION INTERACTIVES
       ========================================================================== */
    const accordionCards = document.querySelectorAll('.amenity-accordion-card');
    
    accordionCards.forEach((card, index) => {
        const header = card.querySelector('.accordion-header');
        
        // Pre-open the first category (Internet & Estacionamiento) to show expansion affordance
        if (index === 0) {
            card.classList.add('active');
        }
        
        header.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });


    /* ==========================================================================
       IMAGE GALLERY LIGHTBOX (Modal Viewer)
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxCaptionTitle = document.querySelector('#lightboxCaption .lightbox-title');
    const lightboxCaptionCat = document.querySelector('#lightboxCaption .lightbox-cat');
    
    // Construct database of gallery items dynamically
    const galleryData = Array.from(galleryItems).map((item, index) => {
        return {
            index: index,
            src: item.getAttribute('data-image'),
            category: item.querySelector('.gallery-category').textContent,
            title: item.querySelector('.gallery-title').textContent
        };
    });
    
    let currentImgIndex = 0;
    
    function openLightbox(index) {
        currentImgIndex = index;
        const data = galleryData[currentImgIndex];
        
        lightboxImg.src = data.src;
        lightboxImg.alt = data.title;
        lightboxCaptionTitle.textContent = data.title;
        lightboxCaptionCat.textContent = data.category;
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300); // Wait for fadeout
    }
    
    function navigateLightbox(direction) {
        if (direction === 'next') {
            currentImgIndex = (currentImgIndex + 1) % galleryData.length;
        } else {
            currentImgIndex = (currentImgIndex - 1 + galleryData.length) % galleryData.length;
        }
        openLightbox(currentImgIndex);
    }
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });


    /* ==========================================================================
       CONTACT FORM VALIDATION & SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const apartmentTypeInput = document.getElementById('apartmentType');
    const extraBedInput = document.getElementById('extraBed');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const guestsInput = document.getElementById('guests');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');
    const selectApartmentBtns = document.querySelectorAll('.select-apartment-btn');
    
    const inputs = [nameInput, apartmentTypeInput, checkinInput, checkoutInput, messageInput];
    inputs.forEach(input => {
        const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
        input.addEventListener(eventType, () => {
            if (input.classList.contains('invalid')) {
                input.classList.remove('invalid');
            }
        });
    });

    // Pre-select apartment type when clicking a card CTA
    selectApartmentBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedApartment = btn.getAttribute('data-apartment');
            if (selectedApartment && apartmentTypeInput) {
                apartmentTypeInput.value = selectedApartment;
                apartmentTypeInput.classList.remove('invalid');
            }
        });
    });

    function formatSpanishDate(dateString) {
        if (!dateString) return '';
        const parts = dateString.split('-');
        if (parts.length !== 3) return dateString;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    
    function validateForm() {
        let isValid = true;
        
        // Validate Name (Required)
        if (!nameInput.value.trim()) {
            nameInput.classList.add('invalid');
            isValid = false;
        } else {
            nameInput.classList.remove('invalid');
        }

        // Validate Apartment Type (Required)
        if (!apartmentTypeInput.value) {
            apartmentTypeInput.classList.add('invalid');
            isValid = false;
        } else {
            apartmentTypeInput.classList.remove('invalid');
        }
        
        return isValid;
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        const nameVal = nameInput.value.trim();
        const apartmentVal = apartmentTypeInput.value;
        const extraBedVal = extraBedInput.checked;
        const checkinVal = checkinInput.value;
        const checkoutVal = checkoutInput.value;
        const guestsVal = guestsInput.value;
        const messageVal = messageInput.value.trim();
        
        const formattedCheckin = formatSpanishDate(checkinVal);
        const formattedCheckout = formatSpanishDate(checkoutVal);
        
        // Save submission to local storage for lead tracking
        try {
            const submissions = JSON.parse(localStorage.getItem('innova_leads') || '[]');
            submissions.push({
                name: nameVal,
                apartmentType: apartmentVal,
                extraBed: extraBedVal,
                checkin: checkinVal,
                checkout: checkoutVal,
                guests: guestsVal,
                message: messageVal,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('innova_leads', JSON.stringify(submissions));
        } catch (err) {
            console.error("Local storage error:", err);
        }
        
        // Generate customized WhatsApp query message from user's perspective
        let messageText = `Hola Edificio Innova, mi nombre es *${nameVal}*.\nQuería consultar por disponibilidad y tarifas para una estadía.`;
        messageText += `\n\n*Departamento de interés:* ${apartmentVal}`;
        if (extraBedVal) {
            messageText += `\n*Cama adicional:* Sí, me gustaría agregar una cama adicional (con costo extra).`;
        }
        
        if (checkinVal || checkoutVal) {
            messageText += `\n\n*Detalles de mi viaje:*`;
            if (checkinVal) messageText += `\n- *Fecha de Entrada:* ${formattedCheckin}`;
            if (checkoutVal) messageText += `\n- *Fecha de Salida:* ${formattedCheckout}`;
            messageText += `\n- *Huéspedes:* ${guestsVal} ${guestsVal === '1' ? 'persona' : 'personas'}`;
        } else {
            messageText += `\n*Huéspedes:* ${guestsVal} ${guestsVal === '1' ? 'persona' : 'personas'}`;
        }
        
        if (messageVal) {
            messageText += `\n\n*Consulta adicional:* ${messageVal}`;
        }

        const waLink = `https://wa.me/5492615972908?text=${encodeURIComponent(messageText)}`;
        
        // Render success screen in the background
        const formWrapper = document.querySelector('.contact-form-wrapper');
        formWrapper.innerHTML = `
            <div class="form-success-state">
                <div class="success-icon-box" style="background-color: rgba(166, 82, 63, 0.1); color: var(--color-accent-teal);">
                    <i class="fa-brands fa-whatsapp"></i>
                </div>
                <h3 class="success-title">Redirigiendo a WhatsApp...</h3>
                <p class="success-message" style="margin-bottom: 20px;">Estimado(a) <strong>${nameVal}</strong>, hemos preparado tu consulta. Redirigiendo a WhatsApp para enviar el mensaje...</p>
                <p class="success-message" style="font-size: 0.88rem; color: var(--color-text-secondary); margin-bottom: 24px;">Si la redirección no se inició automáticamente, presiona el botón inferior:</p>
                <a href="${waLink}" class="btn btn-primary" style="gap: 10px;">
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Continuar en WhatsApp</span>
                </a>
            </div>
        `;
        
        // Redirect current window to reliably launch WhatsApp app/web
        window.location.href = waLink;
    });

});
