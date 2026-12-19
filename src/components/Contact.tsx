import { useEffect, useRef } from "react";

const GOOGLE_MAPS_KEY = "AIzaSyAw6nbw1YUqNuPGnXDLlrz1tZcpzQ4eTE0";
const CENTER = { lat: 41.228963, lng: -111.975771 };

function loadGoogleMaps(): Promise<void> {
  if (window.google?.maps) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_KEY}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function Map() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !ref.current) return;
        const map = new google.maps.Map(ref.current, {
          center: CENTER,
          zoom: 6,
          disableDefaultUI: true,
          zoomControl: false,
          gestureHandling: "none",
        });
        new google.maps.Marker({ position: CENTER, map });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return <div id="googleMap" ref={ref}></div>;
}

export default function Contact() {
  return (
    <section className="contact-container" id="contact">
      <div className="contact-header"><h2>Contact me</h2></div>

      <div className="contact-info-container">
        <p className="contact-info location">
          <i className="material-icons contact-icons">location_on</i> Ogden, UT
        </p>
        <p className="contact-info phone">
          <i className="material-icons contact-icons">phone</i>801-721-5994
        </p>
        <p className="contact-info email">
          <i className="material-icons contact-icons">email</i>austinstephens424@gmail.com
        </p>
      </div>

      <Map />

      <div className="form-container">
        <p className="form-title">Send me a message.</p>
        <form action="https://usebasin.com/f/722c7e006e65" method="POST" autoComplete="off">
          <div className="form-input-wrapper">
            <input className="form-input" type="text" name="name" placeholder="Name" required />
          </div>
          <div className="form-input-wrapper">
            <input className="form-input" id="email" type="email" name="email" placeholder="Email" required />
          </div>
          <div className="form-input-wrapper">
            <input className="form-input" type="text" name="subject" placeholder="Subject" required />
          </div>
          <div className="form-input-wrapper">
            <input className="form-input" type="text" name="message" placeholder="Message" required />
          </div>
          <button className="submit-button" type="submit" value="Send Message">
            <i className="material-icons send-icon">send</i>
            <span className="submit-text">Send Message</span>
          </button>
        </form>
      </div>
    </section>
  );
}
