import {
  ArrowDownRight,
  ArrowUpRight,
  Gift,
  Sparkles,
  Star,
} from "lucide-react";

export default function Home() {
  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="RewardEngine home">
          <span className="brand-mark" aria-hidden="true">
            ✳
          </span>
          <span>RewardEngine</span>
        </a>
        <nav className="navigation" aria-label="Main navigation">
          <a href="#about">Our mission</a>
          <a className="nav-button" href="#about">
            Discover <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main className="hero" id="about">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> MADE FOR MORE JOY
          </div>
          <h1>
            Good times.
            <br />
            Great rewards<span className="period">.</span>
          </h1>
          <p>
            We create loyalty apps that make playing, engaging, and earning
            rewards simple, fun, and accessible to everyone.
          </p>
          <a className="hero-link" href="#footer">
            A little more about us{" "}
            <ArrowDownRight size={20} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="art-label label-top">
            <Sparkles size={16} /> A LITTLE JOY, EVERY DAY
          </div>
          <div className="reward-card">
            <div className="card-top">
              <span>
                GOOD THINGS
                <br />
                ARE COMING
              </span>
              <Sparkles size={25} />
            </div>
            <div className="gift-circle">
              <Gift size={100} strokeWidth={1.7} />
            </div>
            <div className="card-bottom">
              <span>
                PLAY MORE.
                <br />
                SMILE MORE.
              </span>
              <span className="card-arrow">↗</span>
            </div>
          </div>
          <div className="star-badge">
            <Star fill="currentColor" size={34} />
            <span>
              MADE TO
              <br />
              REWARD
            </span>
          </div>
          <div className="art-label label-bottom">
            PLAY <span>✳</span> EARN <span>✳</span> REPEAT
          </div>
        </div>
      </main>

      <footer className="site-footer" id="footer">
        <div className="footer-tagline">
          A little more reward
          <br />
          in every day<span>.</span>
        </div>
        <div className="footer-right">
          <span>MADE WITH JOY FOR EVERYONE.</span>
          <span>© RewardEngine</span>
        </div>
      </footer>
    </div>
  );
}
