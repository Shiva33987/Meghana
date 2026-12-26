import React from "react";
import { motion } from "framer-motion";
import "./center.css";

const slideUpProps = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

const ArrowIcon = ({ size = 11, strokeWidth = 2.4 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const SPECIALTIES = {
  tall: {
    id: "heart-vascular",
    badge: "01",
    title: "Heart & Vascular",
    description:
      "Advanced cardiac care with innovation and expertise at every heartbeat.",
    cta: "Explore Specialty",
    image: "/center/images/heart-vascular.jpg",
    alt: "3D anatomical illustration of a human heart and vascular system",
    href: "#heart-vascular",
  },
  stack: [
    {
      id: "brain-nervous",
      badge: "02",
      title: "Brain & Nervous System",
      description: "Expert care for complex neurological conditions.",
      image: "/center/images/brain-nervous.jpg",
      alt: "3D anatomical illustration of a human brain",
      href: "#brain-nervous",
    },
    {
      id: "bones-movement",
      badge: "03",
      title: "Bones & Movement",
      description: "Restoring mobility through advanced ortho care.",
      image: "/center/images/bones-movement.jpg",
      alt: "3D anatomical illustration of a human knee joint",
      href: "#bones-movement",
    },
  ],
  middle: [
    {
      id: "digestive-health",
      badge: "04",
      title: "Digestive Health",
      description: "Expert care for digestive, liver & pancreatic conditions.",
      cta: "Explore",
      image: "/center/images/digestive-health.jpg",
      alt: "3D anatomical illustration of the human digestive system",
      href: "#digestive-health",
    },
    {
      id: "respiratory-care",
      badge: "05",
      title: "Respiratory Care",
      description: "Comprehensive care for breathing disorders & sleep.",
      cta: "Explore",
      image: "/center/images/respiratory-care.jpg",
      alt: "3D anatomical illustration of human lungs",
      href: "#respiratory-care",
    },
    {
      id: "gynecology-womens",
      badge: "06",
      title: "Gynecology & Women's Health",
      description: "Compassionate care for every stage of womanhood.",
      cta: "Explore Specialty",
      image: "/center/images/women-health-portrait.jpg",
      alt: "3D anatomical illustration of the female reproductive system",
      href: "#gynecology-womens",
    },
  ],
  bottom: [
    {
      id: "dermatology",
      badge: "07",
      title: "Dermatology",
      description:
        "Medical, surgical and cosmetic solutions for healthy, radiant skin.",
      cta: "Explore",
      image: "/center/images/dermatology.jpg",
      alt: "3D anatomical cross-section of human skin",
      href: "#dermatology",
    },
    {
      id: "ent-care",
      badge: "08",
      title: "ENT Care",
      description: "Advanced treatment for ear, nose, throat & hearing.",
      cta: "Explore",
      image: "/center/images/ent-care.jpg",
      alt: "3D anatomical cross-section of the human ear",
      href: "#ent-care",
    },
  ],
};

/**
 * Centers of Excellence ("Center") Section Component
 * @param {Object} props
 * @param {string} [props.imageBasePath="/center/images"] - Base URL path for 3D images
 * @param {(specialty: Object) => void} [props.onSelectSpecialty] - Optional click handler
 * @param {() => void} [props.onExploreAll] - Optional handler for "Explore All Specialties"
 */
export default function Center({
  imageBasePath = "./images",
  onSelectSpecialty,
  onExploreAll,
}) {
  const resolveImg = (filename) =>
    `${imageBasePath.replace(/\/$/, "")}/${filename.split("/").pop()}`;

  const handleCardClick = (item, e) => {
    if (onSelectSpecialty) {
      e.preventDefault();
      onSelectSpecialty(item);
    }
  };

  return (
    <section
      className="center-section"
      id="centers-of-excellence"
      aria-labelledby="center-heading"
    >
      <div className="center-container">
        <div className="center-top-grid">
          <motion.div className="center-intro" {...slideUpProps(0)}>
            <div className="center-eyebrow">
              <span className="center-eyebrow-line" aria-hidden="true" />
              <span className="center-eyebrow-text">Centers of Excellence</span>
            </div>

            <h2 className="center-heading" id="center-heading">
              <span className="center-heading-green">Expertise</span>
              <span className="center-heading-blue">
                Across Every
                <br />
                Stage of Care
              </span>
            </h2>

            <p className="center-subtitle">
              Our specialists combine advanced technology, deep expertise and
              compassionate care to deliver the best outcomes for you and your
              loved ones.
            </p>

            <a
              href="#all-specialties"
              className="center-cta-btn"
              onClick={(e) => {
                if (onExploreAll) {
                  e.preventDefault();
                  onExploreAll();
                }
              }}
            >
              <span>Explore All Specialties</span>
              <span className="center-cta-icon" aria-hidden="true">
                <ArrowIcon size={14} strokeWidth={2.2} />
              </span>
            </a>
          </motion.div>

          <motion.article
            {...slideUpProps(0.08)}
            className="center-card center-card--tall"
            data-specialty={SPECIALTIES.tall.id}
            onClick={(e) => handleCardClick(SPECIALTIES.tall, e)}
          >
            <div className="center-card-content">
              <span className="center-badge">{SPECIALTIES.tall.badge}</span>
              <div className="center-card-bottom">
                <h3 className="center-card-title">{SPECIALTIES.tall.title}</h3>
                <p className="center-card-desc">
                  {SPECIALTIES.tall.description}
                </p>
                <a
                  href={SPECIALTIES.tall.href}
                  className="center-card-link"
                  onClick={(e) => handleCardClick(SPECIALTIES.tall, e)}
                >
                  <span>{SPECIALTIES.tall.cta}</span>
                  <span className="center-link-icon" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
            <div className="center-card-media center-card-media--tall">
              <img
                src={resolveImg(SPECIALTIES.tall.image)}
                alt={SPECIALTIES.tall.alt}
                className="center-card-img"
                loading="lazy"
              />
            </div>
          </motion.article>

          <div className="center-stack">
            {SPECIALTIES.stack.map((item, idx) => (
              <motion.article
                key={item.id}
                {...slideUpProps(0.14 + idx * 0.08)}
                className="center-card center-card--compact"
                data-specialty={item.id}
                onClick={(e) => handleCardClick(item, e)}
              >
                <div className="center-card-content">
                  <span className="center-badge">{item.badge}</span>
                  <div className="center-card-text">
                    <h3 className="center-card-title">{item.title}</h3>
                    <p className="center-card-desc">{item.description}</p>
                  </div>
                </div>
                <div className="center-card-media center-card-media--compact">
                  <img
                    src={resolveImg(item.image)}
                    alt={item.alt}
                    className="center-card-img"
                    loading="lazy"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="center-mid-grid">
          {SPECIALTIES.middle.map((item, idx) => (
            <motion.article
              key={item.id}
              {...slideUpProps(0.1 + idx * 0.08)}
              className="center-card center-card--medium"
              data-specialty={item.id}
              onClick={(e) => handleCardClick(item, e)}
            >
              <div className="center-card-content">
                <span className="center-badge">{item.badge}</span>
                <div className="center-card-text">
                  <h3 className="center-card-title">{item.title}</h3>
                  <p className="center-card-desc">{item.description}</p>
                </div>
                <a
                  href={item.href}
                  className="center-card-link"
                  onClick={(e) => handleCardClick(item, e)}
                >
                  <span>{item.cta}</span>
                  <span className="center-link-icon" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
              <div className="center-card-media center-card-media--medium">
                <img
                  src={resolveImg(item.image)}
                  alt={item.alt}
                  className="center-card-img"
                  loading="lazy"
                />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="center-bottom-grid">
          {SPECIALTIES.bottom.map((item, idx) => (
            <motion.article
              key={item.id}
              {...slideUpProps(0.1 + idx * 0.1)}
              className="center-card center-card--wide"
              data-specialty={item.id}
              onClick={(e) => handleCardClick(item, e)}
            >
              <div className="center-card-content">
                <span className="center-badge">{item.badge}</span>
                <div className="center-card-text">
                  <h3 className="center-card-title">{item.title}</h3>
                  <p className="center-card-desc">{item.description}</p>
                </div>
                <a
                  href={item.href}
                  className="center-card-link"
                  onClick={(e) => handleCardClick(item, e)}
                >
                  <span>{item.cta}</span>
                  <span className="center-link-icon" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
              <div className="center-card-media center-card-media--wide">
                <img
                  src={resolveImg(item.image)}
                  alt={item.alt}
                  className="center-card-img"
                  loading="lazy"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

