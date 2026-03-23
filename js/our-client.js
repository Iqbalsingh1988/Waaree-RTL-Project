(function ($) {


var swiper = new Swiper(".trested_slider", {
  slidesPerView: 5,
  grid: {
    rows: 2,
  },
  spaceBetween: 0,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
   navigation: {
      prevEl: ".prev-btn-trested",
      nextEl: ".next-btn-trested"
  },
  breakpoints: {
    // Small devices (mobile phones)
    0: {
      slidesPerView: 1,
      grid: {
        rows: 2,
      },
    },
    // Medium devices (tablets)
    768: {
      slidesPerView: 2,
      grid: {
        rows: 2,
      },
    },
    // Large devices (small laptops)
    1024: {
      slidesPerView: 3,
      grid: {
        rows: 2,
      },
    },
    // Extra large devices (desktops)
    1280: {
      slidesPerView: 5,
      grid: {
        rows: 2,
      },
    },
  },
});







})(jQuery);