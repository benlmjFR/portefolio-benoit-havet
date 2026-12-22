"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./Cards.module.scss";
import classNames from "classnames/bind";
import { Cursor } from "../Cursor/Cursor";
import { useScroll, useTransform, motion, useInView } from "framer-motion";
import { Orientation, useOrientation } from "../../hooks/useOrientation";
import { useAboveTablet } from "../../hooks/useMediaQuery";
import { useTranslations } from "next-intl";

type CardType = {
  showDisclaimer?: boolean;
  imageUrlPortrait?: string;
  imageUrlLandscape?: string;
  videoMedia?: string;
  hasRadiusBorder?: boolean;
  hoverText?: string;
  hoverLink?: string;
  mediaWidth?: string;
  mediaheight?: string;
  marginTop?: string;
  marginBottom?: string;
  marginRight?: string;
  marginLeft?: string;
  slug: string;
  title?: string;
  description?: string;
  stack?: string[];
  link?: string;
};

export const payload = {
  cards: [
    {
      showDisclaimer: false,
      marginTop: "5vw",
      mediaWidth: "35vw",
      mediaheight: "48vh",
      imageUrlPortrait:
        "https://api.microlink.io/?url=https://www.saimeboulangerie.com&screenshot=true&meta=false&embed=screenshot.url",
      imageUrlLandscape:
        "https://api.microlink.io/?url=https://www.saimeboulangerie.com&screenshot=true&meta=false&embed=screenshot.url",
      marginRight: "10vw",
      slug: "Boulangerie Saime",
      title: "Boulangerie Saime",
      description:
        "Site vitrine responsive + CMS headless intégré (optionnel).",
      stack: ["Next.js", "Storyblok", "SCSS"],
      hoverLink: "https://www.saimeboulangerie.com",
    },
    {
      showDisclaimer: true,
      imageUrlPortrait:
        "https://api.microlink.io/?url=https://micra.nissan.fr&screenshot=true&meta=false&embed=screenshot.url",
      imageUrlLandscape:
        "https://api.microlink.io/?url=https://micra.nissan.fr&screenshot=true&meta=false&embed=screenshot.url",
      mediaWidth: "40vw",
      mediaheight: "50vh",
      slug: "Nissan Micra",
      title: "Nissan Micra",
      description:
        "Campagne digitale interactive pour le lancement du nouveau modèle.",
      stack: ["React", "TypeScript", "CSS Animations"],
      hoverLink: "https://micra.nissan.fr",
    },
    {
      showDisclaimer: false,
      marginTop: "15vw",
      imageUrlPortrait:
        "https://api.microlink.io/?url=https://technident2-0.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      imageUrlLandscape:
        "https://api.microlink.io/?url=https://technident2-0.vercel.app&screenshot=true&meta=false&embed=screenshot.url",
      mediaheight: "35vh",
      mediaWidth: "35vw",
      slug: "Technident",
      title: "Technident",
      description:
        "Site vitrine pour un prothésiste dentaire, production 100 % française.",
      stack: ["Next.js", "Storyblok", "SEO"],
      hoverLink: "https://technident2-0.vercel.app",
    },
    {
      showDisclaimer: true,
      marginTop: "10vw",
      mediaWidth: "35vw",
      mediaheight: "35vh",
      imageUrlPortrait:
        "https://api.microlink.io/?url=" +
        encodeURIComponent(
          "https://argile-coffee-git-main-bens-projects-cb9828d1.vercel.app/en/story?x-vercel-protection-bypass=AVbZGfFv99TT8UNYrMwQPOwM0GnEhYi2&x-vercel-set-bypass-cookie=true",
        ) +
        "&screenshot=true&meta=false&embed=screenshot.url",
      imageUrlLandscape:
        "https://api.microlink.io/?url=" +
        encodeURIComponent(
          "https://argile-coffee-git-main-bens-projects-cb9828d1.vercel.app/en/story?x-vercel-protection-bypass=AVbZGfFv99TT8UNYrMwQPOwM0GnEhYi2&x-vercel-set-bypass-cookie=true",
        ) +
        "&screenshot=true&meta=false&embed=screenshot.url",
      marginRight: "10vw",
      slug: "argile-coffee",
      title: "argile-coffee",
      description:
        "Plateforme e-commerce internationale pour centres commerciaux.",
      stack: ["React", "TypeScript", "Contentful"],
      hoverLink:
        "https://argile-coffee-git-main-bens-projects-cb9828d1.vercel.app/en/story?x-vercel-protection-bypass=AVbZGfFv99TT8UNYrMwQPOwM0GnEhYi2&x-vercel-set-bypass-cookie=true",
    },
    {
      showDisclaimer: false,
      marginTop: "10vw",
      mediaWidth: "35vw",
      mediaheight: "48vh",
      imageUrlPortrait:
        "https://api.microlink.io/?url=https://www.bleble.fr&screenshot=true&meta=false&embed=screenshot.url",
      imageUrlLandscape:
        "https://api.microlink.io/?url=https://www.bleble.fr&screenshot=true&meta=false&embed=screenshot.url",
      slug: "Bléblé Boulangerie",
      title: "Bléblé Boulangerie",
      description: "Site vitrine pour une boulangerie parisienne (Paris 13e), DA contemporaine conçue from scratch.",
      stack: ["Next.js", "Storyblok", "SCSS"],
      hoverLink: "https://www.bleble.fr",
    },
  ] as CardType[],
};

const cx = classNames.bind(styles);

const Cards = ({
  showDisclaimer,
  imageUrlPortrait,
  imageUrlLandscape,
  hasRadiusBorder = false,
  displayInLine = false,
  context = "default",
  mediaWidth,
  mediaheight,
  marginTop,
  marginBottom,
  marginRight,
  marginLeft,
  hoverLink,
  slug,
  title,
  description,
  stack,
}: {
  showDisclaimer: boolean;
  imageUrlPortrait?: string;
  imageUrlLandscape?: string;
  videoMedia?: string;
  hasRadiusBorder?: boolean;
  displayInLine?: boolean;
  context?: "carousel" | "default";
  mediaWidth?: string;
  mediaheight?: string;
  marginTop?: string;
  marginBottom?: string;
  marginRight?: string;
  marginLeft?: string;
  slug: string;
  title?: string;
  description?: string;
  stack?: string[];
  hoverLink?: string;
}) => {
  const orientation = useOrientation();
  const isPortrait = orientation === Orientation.Portrait;
  const isLaptop = useAboveTablet();

  const imageUrl = isPortrait ? imageUrlPortrait : imageUrlLandscape;

  const isSquareFullWidth = !isLaptop && isPortrait;

  const cardStyle = {
    cursor: "none",
    width:
      !isSquareFullWidth && mediaWidth
        ? mediaWidth
        : isSquareFullWidth
          ? "100%"
          : context === "carousel"
            ? "50vw"
            : "100%",
    marginTop: (!isSquareFullWidth && marginTop) || undefined,
    marginBottom: (!isSquareFullWidth && marginBottom) || undefined,
    marginRight: (!isSquareFullWidth && marginRight) || undefined,
    marginLeft: (!isSquareFullWidth && marginLeft) || undefined,
    height: !isSquareFullWidth && mediaheight ? mediaheight : undefined,
    "--card-aspect": isSquareFullWidth ? "1 / 1" : "initial",
  } as React.CSSProperties & { [key: string]: string };

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const videoRef = useRef<HTMLVideoElement>(null);

  const isInView = useInView(containerRef, { amount: 0.8 });

  const t = useTranslations("Projects");
  const disclaimer = t("disclaimer");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.play();
    } else {
      video.pause();
    }
  }, [isInView]);

  const [zoomActive, setZoomActive] = useState(false);

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hoverLink) {
      window.open(hoverLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <motion.div
        onClick={handleCardClick}
        rel="noopener noreferrer"
        className={cx("card__media", {
          "card__media--hasBorderRadius": hasRadiusBorder,
        })}
        style={cardStyle}
        ref={containerRef}
        role="button"
        tabIndex={0}
        onMouseMove={(e) => {
          if (!isLaptop || !containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const padding = 5;
          const inside =
            e.clientX > rect.left - padding &&
            e.clientX < rect.right + padding &&
            e.clientY > rect.top - padding &&
            e.clientY < rect.bottom + padding;
          setCursorVisible(inside);
          setCursorPos({ x: e.clientX, y: e.clientY });

          if (inside) {
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const offsetX = Math.abs(e.clientX - centerX);
            const offsetY = Math.abs(e.clientY - centerY);
            const triggerPadding = 30;
            const insideZoom =
              offsetX < rect.width / 2 - triggerPadding &&
              offsetY < rect.height / 2 - triggerPadding;
            setZoomActive(insideZoom);
          } else {
            setZoomActive(false);
          }
        }}
        onMouseLeave={() => {
          if (!isLaptop) return;
          setCursorVisible(false);
          setZoomActive(false);
        }}
        animate={{ scale: zoomActive ? 0.9 : 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        <motion.img
          src={imageUrl}
          alt={title || slug}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: hasRadiusBorder ? "1rem" : "0",
            y,
          }}
          animate={{ scale: zoomActive ? 1.3 : 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </motion.div>

      {cursorVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            pointerEvents: "none",
            zIndex: 9999,
          }}
        >
          <Cursor position={cursorPos} />
        </motion.div>
      )}

      {slug && (
        <div
          className={cx("content", {
            "content--inline": displayInLine,
          })}
        >
          <h5>{title || slug}</h5>
          {description && (
            <p className={cx("content__description")}>{description}</p>
          )}
          {stack && stack.length > 0 && (
            <div className={cx("content__stack")}>
              {stack.map((tech, i) => (
                <span key={i} className={cx("content__badge")}>
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
      {showDisclaimer && disclaimer && (
        <div
          className={cx("content__disclaimer", {
            "content--inline": displayInLine,
          })}
        >
          {disclaimer}
        </div>
      )}
    </>
  );
};

export default Cards;
