document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       GENDER TOGGLE (For Her / For Him)
    ========================================= */
    var toggle = document.getElementById("vxGenderToggle");
    var btnHer = document.getElementById("vxBtnHer");
    var btnHim = document.getElementById("vxBtnHim");
    var herBlock = document.getElementById("vxHerServices");
    var himBlock = document.getElementById("vxHimServices");
    var searchInput = document.getElementById("vxSvcSearch");
    var clearBtn = document.getElementById("vxSvcClear");

    function setGender(gender) {

        if (!toggle) return;

        toggle.setAttribute("data-active", gender);

        if (gender === "him") {
            btnHer.classList.remove("active");
            btnHim.classList.add("active");
            herBlock.classList.add("vx-hidden");
            himBlock.classList.remove("vx-hidden");
        } else {
            btnHim.classList.remove("active");
            btnHer.classList.add("active");
            himBlock.classList.add("vx-hidden");
            herBlock.classList.remove("vx-hidden");
        }

        // reset search + pills whenever gender changes
        if (searchInput) {
            searchInput.value = "";
            if (clearBtn) clearBtn.style.display = "none";
        }
        applyFilter("");
        setActivePillOnScroll();
        window.scrollTo({ top: document.getElementById("vxServicesTop").offsetTop - 90, behavior: "smooth" });
    }

    if (btnHer) btnHer.addEventListener("click", function () { setGender("her"); });
    if (btnHim) btnHim.addEventListener("click", function () { setGender("him"); });


    /* =========================================
       CATEGORY PILL NAV (smooth scroll + scrollspy)
    ========================================= */
    function getVisiblePills() {
        var activeBlock = herBlock.classList.contains("vx-hidden") ? himBlock : herBlock;
        return activeBlock.querySelectorAll(".vx-cat-pill");
    }

    document.querySelectorAll(".vx-cat-pill").forEach(function (pill) {

        pill.addEventListener("click", function (e) {

            e.preventDefault();

            var targetId = pill.getAttribute("data-target");
            var target = document.getElementById(targetId);

            if (target) {
                var offset = target.offsetTop - 150;
                window.scrollTo({ top: offset, behavior: "smooth" });
            }

        });

    });

    function setActivePillOnScroll() {

        var activeBlock = herBlock.classList.contains("vx-hidden") ? himBlock : herBlock;
        var panels = activeBlock.querySelectorAll(".vx-menu-panel:not(.vx-hidden)");
        var pills = activeBlock.querySelectorAll(".vx-cat-pill");
        var scrollPos = window.scrollY + 200;

        var currentId = null;

        panels.forEach(function (panel) {
            if (panel.offsetTop <= scrollPos) {
                currentId = panel.id;
            }
        });

        pills.forEach(function (p) {
            p.classList.toggle("active", p.getAttribute("data-target") === currentId);
        });

    }

    window.addEventListener("scroll", function () {
        setActivePillOnScroll();
    }, { passive: true });


    /* =========================================
       LIVE SEARCH FILTER
    ========================================= */
    function normalize(str) {
        return (str || "").toLowerCase().trim();
    }

    function applyFilter(query) {

        query = normalize(query);

        var activeBlock = herBlock.classList.contains("vx-hidden") ? himBlock : herBlock;
        var panels = activeBlock.querySelectorAll(".vx-menu-panel");
        var anyVisible = false;

        panels.forEach(function (panel) {

            var rows = panel.querySelectorAll(".vx-menu-row");
            var subheads = panel.querySelectorAll(".vx-menu-subhead");
            var panelHasMatch = query === "";

            rows.forEach(function (row) {

                var name = normalize(row.getAttribute("data-name"));
                var matches = query === "" || name.indexOf(query) !== -1;

                row.classList.toggle("vx-hidden", !matches);

                if (matches) panelHasMatch = true;

            });

            // hide subheads whose group has zero visible rows
            subheads.forEach(function (sh) {

                var group = sh.nextElementSibling;
                if (!group) return;

                var visibleRows = group.querySelectorAll(".vx-menu-row:not(.vx-hidden)");
                sh.classList.toggle("vx-hidden", query !== "" && visibleRows.length === 0);

            });

            panel.classList.toggle("vx-hidden", !panelHasMatch);

            if (panelHasMatch) anyVisible = true;

        });

        var noResults = activeBlock.querySelector(".vx-no-results");
        if (noResults) {
            noResults.classList.toggle("vx-hidden", anyVisible || query === "");
        }

        // update pill visibility to only show categories with matches
        var pills = activeBlock.querySelectorAll(".vx-cat-pill");
        pills.forEach(function (pill) {
            var target = document.getElementById(pill.getAttribute("data-target"));
            if (!target) return;
            pill.classList.toggle("vx-hidden", target.classList.contains("vx-hidden"));
        });

    }

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            if (clearBtn) {
                clearBtn.style.display = searchInput.value ? "block" : "none";
            }

            applyFilter(searchInput.value);

        });

    }

    if (clearBtn) {

        clearBtn.addEventListener("click", function () {
            searchInput.value = "";
            clearBtn.style.display = "none";
            applyFilter("");
            searchInput.focus();
        });

    }


    /* =========================================
       INIT
    ========================================= */
    setActivePillOnScroll();

});
