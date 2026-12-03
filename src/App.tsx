import './App.css'

const therisUrl = 'https://www.bgu.ac.il/en/u/research-centers/theris/'
const tourRegistrationUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScQVeoTT2YTfG-ENklPvE79kLt_C7Y42vmsfk5T5oJPMkJ2Pw/viewform'

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="event-title">
        <img
          className="hero-sun"
          src={`${import.meta.env.BASE_URL}sun-closeup.png`}
          alt="Close-up view of the Sun's bright, textured surface"
        />
        <div className="hero-shade" />
        <img
          className="research-diagram"
          src={`${import.meta.env.BASE_URL}materials-diagram.png`}
          alt="Research themes: materials characterization, materials production and processing, and simulation"
        />
        <header className="site-header">
          <div className="partner-logos" role="group" aria-label="Conference partners">
            <img
              className="partner-logo partner-logo-theris"
              src={`${import.meta.env.BASE_URL}theris-lockup-he.png`}
              alt="THERIS, Thermal Research Institute of Israel"
            />
            <img
              className="partner-logo partner-logo-ministry"
              src={`${import.meta.env.BASE_URL}ministry-of-defense-logo-he.png`}
              alt="Israel Ministry of Defense"
            />
            <img
              className="partner-logo partner-logo-mafat"
              src={`${import.meta.env.BASE_URL}mafat-logo-he.png`}
              alt="MAFAT, Directorate of Defense Research and Development"
            />
          </div>
        </header>
        <div className="hero-main">
          <div className="hero-content" id="top">
            <p className="eyebrow"><span className="hero-date"><span className="hero-date-line">December <span className="hero-date-number">15<sup className="ordinal-suffix">th</sup></span> 2026</span><span className="hero-location">Ben-Gurion University</span><span className="hero-location">Building 71 (Senate House), Senate Hall on the ground floor</span></span></p>
            <h1 id="event-title">The 4<sup className="ordinal-suffix">th</sup> Conference on Materials and Technologies for Extreme Conditions</h1>
          </div>
          <div className="hero-cta-group">
            <a className="tour-registration-box hero-tour-registration" href={tourRegistrationUrl} target="_blank" rel="noreferrer">
              <span>Registration for a tour of the THERIS laboratories</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-theris-link button button-theris" href={therisUrl} target="_blank" rel="noreferrer">
              Learn about THERIS <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-footnote">
          <span>Material characterization, Simulation, Material development and production</span>
          <span>Abstract deadline <strong>22 November 2026</strong></span>
        </div>
      </section>

      <div className="sold-out-announcement">
        <div className="sold-out-box">
          <span className="sold-out-text">SOLD OUT</span>
          <span className="sold-out-subtext">see you in the next conference</span>
        </div>
      </div>

      <section className="getting-and-program-section" aria-label="Tour registration, getting there, and conference program">
        <div className="getting-and-program-layout">
          <aside className="getting-there" aria-labelledby="getting-there-heading">
            <p className="aside-label" id="getting-there-heading">Getting There:</p>
            <p><strong>Train:</strong> Be'er Sheva North Train Station</p>
            <p className="getting-there-subheading">Nearby parking lots:</p>
            <ul>
              <li>Sports Center parking lot</li>
              <li>Ben-Gurion University external parking lot</li>
              <li>University North Train Station parking lot</li>
            </ul>
            <p><a href="https://www.bgu.ac.il/general/maps" target="_blank" rel="noreferrer">View campus map <span aria-hidden="true">↗</span></a></p>
          </aside>
          <div className="conference-program-container">
            <img
              className="conference-program-image"
              src={`${import.meta.env.BASE_URL}conference-program.png`}
              alt="Conference program schedule, including the THERIS laboratories tour from 14:15 to 15:00"
            />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>Thermal Research Institute of Israel</span>
        <span>Materials for a hotter world.</span>
      </footer>
    </main>
  )
}

export default App
