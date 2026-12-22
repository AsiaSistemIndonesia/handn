"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import styles from "./Home.module.css";

type IconName =
  | "arrow"
  | "download"
  | "menu"
  | "close"
  | "business"
  | "family"
  | "technology"
  | "scales"
  | "bulb"
  | "document"
  | "pin"
  | "mail"
  | "whatsapp";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    download: (
      <>
        <path d="M12 3v12m-4-4 4 4 4-4M4 15v5h16v-5" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M5 19 19 5" />,
    business: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="1" />
        <path d="M8 7V4h8v3M3 11l9 4 9-4m-9 1v6" />
      </>
    ),
    family: (
      <>
        <circle cx="8" cy="7" r="3" />
        <path d="M2 21v-3a6 6 0 0 1 12 0v3m2-17a3 3 0 0 1 0 6m1 4a5 5 0 0 1 5 5v2" />
      </>
    ),
    technology: (
      <>
        <rect x="6" y="6" width="12" height="12" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
      </>
    ),
    scales: (
      <>
        <path d="M12 3v18m-5 0h10M3 7h18M5 7l-3 8h6L5 7Zm14 0-3 8h6l-3-8Z" />
      </>
    ),
    bulb: (
      <>
        <path d="M8 17c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8M9 20h6m-5 3h4M12 8v9m-4 0h8" />
      </>
    ),
    document: (
      <>
        <path d="M5 2h9l5 5v15H5V2Zm9 0v6h5M8 12h8m-8 4h8m-8 3h5" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
        <path d="M8 7c-2 3 3 8 6 8l2-2-3-1-1 1-2-2 1-1-1-3H8Z" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const copy = {
  en: {
    consult: "Consult Us",
    download: "Download Company Profile",
    pdf: "Download Company Profile (PDF)",
    tagline: "Strategic Legal Counsel for Business, Family, and Technology.",
    services: "Legal Services",
    practice: "Our Practice Areas",
    firm: "The Firm",
    profile: "Company Profile",
    profileDescription: "Explore our track record and capabilities.",
    approach: "Our Approach",
    trust: "Why Clients Trust Us",
    people: "The People Behind the Firm",
    partners: "Founding Partners",
    touch: "Get in Touch",
    contact: "Contact Us",
    contactIntro: "Let’s talk about what matters to you.",
    office: "Our Office",
    whatsapp: "WhatsApp Us",
    email: "Email Us",
    inquiry: "Consultation Inquiry",
    note: "Preview only. Your inquiry won’t be sent or stored. Please don’t enter confidential information.",
    name: "Full Name",
    phone: "Phone Number",
    emailAddress: "Email Address",
    matter: "Case / Legal Matter to Consult",
    submit: "Submit Inquiry",
    status:
      "This is a preview. Your inquiry has not been sent or stored. Please contact us by WhatsApp or email.",
    nav: ["Home", "Practice Areas", "Our Approach", "Partners", "Contact"],
    areas: [
      "Business and Corporate Law",
      "Family and Estate Planning Law",
      "Information Technology and Cyber Law",
      "Litigation and Dispute Resolution",
      "Intellectual Property Law",
    ],
    reasons: [
      ["Responsive & Accessible", "Reach us when timing matters."],
      [
        "Strategic & Commercially Practical",
        "Advice grounded in your goals and realities.",
      ],
      [
        "Confidential & Professional",
        "Sensitive matters handled with discretion.",
      ],
      ["Clear Communication", "Plain language and practical next steps."],
      [
        "Technology-Aware Legal Insight",
        "Guidance that keeps pace with digital change.",
      ],
    ],
  },
  id: {
    consult: "Konsultasi",
    download: "Unduh Profil Perusahaan",
    pdf: "Unduh Profil Perusahaan (PDF)",
    tagline: "Penasihat Hukum Strategis untuk Bisnis, Keluarga, dan Teknologi.",
    services: "Layanan Hukum",
    practice: "Bidang Praktik Kami",
    firm: "Tentang Firma",
    profile: "Profil Perusahaan",
    profileDescription: "Kenali rekam jejak dan kapabilitas kami.",
    approach: "Pendekatan Kami",
    trust: "Mengapa Klien Memercayai Kami",
    people: "Sosok di Balik Firma",
    partners: "Partner Pendiri",
    touch: "Hubungi Kami",
    contact: "Kontak Kami",
    contactIntro: "Mari bicarakan hal yang penting bagi Anda.",
    office: "Kantor Kami",
    whatsapp: "WhatsApp Kami",
    email: "Email Kami",
    inquiry: "Permohonan Konsultasi",
    note: "Hanya pratinjau. Permohonan Anda tidak akan dikirim atau disimpan. Jangan masukkan informasi rahasia.",
    name: "Nama Lengkap",
    phone: "Nomor Telepon",
    emailAddress: "Alamat Email",
    matter: "Kasus / Permasalahan Hukum",
    submit: "Kirim Permohonan",
    status:
      "Ini hanya pratinjau. Permohonan Anda tidak dikirim atau disimpan. Silakan hubungi kami melalui WhatsApp atau email.",
    nav: ["Beranda", "Bidang Praktik", "Pendekatan Kami", "Partner", "Kontak"],
    areas: [
      "Hukum Bisnis dan Perusahaan",
      "Hukum Keluarga dan Perencanaan Waris",
      "Hukum Teknologi Informasi dan Siber",
      "Litigasi dan Penyelesaian Sengketa",
      "Hukum Kekayaan Intelektual",
    ],
    reasons: [
      [
        "Responsif & Mudah Dihubungi",
        "Hubungi kami saat waktu menjadi penentu.",
      ],
      [
        "Strategis & Praktis secara Komersial",
        "Saran yang sesuai dengan tujuan dan kondisi Anda.",
      ],
      [
        "Rahasia & Profesional",
        "Penanganan yang menjaga kerahasiaan persoalan sensitif.",
      ],
      [
        "Komunikasi yang Jelas",
        "Bahasa yang mudah dipahami dan langkah yang praktis.",
      ],
      [
        "Wawasan Hukum Berbasis Teknologi",
        "Panduan yang mengikuti perkembangan digital.",
      ],
    ],
  },
};

const links = [
  "#home",
  "#practice-areas",
  "#our-approach",
  "#partners",
  "#contact",
];
const areaIcons: IconName[] = [
  "business",
  "family",
  "technology",
  "scales",
  "bulb",
];
const partners = [
  {
    name: "Amelia Dian Rahmadini, S.H.",
    role: "Managing Partner",
    image: "/img/assets/amelia.png",
  },
  {
    name: "Annisa Aulia Natapraja, S.H.",
    role: "Co-Managing Partner",
    image: "/img/assets/anisa.png",
  },
];
const profileUrl = "/documents/harahap-natapraja-company-profile.pdf";

function Brand() {
  return (
    <Image
      src="/img/assets/brand-lockup.png"
      alt="Harahap & Natapraja Law Firm"
      width={290}
      height={20}
      className={styles.logo}
    />
  );
}

function Address() {
  return (
    <address className={styles.address}>
      AD Premier, 5th Floor, Suite 6,
      <br />
      Jalan TB. Simatupang No. 5,
      <br />
      Jakarta Selatan 12550
    </address>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<"en" | "id">("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const text = copy[language];

  useEffect(() => {
    const cancelScroll = () => {
      if (scrollFrame.current !== null) {
        cancelAnimationFrame(scrollFrame.current);
        scrollFrame.current = null;
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) cancelScroll();
    };

    window.addEventListener("wheel", cancelScroll, { passive: true });
    window.addEventListener("touchstart", cancelScroll, { passive: true });
    window.addEventListener("keydown", handleKey);
    return () => {
      cancelScroll();
      window.removeEventListener("wheel", cancelScroll);
      window.removeEventListener("touchstart", cancelScroll);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = event.currentTarget.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    setMenuOpen(false);
    if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);

    const start = window.scrollY;
    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const destination = Math.max(0, start + target.getBoundingClientRect().top - offset);
    const finish = () => {
      scrollFrame.current = null;
      window.history.replaceState(null, "", hash);
      target.focus({ preventScroll: true });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: destination, behavior: "instant" });
      finish();
      return;
    }

    const started = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - started) / 1100, 1);
      const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      window.scrollTo({ top: start + (destination - start) * eased, behavior: "instant" });
      if (progress < 1) scrollFrame.current = requestAnimationFrame(animate);
      else finish();
    };
    scrollFrame.current = requestAnimationFrame(animate);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className={styles.home} lang={language} id="home" tabIndex={-1}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4"
      >
        {language === "en" ? "Skip to content" : "Langsung ke konten"}
      </a>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a href="#home" aria-label="Harahap & Natapraja — Home">
            <Brand />
          </a>
          <div className={styles.headerActions}>
            <div className={styles.languages} aria-label="Language">
              <button
                type="button"
                aria-pressed={language === "id"}
                onClick={() => setLanguage("id")}
              >
                ID
              </button>
              <span aria-hidden="true" />
              <button
                type="button"
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
            </div>
            <a
              href="#contact"
              className={`${styles.button} ${styles.outline} ${styles.headerConsult}`}
            >
              {text.consult}
              <Icon name="arrow" />
            </a>
            <button
              type="button"
              className={styles.menuButton}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className={styles.hamburger} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" aria-hidden="true">
                <path d="M3 12h18" />
                <path d="M3 12h18" />
                <path d="M3 12h18" />
              </svg>
            </button>
          </div>
        </div>
          <nav
            id="main-navigation"
            className={styles.menu}
            data-open={menuOpen}
            inert={!menuOpen}
            aria-hidden={!menuOpen}
            aria-label="Main navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") setMenuOpen(false);
            }}
          >
            {text.nav.map((label, index) => (
              <a
                href={links[index]}
                key={links[index]}
                onClick={scrollToSection}
              >
                {label}
              </a>
            ))}
          </nav>
      </header>

      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <Image
            src="/img/assets/courthouse.jpeg"
            alt=""
            fill
            preload
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={`${styles.container} ${styles.heroContent}`}>
            <p className={styles.eyebrow}>Jakarta, Indonesia</p>
            <h1 id="hero-title">
              HARAHAP <span>&amp;</span>
              <br />
              NATAPRAJA
            </h1>
            <p className={styles.lawFirm}>LAW FIRM</p>
            <p className={styles.heroDescription}>{text.tagline}</p>
            <div className={styles.heroButtons}>
              <a
                href="#contact"
                className={`${styles.button} ${styles.goldButton}`}
              >
                {text.consult}
                <Icon name="arrow" />
              </a>
              <a
                href={profileUrl}
                download
                className={`${styles.button} ${styles.outline}`}
              >
                <Icon name="download" />
                {text.download}
              </a>
            </div>
          </div>
          <a
            href="#practice-areas"
            onClick={scrollToSection}
            aria-label={text.practice}
            className={`${styles.button} ${styles.outline} ${styles.scrollDown}`}
          >
            <span className="block rotate-90">
              <Icon name="arrow" />
            </span>
          </a>
        </section>

        <section
          id="practice-areas"
          tabIndex={-1}
          className={styles.practice}
          aria-labelledby="practice-title"
        >
          <div className={styles.container}>
            <div className={styles.centerHeading}>
              <p className={styles.eyebrow}>{text.services}</p>
              <h2 className={styles.sectionTitle} id="practice-title">
                {text.practice}
              </h2>
            </div>
            <div className={styles.practiceGrid}>
              {text.areas.map((area, index) => (
                <article className={styles.practiceCard} key={areaIcons[index]}>
                  <Icon name={areaIcons[index]} />
                  <h3>{area}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.profile} aria-labelledby="profile-title">
          <div className={`${styles.container} ${styles.profileInner}`}>
            <div className={styles.documentIcon}>
              <Icon name="document" />
            </div>
            <div className={styles.profileCopy}>
              <p className={styles.eyebrow}>{text.firm}</p>
              <h2 id="profile-title" className={styles.sectionTitle}>
                {text.profile}
              </h2>
              <p>{text.profileDescription}</p>
            </div>
            <a
              href={profileUrl}
              download
              className={`${styles.button} ${styles.outline}`}
            >
              <Icon name="download" />
              {text.pdf}
            </a>
          </div>
        </section>

        <section
          id="our-approach"
          tabIndex={-1}
          className={styles.approach}
          aria-labelledby="approach-title"
        >
          <div className={styles.container}>
            <p className={styles.eyebrow}>{text.approach}</p>
            <h2 id="approach-title" className={styles.sectionTitle}>
              {text.trust}
            </h2>
            <ol className={styles.reasons}>
              {text.reasons.map(([title, description], index) => (
                <li className={styles.reason} key={index}>
                  <span className={styles.reasonNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="partners"
          tabIndex={-1}
          className={styles.partners}
          aria-labelledby="partners-title"
        >
          <div className={styles.container}>
            <div className={styles.centerHeading}>
              <p className={styles.eyebrow}>{text.people}</p>
              <h2 id="partners-title" className={styles.sectionTitle}>
                {text.partners}
              </h2>
            </div>
            <div className={styles.partnerGrid}>
              {partners.map((partner) => (
                <article className={styles.partner} key={partner.name}>
                  <div className={styles.portrait}>
                    {/* Add the local portrait path to partner.image when the photos are ready. */}
                    {/* eslint-disable-next-line @next/next/no-img-element -- Intentionally keep an empty image tag for the requested portrait slot. */}
                    <img
                      src={partner.image}
                      alt={partner.image ? partner.name : ""}
                      width={380}
                      height={460}
                      style={{
                        visibility: partner.image ? "visible" : "hidden",
                      }}
                    />
                  </div>
                  <h3>{partner.name}</h3>
                  <p>{partner.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          tabIndex={-1}
          className={styles.contact}
          aria-labelledby="contact-title"
        >
          <div className={styles.container}>
            <p className={styles.eyebrow}>{text.touch}</p>
            <h2 id="contact-title" className={styles.sectionTitle}>
              {text.contact}
            </h2>
            <p className={styles.contactIntro}>{text.contactIntro}</p>
            <div className={styles.office}>
              <div className={styles.officeDetails}>
                <Icon name="pin" />
                <div>
                  <h3>{text.office}</h3>
                  <Address />
                </div>
              </div>
              <div className={styles.contactButtons}>
                <a
                  href="https://wa.me/628133600061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.button} ${styles.outline}`}
                >
                  <Icon name="whatsapp" />
                  {text.whatsapp}
                </a>
                <a
                  href="mailto:hn@handlawfirm.com"
                  className={`${styles.button} ${styles.outline}`}
                >
                  <Icon name="mail" />
                  {text.email}
                </a>
              </div>
            </div>
            <form
              className={styles.inquiry}
              onSubmit={handleSubmit}
              aria-labelledby="inquiry-title"
              aria-describedby="inquiry-note"
            >
              <h3 id="inquiry-title">{text.inquiry}</h3>
              <p id="inquiry-note" className={styles.formNote}>
                {text.note}
              </p>
              <div className={styles.formGrid}>
                <label className={styles.field} htmlFor="full-name">
                  {text.name}
                  <input
                    id="full-name"
                    name="fullName"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className={styles.field} htmlFor="phone-number">
                  {text.phone}
                  <input
                    id="phone-number"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                  />
                </label>
                <label
                  className={`${styles.field} ${styles.fullWidth}`}
                  htmlFor="email-address"
                >
                  {text.emailAddress}
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
                <label
                  className={`${styles.field} ${styles.fullWidth}`}
                  htmlFor="legal-matter"
                >
                  {text.matter}
                  <textarea id="legal-matter" name="matter" rows={4} required />
                </label>
              </div>
              <button
                className={`${styles.button} ${styles.submit}`}
                type="submit"
              >
                {text.submit}
                <Icon name="arrow" />
              </button>
              {submitted && (
                <p className={styles.formStatus} role="status">
                  {text.status}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <a href="#home" aria-label="Harahap & Natapraja — Home">
              <Brand />
            </a>
            <Address />
          </div>
          <nav className={styles.footerNav} aria-label="Footer navigation">
            {text.nav.map((label, index) => (
              <a key={links[index]} href={links[index]}>
                {label}
              </a>
            ))}
          </nav>
          <p className={styles.copyright}>
            Copyright © {new Date().getFullYear()} Harahap &amp; Natapraja Law
            Firm. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
