document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("header");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.getElementById("primaryNav");
    const navBackdrop = document.getElementById("navBackdrop");
    const navItems = document.querySelectorAll(".nav-links a");

    // Sticky Header Scroll State
    const updateHeaderState = () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    updateHeaderState();

    // Mobile Drawer Toggle
    const setMenuOpen = (isOpen) => {
        navLinks.classList.toggle("active", isOpen);
        navBackdrop.classList.toggle("active", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        hamburgerBtn.setAttribute("aria-label", isOpen ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل");
        hamburgerBtn.innerHTML = isOpen
            ? '<i class="fas fa-times" aria-hidden="true"></i>'
            : '<i class="fas fa-bars" aria-hidden="true"></i>';
    };

    hamburgerBtn.addEventListener("click", () => {
        setMenuOpen(!navLinks.classList.contains("active"));
    });

    navBackdrop.addEventListener("click", () => setMenuOpen(false));

    navItems.forEach((item) => {
        item.addEventListener("click", () => setMenuOpen(false));
    });

    // Smooth Scroll with Fixed Header Offset
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const href = anchor.getAttribute("href");
            if (!href || href === "#") return;
            const targetEl = document.getElementById(href.slice(1));
            if (!targetEl) return;

            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: "smooth",
            });
        });
    });

    // Scroll Reveal Animations (with mobile-safe threshold and fallback)
    const revealElements = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.06,
                rootMargin: "0px 0px -20px 0px",
            }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add("revealed"));
    }

    // Portfolio Lightbox Modal
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxTag = document.getElementById("lightboxTag");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxBackdrop = document.getElementById("lightboxBackdrop");
    let lastFocusedTrigger = null;

    const openLightbox = (trigger) => {
        lastFocusedTrigger = trigger;
        lightboxImg.src = trigger.dataset.lightboxSrc || "";
        lightboxImg.alt = trigger.dataset.lightboxTitle || "";
        lightboxTitle.textContent = trigger.dataset.lightboxTitle || "";
        lightboxTag.textContent = trigger.dataset.lightboxTag || "";
        lightbox.hidden = false;
        document.body.classList.add("modal-open");
        lightboxClose.focus();
    };

    const closeLightbox = () => {
        if (lightbox.hidden) return;
        lightbox.hidden = true;
        lightboxImg.src = "";
        document.body.classList.remove("modal-open");
        if (lastFocusedTrigger) {
            lastFocusedTrigger.focus();
        }
    };

    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(btn));
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxBackdrop.addEventListener("click", closeLightbox);

    // Close menu or lightbox on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            setMenuOpen(false);
            closeLightbox();
        }
    });

    // Copy Phone Number Action
    const copyPhoneBtn = document.getElementById("copyPhoneBtn");
    const copyToast = document.getElementById("copyToast");
    let toastTimer = null;

    const showToast = () => {
        copyToast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            copyToast.classList.remove("show");
        }, 2400);
    };

    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener("click", async () => {
            const phone = copyPhoneBtn.dataset.phone || "01008630781";
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(phone);
                } else {
                    const tempInput = document.createElement("input");
                    tempInput.value = phone;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand("copy");
                    document.body.removeChild(tempInput);
                }
                showToast();
            } catch {
                showToast();
            }
        });
    }
});
