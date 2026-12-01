// --- SCROLL-ONLY ANIMATION OBSERVER ---
document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    // 1. Instantly show anything already on screen (no blank space, no load animation)
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.transition = "none";
            el.classList.add

document.addEventListener("DOMContentLoaded", () => {
    // --- SCROLL-ONLY ANIMATION OBSERVER ---
    const animatedElements = document.querySelectorAll(".animate-on-scroll");

    if (animatedElements.length > 0) {
        // 1. Instantly show anything already on screen
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.style.transition = "none";
                el.classList.add("is-visible");
            }
        });

        // 2. Slide in everything below the screen as the user scrolls
        const scrollObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        });

        animatedElements.forEach(el => {
            if (!el.classList.contains("is-visible")) {
                scrollObserver.observe(el);
            }
        });
    }

    // --- CONTINUE TO READ TOGGLE ---
    const readMoreButtons = document.querySelectorAll(".read-more-btn");

    readMoreButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const post = btn.closest(".old-post");
            if (!post) return;
            const isExpanded = post.classList.toggle("is-expanded");
            btn.textContent = isExpanded ? "Show less" : "Continue to read";
        });
    });
});

// --- SCROLL-ONLY ANIMATION OBSERVER ---
document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    // 1. Instantly show anything already on screen (no blank space, no load animation)
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.transition = "none";
 el.classList.add("is-visible");
        }
    });
           
    // 2. Slide in everything below the screen as the user scrolls
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        if (!el.classList.contains("is-visible")) {
            scrollObserver.observe(el);
        }
    });
});

// --- CONTINUE TO READ TOGGLE ---
document.addEventListener("DOMContentLoaded", () => {
    // --- SCROLL-ONLY ANIMATION OBSERVER ---
    const animatedElements = document.querySelectorAll(".animate-on-scroll");

    if (animatedElements.length > 0) {
        // 1. Instantly show anything already on screen
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.style.transition = "none";
                el.classList.add("is-visible");
            }
        });

        // 2. Slide in everything below the screen as the user scrolls
        const scrollObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        });

        animatedElements.forEach(el => {
            if (!el.classList.contains("is-visible")) {
                scrollObserver.observe(el);
            }
        });
    }

    // --- CONTINUE TO READ TOGGLE ---
    const readMoreButtons = document.querySelectorAll(".read-more-btn");

    readMoreButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const post = btn.closest(".old-post");
            if (!post) return;
            const isExpanded = post.classList.toggle("is-expanded");
            btn.textContent = isExpanded ? "Show less" : "Continue to read";
        });
    });
});