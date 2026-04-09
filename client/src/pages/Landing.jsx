
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Calendar,
  BarChart3,
  Zap,
  Send,
  Clock,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import "../styles/Landing.css";

const features = [
  {
    icon: Zap,
    title: "AI Caption Generator",
    description:
      "Generate engaging social media captions tailored to your brand voice in seconds.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description:
      "Plan and schedule posts across platforms with a visual content calendar.",
  },
  {
    icon: Send,
    title: "Campaign Manager",
    description:
      "Create and manage campaigns from a single dashboard.",
  },
  {
    icon: BarChart3,
    title: "Engagement Analytics",
    description:
      "Track likes, reach, and engagement with real-time dashboards.",
  },
  {
    icon: Clock,
    title: "Save Time Weekly",
    description:
      "Automate repetitive marketing tasks effortlessly.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Audience",
    description:
      "Use insights to consistently attract local customers.",
  },
];

function Landing() {
  return (
    <div className="landing-page">

      {/* Ambient Glow */}
      <div className="ambient-orbs">
        <div className="orb orb--top-left"></div>
        <div className="orb orb--mid-right"></div>
        <div className="orb orb--bottom"></div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar glass-panel">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand">
            <Sparkles className="brand-icon" />
            Market<span className="text-gradient">AI</span>
          </Link>

          <div className="navbar-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
          </div>

          <div className="navbar-actions">
            <Link to="/login" className="btn btn--ghost btn--sm">
              Login
            </Link>
            <Link to="/register" className="btn btn--hero btn--sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero__glow-bg"></div>
        <div className="hero__container">
          <div className="hero__grid">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="badge">
                <Sparkles className="badge-icon" />
                Marketing made simple
              </span>

              <h1 className="hero__title">
                Automate Your <span className="text-gradient">Marketing</span>
                <br />
                Grow Faster
              </h1>

              <p className="hero__subtitle">
                Generate captions, schedule posts, manage campaigns and track analytics —
                all in one powerful platform built for local businesses.
              </p>

              <div className="hero__actions">
                <Link to="/register" className="btn btn--hero btn--xl">
                  Start Free <ArrowRight size={18} />
                </Link>
                <a href="#features" className="btn btn--hero-outline btn--xl">
                  Explore Features
                </a>
              </div>

              <div className="stats">
                <div>
                  <div className="stats__value text-gradient">2,500+</div>
                  <div className="stats__label">Businesses</div>
                </div>
                <div>
                  <div className="stats__value text-gradient">10M+</div>
                  <div className="stats__label">Posts Scheduled</div>
                </div>
                <div>
                  <div className="stats__value text-gradient">98%</div>
                  <div className="stats__label">Satisfaction</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="hero__image-wrapper"
            >
              <div className="hero__image">
                <img
                  src="https://dummyimage.com/600x400/1e1b2e/ffffff&text=Dashboard+Preview"
                  alt="Dashboard Preview"
                />
              </div>

              <div className="hero__float hero__float--1"></div>
              <div className="hero__float hero__float--2"></div>
              <div className="hero__float hero__float--3"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features">
        <div className="features__bg"></div>
        <div className="features__container">
          <div className="features__header">
            <span className="badge badge--xs">FEATURES</span>
            <h2 className="features__title">
              Everything You Need to <span className="text-gradient">Grow</span>
            </h2>
            <p className="features__subtitle">
              Powerful tools designed specifically for local businesses.
            </p>
          </div>

          <div className="features__grid">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="feature-card glass-panel"
              >
                <div className="feature-card__icon">
                  <feature.icon />
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta__container">
          <div className="cta__card">
            <div className="cta__bg"></div>
            <div className="cta__overlay"></div>
            <div className="cta__content">
              <h2 className="cta__title">
                Ready to automate your marketing?
              </h2>
              <p className="cta__desc">
                Join local businesses already saving time and growing their brand.
              </p>
              <Link to="/register" className="btn btn--xl cta__btn">
                Get Started Free <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer__inner">
          © 2026 MarketAI. Built for local businesses.
        </div>
      </footer>
    </div>
  );
}

export default Landing;