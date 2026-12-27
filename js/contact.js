document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       WHATSAPP NUMBER (used for the contact form)
    ========================================= */
    var VX_WHATSAPP_NUMBER = "919006445333";


    /* =========================================
       "OPEN NOW" LIVE STATUS
       (Salon hours: Daily, 10:00 AM – 8:00 PM,
       based on the visitor's local device time.
       Adjust OPEN_HOUR / CLOSE_HOUR if hours change.)
    ========================================= */
    var statusEl = document.getElementById("vxOpenStatus");

    if (statusEl) {

        var OPEN_HOUR = 10;
        var CLOSE_HOUR = 20;

        var now = new Date();
        var hour = now.getHours();
        var isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;

        var dot = document.createElement("span");
        dot.className = "vx-status-dot" + (isOpen ? "" : " vx-status-closed");

        statusEl.innerHTML = "";
        statusEl.appendChild(dot);
        statusEl.appendChild(
            document.createTextNode(
                isOpen ? " Open Now \u00B7 Closes 8 PM" : " Closed \u00B7 Opens 10 AM"
            )
        );

    }


    /* =========================================
       CONTACT FORM
       (Builds a pre-filled WhatsApp message from
       the form fields and opens it in a new tab —
       no backend required. Swap this handler out
       for a real POST endpoint if you add one.)
    ========================================= */
    var form = document.getElementById("vxContactForm");

    if (form) {

        var submitBtn = form.querySelector(".vx-form-submit");
        var submitLabel = submitBtn ? submitBtn.querySelector(".vx-btn-label") : null;
        var noteEl = document.getElementById("vxFormNote");

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            var name = form.name.value.trim();
            var phone = form.phone.value.trim();
            var email = form.email ? form.email.value.trim() : "";
            var service = form.service ? form.service.value : "";
            var message = form.message.value.trim();

            if (!name || !phone || !message) {

                if (noteEl) {
                    noteEl.textContent = "Please fill in your name, phone number and message.";
                    noteEl.classList.remove("vx-form-note-success");
                }

                return;

            }

            var lines = [
                "Hi Valentino X Salon, I'd like to get in touch.",
                "",
                "Name: " + name,
                "Phone: " + phone
            ];

            if (email) {
                lines.push("Email: " + email);
            }

            if (service) {
                lines.push("Interested In: " + service);
            }

            lines.push("Message: " + message);

            var text = encodeURIComponent(lines.join("\n"));
            var url = "https://wa.me/" + VX_WHATSAPP_NUMBER + "?text=" + text;

            if (submitBtn) {
                submitBtn.classList.add("vx-form-sent");
            }

            if (submitLabel) {
                submitLabel.textContent = "Opening WhatsApp...";
            }

            if (noteEl) {
                noteEl.textContent = "Almost done — hit send in WhatsApp to reach us.";
                noteEl.classList.add("vx-form-note-success");
            }

            if (typeof window.vxTrackLead === "function") {
                window.vxTrackLead("contact_form");
            }

            window.open(url, "_blank", "noopener");

            setTimeout(function () {

                form.reset();

                if (submitBtn) {
                    submitBtn.classList.remove("vx-form-sent");
                }

                if (submitLabel) {
                    submitLabel.textContent = "Send Message";
                }

                if (noteEl) {
                    noteEl.textContent = "Sending opens WhatsApp with your details pre-filled — nothing is sent until you hit send there too.";
                    noteEl.classList.remove("vx-form-note-success");
                }

            }, 2600);

        });

    }


    /* =========================================
       FAQ ACCORDION
       (Bootstrap handles the show/hide via
       data-toggle="collapse"; this just keeps
       aria-expanded in sync for the chevron icon.)
    ========================================= */
    var faqButtons = document.querySelectorAll(".vx-faq-question");

    faqButtons.forEach(function (btn) {

        var targetSelector = btn.getAttribute("data-target");
        var target = targetSelector ? document.querySelector(targetSelector) : null;

        if (!target) return;

        target.addEventListener("shown.bs.collapse", function () {
            btn.setAttribute("aria-expanded", "true");
        });

        target.addEventListener("hidden.bs.collapse", function () {
            btn.setAttribute("aria-expanded", "false");
        });

    });

});