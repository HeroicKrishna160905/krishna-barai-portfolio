"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  X,
} from "lucide-react";

type DrawerItem = {
  tag: string;
  title: string;
  paragraphs: string[];
  media?: {
    type: "image" | "video";
    src: string;
    caption: string;
  };
  details?: string;
};

const archive = [
  {
    src: "/images/kolkata.jpg",
    location: "KOLKATA, INDIA",
    caption: "small details from around the city",
  },
  {
    src: "/images/iit-delhi.jpeg",
    location: "IIT DELHI, INDIA",
    caption: "summer 2026 - cell cycling, OCV-SoC tests, and asking why",
  },
  {
    src: "/images/ni-crio-bench.jpeg",
    location: "BMS LAB BENCH · IIEST",
    caption: "NI cRIO, LabVIEW scopes, and a single cell wired on the desk",
  },
  {
    src: "/images/tickker.jpeg",
    location: "TICKKER",
    caption: "figuring out how to turn an idea into something people actually use",
  },
  {
    src: "/images/iiest.jpeg",
    location: "IIEST SHIBPUR, INDIA",
    caption: "where I study electrical engineering and spend most of my lab hours",
  },
];

const disciplines: (DrawerItem & { number: string; summary: string; tags: string })[] = [
  {
    number: "01",
    tag: "01 / BATTERY MODELLING",
    title: "Battery Modelling",
    summary:
      "I have been working with electrochemical and equivalent-circuit models to see how well we can predict lithium-ion cell voltage, and which internal parameters can actually be recovered from terminal measurements alone.",
    tags: "SPMe · PyBaMM · CasADi · Koopman",
    media: {
      type: "video",
      src: "/videos/narx-tracking.mp4",
      caption:
        "Open-loop terminal voltage tracking on UDDS driving cycle: Proposed Physics-Informed NARX vs. PyBaMM reference.",
    },
    paragraphs: [
      "Purely black-box models often fit a single drive cycle nicely and then drift the moment current dynamics change. Instead of asking a model to learn the entire voltage curve from scratch, I separate out the equilibrium OCV-SoC curve and instantaneous ohmic drop first, leaving a compact three-term NARX dictionary to capture the remaining dynamic residual.",
      "Alongside this, I am studying SPMe parameter identifiability—checking which electrochemical parameters can honestly be recovered when all a BMS can see is terminal voltage.",
    ],
    details: "BENCHMARK: 11.71 mV RMSE on WLTC → UDDS transfer (73.5% error reduction vs. DMDc)",
  },
  {
    number: "02",
    tag: "02 / PHYSIOLOGICAL SIGNALS",
    title: "Physiological Signals",
    summary:
      "I spend time looking at glucose-insulin dynamics and continuous glucose data, trying to figure out what hidden physiological events we can catch early without extra sensors.",
    tags: "CGM · Delay Embedding · DMD · ESP32",
    media: {
      type: "image",
      src: "/images/esp32-dashboard.jpg",
      caption:
        "Live ESP32 meal-detection prototype streaming CGM values over serial and hosting a local Wi-Fi status dashboard.",
    },
    paragraphs: [
      "In continuous glucose monitoring, you only get a single noisy concentration trace while insulin and gut absorption stay hidden. Working on the 12-state Dalla-Man model, we mapped out exactly which parameters are structurally and practically identifiable from glucose alone.",
      "On the signal-processing side, I built a causal velocity-embedded SVD detector that catches meal excursions directly from CGM trends—and ported the whole pipeline onto an ESP32 using Gram-matrix energy estimation.",
    ],
    details: "STATUS: IJCCC 2026 accepted · Patent filing in preparation for ESP32 CGM method",
  },
  {
    number: "03",
    tag: "03 / REAL-TIME BMS & HARDWARE",
    title: "Real-Time BMS & Hardware",
    summary:
      "Equations behave very differently once they hit a microcontroller or a test bench. In the lab, I wire up sensing, data acquisition, and real-time observers to see how the algorithms hold up.",
    tags: "NI cRIO · LabVIEW · TI C2000 · Tiva C",
    media: {
      type: "image",
      src: "/images/ni-crio-bench.jpeg",
      caption:
        "Lab desk setup: NI cRIO controller, electronic load, lithium-ion cell fixture, and real-time LabVIEW acquisition.",
    },
    paragraphs: [
      "In our IIEST Shibpur lab, I am putting together a hardware-in-the-loop BMS platform built around NI cRIO and LabVIEW to handle synchronous voltage, current, and temperature acquisition during controlled charge/discharge profiles.",
      "I also work with TI C2000, Tiva C Series, and ESP32 boards to test how reduced-order battery simulators and state observers behave under real fixed-step timing constraints.",
    ],
    details: "STACK: NI cRIO · LabVIEW Real-Time · TI C2000 · Tiva C · ESP32",
  },
  {
    number: "04",
    tag: "04 / CELL TESTING & DATA",
    title: "Cell Testing & Data",
    summary:
      "During my summer at IIT Delhi and back in our lab, I have been running C-rate discharge, relaxation, and HPPC tests to collect clean cell data and test models against real experiments.",
    tags: "MITS Pro · HPPC · UDDS / WLTC",
    media: {
      type: "image",
      src: "/images/thermal-chamber.jpeg",
      caption:
        "Environmental chamber and cell testing stations during summer 2026 experimental characterization at IIT Delhi.",
    },
    paragraphs: [
      "Simulation benchmarks are a great sanity check, but real cells have hysteresis, thermal drift, and contact resistance. During my June–July 2026 internship at IIT Delhi, I ran controlled C-rate discharge, relaxation, and OCV-SoC characterization experiments across multiple SoC windows.",
      "Using that experimental HPPC and UDDS data, I have been validating a one-state latent residual model to see how well parameters adapted on one protocol hold up on another.",
    ],
    details: "EXPERIMENTAL RESULT: 28.26 mV outer-test residual RMSE on experimental UDDS data",
  },
  {
    number: "05",
    tag: "05 / PRODUCT BUILDING",
    title: "Tickker & Product Building",
    summary:
      "Outside research, I am part of the founding team at Tickker, a market-replay and trading education platform. It has been a very different kind of problem: thinking about users, growth, and building from scratch.",
    tags: "Tickker · Product · Market Replay",
    media: {
      type: "image",
      src: "/images/tickker.jpeg",
      caption: "Working through product and growth ideas for Tickker.",
    },
    paragraphs: [
      "Research teaches you how to go deep on a narrow mathematical question; building a product forces you to care about whether someone actually wants to use what you made.",
      "At Tickker, I work with the founding team on a market-replay platform that lets traders practice decisions on historical market action—leading marketing strategy, early user acquisition, and community building.",
    ],
    details: "ROLE: Founding Team Member & Marketing Lead (2026–Present)",
  },
];

const fieldNotes: (DrawerItem & { date: string })[] = [
  {
    date: "ICEPE 2026",
    tag: "CONFERENCE PAPER · ICEPE 2026",
    title: "Terminal Voltage Prediction of Lithium-ion Cell Using Physics-Informed NARX",
    media: {
      type: "image",
      src: "/images/narx-parity.jpg",
      caption:
        "WLTC-to-UDDS open-loop validation: Proposed NARX tracks the 45° parity line closely while standard DMDc disperses.",
    },
    paragraphs: [
      "When you train a standard data-driven model like DMDc on one driving profile (WLTC) and test it open-loop on another (UDDS) without resetting the voltage state, small errors compound fast. In our benchmark, DMDc drifted to 44.16 mV RMSE.",
      "By stripping out the static OCV-SoC curve and lumped ohmic drop first, the dynamic residual becomes small and well-behaved. Modeling just that residual with a 3-term bilinear dictionary [r_k, I_k, r_k·I_k] cut open-loop UDDS error down to 11.71 mV RMSE—a 73.5% drop—while keeping the entire model interpretable and fast enough for embedded hardware.",
    ],
    details: "AUTHORS: Krishna Barai, Dr. Anirudh Nath · IIEST Shibpur",
  },
  {
    date: "IJCCC 2026",
    tag: "JOURNAL PAPER · IJCCC 2026",
    title: "Diagnostic Analysis of a High-Fidelity Physiological Glucose-Insulin Model",
    media: {
      type: "image",
      src: "/images/glucose-timescales.png",
      caption:
        "State-wise characteristic time constants from local linearization—spanning fast insulin kinetics (~2.5 min) to slow insulin action (~111.6 min).",
    },
    paragraphs: [
      "High-fidelity physiological models like the 12-state Dalla-Man simulator have dozens of parameters, yet a CGM sensor only measures plasma glucose. Trying to fit all of them from glucose alone usually leads to silent parameter compensation.",
      "We combined eight diagnostics—from GenSSI Lie-derivative tableaus and Fisher Information eigenvalues to profile likelihoods and empirical Gramians—to map out the exact information bottleneck. Out of the full model, only glucose distribution volume (V_G) is globally structurally identifiable, while (V_G, k_p1, k_1) form the practical subset you can reliably estimate from a meal response.",
    ],
    details: "AUTHORS: Anirudh Nath, Krishna Barai, Valentina E. Balas, Bogdana-Tania Gavrila, Vlad Muresan",
  },
  {
    date: "PATENT PREP",
    tag: "FIELD NOTE · EMBEDDED SIGNAL PROCESSING",
    title: "What changed when I moved online CGM meal detection onto an ESP32",
    media: {
      type: "image",
      src: "/images/esp32-dashboard.jpg",
      caption:
        "ESP32 running Gram-matrix singular-value energy estimation in real time with a live browser dashboard.",
    },
    paragraphs: [
      "In Python, computing a sliding-window SVD on smoothed glucose velocities takes two lines of NumPy and you never think about memory allocation or matrix size. Moving that same idea onto an ESP32 forced me to look closely at what the SVD was actually computing.",
      "Because we only needed the dominant singular-value energy rather than full singular vectors, reformulating the step around a compact Gram matrix avoided heavy decompositions and ran comfortably on the microcontroller—leaving enough headroom to serve a live Wi-Fi dashboard right off the chip.",
    ],
    details: "STATUS: Patent filing in preparation · Hardware: ESP32 Dev Module",
  },
];

export default function Home() {
  const [archiveIndex, setArchiveIndex] = useState(0);
  const [activeDrawer, setActiveDrawer] = useState<DrawerItem | null>(null);

  const current = archive[archiveIndex];

  const nextPhoto = () => {
    setArchiveIndex((currentIndex) => (currentIndex + 1) % archive.length);
  };

  return (
    <main id="top">
      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="site-header">
        <a href="#top" className="signature" aria-label="Krishna Barai home">
          <span className="signature-hindi">कृष्ण बराई</span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#lab">Lab</a>
          <a href="#about">About</a>
        </nav>

        <a
          className="header-link"
          href="https://github.com/HeroicKrishna160905"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
          <ArrowUpRight size={15} />
        </a>
      </header>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            ELECTRICAL ENGINEERING · RESEARCH · NOTES
          </div>

          <h1>
            <span>Krishna</span>
            <span className="accent">Barai</span>
          </h1>

          <div className="role-line">
            Electrical engineering student · Research · Things I build
          </div>

          <p className="hero-intro">
            I study Electrical Engineering at IIEST Shibpur, and most of my time goes into trying to understand how physical systems behave when you can only measure a small part of them. Lately, that has meant lithium-ion battery models, glucose-insulin dynamics, and getting algorithms to run reliably on NI cRIO and ESP32 hardware.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work
              <ArrowDownRight size={18} />
            </a>

            <a className="button button-secondary" href="#about">
              About me
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <i />
              IIEST Shibpur · India
            </span>

            <span>22° 33′ 21″ N · 88° 18′ 20″ E</span>
          </div>
        </div>

        {/* =================================================
            CLICKABLE PHOTO ARCHIVE
        ================================================== */}

        <button
          className="archive-frame"
          onClick={nextPhoto}
          aria-label={`View next archive photograph. Current: ${current.location}`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.location}
              className="archive-image"
              initial={{ opacity: 0, scale: 1.04, x: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.985, x: -24 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>

          <div className="archive-shade" />
          <div className="archive-glow" />

          <div className="archive-top">
            <span>PERSONAL ARCHIVE</span>
            <span>
              {String(archiveIndex + 1).padStart(2, "0")} /{" "}
              {String(archive.length).padStart(2, "0")}
            </span>
          </div>

          <div className="archive-center-hint">
            <div className="archive-click-circle">
              <ChevronRight size={21} />
            </div>
            <span>CLICK TO EXPLORE</span>
          </div>

          <div className="archive-bottom">
            <div>
              <strong>{current.location}</strong>
              <em>{current.caption}</em>
            </div>

            <span className="archive-next">
              NEXT
              <ChevronRight size={16} />
            </span>
          </div>
        </button>
      </section>

      {/* =====================================================
          WORK
      ====================================================== */}

      <section id="work" className="work-section section-shell">
        <div className="section-label">SELECTED WORK</div>

        <div className="section-heading">
          <h2>What I build.</h2>

          <p>
            My projects usually start with a simple question: how much can we really know from noisy measurements? Click any row below to see the hardware setup, simulation curves, and notes behind it.
          </p>
        </div>

        <div className="discipline-list">
          {disciplines.map((item) => (
            <button
              type="button"
              className="discipline"
              key={item.number}
              onClick={() => setActiveDrawer(item)}
            >
              <span className="discipline-number">{item.number}</span>

              <div className="discipline-content">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="discipline-tags">{item.tags}</span>
              </div>

              <ArrowUpRight className="discipline-arrow" size={23} />
            </button>
          ))}
        </div>
      </section>

      {/* =====================================================
          RESEARCH
      ====================================================== */}

      <section id="research" className="research-section">
        <div className="section-shell research-grid">
          <div>
            <div className="section-label">RESEARCH</div>

            <h2>Trying to understand what the data can actually tell us.</h2>

            <p className="large-copy">
              A model can fit a curve and still get the underlying physics wrong. Working with Prof. Anirudh Nath at IIEST Shibpur, and during my summer at IIT Delhi, I have been studying identifiability: figuring out which internal states we can honestly recover from voltage or glucose data alone, and where a model starts guessing.
            </p>
          </div>

          <div className="research-terminal">
            <div className="terminal-top">
              <span>RESEARCH.LOG</span>
              <span>DEC 2026</span>
            </div>

            <div className="terminal-line">
              <span>01</span>
              SPMe voltage-only identifiability
            </div>

            <div className="terminal-line">
              <span>02</span>
              Physics-informed NARX (ICEPE 2026)
            </div>

            <div className="terminal-line">
              <span>03</span>
              Glucose-insulin identifiability (IJCCC 2026)
            </div>

            <div className="terminal-line">
              <span>04</span>
              CGM meal detection · Patent in prep
            </div>

            <div className="terminal-line">
              <span>05</span>
              Real-time NI cRIO &amp; TI C2000 BMS
            </div>

            <div className="terminal-result">
              NOTES: <b>2 ACCEPTED PAPERS · 1 PATENT IN PREP</b>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          LAB (WITH LIVE VIDEO & HARDWARE SHOWCASE)
      ====================================================== */}

      <section
        id="lab"
        className="lab-section section-shell"
      >
        <div className="section-label">
          THE LAB
        </div>

        <div className="lab-header">
          <h2>What I am working on right now.</h2>

          <span>
            LAST UPDATED · DEC 2026
          </span>
        </div>

        <div className="lab-grid">
          <div className="lab-card lab-card-main">
            <div className="lab-card-media">
              <video
                src="/videos/narx-tracking.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>

            <span>
              01 / BATTERY SYSTEMS
            </span>

            <h3>
              Latent voltage residuals &amp; SPMe identifiability.
            </h3>

            <p>
              I am testing how well reduced-order and physics-informed models transfer across driving cycles like HPPC and UDDS, and checking which SPMe parameters remain identifiable from terminal voltage alone.
            </p>
          </div>

          <div className="lab-card">
            <div className="lab-card-media">
              <img
                src="/images/esp32-dashboard.jpg"
                alt="ESP32 live CGM meal detection dashboard"
              />
            </div>

            <span>
              02 / EMBEDDED ML
            </span>

            <h3>
              Online meal detection on an ESP32.
            </h3>

            <p>
              I moved my causal CGM meal-detection pipeline onto an ESP32 using Gram-matrix energy estimation, complete with a local Wi-Fi dashboard to watch glucose trends and detections live.
            </p>
          </div>

          <div className="lab-card">
            <div className="lab-card-media">
              <img
                src="/images/ni-crio-bench.jpeg"
                alt="NI cRIO and LabVIEW BMS hardware setup"
              />
            </div>

            <span>
              03 / REAL-TIME HARDWARE
            </span>

            <h3>
              Lab-scale BMS &amp; embedded digital twins.
            </h3>

            <p>
              Back in the lab, I am putting together a real-time battery test setup using NI cRIO and LabVIEW, while building embedded battery simulators on TI C2000 and Tiva C Series boards.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          ABOUT
      ====================================================== */}

      <section id="about" className="about-section section-shell">
        <div className="about-image">
          <img
            src="/images/thermal-chamber.jpeg"
            alt="Battery testing rig and CSZ thermal chamber"
          />
          <div className="image-caption">
            CELL CHARACTERIZATION LAB · IIT DELHI
          </div>
        </div>

        <div className="about-copy">
          <div className="section-label">ABOUT</div>

          <h2>
            Curious about
            <span>how systems work.</span>
          </h2>

          <p>
            I am in my third year of Electrical Engineering at IIEST Shibpur. Outside lectures, I tend to get pulled into problems where control theory, data, and hardware overlap, mostly because I like seeing what happens when a clean equation meets a messy real-world signal.
          </p>

          <p>
            Over the past couple of years, that curiosity has taken me through battery testing at IIT Delhi, publishing papers on physiological and battery modelling, and helping build Tickker from the ground up. Different worlds on paper, though the fun part is always the same: starting with something you do not quite understand and working at it until it clicks.
          </p>

          <div className="principles">
            <div>
              <b>01</b>
              <span>Start by understanding the physics of the system.</span>
            </div>

            <div>
              <b>02</b>
              <span>Write down a model, then see where it breaks.</span>
            </div>

            <div>
              <b>03</b>
              <span>Check what the measurements can honestly tell you.</span>
            </div>

            <div>
              <b>04</b>
              <span>Put it on real hardware and test it again.</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          NUMBERS
      ====================================================== */}

      <section className="numbers-section section-shell">
        <div className="number">
          <strong>02</strong>
          <span>
            conference papers
            <br />
            accepted in 2026
          </span>
        </div>

        <div className="number">
          <strong>11.7 mV</strong>
          <span>
            WLTC-to-UDDS
            <br />
            voltage RMSE
          </span>
        </div>

        <div className="number">
          <strong>25,281</strong>
          <span>
            HPPC samples
            <br />
            analysed
          </span>
        </div>

        <div className="number">
          <strong>01</strong>
          <span>
            patent filing
            <br />
            in preparation
          </span>
        </div>
      </section>

      {/* =====================================================
          FIELD NOTES
      ====================================================== */}

      <section className="notes-section section-shell">
        <div className="section-label">FIELD NOTES &amp; PAPERS</div>

        <div className="notes-header">
          <h2>Things I have written &amp; been thinking about.</h2>
          <span>CLICK ANY ENTRY TO READ</span>
        </div>

        {fieldNotes.map((note) => (
          <button
            type="button"
            className="note-row"
            key={note.title}
            onClick={() => setActiveDrawer(note)}
          >
            <span>{note.date}</span>
            <strong>{note.title}</strong>
            <ChevronRight size={18} />
          </button>
        ))}
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="footer section-shell">
        <div>
          <span className="footer-mark">कृष्ण बराई</span>
          <p>Electrical engineering student · Research · Things I build</p>
        </div>

        <div className="footer-links">
          <a href="mailto:2024eeb052.krishna@students.iiests.ac.in">
            Email
            <ExternalLink size={14} />
          </a>

          <a
            href="https://github.com/HeroicKrishna160905"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ExternalLink size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/krishna-barai-9a3889227/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
            <ExternalLink size={14} />
          </a>

          <a
            href="https://www.instagram.com/krishna.cpp/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
            <ExternalLink size={14} />
          </a>
        </div>
      </footer>

      {/* =====================================================
          SLIDE-OVER READING & MEDIA DRAWER
      ====================================================== */}

      <AnimatePresence>
        {activeDrawer && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDrawer(null)}
            />

            <motion.aside
              className="drawer-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              aria-label={activeDrawer.title}
            >
              <div className="drawer-top">
                <span className="drawer-tag">{activeDrawer.tag}</span>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={() => setActiveDrawer(null)}
                >
                  CLOSE
                  <X size={15} />
                </button>
              </div>

              <h2>{activeDrawer.title}</h2>

              {activeDrawer.media && (
                <div className="drawer-media">
                  {activeDrawer.media.type === "video" ? (
                    <video
                      src={activeDrawer.media.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                    />
                  ) : (
                    <img
                      src={activeDrawer.media.src}
                      alt={activeDrawer.title}
                    />
                  )}
                  <div className="drawer-caption">
                    {activeDrawer.media.caption}
                  </div>
                </div>
              )}

              <div className="drawer-body">
                {activeDrawer.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              {activeDrawer.details && (
                <div className="drawer-meta-box">{activeDrawer.details}</div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}