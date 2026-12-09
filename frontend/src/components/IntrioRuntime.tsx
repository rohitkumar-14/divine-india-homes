"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    jQuery?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    $?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Swiper?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    WOW?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Lenis?: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    skrollr?: any;
  }
}

export default function IntrioRuntime() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchKey = searchParams?.toString() ?? "";

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let swiperInstance: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lenisInstance: any = null;
    let rafId = 0;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let skrollrInstance: any = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let vCount = false;

    const cleanupFns: (() => void)[] = [];

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }

    const initIntrio = () => {
      if (cancelled) return;
      const $ = window.jQuery || window.$;
      if (!$ || !$.fn || !$.fn.owlCarousel) {
        retryTimer = setTimeout(initIntrio, 80);
        return;
      }

      // 1. Preloader hide
      const $loader = $("#de-loader");
      if ($loader.length) {
        if ($loader.children().length === 0) {
          $loader.prepend(
            '<div class="lds-roller"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>'
          );
        }
        setTimeout(() => $loader.fadeOut(450), 150);
      }

      // 2. customBg (data-bgimage & data-bgcolor)
      $("[data-bgcolor]").each(function (this: HTMLElement) {
        $(this).addClass("bgcustom").css("background-color", $(this).data("bgcolor"));
      });
      $("[data-bgimage]").each(function (this: HTMLElement) {
        $(this)
          .addClass("bgcustom")
          .css({
            background: $(this).data("bgimage"),
            "background-size": "cover",
            "background-repeat": "no-repeat",
            "background-position": "center center",
          });
      });

      // 3. Button fx-slide data-hover
      $(".fx-slide").each(function (this: HTMLElement) {
        const text = $(this).text().trim();
        $(this).attr("data-hover", text);
      });

      // 4. Swiper creativeEffect (custom-swiper-1.js)
      if (window.Swiper && document.querySelector(".swiper")) {
        swiperInstance = new window.Swiper(".swiper", {
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
          },
          loop: true,
          spaceBetween: 0,
          effect: "creative",
          speed: 1500,
          creativeEffect: {
            prev: {
              scale: 1.1,
              opacity: 0,
              translate: [0, 0, 0],
            },
            next: {
              scale: 1.3,
              opacity: 0,
              translate: [0, 0, 0],
            },
          },
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          pagination: {
            el: false,
            clickable: false,
          },
        });
      }

      // 5. Owl Carousels (exact designesia.js configs)
      const initOwl = (selector: string, opts: Record<string, unknown>) => {
        const $els = $(selector);
        if (!$els.length) return;
        $els.each(function (this: HTMLElement) {
          const $el = $(this);
          if ($el.hasClass("owl-loaded")) {
            $el.trigger("destroy.owl.carousel");
          }
          $el.owlCarousel(opts);
          cleanupFns.push(() => {
            try {
              if ($el.hasClass("owl-loaded")) {
                $el.trigger("destroy.owl.carousel");
              }
            } catch {
              // ignore during unmount
            }
          });
        });
      };

      initOwl(".owl-4-cols-center", {
        center: true,
        loop: true,
        margin: 30,
        nav: false,
        dots: false,
        responsive: {
          1000: { items: 4 },
          600: { items: 2 },
          0: { items: 1 },
        },
      });

      initOwl(".owl-2-cols", {
        center: false,
        loop: true,
        margin: 30,
        nav: false,
        dots: false,
        responsive: {
          1000: { items: 2 },
          600: { items: 2 },
          0: { items: 1 },
        },
      });

      initOwl(".owl-single-dots", {
        loop: true,
        items: 1,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 4000,
        autoplayHoverPause: true,
        smartSpeed: 800,
        animateOut: "fadeOut",
        animateIn: "fadeIn",
      });

      // Custom nav buttons (.de-custom-nav)
      $(".de-custom-nav").each(function (this: HTMLElement) {
        const $nav = $(this);
        const target = $nav.data("target");
        const $owl = $(target);
        $nav.find(".d-next").off("click.intrio").on("click.intrio", () => {
          $owl.trigger("next.owl.carousel");
        });
        $nav.find(".d-prev").off("click.intrio").on("click.intrio", () => {
          $owl.trigger("prev.owl.carousel");
        });
      });

      // 6. Jarallax parallax
      if ($.fn.jarallax && $(".jarallax").length) {
        $(".jarallax").jarallax();
        cleanupFns.push(() => {
          try {
            $(".jarallax").jarallax("destroy");
          } catch {
            // ignore
          }
        });
      }

      // 7. MagnificPopup (.popup-youtube & .image-popup)
      if ($.fn.magnificPopup) {
        $(".popup-youtube").magnificPopup({
          disableOn: 700,
          type: "iframe",
          mainClass: "mfp-fade",
          removalDelay: 160,
          preloader: false,
          fixedContentPos: false,
          iframe: {
            patterns: {
              youtube: {
                index: "youtube.com/",
                id: (url: string) => {
                  const m = url.match(/[?&]v=([^&#]+)/);
                  return m && m[1] ? m[1] : null;
                },
                src: "https://www.youtube.com/embed/%id%?autoplay=1&mute=0",
              },
            },
          },
        });

        $(".image-popup").magnificPopup({
          type: "image",
          mainClass: "mfp-with-zoom",
          zoom: {
            enabled: true,
            duration: 300,
            easing: "ease-in-out",
            opener: (openerElement: { is: (s: string) => boolean; find: (s: string) => unknown }) =>
              openerElement.is("img") ? openerElement : openerElement.find("img"),
          },
        });
      }

      // 8. Accordion (.accordion-section-title)
      $(".accordion-section-title").off("click.intrio").on("click.intrio", function (this: HTMLElement) {
        const currentAttrValue = $(this).data("tab");
        if ($(this).is(".active")) {
          $(this).removeClass("active");
          $(".accordion-section-content:visible").slideUp(300);
        } else {
          $(".accordion-section-title").removeClass("active");
          $(this).addClass("active");
          $(".accordion-section-content").slideUp(300).filter(currentAttrValue).slideDown(300);
        }
      });

      // 9. Extra drawer (#btn-extra / #btn-close)
      $("#btn-extra").off("click.intrio").on("click.intrio", (e: Event) => {
        e.preventDefault();
        $("#extra-wrap").addClass("open");
        $("#extra-content").addClass("fadeInRight");
      });
      $("#btn-close").off("click.intrio").on("click.intrio", (e: Event) => {
        e.preventDefault();
        $("#extra-wrap").removeClass("open");
        $("#extra-content").removeClass("fadeInRight");
      });

      // 10. Mobile menu (#menu-btn)
      $("#menu-btn").off("click.intrio").on("click.intrio", function (this: HTMLElement, e: Event) {
        e.preventDefault();
        const $header = $("header");
        if (!$header.hasClass("menu-open")) {
          $header.addClass("menu-open").css("height", `${$(window).innerHeight()}px`);
          $(this).addClass("menu-open");
        } else {
          $header.removeClass("menu-open").css("height", "auto");
          $(this).removeClass("menu-open");
        }
      });

      const checkMobileHeader = () => {
        if (window.matchMedia("(max-width: 992px)").matches) {
          $("header").addClass("header-mobile");
        } else {
          $("header").removeClass("header-mobile menu-open").css("height", "");
          $("#menu-btn").removeClass("menu-open");
        }
      };
      checkMobileHeader();
      $(window).on("resize.intrio", checkMobileHeader);
      cleanupFns.push(() => $(window).off("resize.intrio"));

      // 11. Scroll handler: header.smaller, #back-to-top, de_count timer
      const runCounterIfVisible = () => {
        if (vCount) return;
        $(".timer").each(function (this: HTMLElement) {
          const rect = this.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            vCount = true;
            $(".timer").each(function (this: HTMLElement) {
              if ($.fn.countTo) {
                $(this).countTo();
              }
            });
            return false;
          }
          return true;
        });
      };

      const onScroll = () => {
        const y = window.pageYOffset || document.documentElement.scrollTop;
        const mq = window.matchMedia("(min-width: 993px)");
        if (mq.matches) {
          if (y > 0) $("header").addClass("smaller");
          else $("header").removeClass("smaller");
        }
        if (y > 100) $("#back-to-top").addClass("show").removeClass("hide");
        else $("#back-to-top").removeClass("show").addClass("hide");
        runCounterIfVisible();
      };

      $("#back-to-top").off("click.intrio").on("click.intrio", (e: Event) => {
        e.preventDefault();
        $("html, body").stop(true).animate({ scrollTop: 0 }, 700);
      });

      onScroll();
      $(window).on("scroll.intrio", onScroll);
      cleanupFns.push(() => $(window).off("scroll.intrio"));

      // 12. Skrollr scroll-zoom (hero & video)
      if (window.skrollr && !window.matchMedia("(max-width: 992px)").matches) {
        try {
          skrollrInstance = window.skrollr.init({ forceHeight: false });
          if (skrollrInstance?.isMobile?.()) {
            skrollrInstance.destroy();
            skrollrInstance = null;
          }
        } catch {
          // ignore
        }
      }

      // 13. Lenis smooth scroll
      if (window.Lenis) {
        try {
          lenisInstance = new window.Lenis();
          if (!window.location.hash && lenisInstance?.scrollTo) {
            lenisInstance.scrollTo(0, { immediate: true });
          }
          const raf = (time: number) => {
            lenisInstance?.raf(time);
            rafId = requestAnimationFrame(raf);
          };
          rafId = requestAnimationFrame(raf);
        } catch {
          // ignore
        }
      }

      // 14. WOW.js animations
      if (window.WOW) {
        try {
          new window.WOW({ live: false }).init();
        } catch {
          // ignore
        }
      }
    };

    initIntrio();

    return () => {
      cancelled = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenisInstance?.destroy) {
        try {
          lenisInstance.destroy();
        } catch {
          // ignore
        }
      }
      if (skrollrInstance?.destroy) {
        try {
          skrollrInstance.destroy();
        } catch {
          // ignore
        }
      }
      if (swiperInstance?.destroy) {
        try {
          swiperInstance.destroy(true, true);
        } catch {
          // ignore
        }
      }
      for (const fn of cleanupFns) fn();
    };
  }, [pathname, searchKey]);

  return null;
}
