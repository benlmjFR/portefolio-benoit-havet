"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Hero } from "../../sections/Hero/Hero";
import { Head } from "../../layouts/Head/Head";
import Skills from "../../sections/Skills/Skills";
import TechBanner from "../../TechBanner/TechBanner";
import CvOverlay from "../../CVOverlay/CvOverlay";
import { AnimatedThumbnails } from "../../AnimatedThumbnails/AnimatedThumbnails";
import { payload } from "../../Cards/Cards";
import Contacts from "../../Contacts/Contacts";
import { Availability } from "../../sections/Availability/Availability";
import { About } from "../../sections/About/About";
import { ShowcaseOffer } from "../../sections/ShowcaseOffer/ShowcaseOffer";
import { Footer } from "../../layouts/Footer/Footer";

const HomeTemplate = () => {
  const t = useTranslations("Cards");
  const locale = useLocale();

  const translatedCards = payload.cards.map((card, i) => ({
    ...card,
    description: t(`${i}.description`),
  }));

  return (
    <>
      <Head />
      <main>
        <Hero />
        {/* Offer for local shops & craftspeople: French audience only */}
        {locale === "fr" && <ShowcaseOffer />}
        <Availability />
        <About />
        <CvOverlay />
        <TechBanner />
        <Skills />
        <AnimatedThumbnails cards={translatedCards} />
        <Contacts />
      </main>
      <Footer />
    </>
  );
};

export default HomeTemplate;
