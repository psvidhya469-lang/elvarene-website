import React, { useState } from "react";
import "./App.css";

const rooms = [
  {
    name: "Garden Suites",
    detail: "A private retreat overlooking the garden, where peaceful mornings come naturally.",
    guests: "2 Guests",
    size: "45 m²",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
  },
  {
    name: "Heritage Rooms",
    detail: "Timeless interiors, thoughtful details and warmth in every corner.",
    guests: "2 Guests",
    size: "28 m²",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
  },
  {
    name: "Terrace Suites",
    detail: "Open views, private outdoor spaces and room to enjoy your surroundings.",
    guests: "2 Guests",
    size: "48 m²",
    image:
      "https://images.unsplash.com/photo-1615571022214-9e7c4e0b3e1d?w=900",
  },
];

const gallery = [
  {
    title: "The Manor",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
  },
  {
    title: "A Quiet Morning",
    image:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900",
  },
  {
    title: "Natural Living",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          ELVARÉNE
          <span>A QUIETER KIND OF ESCAPE</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#rooms" onClick={closeMenu}>Stay</a>
          <a href="#dining" onClick={closeMenu}>Dining</a>
          <a href="#wellness" onClick={closeMenu}>Wellness</a>
          <a href="#gallery" onClick={closeMenu}>Gallery</a>
        </div>

        <a href="#booking" className="nav-button">
          PLAN YOUR STAY ↗
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="eyebrow">A QUIETER KIND OF ESCAPE</p>

            <h1>
              Find Your Way
              <br />
              Back to <i>Slow.</i>
            </h1>

            <p className="hero-description">
              A peaceful retreat surrounded by nature,
              thoughtful design, and the simple pleasures
              of a slower life.
            </p>

            <a href="#about" className="light-button">
              DISCOVER ELVARÉNE ↗
            </a>
          </div>

          <div className="hero-bottom">
            <span>THE COTSWOLDS, ENGLAND</span>
            <span>01 — 03</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section-padding" id="about">
        <div className="about-images">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900"
            alt="Countryside manor"
            className="about-main"
          />
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
            alt="Elegant hotel interior"
            className="about-small"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">WELCOME TO ELVARÉNE</p>

          <h2>
            Somewhere Between
            <br />
            Here and <i>Elsewhere.</i>
          </h2>

          <p>
            Hidden within a landscape of quiet beauty,
            ELVARÉNE is a place to pause, reconnect,
            and rediscover the joy of doing less.
          </p>

          <p>
            From thoughtfully designed rooms to moments
            shared around the table, every detail is shaped
            by a simple belief: the best stays make you
            feel at home.
          </p>

          <a href="#rooms" className="text-link">
            OUR STORY ↗
          </a>
        </div>
      </section>

      {/* ROOMS SECTION */}
      <section className="rooms section-padding" id="rooms">
        <div className="section-heading">
          <p className="eyebrow">STAY COLLECTION</p>
          <h2>Spaces Made for <i>Staying Awhile.</i></h2>
          <p>Thoughtful spaces designed for comfort and quiet living.</p>
        </div>

        <div className="room-grid">
          {rooms.map((room, index) => (
            <article className="room-card" key={room.name}>
              <div className="room-image">
                <img src={room.image} alt={room.name} />
                <span className="room-number">0{index + 1}</span>
              </div>

              <div className="room-info">
                <div className="room-meta">
                  <span>{room.guests}</span>
                  <span>{room.size}</span>
                </div>

                <h3>{room.name}</h3>
                <p>{room.detail}</p>

                <a href="#booking" className="text-link">
                  EXPLORE ROOM ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SLOW LIVING SECTION */}
      <section className="slow-living">
        <div className="slow-content">
          <p className="eyebrow">THE ART OF SLOW LIVING</p>
          <h2>
            Less Schedule.
            <br />
            More <i>Living.</i>
          </h2>
          <p>
            A morning without an alarm. A long breakfast.
            An afternoon spent wandering. Simply arrive,
            settle in, and let the days unfold.
          </p>
        </div>
      </section>

      {/* DINING SECTION */}
      <section className="feature-section section-padding" id="dining">
        <div className="feature-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
            alt="Elegant dining table"
          />
        </div>

        <div className="feature-content">
          <p className="eyebrow">GATHER AROUND THE TABLE</p>
          <h2>
            Made with Care.
            <br />
            Served with <i>Time.</i>
          </h2>
          <p>
            Seasonal ingredients, honest flavours, and
            a welcoming atmosphere come together in a
            dining experience inspired by the surrounding
            landscape.
          </p>
          <a href="#booking" className="text-link">
            DISCOVER DINING ↗
          </a>
        </div>
      </section>

      {/* WELLNESS SECTION */}
      <section className="wellness section-padding" id="wellness">
        <div className="wellness-content">
          <p className="eyebrow">REST, RESET, RECONNECT</p>
          <h2>
            A Little More
            <br />
            Room to <i>Breathe.</i>
          </h2>
          <p>
            Enjoy restorative rituals, peaceful moments,
            and the freedom to reconnect with yourself.
          </p>
          <a href="#booking" className="light-button">
            EXPLORE WELLNESS ↗
          </a>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="experiences section-padding">
        <div className="section-heading">
          <p className="eyebrow">BEYOND THE ORDINARY</p>
          <h2>Follow the Feeling of <i>Somewhere New.</i></h2>
          <p>
            Explore the countryside, discover hidden local
            places, or simply enjoy doing nothing at all.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-card">
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
              alt="Countryside landscape"
            />
            <h3>Nature & Landscapes</h3>
          </div>

          <div className="experience-card">
            <img
              src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900"
              alt="English countryside village"
            />
            <h3>Local Discoveries</h3>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section-padding" id="gallery">
        <div className="section-heading">
          <p className="eyebrow">GALLERY</p>
          <h2>Moments Worth <i>Remembering.</i></h2>
          <p>
            A collection of spaces, landscapes, and little
            moments that make every stay feel special.
          </p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item) => (
            <div className="gallery-item" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="gallery-caption">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <p className="eyebrow">GUEST STORIES</p>
        <h2>Stays Worth <i>Remembering.</i></h2>

        <div className="testimonial-grid">
          <div>
            <span>★★★★★</span>
            <p>
              "Everything felt thoughtful, peaceful,
              and beautifully considered."
            </p>
            <h4>Amelia R.</h4>
            <small>London</small>
          </div>

          <div>
            <span>★★★★★</span>
            <p>
              "An incredibly calming place.
              The rooms were beautiful."
            </p>
            <h4>James & Olivia</h4>
            <small>Bristol</small>
          </div>

          <div>
            <span>★★★★★</span>
            <p>
              "Time together, beautiful surroundings,
              and no reason to rush."
            </p>
            <h4>Charlotte M.</h4>
            <small>Edinburgh</small>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking" id="booking">
        <div>
          <p className="eyebrow">YOUR NEXT ESCAPE BEGINS HERE</p>
          <h2>
            Make Time for
            <br />
            Something <i>Different.</i>
          </h2>
          <p>
            Whether it is a quiet weekend away or a longer
            countryside escape, we would love to welcome you.
          </p>
          <a
            href="mailto:stay@elvarene.example"
            className="light-button"
          >
            PLAN YOUR STAY ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <h2 className="footer-logo">ELVARÉNE</h2>
            <p>
              A peaceful countryside retreat, shaped by
              nature and made for slowing down.
            </p>
          </div>

          <div>
            <h4>EXPLORE</h4>
            <a href="#about">About</a>
            <a href="#rooms">Rooms & Suites</a>
            <a href="#dining">Dining</a>
            <a href="#wellness">Wellness</a>
          </div>

          <div>
            <h4>VISIT</h4>
            <p>18 Willow Lane, Cotswolds, England</p>
            <p>+44 (0)20 7946 0821</p>
            <p>stay@elvarene.example</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ELVARÉNE. All rights reserved.</p>
          <p>MADE FOR SLOWER LIVING.</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
