import { useEffect } from 'react';
import './App.css';

export default function App() {
  useEffect(() => {
    //  scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document
          .querySelector(this.getAttribute('href'))
          .scrollIntoView({ behavior: 'smooth' });
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-logo">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6NJf5cksdLy337LIkpM9trGL7YH5FuL4sIg&s"
            alt="BMW M Series"
            style={{ height: '36px', objectFit: 'contain' }}
          />
        </div>
        <ul className="nav-links">
          <li>
            <a href="#hero">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#specs">Specs</a>
          </li>
          <li>
            <a href="#gallery">Gallery</a>
          </li>
          <li>
            <a href="#cta">Book</a>
          </li>
        </ul>
      </nav>

      <section id="hero" className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-sub fade-up">The Icon Reborn</p>
          <h1 className="hero-title">
            <span className="front fade-up" style={{ transitionDelay: '0.1s' }}>
              BMW M4
            </span>
            <span className="back fade-up" style={{ transitionDelay: '0.3s' }}>
              COMPETITION
            </span>
          </h1>
          <p className="hero-desc fade-up">
            503 horsepower. Track-bred precision. Road-legal aggression.
          </p>
          <div className="hero-btns fade-up">
            <a href="#specs" className="btn btn-white">
              Explore Specs
            </a>
            <a href="#cta" className="btn btn-outline">
              Book a Test Drive
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-tag fade-up">About the M4</span>
              <h2 className="fade-up">
                Born on the Track.
                <br />
                Built for the Road.
              </h2>
              <p className="fade-up">
                The BMW M4 Competition is the pinnacle of M engineering. Every
                curve, every component, every line has been designed with one
                purpose-to deliver an unmatched driving experience whether
                you're on the Nürburgring or Lekki expressway or
                Ibadan-expressway.
              </p>
              <p className="fade-up">
                With its twin-turbocharged inline-six engine, the M4 delivers
                503 hp and 479 lb-ft of torque, launching from 0–100 km/h in
                just 3.9 seconds. Awsome stuff!!!
              </p>
              <a href="#specs" className="btn btn-dark">
                See Full Specs
              </a>
            </div>
            <div className="about-img">
              <img
                src="https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-73315jAvmZ7dgMyDURUQgyh8H5lk3PMSfNwxz3DIdvQFLaQeqKe16l9iswTsX0RArxlc9Nv2Z7d5yKlHS9P3AKWL2JeiXTU0gpn0WNR10m7illZya2wdqfkPGhEbzLuSDyesix2l84WsKmUGpc1QuHAp3ERtXD3gpnVIPh4bShtHZ9e2YIxZU2hilpRBqSrxl59kE29t8YgM1NS99PlSO2k3Hy2o242EVTQdjcjX33azDx4WQdnkq8calzOALUxKckIFJG8WJABKupUPRFeWS6libKMPVYXGHWhbNmQpLPo90yaAwbHi4TnE%259%25wc3b%25eiftxd9fKw178ziFNtECUkwB17slGAtqjCrXpF7LflZQ6KCHyXRaYWlXfQ5nmPXB7agOybAM5nvIT9FvZO2B3iKHRIjedwWJdBDMztPu1eqhk7bSZMLoAC9V5hJHFlie5ou%25KXsrHHSfWQrO%25%25V1PaZvSfNEbnRxb10s9O58oE4riIgUzscZwBvAVrxRte2vCZ857MjTkRUgChDS25Gvloqjegp2XHLdXv6jQ%25dhq2YDafz88jmqn1kiDDyLOELgKqTJIsJ0LL3uBru5PJdSeZSsCuzVMRVP8SkNh5NvOVA0og045NF4Hv4AT0Kc%252ctv4WxfjbXUcP81DZwsxbUEqRrl89GsL5YNUiprJgmGGw6ZuvyiptYRS2TX67m5VjtSYCygNDI4mlTLtDELYGYJM%250NopFWhv6OWirkEiyvYcJMLWe7%25MOhFUbl"
                alt="BMW M4"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="specs" className="specs">
        <div className="container">
          <span className="section-tag light fade-up">Performance</span>
          <h2 className="specs-title fade-up">M4 Competition Specs</h2>
          <div className="specs-grid fade-up">
            {[
              { label: 'Engine', value: 'S58 3.0L Twin-Turbo Inline-6' },
              { label: 'Horsepower', value: '503 hp' },
              { label: 'Torque', value: '479 lb-ft' },
              { label: '0–100 km/h', value: '3.9 seconds' },
              { label: 'Top Speed', value: '290 km/h' },
              { label: 'Transmission', value: '8-Speed M Steptronic' },
              { label: 'Drive', value: 'M xDrive AWD' },
              { label: 'Weight', value: '1,730 kg' },
            ].map((spec, i) => (
              <div className="spec-card" key={i}>
                <p className="spec-label">{spec.label}</p>
                <p className="spec-value">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery">
        <div className="container">
          <span className="section-tag fade-up">Gallery</span>
          <h2 className="fade-up">Every Angle. Pure Power.</h2>
          <div className="gallery-item fade-up">
            {[
              'https://prod.cosy.bmw.cloud/bmwusa/cosySec?COSY-EU-100-1713kmbZb2UCeOzVsMeMZpVu24kh5WXBLRZhKK3fAT75LJFWQRHoOymFT9MV6QoLDSvgEhrYirVR7JDgwwfUdGUY7WH0PN3Cg161BILOXIevTtKZdXbPjDV3BbGJIkI7sufaSIY4WnANAgsMLpjkL%25WTyEm5wNYHKOLBjYmT8xuDqL8R4iLLhG%25On9ReGMkQj1irhMry%25k2PBuy3%25iF9lwuBmpNVQq3t%251uKQTT8x8w3ihN4',
              'https://bmw.scene7.com/is/image/BMW/BMW-MY27-M4-Comp-DI23__000192907_LSQ_0006_G22_MPA_Front_Firered-Retouched:3to2?fmt=webp&wid=1504&hei=1003',
              'https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-73315jAvmZ7dgMyNxRUQgyh8H5lk3PMSfNwxz3DIdvQFLaQeqKe16l9iswTsDbRArxlc9Nv2Z7d5yKlHS9P3AKWL2JeiXTLegpn0WNR10m7illZya2wdqfkPGhEbzLuSDyesix2l84WsKmUGpc1QuHAp3ERtXD3gpnVIPh4bShtHZ9e2YIxZU2hilpRBqSrxl59kE29t8YgM1NS99PlDO2k3Hy2o242EVTQdjcjs63azDxDr3dnkq8qTCzOALULNCkIFJG89OABKupUmIFeWS6GBUKMPVYp9GWhbNm6iCPo90ya7wbHi4TnY19%25wc3OmSiftxdIWCw178zB1xtECUkeRs7slGAMwtCrXpF7ODlZQ6KCZfXRaYWlRwQ5nmPXiUagOybQ%255nvIT9aNSO2B3in0RIjedwOKRBDMztIrBeqhk7bfDMLoAC9L2hJHFlisjou%25KXw0KHSfWQt4R%25V1Pa7c2fNEbnCxD10s9Ol%25DE4riIgvsscZwBvhrrxRte2AGZ857Mj67RUgChDYE5GvloqmWgp2XHLbxv6jQ%25JLn2YDafuAPjmqn1ScJDyLOEVu%25qTJIsNKIL3uBrK0YJdSeZWEYuzVMRPsSSkNh5b2TVA0og9TTNF4Hvia00Kc%252cu74Wxfjx6UcP81D8YxxbUEqUuX89GsLGDeUiprJpX3Gw6Zu6VfptYRSYmu67m5VmtPYCygNyIVmlTv0QGyyX324aozTQLfrphUrOTawFVAfS5cVLNHCEv',
              'https://prod.cosy.bmw.cloud/bmwweb/cosySec?COSY-EU-100-73315jAvmZ7dgMyDURUQgyh8H5lk3PMSfNwxz3DIdvQFLaQeqKe16l9iswTsX0RArxlc9Nv2Z7d5yKlHS9P3AKWL2JeiXTL%25gpn0WNR10m7illZya2wdqfkPGhEbzLuSDyesix2l84WsKmUGpc1QuHAp3ERtXD3gpnVIPh4bShtHZ9e2YIxZU2hilpRBqSrxl59kE29t8YgM1NS99PlDO2k3Hy2o242llTQdjc0KX3azDx4AEdnkq8wWFzOALUtcekIFJG7x2ABKupC3PFeWS6lHMKMPVYX0WWhbNmKhOPo90yWokbHi4TPzu9%25wc3bv5iftxd92hw178zieptECUkwth7slGATnECrXpF3rflZQ6KdB1XRaYWz9OQ5nmPkjmagOybADfnvIT9hfgO2B3ioL3IjedwHJUBDMzt%25pgeqhk7f%25FMLoAC1R%25hJHFlEcFou%25KXc71HSfWQxDD%25V1Pa8TffNwyzMpBzcf0qRlZyCFnlwXYu3W',
            ].map((src, i) => (
              <div className="gallery-item" key={i}>
                <img src={src} alt={`BMW M4 ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="cta">
        <div className="container cta-inner">
          <h2 className="fade-up">
            Experience the M4.
            <br />
            Book Your Test Drive.
          </h2>
          <p className="fade-up">
            Visit your nearest BMW dealership and feel what 503 hp really means.
          </p>
          <form
            className="cta-form fade-up"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
            <input type="tel" placeholder="Phone Number" />
            <button type="submit" className="btn btn-white">
              Book Now
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 BMW M GmbH. The Ultimate Driving Machine.</p>
      </footer>
    </div>
  );
}
