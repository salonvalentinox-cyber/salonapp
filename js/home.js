document.addEventListener("DOMContentLoaded", function () {

    /* Reveal hero text only once fonts are loaded (prevents the
       font-swap flash that looked like the text reloading). */
    var root = document.documentElement;
    var vxReady = function () { root.classList.add("vx-ready"); };
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(vxReady);
        setTimeout(vxReady, 1500);
    } else {
        vxReady();
    }

    /* =========================================
       FOOTER YEAR
    ========================================= */
    var yearEl = document.getElementById("vxYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }


    /* =========================================
       RESPONSIVE HERO BACKGROUNDS
       (Swaps in a cropped, mobile-sized image for
       each slide below 768px so the hero looks
       sharp on phones instead of a huge desktop
       photo stretched/cropped to fit a tall,
       narrow screen. Falls back to the desktop
       image automatically if a slide has no
       data-bg-mobile set.)
    ========================================= */
    var heroSlides = document.querySelectorAll(".vx-slide[data-bg-mobile]");

    if (heroSlides.length) {

        var heroMQ = window.matchMedia("(max-width: 768px)");

        var setHeroBackgrounds = function () {

            heroSlides.forEach(function (slide) {

                var src = heroMQ.matches
                    ? slide.getAttribute("data-bg-mobile")
                    : slide.getAttribute("data-bg-desktop");

                if (src) {
                    slide.style.backgroundImage = "url('" + src + "')";
                }

            });

        };

        setHeroBackgrounds();

        if (heroMQ.addEventListener) {
            heroMQ.addEventListener("change", setHeroBackgrounds);
        } else if (heroMQ.addListener) {
            heroMQ.addListener(setHeroBackgrounds);
        }

    }


    /* =========================================
       SCROLL REVEAL (ambient, auto-play on scroll)
    ========================================= */
    var revealEls = document.querySelectorAll(".vx-reveal");

    if ("IntersectionObserver" in window && revealEls.length) {

        var revealObserver = new IntersectionObserver(function (entries, obs) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    obs.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -60px 0px"
        });

        revealEls.forEach(function (el) {
            revealObserver.observe(el);
        });

    } else {

        revealEls.forEach(function (el) {
            el.classList.add("in-view");
        });

    }


    /* =========================================
       STAT COUNTERS (auto-play once in view)
    ========================================= */
    var counters = document.querySelectorAll(".vx-counter");

    if (counters.length) {

        var animateCounter = function (el) {

            var target = parseInt(el.getAttribute("data-count"), 10) || 0;
            var duration = 1400;
            var start = null;

            function step(timestamp) {

                if (!start) start = timestamp;

                var progress = Math.min((timestamp - start) / duration, 1);
                var value = Math.floor(progress * target);

                el.textContent = value;

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target;
                }

            }

            requestAnimationFrame(step);

        };

        if ("IntersectionObserver" in window) {

            var counterObserver = new IntersectionObserver(function (entries, obs) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        obs.unobserve(entry.target);
                    }

                });

            }, { threshold: 0.5 });

            counters.forEach(function (el) {
                counterObserver.observe(el);
            });

        } else {

            counters.forEach(function (el) {
                el.textContent = el.getAttribute("data-count");
            });

        }

    }


    /* =========================================
       CUSTOM ANIMATED CURSOR
       (skipped entirely on touch / coarse-pointer
       devices so mobile is unaffected)
    ========================================= */
    var hasFinePointer = window.matchMedia &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (hasFinePointer) {

        var cursorDot = document.getElementById("vxCursorDot");
        var cursorRing = document.getElementById("vxCursorRing");

        if (cursorDot && cursorRing) {

            document.documentElement.classList.add("vx-has-cursor");

            var dotX = 0, dotY = 0;
            var ringX = 0, ringY = 0;
            var mouseX = 0, mouseY = 0;
            var ringSpeed = 0.18;

            document.addEventListener("mousemove", function (e) {
                mouseX = e.clientX;
                mouseY = e.clientY;
            });

            function renderCursor() {

                dotX = mouseX;
                dotY = mouseY;

                ringX += (mouseX - ringX) * ringSpeed;
                ringY += (mouseY - ringY) * ringSpeed;

                cursorDot.style.transform =
                    "translate(" + dotX + "px," + dotY + "px) translate(-50%,-50%)";

                cursorRing.style.transform =
                    "translate(" + ringX + "px," + ringY + "px) translate(-50%,-50%)";

                requestAnimationFrame(renderCursor);

            }

            requestAnimationFrame(renderCursor);

            var hoverSelector =
                "a, button, .vx-service-panel, .vx-gp-item, .vx-collage-img, input, textarea, select, [role='button']";

            document.addEventListener("mouseover", function (e) {
                if (e.target.closest && e.target.closest(hoverSelector)) {
                    cursorRing.classList.add("vx-cursor-hover");
                    cursorDot.classList.add("vx-cursor-hover");
                }
            });

            document.addEventListener("mouseout", function (e) {
                if (e.target.closest && e.target.closest(hoverSelector)) {
                    cursorRing.classList.remove("vx-cursor-hover");
                    cursorDot.classList.remove("vx-cursor-hover");
                }
            });

            document.addEventListener("mouseleave", function () {
                cursorDot.style.opacity = 0;
                cursorRing.style.opacity = 0;
            });

            document.addEventListener("mouseenter", function () {
                cursorDot.style.opacity = "";
                cursorRing.style.opacity = "";
            });

        }

    }


    /* =========================================
       TEAM SECTION — SUBTLE EXTRA PARALLAX
       (adds a gentle background-position drift
       on top of the CSS fixed-attachment effect)
    ========================================= */
    var teamSection = document.getElementById("vxTeamParallax");

    if (teamSection) {

        window.addEventListener("scroll", function () {

            var rect = teamSection.getBoundingClientRect();

            if (rect.bottom > 0 && rect.top < window.innerHeight) {

                var offset = rect.top * 0.06;
                teamSection.style.backgroundPosition = "center " + (50 + offset) + "%";

            }

        }, { passive: true });

    }

});