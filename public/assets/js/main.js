(function ($) {
  "use strict";
  var windowOn = $(window);

  /*======================================
    Preloader activation
    ========================================*/
  $(window).on("load", function (event) {
    $(".preloader").fadeOut();
  });
  /*======================================
        Mobile Menu Js
     ========================================*/
  jQuery(document).ready(function () {
    jQuery("#mobile-menu").meanmenu({
      meanMenuContainer: ".mobile-menu",
      meanScreenWidth: 991,
    });
  });

  /*======================================
    Sidebar Toggle
    ========================================*/
  $(".bars_icon").on("click", function () {
    $(".offcanvas-info").addClass("info_open");
    $(".offcanvas_overlay").addClass("overlayopen");
  });

  $(".offcanvas-icon,.offcanvas_overlay").on("click", function () {
    $(".offcanvas-info").removeClass("info_open");
    $(".offcanvas_overlay").removeClass("overlayopen");
  });

  /*======================================
      Toggle btn Js
    ========================================*/
  $(".reply-btn").on("click", function () {
    let isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).html(
      isExpanded
        ? "Cancel"
        : '<i class="fa-light fa-arrow-turn-left"></i> Reply'
    );
  });

  /*======================================
	06.Sticky Header Js
	========================================*/
  function pinned_header() {
    var lastScrollTop = 500;

    windowOn.on("scroll", function () {
      var currentScrollTop = $(this).scrollTop();

      if (currentScrollTop > lastScrollTop) {
        $(".header-sticky").removeClass("sticky");
        $(".header-sticky").addClass("transformed");
      } else if ($(this).scrollTop() <= 200) {
        $(".header-sticky").removeClass("sticky");
        $(".header-sticky").removeClass("transformed");
      } else {
        $(".header-sticky").addClass("sticky");
        $(".header-sticky").removeClass("transformed");
      }
      lastScrollTop = currentScrollTop;
    });
  }
  pinned_header();

  /*======================================
    MagnificPopup video view
    ========================================*/
  $(".popup-video").magnificPopup({
    type: "iframe",
  });

  /*======================================
    Data Css js
    ========================================*/
  $("[data-background").each(function () {
    $(this).css(
      "background-image",
      "url( " + $(this).attr("data-background") + "  )"
    );
  });

  $("[data-width]").each(function () {
    $(this).css("width", $(this).attr("data-width"));
  });

  $("[data-bg-color]").each(function () {
    $(this).css("background-color", $(this).attr("data-bg-color"));
  });

  //  Counter Js
  $(".counter").counterUp({
    delay: 100,
    time: 2000,
  });

  /* Filter Search Form */
  $(document).ready(function () {
    // Toggle the search form visibility
    $(".filter-search-btn").on("click", function (e) {
      e.stopPropagation(); // prevent closing immediately
      $(".filter-search-form").toggleClass("filter-toggle-btn");
      $(".filter-search-btn").toggleClass("active-toggle-btn");
    });

    // Close the search form when clicking outside
    $(document).on("click", function (e) {
      if (
        !$(e.target).closest(".filter-search-form").length &&
        !$(e.target).closest(".filter-search-btn").length
      ) {
        $(".filter-search-form").removeClass("filter-toggle-btn");
        $(".filter-search-btn").removeClass("active-toggle-btn");
      }
    });
  });

  /*-----------------------------------
        20. Mouse Cursor    
    -----------------------------------*/
  function mousecursor() {
    if ($("body")) {
      const e = document.querySelector(".cursor-inner"),
        t = document.querySelector(".cursor-outer");
      let n,
        i = 0,
        o = !1;
      (window.onmousemove = function (s) {
        o ||
          (t.style.transform =
            "translate(" + s.clientX + "px, " + s.clientY + "px)"),
          (e.style.transform =
            "translate(" + s.clientX + "px, " + s.clientY + "px)"),
          (n = s.clientY),
          (i = s.clientX);
      }),
        (e.style.visibility = "visible"),
        (t.style.visibility = "visible");
    }
  }
  $(function () {
    mousecursor();
  });

  /*======================================
    Button scroll up js
    ========================================*/

  !(function (s) {
    "use strict";
    s(".switch").on("click", function () {
      s("body").hasClass("light")
        ? (s("body").removeClass("light"), s(".switch").removeClass("switched"))
        : (s("body").addClass("light"), s(".switch").addClass("switched"));
    }),
      s(document).ready(function () {
        var e = document.querySelector(".progress-wrap path"),
          t = e.getTotalLength();
        (e.style.transition = e.style.WebkitTransition = "none"),
          (e.style.strokeDasharray = t + " " + t),
          (e.style.strokeDashoffset = t),
          e.getBoundingClientRect(),
          (e.style.transition = e.style.WebkitTransition =
            "stroke-dashoffset 10ms linear");
        var o = function () {
          var o = s(window).scrollTop(),
            r = s(document).height() - s(window).height(),
            i = t - (o * t) / r;
          e.style.strokeDashoffset = i;
        };
        o(), s(window).scroll(o);
        jQuery(window).on("scroll", function () {
          jQuery(this).scrollTop() > 50
            ? jQuery(".progress-wrap").addClass("active-progress")
            : jQuery(".progress-wrap").removeClass("active-progress");
        }),
          jQuery(".progress-wrap").on("click", function (s) {
            return (
              s.preventDefault(),
              jQuery("html, body").animate({ scrollTop: 0 }, 550),
              !1
            );
          });
      });
  })(jQuery);

  /* ============================================================ */
  /* choose-slider-active
    /* ============================================================ */
  var choose_slider = new Swiper(".choose-slider ", {
    spaceBetween: 30,
    slidesPerView: 4,
    loop: true,
    centeredSlides: false,
    autoplay: true,
    autoplay: {
      delay: 3500,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      300: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2,
      },
    },
  });

  /* ============================================================ */
  /* apartment-slider-active
    /* ============================================================ */
  var apartment_slider = new Swiper(".apartment-slider ", {
    spaceBetween: 160,
    slidesPerView: 4,
    loop: true,
    centeredSlides: true,
    autoplay: true,
    speed: 1500,
    allowTouchMove: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      300: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 2.5,
      },
    },
  });

  /* ============================================================ */
  /* testimonial-slider-active
    /* ============================================================ */
  var testimonial_slider = new Swiper(".testimonial-slide-active ", {
    spaceBetween: 30,
    slidesPerView: 4,
    loop: true,
    speed: 700,
    autoplay: true,
    autoplay: {
      delay: 2500,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      300: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 2,
      },
    },
  });
  /* ============================================================ */
  /* blog-slider-active
    /* ============================================================ */
  var blog_slider = new Swiper(".blog-slide-active ", {
    spaceBetween: 40,
    slidesPerView: 4,
    loop: true,
    speed: 700,
    autoplay: true,
    autoplay: {
      delay: 2500,
    },
    navigation: {
      nextEl: ".blog_button-next",
      prevEl: ".blog_button-prev",
    },
    breakpoints: {
      300: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 2,
      },
    },
  });
  /* ============================================================ */
  /* blog-slide_2-active
    /* ============================================================ */
  var blog_slider2 = new Swiper(".blog-slide_2-active ", {
    spaceBetween: 40,
    slidesPerView: 4,
    loop: true,
    speed: 700,
    autoplay: true,
    autoplay: {
      delay: 2500,
    },
    navigation: {
      nextEl: ".blog_button-next",
      prevEl: ".blog_button-prev",
    },
    breakpoints: {
      300: {
        slidesPerView: 1,
      },
      576: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 1,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });

  /* ============================================================ */
    /* 14.brand-slider-active
    /* ============================================================ */
    var brandSlider = new Swiper('.brand-slider', {
        spaceBetween: 30,
        slidesPerView: 2,
        loop: true,
        speed: 5000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        allowTouchMove: false,
        breakpoints: {
            576: {
                slidesPerView: 3,
            },
            768: {
                slidesPerView: 5,
            },
        },
    });

  /* slider-rang js */
  var slider1 = document.getElementById("slider-range"); // Changed variable name to slider1
  var minValue = 0;
  var maxValue = 2500;
  if ($("#slider-range").length) {
    noUiSlider.create(slider1, {
      start: [0, 1100],
      connect: true,
      range: {
        min: minValue,
        max: maxValue,
      },
    });

    var amount1 = document.getElementById("amount"); // Changed variable name to amount1
    slider1.noUiSlider.on("update", function (values, handle) {
      amount1.value = "$" + values[0] + " - $" + values[1];
    });

    $("#filter-btn").on("click", function () {
      $(".filter-widget").slideToggle(1000);
    });
  }
  var slider2 = document.getElementById("slider-range-2"); // Changed variable name to slider2
  var minValue2 = 0;
  var maxValue2 = 1500;
  if ($("#slider-range-2").length) {
    noUiSlider.create(slider2, {
      start: [0, 500],
      connect: true,
      range: {
        min: minValue2,
        max: maxValue2,
      },
    });

    var amount2 = document.getElementById("amount-2"); // Changed variable name to amount2
    slider2.noUiSlider.on("update", function (values, handle) {
      amount2.value = values[0] + "sft" + " - " + values[1] + "sft";
    });
  }

  // gsap-register-plugin
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

  let smoother = ScrollSmoother.create({
    smooth: 1.1,
    effects: true,
    smoothTouch: true,
    normalizeScroll: false,
    ignoreMobileResize: true,
  });

  /* Text Effect Animation */
  if ($(".title-anim").length) {
    let staggerAmount = 0.03,
      translateXValue = 20,
      delayValue = 0.1,
      easeType = "power2.out",
      animatedTextElements = document.querySelectorAll(".title-anim");

    animatedTextElements.forEach((element) => {
      let animationSplitText = new SplitText(element, { type: "chars, words" });
      gsap.from(animationSplitText.chars, {
        duration: 1,
        delay: delayValue,
        x: translateXValue,
        autoAlpha: 0,
        stagger: staggerAmount,
        ease: easeType,
        scrollTrigger: { trigger: element, start: "top 85%" },
      });
    });
  }

  // 23. text-sticky animation
  let device_width = window.innerWidth;

  // 23. text-sticky animation
  if (
    device_width > 992 &&
    document.querySelectorAll(".exclusive-service").length > 0
  ) {
    let portfolioline = gsap.timeline({
      scrollTrigger: {
        trigger: ".exclusive-service",
        start: "top center-=300",
        pin: ".text-sticky",
        end: "bottom bottom-=20",
        markers: false,
        pinSpacing: false,
        scrub: 1,
      },
    });
  }

  // 22. text Animation
  let splitTitleLines = gsap.utils.toArray(".text-anim");

  splitTitleLines.forEach((splitTextLine) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: splitTextLine,
        start: "top 90%",
        end: "bottom 60%",
        scrub: false,
        markers: false,
        toggleActions: "play none none none",
      },
    });

    const itemSplitted = new SplitText(splitTextLine, { type: "words, lines" });
    gsap.set(splitTextLine, { perspective: 400 });
    itemSplitted.split({ type: "lines" });
    tl.from(itemSplitted.lines, {
      duration: 1.5,
      delay: 0.3,
      opacity: 0,
      rotationX: -80,
      force3D: true,
      transformOrigin: "top center -50",
      stagger: 0.1,
    });
  });
  /////////////////////////////////////////////////////

  // 28.fade-top-animation
  if ($(".fade-wrapper").length > 0) {
    let device_width = window.innerWidth;

    if (device_width > 576) {
      $(".fade-wrapper").each(function () {
        let section = $(this);
        let fadeItems = section.find(".fade-top");

        fadeItems.each(function (index, element) {
          let delay = index * 0.1; // use slight delay if needed

          // Initial state
          gsap.set(element, {
            opacity: 0,
            y: 100,
            scale: 0.8,
          });

          // ScrollTrigger setup
          ScrollTrigger.create({
            trigger: element,
            start: "top 80%", // earlier trigger
            onEnter: function () {
              gsap.to(element, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                delay: delay,
                ease: "power3.out",
              });
            },
            once: true, // only animate once
          });
        });
      });
    }
  }

  // 33.Case Cursor
  var case_cursor = document.getElementById("case_cursor");

  function mousemoveHandler(e) {
    try {
      const target = e.target;

      let tl = gsap.timeline({
        defaults: {
          x: e.clientX,
          y: e.clientY,
        },
      });
      let t2 = gsap.timeline({
        defaults: {
          x: e.clientX,
          y: e.clientY,
        },
      });

      // Case Study Cursor
      if (target.closest(".apartment-slider")) {
        tl.to(
          case_cursor,
          {
            opacity: 1,
            ease: "power4.out",
          },
          "-=0.3"
        );
      } else {
        t2.to(
          case_cursor,
          {
            opacity: 0,
            ease: "power4.out",
          },
          "-=0.3"
        );
      }
    } catch (error) {
      console.log(error);
    }
  }
  document.addEventListener("mousemove", mousemoveHandler);
  // GSAP Fade Animation
  let fadeArray_items = $(".fade-anim");
  if (fadeArray_items.length > 0) {
    const fadeArray = gsap.utils.toArray(".fade-anim");
    // gsap.set(fadeArray, {opacity:0})
    fadeArray.forEach((item, i) => {
      var fade_direction = "bottom";
      var onscroll_value = 1;
      var duration_value = 1.15;
      var fade_offset = 50;
      var delay_value = 0.15;
      var ease_value = "power2.out";

      if (item.getAttribute("data-offset")) {
        fade_offset = item.getAttribute("data-offset");
      }
      if (item.getAttribute("data-duration")) {
        duration_value = item.getAttribute("data-duration");
      }

      if (item.getAttribute("data-direction")) {
        fade_direction = item.getAttribute("data-direction");
      }
      if (item.getAttribute("data-on-scroll")) {
        onscroll_value = item.getAttribute("data-on-scroll");
      }
      if (item.getAttribute("data-delay")) {
        delay_value = item.getAttribute("data-delay");
      }
      if (item.getAttribute("data-ease")) {
        ease_value = item.getAttribute("data-ease");
      }

      let animation_settings = {
        opacity: 0,
        ease: ease_value,
        duration: duration_value,
        delay: delay_value,
      };

      if (fade_direction == "top") {
        animation_settings["y"] = -fade_offset;
      }
      if (fade_direction == "left") {
        animation_settings["x"] = -fade_offset;
      }

      if (fade_direction == "bottom") {
        animation_settings["y"] = fade_offset;
      }

      if (fade_direction == "right") {
        animation_settings["x"] = fade_offset;
      }

      if (onscroll_value == 1) {
        animation_settings["scrollTrigger"] = {
          trigger: item,
          start: "top 85%",
        };
      }
      gsap.from(item, animation_settings);
    });
  }

  //nice select
  $("select").niceSelect();
})(jQuery);
