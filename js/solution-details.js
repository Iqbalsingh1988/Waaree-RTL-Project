(function ($) {


var swiper = new Swiper(".solution_why_choose_slider", {
  slidesPerView: 4,
  spaceBetween: 30,
 
  navigation: {
    prevEl: ".solution_why_choose_slider .prev-btn-choose", 
    nextEl: ".solution_why_choose_slider .next-btn-choose", 
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
    1280: { slidesPerView: 4 },
  },
});




if ($('.ongoing__slider').length) {
    var ongoingSlider = new Swiper('.ongoing__slider', {
        effect: "coverflow",
        centeredSlides: true,
        watchSlidesProgress: true,
        loop: true,
        slidesPerView: "auto",
        grabCursor: true,
        coverflowEffect: {
            rotate: 0,
            stretch: 85,
            depth: 200,
            modifier: 2.5,
            slideShadows: false
        },
        navigation: {
            nextEl: ".next-btn-ongoing",
            prevEl: ".prev-btn-ongoing"
        },
        breakpoints: {
            1199: {
                coverflowEffect: {
                    depth: 250,
                    stretch: 85,
                    modifier: 2.5,
                }
            },
            991: {
                slidesPerView: 1,
                coverflowEffect: {
                    depth: 250,
                    stretch: 0,
                    modifier: 1.5,
                }
            }
        }
    });
}


 var swiper = new Swiper(".tech_approach_slider", {
    slidesPerView: 2.6,
    spaceBetween: 20,
    slidesPerGroup: 1,
    loop: false,
    navigation: {
      nextEl: ".next-btn-tech_approach",
      prevEl: ".prev-btn-tech_approach",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });


  
  if($(".core_value_slider").length) {
        const swiper = new Swiper('.core_value_slider', {
            clickable:'true',
            slidesPerView: "1",
            spaceBetween: 20,
            navigation: {
                prevEl: ".prev-btn-core-value",
                nextEl: ".next-btn-core-value"
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                600: {
                    slidesPerView: 3,
                },
                992: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1025: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                },
            }
        });
    }

    })(jQuery);
