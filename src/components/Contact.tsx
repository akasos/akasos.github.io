
function Map() {
  return (
    <div id="googleMap">
      <iframe
        title="Map of Ogden, UT"
        src="https://maps.google.com/maps?q=Ogden,+UT&z=8&output=embed"
        style={{ border: 0, width: "100%", height: "100%" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default function Contact() {
  return (
    <section className="contact-container" id="contact">
      <div className="contact-header"><h2>Contact me</h2></div>

      <div className="contact-info-container">
        <p className="contact-info location">
          <i className="material-icons contact-icons">location_on</i> Ogden, UT
        </p>
        <p className="contact-info email">
          <i className="material-icons contact-icons">email</i>austinmoptop@gmail.com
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
