document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       INSTAGRAM REELS — NATIVE VIDEO GRID
       (No popup. Each card plays its own .mp4
       right in the grid — muted + autoplay once
       it scrolls into view, like a real reel feed.
       Tap the card to pause/resume, tap the speaker
       icon to hear it. Works the same on touch and
       mouse, so desktop and mobile both feel native.)
    ========================================= */

    var cards = document.querySelectorAll(".vx-reel-card");

    if (!cards.length) return;

    var currentlyUnmuted = null;


    /* ---------- Helpers ---------- */

    function setPlayingState(card, isPlaying) {
        card.classList.toggle("vx-playing", isPlaying);
    }

    function playCard(video, card) {
        var promise = video.play();
        if (promise && promise.catch) {
            promise.then(function () {
                setPlayingState(card, true);
            }).catch(function () {
                // Autoplay can be blocked before the user has interacted
                // with the page at all — safe to ignore, it'll play on
                // the next intersection pass or on tap.
            });
        } else {
            setPlayingState(card, true);
        }
    }

    function pauseCard(video, card) {
        video.pause();
        setPlayingState(card, false);
    }


    /* ---------- Per-card wiring ---------- */

    cards.forEach(function (card) {

        var video = card.querySelector(".vx-reel-video");
        var soundBtn = card.querySelector(".vx-reel-sound");
        var soundIcon = soundBtn ? soundBtn.querySelector("i") : null;

        if (!video) return;

        video.muted = true;
        video.volume = 1;

        video.addEventListener("playing", function () {
            setPlayingState(card, true);
        });

        video.addEventListener("pause", function () {
            setPlayingState(card, false);
        });

        // Tap/click the card itself to pause or resume — the sound
        // button below has its own handler and stops this from firing.
        card.addEventListener("click", function () {
            if (video.paused) {
                playCard(video, card);
            } else {
                pauseCard(video, card);
            }
        });

        if (soundBtn) {

            soundBtn.addEventListener("click", function (e) {

                e.stopPropagation();

                var goingUnmuted = video.muted;

                // Only one reel plays with sound at a time — re-mute
                // whichever one was previously unmuted.
                if (goingUnmuted && currentlyUnmuted && currentlyUnmuted !== video) {
                    currentlyUnmuted.muted = true;
                    var prevCard = currentlyUnmuted.closest(".vx-reel-card");
                    if (prevCard) {
                        prevCard.classList.remove("vx-unmuted");
                        var prevIcon = prevCard.querySelector(".vx-reel-sound i");
                        if (prevIcon) {
                            prevIcon.classList.remove("fa-volume-up");
                            prevIcon.classList.add("fa-volume-mute");
                        }
                    }
                }

                video.muted = !goingUnmuted;
                card.classList.toggle("vx-unmuted", goingUnmuted);
                currentlyUnmuted = goingUnmuted ? video : null;

                if (soundIcon) {
                    soundIcon.classList.toggle("fa-volume-mute", !goingUnmuted);
                    soundIcon.classList.toggle("fa-volume-up", goingUnmuted);
                }

                if (video.paused) {
                    playCard(video, card);
                }

            });

        }

    });


    /* ---------- Autoplay while in view ---------- */

    if ("IntersectionObserver" in window) {

        var observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                var card = entry.target;
                var video = card.querySelector(".vx-reel-video");

                if (!video) return;

                if (entry.isIntersecting) {
                    playCard(video, card);
                } else {
                    pauseCard(video, card);
                    // scrolled away with sound on — mute it again so it
                    // doesn't keep talking from off-screen
                    if (!video.muted) {
                        video.muted = true;
                        card.classList.remove("vx-unmuted");
                        currentlyUnmuted = null;
                        var icon = card.querySelector(".vx-reel-sound i");
                        if (icon) {
                            icon.classList.remove("fa-volume-up");
                            icon.classList.add("fa-volume-mute");
                        }
                    }
                }

            });

        }, { threshold: 0.55 });

        cards.forEach(function (card) {
            observer.observe(card);
        });

    } else {

        // No IntersectionObserver support — just start every reel muted.
        cards.forEach(function (card) {
            var video = card.querySelector(".vx-reel-video");
            if (video) playCard(video, card);
        });

    }

});
