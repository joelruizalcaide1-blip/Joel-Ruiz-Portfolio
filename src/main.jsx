import "./v14-home-overrides.css";
import "./v15-home-overrides.css";
import "./v16-home-overrides.css";
import "./v17-mobile-overrides.css";
import "./v19-mobile-overrides.css";
import "./v20-mobile-overrides.css";
import "./v21-mobile-overrides.css";
import "./v22-mobile-overrides.css";
import "./v23-mobile-overrides.css";
import "./v24-mobile-overrides.css";
import "./v25-mobile-overrides.css";
import "./v27-mobile-final-overrides.css";
import "./v8-overrides.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import HomeMain from "./generated/home/HomeMain.js";
import PhrygianPageBody from "./generated/phrygian/PhrygianPageBody.js";
import DjPageBody from "./generated/dj/DjPageBody.js";
import VideoPageBody from "./generated/video/VideoPageBody.js";
import "./styles.css";
import "./v30-reference-mobile-pages.css";
import "./v42-final-targeted.css";
import "./v44-year-card-fix.css";
import "./v46-final-targeted.css";


function MobileFramerVariant({ Component }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.innerWidth <= 700
  );

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= 700);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return <Component variant={isMobile ? "Phone" : undefined} />;
}

function SiteNavigation() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);

  const links = [
    ["/phrygian", "PHRYGIAN"],
    ["/dj", "DJ"],
    ["/video", "VIDEO"],
  ];

  return (
    <header className="site-navigation" aria-label="Primary navigation">
      <NavLink
        to="/"
        end
        className="site-brand"
        onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "auto" })}
      >
        JOEL RUIZ
      </NavLink>

      <nav className="site-navigation-links" aria-label="Portfolio pages">
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "site-nav-link active" : "site-nav-link"
            }
            onClick={() =>
              window.scrollTo({ top: 0, left: 0, behavior: "auto" })
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

const socialLinks = [
  ["YouTube", "https://www.youtube.com/@phrygianbeatz"],
  ["Instagram", "https://www.instagram.com/phrygianbeatz?igsh=aHU2YjdydW5qMWQw"],
  ["TikTok", "https://www.tiktok.com/@phrygianbeats?is_from_webapp=1&sender_device=pc"],
  ["BeatStars", "https://www.beatstars.com/phrygianbeatz"],
];

const djContactLinks = [
  ["Instagram", "https://www.instagram.com/joelruizdj?igsh=MXA1bWVpcGVrOXg5Zg%3D%3D&utm_source=qr"],
  ["Email", "mailto:joelruizalcaide1@gmail.com"],
];

function SiteFooter({ pageClass }) {
  return (
    <footer className={`site-footer ${pageClass === "phrygian-page" ? "phrygian-footer" : ""}`}>
      <div className="site-footer-inner">
        <NavLink
          className="site-footer-brand"
          to="/"
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "auto" })}
        >
          JOEL RUIZ
        </NavLink>
        <div className="site-footer-columns">
        <div className="site-footer-column">
          <div className="site-footer-column-title">PHRYGIAN social</div>
          <div className="site-footer-links">
            {socialLinks.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="site-footer-column">
          <div className="site-footer-column-title">DJ contact</div>
          <div className="site-footer-links">
            {djContactLinks.map(([label, href]) => (
              <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noreferrer"}>
                {label}
              </a>
            ))}
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}


function Page({ children, pageClass = "inter-page" }) {
  return (
    <div className={`site-page ${pageClass}`}>
      <SiteNavigation />
      <main className="page-root">{children}</main>
      <SiteFooter pageClass={pageClass} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Page pageClass="home-page"><HomeMain /></Page>} />
      <Route path="/phrygian" element={<Page pageClass="phrygian-page"><MobileFramerVariant Component={PhrygianPageBody} /></Page>} />
      <Route path="/dj" element={<Page pageClass="dj-page"><MobileFramerVariant Component={DjPageBody} /></Page>} />
      <Route path="/video" element={<Page pageClass="video-page"><MobileFramerVariant Component={VideoPageBody} /></Page>} />
      <Route path="*" element={<Page pageClass="home-page"><HomeMain /></Page>} />
    </Routes>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

import "./v48-final-two-fixes.css";

import "./v49-dropdown-5px-left.css";
