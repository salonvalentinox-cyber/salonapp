/*==================================================
    VALENTINO X — GALLERY CAROUSEL (stacked fan)
    Vanilla-JS port of the CarouselStacked component:
    drag / swipe / flick, spring settle, wrap-around,
    plus manual changer (arrows, keyboard, thumbnails).
==================================================*/
(function () {
    "use strict";

    var stage = document.getElementById("vxGcStage");
    if (!stage) return;

    var cards   = Array.prototype.slice.call(stage.querySelectorAll(".vx-gc-card"));
    var total   = cards.length;
    if (!total) return;

    var shades  = cards.map(function (c) { return c.querySelector(".vx-gc-shade"); });


    /* ---------- responsive config (same values as the React component) ---------- */
    function getConfig(w) {
        if (w < 640)  return { dist: 120, velDiv: 500, sens: 180, x: 80,  y: 18, rot: 8,  scale: 0.06 };
        if (w < 1024) return { dist: 160, velDiv: 650, sens: 220, x: 120, y: 28, rot: 10, scale: 0.09 };
        return            { dist: 200, velDiv: 800, sens: 250, x: 185, y: 40, rot: 12, scale: 0.12 };
    }
    var config = getConfig(window.innerWidth);

    /* ---------- state ---------- */
    var progress = 0;      // current (float) position
    var goal = 0;          // where the spring is heading
    var vel = 0;           // spring velocity
    var raf = 0, lastT = 0;
    var active = -1;

    var dragging = false, startX = 0, lastX = 0, startProgress = 0, tapCard = null, samples = [];

    function wrapDiff(i, p) {
        var d = (i - p) % total;
        if (d > total / 2)  d -= total;
        if (d < -total / 2) d += total;
        return d;
    }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    /* ---------- render ---------- */
    function render() {
        for (var i = 0; i < total; i++) {
            var card = cards[i];
            var o  = wrapDiff(i, progress);
            var ao = Math.abs(o);

            if (ao > 4.4) {
                if (card.style.visibility !== "hidden") card.style.visibility = "hidden";
                continue;
            }
            if (card.style.visibility === "hidden") card.style.visibility = "";

            var x   = o * config.x;
            var y   = ao < 0.05 ? 0 : ao * config.y;
            var rot = ao < 0.05 ? 0 : o * config.rot;
            var s   = Math.max(0.55, 1 - ao * config.scale);
            var op  = ao <= 3 ? 1 : Math.max(0, 1 - (ao - 3) / 1.3);

            card.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) rotate(" + rot.toFixed(2) + "deg) scale(" + s.toFixed(4) + ")";
            card.style.opacity = op.toFixed(3);
            card.style.zIndex = Math.round(100 - ao * 10);

            shades[i].style.opacity = Math.min(0.7, ao * 0.25).toFixed(3);
        }

        var idx = ((Math.round(progress) % total) + total) % total;
        if (idx !== active) setActive(idx);
    }

    /* ---------- active-image UI ---------- */
    function pad(n) { return n < 10 ? "0" + n : "" + n; }

    function setActive(idx) {
        var first = active === -1;
        active = idx;

        for (var i = 0; i < total; i++) cards[i].classList.toggle("is-active", i === idx);

    }

    /* ---------- spring animation (stiffness 200, damping 30, mass 1) ---------- */
    function tick(t) {
        var dt = Math.min(0.034, (t - lastT) / 1000 || 0.016);
        lastT = t;

        var steps = 2, h = dt / steps;
        for (var n = 0; n < steps; n++) {
            var force = -200 * (progress - goal) - 30 * vel;
            vel += force * h;
            progress += vel * h;
        }

        if (Math.abs(progress - goal) < 0.0008 && Math.abs(vel) < 0.01) {
            progress = goal; vel = 0; raf = 0;
            render();
            return;
        }
        render();
        raf = requestAnimationFrame(tick);
    }

    function goTo(target) {
        goal = target;
        if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
    }

    function goToIndex(idx) {
        var d = wrapDiff(idx, goal);
        goTo(Math.round(goal + d));
    }

    function stop() {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        vel = 0;
    }

    /* ---------- drag / swipe ---------- */
    stage.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        dragging = true;
        startX = lastX = e.clientX;
        startProgress = progress;
        tapCard = e.target.closest ? e.target.closest(".vx-gc-card") : null;
        samples = [{ t: performance.now(), x: e.clientX }];
        stop();
        stage.classList.add("is-dragging");
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });

    stage.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var dx = e.clientX - lastX;
        lastX = e.clientX;
        progress += -dx / config.sens;
        var now = performance.now();
        samples.push({ t: now, x: e.clientX });
        while (samples.length > 2 && now - samples[0].t > 110) samples.shift();
        render();
    });

    function endDrag(e, cancelled) {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove("is-dragging");
        try { stage.releasePointerCapture(e.pointerId); } catch (err) {}

        var totalDx = e.clientX - startX;

        /* Tap (barely moved): jump to the tapped card */
        if (!cancelled && Math.abs(totalDx) < 6 && tapCard) {
            var idx = cards.indexOf(tapCard);
            if (idx > -1 && idx !== active) { goToIndex(idx); return; }
        }

        var v = 0;
        if (samples.length > 1) {
            var a = samples[0], b = samples[samples.length - 1];
            var dt = (b.t - a.t) / 1000;
            if (dt > 0.001) v = (b.x - a.x) / dt;           // px / second
        }

        var shift = Math.round(-totalDx / config.dist + -v / config.velDiv);
        shift = clamp(shift, -3, 3);
        goTo(Math.round(startProgress) + shift);
    }

    stage.addEventListener("pointerup", function (e) { endDrag(e, false); });
    stage.addEventListener("pointercancel", function (e) { endDrag(e, true); });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

    /* ---------- manual changer: arrows, keyboard, thumbnails ---------- */
    var prev = document.getElementById("vxGcPrev");
    var next = document.getElementById("vxGcNext");
    if (prev) prev.addEventListener("click", function () { goTo(Math.round(goal) - 1); });
    if (next) next.addEventListener("click", function () { goTo(Math.round(goal) + 1); });

    stage.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(Math.round(goal) - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); goTo(Math.round(goal) + 1); }
    });


    /* Trackpad sideways scroll */
    var wheelLock = 0;
    stage.addEventListener("wheel", function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12) {
            e.preventDefault();
            var now = Date.now();
            if (now - wheelLock > 320) {
                wheelLock = now;
                goTo(Math.round(goal) + (e.deltaX > 0 ? 1 : -1));
            }
        }
    }, { passive: false });

    window.addEventListener("resize", function () {
        config = getConfig(window.innerWidth);
        render();
    });

    render();
})();
