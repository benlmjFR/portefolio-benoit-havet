"use client";

import classNames from "classnames/bind";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Check, ExternalLink, Mail, Phone } from "lucide-react";
import { PHONE } from "../../../lib/site";
import styles from "./ShowcaseOffer.module.scss";

const cx = classNames.bind(styles);

type Plan = {
  id: string;
  name: string;
  badge?: string;
  price: string;
  priceNote?: string;
  scope: string;
  example?: { label: string; href: string };
  features: string[];
};

type HostingOption = {
  name: string;
  price: string;
  text: string;
};

type Step = {
  title: string;
  text: string;
};

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: "easeOut" },
} as const;

// French-only offer for local shops & craftspeople (rendered on /fr).
export const ShowcaseOffer = () => {
  const t = useTranslations("ShowcaseOffer");
  const plans = t.raw("plans") as Plan[];
  const hostingOptions = t.raw("hosting.options") as HostingOption[];
  const steps = t.raw("steps") as Step[];

  return (
    <section className={cx("offer")} id="sites-vitrines" aria-labelledby="offer-title">
      <motion.div className={cx("offer__card")} {...fadeIn}>
        <header className={cx("offer__header")}>
          <p className={cx("offer__eyebrow")}>{t("eyebrow")}</p>
          <h2 id="offer-title" className={cx("offer__title")}>
            {t("title")}
          </h2>
          <p className={cx("offer__subtitle")}>{t("subtitle")}</p>
        </header>

        {/* Plans */}
        <ul className={cx("offer__plans")} aria-label={t("plansLabel")}>
          {plans.map((plan) => {
            const titleId = `offer-plan-${plan.id}`;
            const featured = Boolean(plan.badge);
            return (
              <li key={plan.id} className={cx("offer__plan-item")}>
                <article
                  className={cx("offer__plan", { "offer__plan--featured": featured })}
                  aria-labelledby={titleId}
                >
                  {plan.badge && <p className={cx("offer__badge")}>{plan.badge}</p>}
                  <h3 id={titleId} className={cx("offer__plan-name")}>
                    {plan.name}
                  </h3>
                  <p className={cx("offer__price")}>{plan.price}</p>
                  {plan.priceNote && <p className={cx("offer__price-note")}>{plan.priceNote}</p>}
                  <p className={cx("offer__scope")}>{plan.scope}</p>

                  {plan.example && (
                    <a
                      href={plan.example.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cx("offer__example")}
                    >
                      {plan.example.label}
                      <ExternalLink size={15} aria-hidden />
                      <span className={cx("sr-only")}>{t("newTab")}</span>
                    </a>
                  )}

                  <p className={cx("offer__included")}>{t("includedLabel")}</p>
                  <ul className={cx("offer__features")}>
                    {plan.features.map((feature) => (
                      <li key={feature} className={cx("offer__feature")}>
                        <Check size={18} aria-hidden className={cx("offer__check")} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>

        {/* Options & maintenance */}
        <div className={cx("offer__extras")}>
          <h3 className={cx("offer__section-title")}>{t("extrasTitle")}</h3>
          <div className={cx("offer__extras-grid")}>
            <div className={cx("offer__extra")}>
              <h4 className={cx("offer__extra-title")}>
                {t("clickCollect.title")}
                <span className={cx("offer__extra-price")}>{t("clickCollect.price")}</span>
              </h4>
              <p className={cx("offer__extra-text")}>{t("clickCollect.text")}</p>
            </div>

            <div className={cx("offer__extra")}>
              <h4 className={cx("offer__extra-title")}>{t("hosting.title")}</h4>
              <ul className={cx("offer__hosting")}>
                {hostingOptions.map((option) => (
                  <li key={option.name} className={cx("offer__hosting-item")}>
                    <p className={cx("offer__hosting-head")}>
                      <strong>{option.name}</strong>
                      <span className={cx("offer__extra-price")}>{option.price}</span>
                    </p>
                    <p className={cx("offer__extra-text")}>{option.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className={cx("offer__process")}>
          <h3 className={cx("offer__section-title")}>{t("stepsTitle")}</h3>
          <ol className={cx("offer__steps")}>
            {steps.map((step, i) => (
              <li key={step.title} className={cx("offer__step")}>
                <span className={cx("offer__step-number")} aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h4 className={cx("offer__step-title")}>{step.title}</h4>
                  <p className={cx("offer__step-text")}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className={cx("offer__actions")} role="group" aria-label={t("ctaLabel")}>
          <a href="#quick-contact" className={cx("offer__cta")}>
            <Mail size={18} aria-hidden />
            {t("cta")}
          </a>
          <a
            href={PHONE.href}
            className={cx("offer__cta", "offer__cta--outline")}
            aria-label={t("phoneLabel")}
          >
            <Phone size={18} aria-hidden />
            {PHONE.display}
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default ShowcaseOffer;
