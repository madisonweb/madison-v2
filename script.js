(() => {
    /* =========================
       PERFORMANCE CORE
       ========================= */

    const $ = (q) => document.querySelector(q);
    const $$ = (q) => document.querySelectorAll(q);

    const state = {
        active: null,
        scrollY: 0,
        isAnimating: false
    };

    /* =========================
       SMOOTH SCROLL LOCK (FIXED)
       ========================= */

    function lockScroll() {
        state.scrollY = window.scrollY;

        document.body.style.position = "fixed";
        document.body.style.top = `-${state.scrollY}px`;
        document.body.style.width = "100%";
        document.body.style.overflow = "hidden";
    }

    function unlockScroll() {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";

        window.scrollTo(0, state.scrollY || 0);
    }

    /* =========================
       UI SYSTEM (SINGLE SOURCE OF TRUTH)
       ========================= */

    const UI = {
        overlays: {
            about: $(".about-overlay"),
            services: $(".services-overlay"),
            contact: $(".contact-card"),
            project: $(".project-panel")
        },

        closeAll() {
            Object.values(this.overlays).forEach(el => {
                el?.classList.remove("active");
            });

            state.active = null;
            unlockScroll();
        },

        open(type) {
            this.closeAll();

            const el = this.overlays[type];
            if (!el) return;

            el.classList.add("active");
            state.active = type;

            lockScroll();
        }
    };

    /* =========================
       NAV (SMOOTHER + PREVENT DOUBLE CLICK JANK)
       ========================= */

    function bindNav(selector, type) {
        const el = $(selector);
        if (!el) return;

        el.addEventListener("click", (e) => {
            e.preventDefault();

            if (state.isAnimating) return;
            state.isAnimating = true;

            UI.open(type);

            setTimeout(() => {
                state.isAnimating = false;
            }, 350);
        });
    }

    bindNav('a[href="#about"]', "about");
    bindNav('a[href="#services"]', "services");

    $('a[href="#contact"]')?.addEventListener("click", (e) => {
        e.preventDefault();

        const contact = UI.overlays.contact;
        const isOpen = contact?.classList.contains("active");

        UI.closeAll();

        if (!isOpen && contact) {
            contact.classList.add("active");
            state.active = "contact";
            lockScroll();
        }
    });

    /* =========================
       CLOSE EVENTS (CLEAN HIT AREAS)
       ========================= */

    $(".close-about")?.addEventListener("click", () => UI.closeAll());
    $(".close-services")?.addEventListener("click", () => UI.closeAll());
    $(".close-panel")?.addEventListener("click", () => UI.closeAll());

    $(".about-overlay")?.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) UI.closeAll();
    });

    $(".services-overlay")?.addEventListener("click", (e) => {
        if (e.target === e.currentTarget) UI.closeAll();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") UI.closeAll();
    });

    /* =========================
       PROJECT SYSTEM (PREMIUM FEEL)
       ========================= */

    const projects = [
        {
            count: "01 / 04",
            title: "Restaurant Website",
            project: "Restaurant Website",
            role: "Designer & Developer",
            date: "2026",
            cover: "images/restaurant-cover.png",
            image1: "images/restaurant-2.png",
            image2: "images/restaurant-3.png",
            next: "Meal Planning App"
        },
        {
            count: "02 / 04",
            title: "Meal Planning App",
            project: "Meal Planning App",
            role: "Designer & Developer",
            date: "2026",
            cover: "images/meal-cover.png",
            image1: "images/meal-2.png",
            image2: "images/meal-3.png",
            next: "Fashion Website"
        },
        {
            count: "03 / 04",
            title: "Fashion Website",
            project: "Fashion Website",
            role: "Designer & Developer",
            date: "2026",
            cover: "images/fashion-cover.png",
            image1: "images/fashion-2.png",
            image2: "images/fashion-3.png",
            next: "Banking App"
        }
    ];

    const links = $$(".project-link");
    let current = 0;

    function render(i) {
        const p = projects[i];

        $("#projectCount").textContent = p.count;
        $("#projectTitle").textContent = p.title;
        $("#projectName").textContent = p.project;
        $("#projectRole").textContent = p.role;
        $("#projectDate").textContent = p.date;

        /* smooth image swap (prevents flicker) */
        const imgs = [
            $("#projectCover"),
            $("#galleryImage1"),
            $("#galleryImage2")
        ];

        imgs.forEach(img => {
            img.style.opacity = 0;
        });

        setTimeout(() => {
            $("#projectCover").src = p.cover;
            $("#galleryImage1").src = p.image1;
            $("#galleryImage2").src = p.image2;

            imgs.forEach(img => {
                img.style.opacity = 1;
                img.style.transition = "opacity .25s ease";
            });
        }, 120);

        $("#nextProjectTitle").textContent = p.next;
    }

    function openProject(i) {
        UI.closeAll();

        current = i;
        render(i);

        UI.overlays.project.classList.add("active");
        lockScroll();
    }

    links.forEach((link, i) => {
        if (!link.classList.contains("disabled")) {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                openProject(i);
            });
        }
    });

    /* =========================
       NEXT PROJECT (SMOOTH CYCLE)
       ========================= */

    $("#nextProject")?.addEventListener("click", () => {
        current = (current + 1) % projects.length;
        render(current);
    });

    /* =========================
       MICRO INTERACTIONS (HIGH-END FEEL)
       ========================= */

    $(".call-btn")?.addEventListener("click", () => {
        window.open("https://calendly.com/madisonfrontend", "_blank");
    });

})();