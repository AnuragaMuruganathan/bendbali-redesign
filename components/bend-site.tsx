"use client";

import { ResponsiveImage } from "./responsive-image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  AtSign,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  appointmentUrl,
  bookingUrl,
  classesUrl,
  groupClasses,
  navLinks,
  sessions,
  siteUrl,
} from "@/lib/content";
import { PricingSection } from "./pricing-section";
import { Reveal } from "./reveal";
import { SiteHeader } from "./site-header";

const ease = [0.23, 1, 0.32, 1] as const;
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=Bend+Stretch+Studio+Jalan+Sempol+Pererenan+Bali";

export default function BendSite({
  initialPackageType = "regular",
}: {
  initialPackageType?: "regular" | "specialist";
}) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageTransform = useTransform(
    scrollYProgress,
    [0, 1],
    ["translateY(0px)", "translateY(110px)"],
  );
  const heroCopyTransform = useTransform(
    scrollYProgress,
    [0, 1],
    ["translateY(0px)", "translateY(-36px)"],
  );
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <section ref={heroRef} id="home" className="hero anchor" aria-labelledby="hero-title">
          <motion.div
            className="hero-copy"
            style={reduceMotion ? undefined : { transform: heroCopyTransform, opacity: heroCopyOpacity }}
          >
            <div className="hero-main">
              <motion.h1
                id="hero-title"
                initial={false}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                transition={{ duration: 0.85, ease }}
              >
                Less tension.
                <span>More living.</span>
              </motion.h1>
              <motion.p
                className="hero-description"
                initial={false}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                transition={{ duration: 0.7, delay: 0.16, ease }}
              >
                1:1 assisted stretching in Pererenan, Bali. Just breathe — we’ll do the work.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={false}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                transition={{ duration: 0.7, delay: 0.26, ease }}
              >
                <a className="button button-dark" href={bookingUrl}>
                  Book a session <ArrowUpRight aria-hidden="true" size={18} />
                </a>
                <a className="text-link" href="#assisted">
                  Explore the studio <ArrowRight aria-hidden="true" size={17} />
                </a>
              </motion.div>
            </div>

            <motion.div
              className="hero-facts"
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <span>1:1 guided</span>
              <span>All levels</span>
              <span>Pererenan</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-media"
            initial={false}
            animate={{ opacity: 1, transform: "scale(1)" }}
            transition={{ duration: 1.15, ease }}
          >
            <motion.div
              className="hero-media-parallax"
              style={reduceMotion ? undefined : { transform: heroImageTransform }}
            >
              <ResponsiveImage
                src="/images/hero.jpg"
                alt="A guided stretching session at Bend Bali"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 54vw"
              />
            </motion.div>
          </motion.div>
        </section>

        <section id="assisted" className="section anchor" aria-labelledby="assisted-title">
          <div className="shell">
            <Reveal className="section-heading">
              <h2 id="assisted-title">
                One-on-one.
                <br />
                All about <em>you.</em>
              </h2>
              <div className="section-intro">
                <p>
                  Fully guided, hands-on sessions built around your body. Release tight muscles,
                  improve mobility and move with less tension.
                </p>
                <a className="text-link" href={appointmentUrl} rel="noreferrer">
                  View all sessions <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </div>
            </Reveal>

            <div className="session-grid">
              {sessions.map((session, index) => (
                <Reveal className="session-item" delay={index * 0.08} key={session.title}>
                  <a className="session-card" href={appointmentUrl} rel="noreferrer">
                    <div className="session-image">
                      <ResponsiveImage
                        src={session.image}
                        alt={session.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        style={{ objectPosition: session.position }}
                      />
                    </div>
                    <div className="session-meta">
                      <div>
                        <h3>{session.title}</h3>
                        <p>{session.copy}</p>
                      </div>
                      <ArrowUpRight className="card-arrow" aria-hidden="true" size={20} />
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="why-section anchor" aria-labelledby="why-title">
          <div className="why-media">
            <ResponsiveImage
              src="/images/studio.jpg"
              alt="A Bend specialist guiding a one-on-one stretch"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="why-copy">
            <Reveal className="why-content">
              <h2 id="why-title">
                Purpose in
                <br />
                <em>every stretch.</em>
              </h2>
              <p>
                A personalised, expert-led stretch takes you further than stretching alone. You relax.
                We guide the work.
              </p>
              <ul className="why-list">
                <li>Deeper, more effective release</li>
                <li>Better mobility and flexibility</li>
                <li>Less stiffness, ready for your day</li>
              </ul>
              <a className="button button-light" href={appointmentUrl} rel="noreferrer">
                Book an appointment <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="classes" className="classes-section anchor" aria-labelledby="classes-title">
          <div className="shell">
            <Reveal className="section-heading">
              <h2 id="classes-title">
                Find your flow.
                <br />
                <em>Together.</em>
              </h2>
              <div className="section-intro">
                <p>
                  Yoga and mobility sessions for every level. Build strength, deepen your stretch and
                  find your rhythm in a supportive group.
                </p>
                <a className="text-link" href={bookingUrl} rel="noreferrer">
                  Book a class <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </div>
            </Reveal>

            <div className="class-grid">
              {groupClasses.map((groupClass, index) => (
                <Reveal className="class-item" delay={index * 0.1} key={groupClass.title}>
                  <a className="class-card" href={classesUrl} rel="noreferrer">
                    <div className="class-image">
                      <ResponsiveImage
                        src={groupClass.image}
                        alt={groupClass.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 24vw"
                        style={{ objectPosition: groupClass.position }}
                      />
                    </div>
                    <div className="class-content">
                      <div>
                        <h3>{groupClass.title}</h3>
                        <p>{groupClass.copy}</p>
                      </div>
                      <div className="class-meta">
                        <span>{groupClass.meta}</span>
                        <ArrowUpRight aria-hidden="true" size={20} />
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <PricingSection initialPackageType={initialPackageType} />

        <div className="booking-frame">
        <section id="timetable" className="timetable-section anchor" aria-labelledby="timetable-title">
          <div className="shell timetable-grid">
            <Reveal>
              <h2 id="timetable-title">
                Make time
                <br />
                for <em>your body.</em>
              </h2>
            </Reveal>
            <Reveal className="timetable-content" delay={0.08}>
              <p>Live availability for group classes and one-on-one appointments.</p>
              <div className="schedule-links">
                <a href={appointmentUrl} rel="noreferrer">
                  <div>
                    <strong>1:1 assisted stretching</strong>
                    <span>Choose your appointment</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" size={21} />
                </a>
                <a href={bookingUrl} rel="noreferrer">
                  <div>
                    <strong>Morning Yoga Flow</strong>
                    <span>See live class times</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" size={21} />
                </a>
                <a href={bookingUrl} rel="noreferrer">
                  <div>
                    <strong>Mobility Stretch</strong>
                    <span>See live class times</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" size={21} />
                </a>
              </div>
              <a className="button button-light" href={bookingUrl} rel="noreferrer">
                Open live timetable <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="visit" className="visit-section anchor" aria-labelledby="visit-title">
          <div className="shell">
            <Reveal className="visit-top">
              <h2 id="visit-title">
                Meet us in
                <br />
                <em>Pererenan.</em>
              </h2>
              <div className="section-intro">
                <p>A calm space to release, reset and leave feeling lighter.</p>
                <a
                  className="button button-outline"
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <MapPin aria-hidden="true" size={17} />
                </a>
              </div>
            </Reveal>

            <Reveal className="visit-details">
              <div className="address-block">
                <MapPin aria-hidden="true" size={23} strokeWidth={1.5} />
                <address>
                  Bend Stretch Studio
                  <br />
                  Jalan Sempol, Pererenan
                  <br />
                  Kecamatan Mengwi, Badung
                  <br />
                  Bali 80231, Indonesia
                </address>
              </div>
              <div className="contact-links">
                <a href="mailto:info@bendbali.com">
                  <span>
                    <Mail aria-hidden="true" size={18} /> Email
                  </span>
                  info@bendbali.com
                </a>
                <a href="tel:+6282135732415">
                  <span>
                    <Phone aria-hidden="true" size={18} /> Call
                  </span>
                  +62 821 3573 2415
                </a>
              </div>
              <div className="contact-links">
                <a href="https://wa.me/6282135732415" target="_blank" rel="noreferrer">
                  WhatsApp <ArrowUpRight aria-hidden="true" size={18} />
                </a>
                <a
                  href="https://www.instagram.com/stretchstudio.bali/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    <AtSign aria-hidden="true" size={18} /> Instagram
                  </span>
                  @stretchstudio.bali
                </a>
              </div>
            </Reveal>
          </div>
        </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#home" aria-label="Back to Bend Bali home">
                <ResponsiveImage
                  src="/images/bend-logo.jpg"
                  alt="Bend Stretch Studio"
                  sizes="100px"
                />
              </a>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              {navLinks.slice(1).map((link) => (
                <a href={`#${link.id}`} key={link.id}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="footer-nav footer-utility">
              <a href={`${siteUrl}/login`} rel="noreferrer">
                Login / Sign up
              </a>
              <a href={`${siteUrl}/contact-us`} rel="noreferrer">
                Contact us
              </a>
              <a href={`${siteUrl}/faqs`} rel="noreferrer">
                FAQ
              </a>
              <a href={`${siteUrl}/membership`} rel="noreferrer">
                Memberships
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Bend Bali. All rights reserved.</p>
            <p>Indonesia (GMT +08:00)</p>
            <a href="#home">
              Back to top <ArrowUp aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
