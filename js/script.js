
$(document).ready(function () {
    $(".laptop-slider").owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        center: true,
        autoplay: true,
        stagepadding: 100,
        autoplayTimeout: 3000,
        smartSpeed: 650,
        responsive: {
            0: { items: 1 },
            600: { items: 1 },
            1000: { items: 3 }
        }
    });
    $("#prev").click(() => $(".laptop-slider").trigger("prev.owl.carousel"));
    $("#next").click(() => $(".laptop-slider").trigger("next.owl.carousel"));
});

$(document).ready(function () {

    function initCarousel(id, reverse = false) {
        $(id).owlCarousel({
            loop: true,
            margin: 20,
            nav: false,
            dots: false,
            autoplay: true,
            autoplayTimeout: 2500,
            autoplaySpeed: 800,
            autoplayHoverPause: false,
            rtl: reverse,
            slideTransition: 'linear',
            smartSpeed: 1200,
            responsive: {
                0: { items: 1.2 },
                600: { items: 2 },
                1000: { items: 3 }
            }
        });
    }
    initCarousel("#carousel-forward-1", false);
    initCarousel("#carousel-reverse-1", true);
    initCarousel("#carousel-forward-2", false);

});



