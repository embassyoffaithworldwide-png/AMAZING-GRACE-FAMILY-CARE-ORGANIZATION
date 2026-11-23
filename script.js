
document.addEventListener("DOMContentLoaded", () => {


  /* =====================================================
     HEADER SCROLL EFFECT
  ====================================================== */

  const header =
    document.querySelector(".main-header");


  function handleHeaderScroll() {

    if (!header) {
      return;
    }


    if (window.scrollY > 30) {

      header.classList.add(
        "header-scrolled"
      );

    } else {

      header.classList.remove(
        "header-scrolled"
      );

    }

  }


  window.addEventListener(
    "scroll",
    handleHeaderScroll,
    { passive: true }
  );


  handleHeaderScroll();



  /* =====================================================
     SMOOTH SCROLL
  ====================================================== */

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(link => {

      link.addEventListener(
        "click",
        event => {

          const targetId =
            link.getAttribute("href");


          if (
            !targetId ||
            targetId === "#"
          ) {

            return;

          }


          const target =
            document.querySelector(
              targetId
            );


          if (!target) {

            return;

          }


          event.preventDefault();


          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        }
      );

    });



  /* =====================================================
     REVEAL ANIMATIONS
  ====================================================== */

  const revealElements =
    document.querySelectorAll(
      ".welcome-content, " +
      ".welcome-images, " +
      ".community-card, " +
      ".sermon-content, " +
      ".sermon-video, " +
      ".event-row, " +
      ".gallery-item"
    );


  revealElements.forEach(
    element => {

      element.classList.add(
        "reveal-element"
      );

    }
  );


  if (
    "IntersectionObserver"
    in window
  ) {

    const observer =
      new IntersectionObserver(
        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "revealed"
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
      element => {

        observer.observe(element);

      }
    );

  } else {

    revealElements.forEach(
      element => {

        element.classList.add(
          "revealed"
        );

      }
    );

  }



  /* =====================================================
     SERMON BUTTON
  ====================================================== */

  const sermonButton =
    document.getElementById(
      "playSermon"
    );


  if (sermonButton) {

    sermonButton.addEventListener(
      "click",
      () => {

        const videoFrame =
          sermonButton.closest(
            ".video-frame"
          );


        if (!videoFrame) {
          return;
        }


        sermonButton.classList.add(
          "playing"
        );


        /*
          Temporary behavior.

          Later we can replace this with:

          - YouTube video
          - Vimeo
          - local MP4
          - church livestream
          - sermon player
        */


        const existingMessage =
          videoFrame.querySelector(
            ".temporary-player-message"
          );


        if (
          existingMessage
        ) {

          return;

        }


        const message =
          document.createElement(
            "div"
          );


        message.className =
          "temporary-player-message";


        message.innerHTML = `
          <strong>
            Sermon player
          </strong>

          <span>
            Connect your YouTube,
            Vimeo or video source here.
          </span>
        `;


        videoFrame.appendChild(
          message
        );

      }
    );

  }



  /* =====================================================
     CURRENT YEAR
  ====================================================== */

  const currentYear =
    new Date().getFullYear();


  document
    .querySelectorAll(
      ".footer-bottom-inner"
    )
    .forEach(footer => {

      footer.innerHTML =
        footer.innerHTML.replace(
          "2026",
          currentYear
        );

    });



  /* =====================================================
     ESCAPE KEY
  ====================================================== */

  document.addEventListener(
    "keydown",
    event => {

      if (
        event.key === "Escape"
      ) {

        const navigation =
          document.getElementById(
            "mainNavigation"
          );

        const menuButton =
          document.getElementById(
            "mobileMenuButton"
          );


        if (navigation) {

          navigation.classList.remove(
            "mobile-open"
          );

        }


        if (menuButton) {

          menuButton.classList.remove(
            "open"
          );

          menuButton.setAttribute(
            "aria-expanded",
            "false"
          );

        }

      }

    }
  );


});


document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* YOUR EXISTING WEBSITE JAVASCRIPT */


        /* =================================================
           ESCAPE KEY
        ================================================= */

        document.addEventListener(
            "keydown",
            event => {

                if (event.key === "Escape") {

                    const navigation =
                        document.getElementById(
                            "mainNavigation"
                        );

                    const menuButton =
                        document.getElementById(
                            "mobileMenuButton"
                        );


                    if (navigation) {

                        navigation.classList.remove(
                            "mobile-open"
                        );

                    }


                    if (menuButton) {

                        menuButton.classList.remove(
                            "open"
                        );

                        menuButton.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }

                }

            }
        );


        /* =================================================
           SERMON VIDEO PLAYERS
        ================================================= */

        const sermonCards =
            document.querySelectorAll(
                ".sermon-card"
            );


        sermonCards.forEach(card => {

            const imageArea =
                card.querySelector(
                    ".sermon-card-image"
                );

            const thumbnail =
                card.querySelector(
                    ".sermon-thumbnail"
                );

            const playButton =
                card.querySelector(
                    ".sermon-play"
                );

            const video =
                card.querySelector(
                    ".sermon-video-player"
                );


            if (
                !imageArea ||
                !thumbnail ||
                !playButton ||
                !video
            ) {
                return;
            }


            function startVideo() {

                sermonCards.forEach(
                    otherCard => {

                        if (
                            otherCard !== card
                        ) {

                            const otherImage =
                                otherCard.querySelector(
                                    ".sermon-card-image"
                                );

                            const otherVideo =
                                otherCard.querySelector(
                                    ".sermon-video-player"
                                );


                            if (otherVideo) {

                                otherVideo.pause();

                                otherVideo.currentTime = 0;

                            }


                            if (otherImage) {

                                otherImage.classList.remove(
                                    "video-active"
                                );

                            }

                        }

                    }
                );


                imageArea.classList.add(
                    "video-active"
                );


                video.play().catch(
                    error => {

                        console.log(
                            "Video could not autoplay:",
                            error
                        );

                    }
                );

            }


            playButton.addEventListener(
                "click",
                startVideo
            );


            thumbnail.addEventListener(
                "click",
                startVideo
            );

        });


    }
);



document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");
    const backToTop = document.querySelector("#back-to-top");

    /* Mobile navigation */
    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            menuButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            navigation.classList.toggle("is-open", !isOpen);
        });

        navigation.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                navigation.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                navigation.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* Back-to-top visibility */
    if (backToTop) {
        const updateBackToTop = () => {
            backToTop.hidden = window.scrollY < 500;
        };

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});



/* =========================================================
   EXECUTIVE BOARD - PROFILE MODAL
   ========================================================= */

(function () {

    console.log("Executive Board modal script loaded.");

    let lastFocusedElement = null;

    // OPEN MODAL
    document.addEventListener("click", function (event) {

        const button = event.target.closest(".board-see-more");

        if (!button) return;

        console.log("See More button clicked.");

        const modal = document.getElementById("board-modal");

        if (!modal) {
            console.error("ERROR: #board-modal was not found.");
            return;
        }

        const card = button.closest(".board-card");

        if (!card) {
            console.error("ERROR: Board card was not found.");
            return;
        }

        const image = card.querySelector(".board-image img");
        const name = card.querySelector(".board-content h3");
        const role = card.querySelector(".board-role");
        const biography = card.querySelector(".board-bio");

        const modalPhoto = modal.querySelector("#board-modal-photo");
        const modalName = modal.querySelector("#board-modal-name");
        const modalRole = modal.querySelector("#board-modal-role");
        const modalBio = modal.querySelector("#board-modal-bio");
        const closeButton = modal.querySelector(".board-modal-close");

        if (!image || !name || !biography ||
            !modalPhoto || !modalName || !modalRole ||
            !modalBio || !closeButton) {

            console.error("ERROR: One or more profile elements are missing.");
            return;
        }

        // Populate modal
        lastFocusedElement = button;

        modalPhoto.src = image.src;
        modalPhoto.alt = image.alt;

        modalName.textContent = name.textContent.trim();

        if (role) {
            modalRole.textContent = role.textContent.trim();
            modalRole.hidden = false;
        } else {
            modalRole.textContent = "";
            modalRole.hidden = true;
        }

        modalBio.innerHTML = biography.innerHTML;

        // Display modal
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeButton.focus();

        console.log("SUCCESS: Profile modal opened.");

    });


    // CLOSE MODAL
    function closeBoardModal() {

        const modal = document.getElementById("board-modal");

        if (!modal || modal.hidden) return;

        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        const photo = modal.querySelector("#board-modal-photo");
        const name = modal.querySelector("#board-modal-name");
        const role = modal.querySelector("#board-modal-role");
        const bio = modal.querySelector("#board-modal-bio");

        photo.src = "";
        name.textContent = "";
        role.textContent = "";
        bio.innerHTML = "";

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }

        console.log("Profile modal closed.");

    }


    // CLOSE BUTTON OR OVERLAY
    document.addEventListener("click", function (event) {

        if (event.target.closest("[data-board-close]")) {
            closeBoardModal();
        }

    });


    // CLOSE WITH ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        const modal = document.getElementById("board-modal");

        if (event.key === "Escape" && modal && !modal.hidden) {
            closeBoardModal();
        }

    });

})();
