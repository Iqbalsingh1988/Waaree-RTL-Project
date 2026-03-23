(function ($) {


        // nav bg on scroll
        if ($(".navbar").length){
           $(window).on('scroll', function() {
            let scroll = $(window).scrollTop();
            if(scroll < 50) {
              $('.navbar').removeClass('fixed-top');
            }
            else {
              $('.navbar').addClass('fixed-top');
            }
           });
           if ($(window).width() >= "1024") {
              $(".nav_toggler").on('click', function(e) {
                e.preventDefault();
                  $('.aside__menu').addClass('active');
                   $('.nav_close').addClass('active');
              });
              $(".nav_close").on('click', function(e) {
                e.preventDefault();
                  $('.aside__menu').removeClass('active');
                   $(this).removeClass('active');
              });
            }
            $('.aside__list .has-dropdown > a').after('<span class="arrow-btn"><svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');

        }

        
        // nav toggle menu
        if ($(window).width() < "1024") {
          $(".nav_toggler").on('click', function(e) {
            e.preventDefault();
            $('.menu').addClass('active');
            $('.nav_close').addClass('active');
            // if ($('.menu').hasClass('active')) {
            //   $('.menu').slideUp().removeClass('active');
            // } else {
            //   $('.menu').slideDown().addClass('active');
            // }
          });
          $(".nav_close").on('click', function(e) {
            e.preventDefault();
               $('.menu').removeClass('active');
               $(this).removeClass('active');
          });


          $('.menu .has-dropdown > a').after('<span class="arrow-btn"><svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
          
           // Handle mega menu visibility
            $('.menu .has-dropdown > .arrow-btn').on("click",function (e) {
                e.preventDefault();
                const $megaMenuWrapper = $(this).siblings('.dropdown');
                if ($megaMenuWrapper.length) {
                $(this).toggleClass('active');
                $megaMenuWrapper.slideToggle(300, function() {
                    if ($megaMenuWrapper.is(':visible')) {
                        $megaMenuWrapper.addClass('show');
                    } else {
                        $megaMenuWrapper.removeClass('show');
                    }
                });
                $(this).parent().siblings().find('.dropdown').slideUp(300).removeClass('show');
                $(this).parent().siblings().find('.arrow-btn').removeClass('active');
                }
            });
          
          $(document).on('click', function(e) {
            var container = $('.menu, .nav_toggle');
            if (!container.is(e.target) && container.has(e.target).length === 0) {
              // $('.menu').slideUp().removeClass('active');
              // $('.has-dropdown > .arrow-btn').removeClass('active');
              // $('.nav_wrapper .dropdown').slideUp(300).removeClass('show');
            }
          });
        }
        // mega menu hover


        if ($(window).width() > "992") {
            $(".menu .has-dropdown").on("mouseenter", function (e) {
                e.stopImmediatePropagation();
                e.stopPropagation();
                e.preventDefault();
                $(".mega_menu > li:first-child").addClass("active");
            });
            $(".mega_menu > li").mouseenter(function (e) {
                e.stopImmediatePropagation();
                e.stopPropagation();
                e.preventDefault();
                $(this).siblings().removeClass("active");
                $(this).addClass("active");
            });
            $(".mega_menu > li").mouseleave(function (e) {
                e.stopImmediatePropagation();
                e.stopPropagation();
                e.preventDefault();
                $(this).removeClass("active");
                $(".mega_menu > li:first-child").addClass("active");
            });
        }




        // btn hover or mouse enter effect
      
          const buttons = document.querySelectorAll('.primary_btn');

           buttons.forEach(btn => {
              const arrow = btn.querySelector('.btn_icon');
              const text = btn.querySelector('.btn_text');

              btn.addEventListener('mouseenter', () => {
                const arrowWidth = arrow.offsetWidth;
                const textWidth = text.offsetWidth;
                const gap = 10;
                const arrowTranslateX = textWidth + gap;
                const textTranslateX = -(arrowWidth + gap);

                arrow.style.transform = `translateX(${arrowTranslateX}px)`;
                text.style.transform = `translateX(${textTranslateX}px)`;
              });

              btn.addEventListener('mouseleave', () => {
                arrow.style.transform = '';
                text.style.transform = '';
              });
          });



          
        // img add in background
        if ($('.bg_img').length) {
            $('.bg_img').each(function(){
                const el = $(this),
                src = el.attr('src'),
                parent = el.parent();
                parent.css({
                    'background-image': `url(${src})`,
                    'background-size': 'cover',
                    'background-position': '50% 50%',
                    'background-repeat': 'no-repeat',
                });
                el.hide();
            });
        }


            // start our solution slider
    if ($('.banner__rtl_slider').length) {
        var downloadTabSlider = new Swiper('.banner__rtl_slider', {
            clickable:'true',
            loop: true,
            // centeredSlides: true,
            slidesPerView: "1",
             pagination: {
                el: ".banner-pagination",
                clickable: true,
            },
             navigation: {
                prevEl: ".prev-btn-solution",
                nextEl: ".next-btn-solution"
            },
            breakpoints: {
                260: {
                    slidesPerView: 1,
                    centeredSlides: true,
                    spaceBetween: 20,
                },
                600: {
                    centeredSlides: false,
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                767: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
            },
        });
    }

    // start our solution slider
    if ($('.our_solution_slider').length) {
        var downloadTabSlider = new Swiper('.our_solution_slider', {
            clickable:'true',
            loop: true,
            // centeredSlides: true,
            slidesPerView: "4",
            //  pagination: {
            //     el: ".dtab-pagination",
            //     clickable: true,
            // },
             navigation: {
                prevEl: ".prev-btn-solution",
                nextEl: ".next-btn-solution"
            },
            breakpoints: {
                260: {
                    slidesPerView: 1.2,
                    centeredSlides: true,
                    spaceBetween: 20,
                },
                600: {
                    centeredSlides: false,
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                767: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
            },
        });
    }




    // var swiper = new Swiper(".why_choose_slider", {
    //   slidesPerView: 4,
    //   grid: {
    //     rows: 2,
    //   },
    //   spaceBetween: 30,
    //   pagination: {
    //     el: ".swiper-pagination",
    //     clickable: true,
    //   },
      
    // });






var swiper = new Swiper(".why_choose_slider", {
  slidesPerView: 4,
  grid: {
    rows: 2,
  },
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
   navigation: {
      prevEl: ".prev-btn-choose",
      nextEl: ".next-btn-choose"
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
      slidesPerView: 4,
      grid: {
        rows: 2,
      },
    },
  },
});






          // start our solution slider
    if ($('.success_stories_slider').length) {
        var downloadTabSlider = new Swiper('.success_stories_slider', {
            clickable:'true',
            loop: true,
            // centeredSlides: true,
            slidesPerView: "1",
            //  pagination: {
            //     el: ".dtab-pagination",
            //     clickable: true,
            // },
             navigation: {
                prevEl: ".prev-btn-content",
                nextEl: ".next-btn-content"
            },
            breakpoints: {
                260: {
                    slidesPerView: 1,
                    centeredSlides: true,
                    spaceBetween: 20,
                },
                600: {
                    centeredSlides: false,
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                767: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
            },
        });
    }


       if($(".trusted__slider").length) {
        const trustedSlider = new Swiper('.trusted__slider', {
            // speed: 5000,
            freeMode: true,
            speed: 4000,
            // freeModeMomentum: false,
            direction: "horizontal",
            clickable:'false',
            slidesPerView: "1",
            loop: true,
            allowTouchMove: false,
            autoplay: {
                delay: 0,
                disableOnInteraction: false
            },
            navigation: {
                prevEl: ".prev-btn-trust",
                nextEl: ".next-btn-trust"
            },
            breakpoints: {
                240: {
                    slidesPerView: 2.1,
                },
                600: {
                    slidesPerView: 3,
                },
                992: {
                    slidesPerView: 5,
                },
                1200: {
                    slidesPerView: 6,
                },
            }
        });
    }
        

        if($(".video__area").length) {
              const $innovativeSection = $(".innovative__section");
              const videoIs = $innovativeSection.find('video')[0];
              const videoOverlay = $(".video__overlay");
          $('.play__btn_wrap').on('click', function(e) {
            e.preventDefault();
            var video = $(this).siblings('video')[0];
            video.play();
            $(this).hide();
            videoOverlay.hide();
          });

          $("#video-main").on('click', function() {
          if (videoIs && !videoIs.paused) {
            videoIs.pause();
            videoOverlay.show();
            $('.play__btn_wrap').show();
          }
        });

          function isInViewport(el) {
          var rect = el.getBoundingClientRect();
          return (
            rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
            rect.bottom > 0
          );
        }

          $(window).on('scroll', function() {
          if (!isInViewport(videoIs)) {
            if (!videoIs.paused) {
              videoIs.pause();
              videoOverlay.show();
              $('.play__btn_wrap').show();
            }
          }
        });
      }



    // category slider
    if ($('.blog__slider').length) {
      $('.blog__slider').slick({
           dots: false,
           arrows: true,
           infinite: false,
           speed: 500,
           slidesToShow: 4,
           slidesToScroll: 1,
           autoplay: false,
           autoplaySpeed: 2000,
           pauseOnHover: true,
           pauseOnFocus: true,
           prevArrow: $('.prev-btn-blog'),
           nextArrow: $('.next-btn-blog'),
           responsive: [
                {
                    breakpoint: 1200,
                    settings: {
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                },
                {
                  breakpoint: 992,
                  settings: {
                      slidesToShow: 2,
                      slidesToScroll: 1
                  }
                },
                {
                  breakpoint: 768,
                  settings: {
                      slidesToShow: 2,
                      slidesToScroll: 1
                  }
                },
                {
                  breakpoint: 576,
                  settings: {
                      slidesToShow: 1.2,
                      slidesToScroll: 1
                  }
                },
                {
                  breakpoint: 480,
                  settings: {
                      slidesToShow: 1,
                      slidesToScroll: 1
                  }
                }
           ]
      });
    }


   

    /*===========================================
	  =   Text color change on scroll animation   =
    =============================================*/

    document.addEventListener("DOMContentLoaded", () => {
      gsap.registerPlugin(ScrollTrigger);
  
        const textElements = document.querySelectorAll(".scroll-color-change");
  
        textElements.forEach(textElement => {
          const text = textElement.textContent;
          textElement.innerHTML = text.split("").map(char => `<span>${char}</span>`).join("");
  
          const chars = textElement.querySelectorAll("span");
  
          gsap.from(chars, {
            scrollTrigger: {
              trigger: textElement,
              start: "top 85%",
              end: "bottom 20%",
              scrub: true,
            },
            color: "rgba(0, 0, 0, 0.25)",
            stagger: 1,
            duration: 1,
          });
        });
      })


  
     

   
    


})(jQuery);
