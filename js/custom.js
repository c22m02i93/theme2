jQuery(document).ready(function($) {
    $('.slick-slider').slick({
        autoplay: true,
        autoplaySpeed: 7000,
        arrows: true,
        prevArrow: '<button type="button" class="slick-prev">Previous</button>',
        nextArrow: '<button type="button" class="slick-next">Next</button>',
    });

    // Скрыть стрелки навигации по умолчанию
    $(".slick-slider .slick-prev, .slick-slider .slick-next").hide();

    // Показывать стрелки навигации при наведении
    $(".slick-slider").hover(
        function() {
            $(this).find(".slick-prev, .slick-next").show();
        },
        function() {
            $(this).find(".slick-prev, .slick-next").hide();
        }
    );
});
