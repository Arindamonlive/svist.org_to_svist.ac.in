import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Globe2,
  ShieldCheck,
  ExternalLink,
  Clock3,
} from "lucide-react";

const TARGET_URL = "https://svist.ac.in";
const REDIRECT_SECONDS = 5;

export default function App() {
  const [seconds, setSeconds] = useState(REDIRECT_SECONDS);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          window.location.replace(TARGET_URL);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [paused]);

  const redirectNow = () => window.location.assign(TARGET_URL);

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand-lockup" href={TARGET_URL} aria-label="SVIST new official website">
          <div className="brand-mark" aria-hidden="true">
            <span>S</span>
          </div>
          <div className="brand-copy">
            <strong>SVIST</strong>
            <span>SWAMI VIVEKANANDA INSTITUTE OF SCIENCE AND TECHNOLOGY</span>
          </div>
        </a>
        <div className="official-label">
          <ShieldCheck size={15} strokeWidth={2} />
          <span>OFFICIAL WEBSITE NOTICE</span>
        </div>
      </header>

      <section className="main-content">
        <div className="notice-card">
          <div className="card-topline">
            <span className="eyebrow"><span className="live-dot" /> WEBSITE ADDRESS UPDATED</span>
            <span className="notice-number">SVIST / WEB</span>
          </div>

          <div className="hero-icon">
            <Globe2 size={34} strokeWidth={1.6} />
            <span className="icon-arrow"><ArrowUpRight size={16} /></span>
          </div>

          <p className="overline">A NEW DIGITAL HOME</p>
          <h1>We have moved<span>.</span></h1>
          <h2>Our official website is now at a new address.</h2>
          <p className="intro">
            To serve you better, the official website of Swami Vivekananda
            Institute of Science and Technology has moved. Please use our new
            web address for institutional information, academic updates,
            notices and announcements.
          </p>

          <div className="destination-panel">
            <div className="destination-icon"><Globe2 size={19} /></div>
            <div className="destination-text">
              <span>NEW OFFICIAL WEBSITE</span>
              <a href={TARGET_URL}>{TARGET_URL.replace("https://", "")}</a>
            </div>
            <span className="secure-tag"><ShieldCheck size={14} /> HTTPS</span>
          </div>

          <div className="redirect-row">
            <div className="timer-ring" aria-label={`${seconds} seconds remaining`}>
              <span>{seconds}</span>
            </div>
            <div className="redirect-copy">
              <strong>Taking you to our new website</strong>
              <span>
                {seconds > 0
                  ? `You will be redirected automatically in ${seconds} second${seconds === 1 ? "" : "s"}.`
                  : "Opening the new website…"}
              </span>
            </div>
            <Clock3 className="clock-icon" size={19} />
          </div>

          <button className="primary-button" onClick={redirectNow} type="button">
            Visit the Official Website
            <ExternalLink size={17} />
          </button>

          <p className="small-note">
            If you are not redirected automatically, please use the button above.
          </p>
        </div>

        <div className="below-card">
          <span className="below-line" />
          <p>Thank you for visiting <strong>SVIST</strong>.</p>
          <span className="below-line" />
        </div>
      </section>

      <footer className="footer">
        <span>SWAMI VIVEKANANDA INSTITUTE OF SCIENCE AND TECHNOLOGY</span>
        <a href={TARGET_URL}>svist.ac.in <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  );
}