(function ($) {
    "use strict";


    /* =========================================================
       BACK TO TOP BUTTON
    ========================================================= */

    $(window).on('scroll', function () {

        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }

    });

    $('.back-to-top').on('click', function () {

        $('html, body').animate(
            {
                scrollTop: 0
            },
            1500,
            'easeInOutExpo'
        );

        return false;

    });


    /* =========================================================
       STICKY NAVBAR
    ========================================================= */

    $(window).on('scroll', function () {

        if ($(this).scrollTop() > 0) {
            $('.navbar').addClass('nav-sticky');
        } else {
            $('.navbar').removeClass('nav-sticky');
        }

    });


    /* =========================================================
       DROPDOWN ON MOUSE HOVER
    ========================================================= */

    $(document).ready(function () {

        function toggleNavbarMethod() {

            if ($(window).width() > 992) {

                $('.navbar .dropdown')
                    .on('mouseover', function () {

                        $('.dropdown-toggle', this).trigger('click');

                    })
                    .on('mouseout', function () {

                        $('.dropdown-toggle', this)
                            .trigger('click')
                            .blur();

                    });

            } else {

                $('.navbar .dropdown')
                    .off('mouseover')
                    .off('mouseout');

            }

        }

        toggleNavbarMethod();

        $(window).on('resize', function () {
            toggleNavbarMethod();
        });

    });


    /* =========================================================
       MODAL VIDEO
    ========================================================= */

    $(document).ready(function () {

        var $videoSrc;

        $('.btn-play').on('click', function () {

            $videoSrc = $(this).data('src');

        });

        $('#videoModal').on('shown.bs.modal', function () {

            if ($videoSrc) {

                $('#video').attr(
                    'src',
                    $videoSrc +
                    '?autoplay=1&modestbranding=1&showinfo=0'
                );

            }

        });

        $('#videoModal').on('hide.bs.modal', function () {

            if ($videoSrc) {
                $('#video').attr('src', $videoSrc);
            }

        });

    });


    /* =========================================================
       TESTIMONIALS CAROUSEL
    ========================================================= */

    if ($.fn.owlCarousel && $('.testimonials-carousel').length) {

        $('.testimonials-carousel').owlCarousel({

            autoplay: true,
            autoplayTimeout: 5000,
            autoplayHoverPause: true,

            animateIn: 'slideInDown',
            animateOut: 'slideOutDown',

            items: 1,

            smartSpeed: 450,

            dots: false,

            loop: true,

            nav: true,

            navText: [
                '<i class="fa fa-angle-left" aria-hidden="true"></i>',
                '<i class="fa fa-angle-right" aria-hidden="true"></i>'
            ]

        });

    }


    /* =========================================================
       BLOG CAROUSEL
    ========================================================= */

    if ($.fn.owlCarousel && $('.blog-carousel').length) {

        $('.blog-carousel').owlCarousel({

            autoplay: true,
            autoplayTimeout: 5000,
            autoplayHoverPause: true,

            dots: false,

            loop: true,

            nav: true,

            navText: [
                '<i class="fa fa-angle-left" aria-hidden="true"></i>',
                '<i class="fa fa-angle-right" aria-hidden="true"></i>'
            ],

            responsive: {

                0: {
                    items: 1
                },

                576: {
                    items: 1
                },

                768: {
                    items: 2
                },

                992: {
                    items: 3
                }

            }

        });

    }


    


    /* =========================================================
       VALENTINO X HERO SLIDER
    ========================================================= */

    if ($.fn.owlCarousel && $('.vx-slider').length) {

        var vxSlider = $('.vx-slider');


        vxSlider.owlCarousel({

            /* ---------- Slides ---------- */

            items: 1,

            loop: true,


            /* ---------- Autoplay ---------- */

            autoplay: true,

            autoplayTimeout: 6000,

            autoplayHoverPause: false,


            /* ---------- Animation ---------- */

            smartSpeed: 1200,

            animateOut: 'fadeOut',

            animateIn: 'fadeIn',


            /* ---------- Navigation ---------- */

            nav: true,

            dots: true,


            /* ---------- Touch / Mouse ---------- */

            mouseDrag: true,

            touchDrag: true,


            /* ---------- Arrows ---------- */

            navText: [

                '<i class="fa fa-angle-left" aria-hidden="true"></i>',

                '<i class="fa fa-angle-right" aria-hidden="true"></i>'

            ]

        });


        /* Hero text animation is handled purely in CSS (.owl-item.active) — no JS inline styles, so nothing can fight/flicker. */

        /*
        ---------------------------------------------------------
        FORCE AUTOPLAY
        ---------------------------------------------------------
        */

        vxSlider.trigger(
            'play.owl.autoplay',
            [6000]
        );

    }





})(jQuery);