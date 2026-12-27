/* =========================================
   GOOGLE ADS LEAD TRACKING
   Fires the "Website lead" conversion when a
   visitor taps WhatsApp, a phone number, or
   submits the contact form.
   (Google tag itself is loaded in each page's <head>.)
========================================= */
(function () {

    var SEND_TO = "AW-18510125616/-h2BCKKQ0rAdELC0qPpE";
    var lastFired = 0;

    // Called from here and from contact.js (form submit)
    window.vxTrackLead = function (source) {

        // ignore double-fires within 2 seconds (e.g. double tap)
        var now = Date.now();
        if (now - lastFired < 2000) return;
        lastFired = now;

        if (typeof window.gtag === "function") {
            window.gtag("event", "conversion", {
                "send_to": SEND_TO,
                "event_callback": function () {}
            });
            window.gtag("event", "generate_lead", { "lead_source": source });
        }

    };

    // Click on any WhatsApp or tel: link
    document.addEventListener("click", function (e) {

        var link = e.target.closest ? e.target.closest("a[href]") : null;
        if (!link) return;

        var href = link.getAttribute("href") || "";

        if (href.indexOf("wa.me/") !== -1 || href.indexOf("api.whatsapp.com") !== -1) {
            window.vxTrackLead("whatsapp_click");
        } else if (href.indexOf("tel:") === 0) {
            window.vxTrackLead("phone_click");
        }

    }, true);

})();
