"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { packagesUrl, pricing, type PackageType } from "@/lib/content";
import { Reveal } from "./reveal";

export function PricingSection({ initialPackageType = "regular" }: { initialPackageType?: PackageType }) {
  const [packageType, setPackageType] = useState<PackageType>(initialPackageType);
  const reduceMotion = useReducedMotion();

  const selectPackage = (type: PackageType) => {
    setPackageType(type);
    const url = new URL(window.location.href);
    if (type === "specialist") url.searchParams.set("package", "specialist");
    else url.searchParams.delete("package");
    url.hash = "pricing";
    window.history.replaceState(null, "", url);
  };

  return (
    <section id="pricing" className="pricing-section anchor" aria-labelledby="pricing-title">
      <div className="shell">
        <Reveal className="section-heading pricing-heading">
          <h2 id="pricing-title">
            Choose your
            <br />
            way to <em>Bend.</em>
          </h2>
          <div className="section-intro">
            <p>Simple session packs. Expert guidance. More freedom to keep moving.</p>
            <div className="pricing-toggle" aria-label="Choose package type">
              <button
                type="button"
                className={packageType === "regular" ? "selected" : undefined}
                aria-pressed={packageType === "regular"}
                onClick={() => selectPackage("regular")}
              >
                Regular
              </button>
              <button
                type="button"
                className={packageType === "specialist" ? "selected" : undefined}
                aria-pressed={packageType === "specialist"}
                onClick={() => selectPackage("specialist")}
              >
                PNF Specialist
              </button>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="pricing-grid"
            key={packageType}
            aria-live="polite"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, transform: "translateY(-8px)" }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {pricing[packageType].map((item, index) => (
              <article className={index === 1 ? "price-card featured" : "price-card"} key={item.sessions}>
                <h3>{item.sessions}</h3>
                <p className="price">{item.price}</p>
                <p className="package-credits">{item.credits}</p>
                <div className="price-card-bottom">
                  <p>{item.validity}</p>
                  <a href={packagesUrl} aria-label={`Buy ${item.sessions}`}>
                    Buy package <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal className="pricing-footer">
          <p>One-time payment. Appointment credits included.</p>
          <a href={packagesUrl}>
            View all packages <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
