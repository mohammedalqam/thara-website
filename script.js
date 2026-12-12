/* =========================================================
   THARA REAL ESTATES
========================================================= */


/* =========================================================
   HEADER
========================================================= */

const tharaSystemMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let tharaSavedMotion;
try {
  tharaSavedMotion = localStorage.getItem("thara-motion");
} catch { /* Contact forms also work when storage is unavailable. */ }

function tharaReducedMotion() {
  return Boolean(tharaSystemMotion?.matches) ||
    (document.documentElement.dataset.motion || tharaSavedMotion) === "reduced";
}

const siteHeader =
  document.getElementById("siteHeader");

const menuButton =
  document.getElementById("menuButton");

const mainNav =
  document.getElementById("mainNav");


if (menuButton && mainNav) {
  const header = siteHeader || menuButton.closest("header");
  const isOpen = () => mainNav.classList.contains("active");
  function setMenu(open, returnFocus = false) {
    mainNav.classList.toggle("active", open);
    menuButton.classList.toggle("active", open);
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener("click", () => setMenu(!isOpen()));
  mainNav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  header?.addEventListener("focusout", event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget) && isOpen()) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isOpen()) setMenu(false, true);
  });
  document.addEventListener("click", event => {
    if (isOpen() && !header?.contains(event.target)) setMenu(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 704 && isOpen()) setMenu(false);
  });
}

window.addEventListener(
  "scroll",
  () => {

    siteHeader?.classList.toggle(
      "scrolled",
      window.scrollY > 25
    );

  },
  {
    passive: true
  }
);



/* =========================================================
   HOME PAGE
========================================================= */

if (
  document.body.classList.contains(
    "home-page"
  )
) {


  /* =======================================================
     HERO CINEMATIC SLIDER
  ======================================================= */

  const heroSlides =
    document.querySelectorAll(
      ".hero-slide"
    );

  const heroDots =
    document.querySelectorAll(
      ".hero-dot"
    );

  const heroCurrent =
    document.getElementById(
      "heroCurrent"
    );

  const heroProgress =
    document.getElementById(
      "heroProgress"
    );


  const HERO_DURATION = 5200;

  let heroIndex = 0;

  let heroTimer = null;



  function restartProgress() {

    if (!heroProgress) {
      return;
    }


    heroProgress.classList.remove(
      "running"
    );


    void heroProgress.offsetWidth;


    heroProgress.classList.add(
      "running"
    );

  }



  function showHeroSlide(index) {

    heroSlides.forEach(
      (slide, slideIndex) => {

        slide.classList.toggle(
          "active",
          slideIndex === index
        );

      }
    );


    heroDots.forEach(
      (dot, dotIndex) => {

        dot.classList.toggle(
          "active",
          dotIndex === index
        );

      }
    );


    if (heroCurrent) {

      heroCurrent.textContent =
        String(index + 1)
          .padStart(2, "0");

    }


    heroIndex = index;


    restartProgress();

  }



  function nextHeroSlide() {

    const next =
      (heroIndex + 1)
      % heroSlides.length;


    showHeroSlide(next);

  }



  function startHeroSlider() {

    clearInterval(heroTimer);


    if (heroSlides.length < 2) {
      return;
    }


    heroTimer =
      setInterval(
        nextHeroSlide,
        HERO_DURATION
      );

  }



  heroDots.forEach(
    (dot, index) => {

      dot.addEventListener(
        "click",
        () => {

          showHeroSlide(index);

          startHeroSlider();

        }
      );

    }
  );


  if (heroSlides.length) {

    restartProgress();

    startHeroSlider();

  }



  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        clearInterval(heroTimer);

      } else {

        restartProgress();

        startHeroSlider();

      }

    }
  );



  /* =======================================================
     REVEAL ANIMATION
  ======================================================= */

  const revealElements =
    document.querySelectorAll(
      ".reveal"
    );


  if (
    "IntersectionObserver" in window
  ) {

    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach(
            (entry) => {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "visible"
                );


                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.12
        }
      );


    revealElements.forEach(
      (element) => {

        observer.observe(
          element
        );

      }
    );

  } else {

    revealElements.forEach(
      (element) => {

        element.classList.add(
          "visible"
        );

      }
    );

  }



  /* =======================================================
     NUMBER COUNTER
  ======================================================= */

  const counters =
    document.querySelectorAll(
      ".count-up"
    );


  const counterObserver =
    counters.length && "IntersectionObserver" in window && !tharaReducedMotion()
      ? new IntersectionObserver(
      (entries) => {

        entries.forEach(
          (entry) => {

            if (!entry.isIntersecting) {
              return;
            }


            const element =
              entry.target;


            const target =
              Number(
                element.dataset.count
              );

            if (tharaReducedMotion()) {
              element.textContent = target;
              counterObserver.unobserve(element);
              return;
            }

            const duration = 1100;

            const startTime =
              performance.now();


            function animate(now) {

              if (tharaReducedMotion()) {
                element.textContent = target;
                return;
              }
              const progress =
                Math.min(
                  (
                    now - startTime
                  ) / duration,
                  1
                );


              const eased =
                1 -
                Math.pow(
                  1 - progress,
                  3
                );


              element.textContent =
                Math.round(
                  target * eased
                );


              if (progress < 1) {

                requestAnimationFrame(
                  animate
                );

              }

            }


            requestAnimationFrame(
              animate
            );


            counterObserver.unobserve(
              element
            );

          }
        );

      },
      {
        threshold: .6
      }
    ) : null;


  counters.forEach(
    (counter) => {

      if (counterObserver) {
        counterObserver.observe(counter);
      } else {
        counter.textContent = Number(counter.dataset.count);
      }

    }
  );



  /* =======================================================
     FEATURED PARALLAX
  ======================================================= */

  const parallaxImages =
    document.querySelectorAll(
      ".parallax-image"
    );


  let parallaxTicking = false;


  function updateParallax() {

    if (tharaReducedMotion()) {
      parallaxImages.forEach(image => image.style.removeProperty("--parallax-y"));
      parallaxTicking = false;
      return;
    }
    parallaxImages.forEach(
      (image) => {

        const parent =
          image.parentElement;


        const rect =
          parent.getBoundingClientRect();


        const viewport =
          window.innerHeight;


        if (
          rect.bottom < 0 ||
          rect.top > viewport
        ) {
          return;
        }


        const center =
          rect.top +
          rect.height / 2;


        const offset =
          (
            center -
            viewport / 2
          ) / viewport;


        const movement =
          Math.max(
            -22,
            Math.min(
              22,
              offset * -35
            )
          );


        image.style.setProperty(
          "--parallax-y",
          `${movement}px`
        );

      }
    );


    parallaxTicking = false;

  }



  if (parallaxImages.length) {
    window.addEventListener("scroll", () => {
      if (parallaxTicking || document.hidden || tharaReducedMotion()) return;
      parallaxTicking = true;
      requestAnimationFrame(updateParallax);
    }, { passive: true });
    updateParallax();
    document.addEventListener("thara:motionchange", updateParallax);
    tharaSystemMotion?.addEventListener("change", updateParallax);
  }



  /* =======================================================
     WHATSAPP
  ======================================================= */

  const whatsappNumber =
    "972532121036";


  function openWhatsApp(message, number = whatsappNumber) {

    const safeNumber =
      String(number).replace(/\D/g, "");


    const url =
      `https://wa.me/${safeNumber}?text=${encodeURIComponent(message)}`;


    window.open(
      url,
      "_blank",
      "noopener"
    );

  }


  document
    .querySelectorAll(
      ".whatsapp-link"
    )
    .forEach((link) => {

      link.addEventListener(
        "click",
        (event) => {

          event.preventDefault();


          openWhatsApp(
            link.dataset.message ||
            "مرحباً، أريد الاستفسار عن فلل THARA.",
            link.dataset.whatsappNumber ||
            whatsappNumber
          );

        }
      );

    });



  /* =======================================================
     WHATSAPP CONTACT PICKERS
  ======================================================= */

  const whatsappPickers =
    Array.from(
      document.querySelectorAll(
        ".whatsapp-picker"
      )
    );


  function closeWhatsappPickers(exceptPicker = null) {

    whatsappPickers.forEach((picker) => {

      if (picker === exceptPicker) {
        return;
      }


      picker.classList.remove(
        "active"
      );


      const toggle =
        picker.querySelector(
          ".whatsapp-picker-toggle"
        );


      if (toggle) {
        toggle.setAttribute(
          "aria-expanded",
          "false"
        );
      }

    });

  }


  whatsappPickers.forEach((picker) => {

    const toggle =
      picker.querySelector(
        ".whatsapp-picker-toggle"
      );


    if (!toggle) {
      return;
    }


    toggle.addEventListener(
      "click",
      (event) => {

        event.stopPropagation();


        const willOpen =
          !picker.classList.contains(
            "active"
          );


        closeWhatsappPickers();


        if (willOpen) {
          picker.classList.add(
            "active"
          );


          toggle.setAttribute(
            "aria-expanded",
            "true"
          );
        }

      }
    );


    picker.addEventListener(
      "click",
      (event) => {

        event.stopPropagation();

      }
    );

  });


  document.addEventListener(
    "click",
    () => closeWhatsappPickers()
  );


  document.addEventListener(
    "keydown",
    (event) => {

      if (event.key === "Escape") {
        closeWhatsappPickers();
      }

    }
  );



  /* YEAR */

  const currentYear =
    document.getElementById(
      "currentYear"
    );


  if (currentYear) {

    currentYear.textContent =
      new Date().getFullYear();

  }

}
