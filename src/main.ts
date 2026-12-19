import $ from "jquery";
import "./styles/main.scss";

const MOBILE_NAV_MAX = 768;
const GOOGLE_MAPS_KEY = "AIzaSyAw6nbw1YUqNuPGnXDLlrz1tZcpzQ4eTE0";

$(() => {
  /* Intro Text and SideNav */
  let sideNavOpen = false;

  const closeSideNav = (): void => {
    $("#mySidenav").css("width", "0px");
    $("body").css("background-color", "rgba(0,0,0,0)");
    sideNavOpen = false;
  };

  const openSideNav = (): void => {
    $("#mySidenav").css("width", "250px");
    $("body").css("background-color", "rgba(0,0,0,0.4)");
    sideNavOpen = true;
  };

  $(".navigation__toggle-btn").on("click", () => {
    if (window.innerWidth <= MOBILE_NAV_MAX) openSideNav();
  });
  $(".navigation__side-nav-btn--close").on("click", () => {
    if (window.innerWidth <= MOBILE_NAV_MAX) closeSideNav();
  });

  const syncSideNav = (): void => {
    if (window.innerWidth > MOBILE_NAV_MAX && sideNavOpen) {
      $("#mySidenav").css("width", "0px");
      $("body").css("background-color", "rgba(0,0,0,0)");
    } else if (window.innerWidth <= MOBILE_NAV_MAX && sideNavOpen) {
      $("#mySidenav").css("width", "250px");
      $("body").css("background-color", "rgba(0,0,0,0.4)");
    }
  };

  const swapText = (): void => {
    if (window.innerWidth <= MOBILE_NAV_MAX) {
      $("#intro-introduction").text("Austin Stephens");
    }
  };

  $(window).on("resize", swapText);
  $(window).on("resize", syncSideNav);

  /* Smooth Scrolling */
  $('a[href^="#"]').on("click", function (event) {
    // The menu toggle uses a javascript: href, other "#" links are anchors.
    const href = this.getAttribute("href");
    if (!href || href === "#") return;

    const target = $(href);
    if (window.innerWidth > 600 && target.length) {
      event.preventDefault();
      $("html, body")
        .stop()
        .animate({ scrollTop: (target.offset()?.top ?? 0) - 50 }, 700);
    }

    // If the user clicks a link within the side nav, make sure to close it.
    if (sideNavOpen) closeSideNav();
  });

  /* Toggle Hobbies */
  let hobbiesOpen = false;
  $(".dropbtn-hobbies").on("click", () => {
    const wrapper = $(".hobbies-wrapper");
    if (wrapper.is(":hidden")) {
      wrapper.css({ display: "flex", "margin-top": "10px", "margin-bottom": "30px" });
      hobbiesOpen = true;
    } else {
      wrapper.css({ display: "none", "margin-top": "0px", "margin-bottom": "0px" });
      hobbiesOpen = false;
    }
  });

  /* Work around for chrome mobile browser */
  const width = $(window).width();
  $(window).on("resize", () => {
    if (window.innerWidth > 480 && width !== $(window).width()) {
      $(".hobbies-wrapper").css("display", "flex");
      hobbiesOpen = false;
    } else if (
      window.innerWidth <= 480 &&
      width !== $(window).width() &&
      !hobbiesOpen
    ) {
      $(".hobbies-wrapper").css("display", "none");
    }
  });

  /* Skill Width */
  const skillWidth = (): void => {
    const wrapper = document.getElementById("skill-box");
    if (!wrapper) return;
    const widths: Record<string, number> = { html: 0.8, spring: 0.4, java: 0.5 };
    for (const [id, ratio] of Object.entries(widths)) {
      const el = document.getElementById(id);
      if (el) el.style.width = `${wrapper.offsetWidth * ratio}px`;
    }
  };
  skillWidth();
  $(window).on("resize", skillWidth);

  /* Load More Projects */
  $(".project-row-wrapper").slice(0, 1).show();
  $(".load-projects-wrapper").on("click", function (e) {
    e.preventDefault();
    const hidden = () => $(".project-row-wrapper:hidden");
    const top = $(this).offset()?.top ?? 0;

    if (window.innerWidth > 600) {
      hidden().slice(0, 1).slideDown();
      if (hidden().length === 0) $(".load-projects-wrapper").fadeOut("slow");
      const offset = window.innerWidth > 992 ? 400 : 200;
      $("html,body").animate({ scrollTop: top - offset }, 700);
    } else {
      hidden().slice(0, 1).show();
      if (hidden().length === 0) $(".load-projects-wrapper").fadeOut("slow");
    }
  });

  /* Google Map */
  loadMap();
});

function loadMap(): void {
  const canvas = document.getElementById("googleMap");
  if (!canvas) return;

  const init = (): void => {
    const center = { lat: 41.228963, lng: -111.975771 };
    const map = new google.maps.Map(canvas, {
      center,
      zoom: 6,
      disableDefaultUI: true,
      zoomControl: false,
      gestureHandling: "none",
    });
    new google.maps.Marker({ position: center, map });
  };

  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_KEY}`;
  script.async = true;
  script.onload = init;
  document.head.appendChild(script);
}
