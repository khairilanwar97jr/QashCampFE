import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import premiumTent from "../assets/about-premium-branded-tent.png";
import pickupAndGo from "../assets/about-pickup-and-go.png";
import easySetup from "../assets/about-easy-setup.png";
import noNeedToClean from "../assets/about-no-need-to-clean.png";
import campsite from "../assets/packageB1.jpg";

const rentalBenefits = [
  { image: premiumTent, label: "Premium Branded Tent", height: 231 },
  { image: pickupAndGo, label: "Pickup & Go", height: 143 },
  { image: easySetup, label: "Easy Setup", height: 212 },
  { image: noNeedToClean, label: "No Need to Clean", height: 172 },
];

export default function About({ bannerShade }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const benefitsRef = useRef(null);
  const canAnimate = !reduceMotion && typeof IntersectionObserver === "function";
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const isOpen = !canAnimate || isInView;
  const benefitsInView = useInView(benefitsRef, { amount: 0.25 });
  const showBenefits = !canAnimate || benefitsInView;

  return (
    <motion.section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate w-full overflow-hidden bg-neutral-900 px-6 pt-12 pb-24 sm:px-10 sm:pt-16 sm:pb-32 lg:px-16 lg:pt-24 lg:pb-36"
      style={{ fontFamily: '"KIT ROUNDED REGULAR", "KIT ROUNDED", ui-rounded, sans-serif' }}
      initial={false}
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: canAnimate ? (isOpen ? 1.2 : 0.45) : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [clip-path:inset(0)]">
        <img
          src={campsite}
          alt=""
          loading="lazy"
          decoding="async"
          className="fixed left-0 top-0 h-screen w-full max-w-none object-cover object-[center_65%] supports-[height:100lvh]:h-[100lvh] motion-reduce:absolute motion-reduce:!h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/60" />
        <div
          className="absolute inset-0 opacity-40 transition-colors duration-[1800ms] motion-reduce:transition-none"
          style={{ backgroundColor: bannerShade }}
        />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/75 to-transparent sm:h-24" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px -z-10 h-20 bg-[linear-gradient(to_bottom,transparent,#fdf6ee_92%)] sm:h-28" />
      <header>
        <motion.h2
          id="about-heading"
          className="origin-left text-3xl leading-tight text-white sm:text-5xl"
          style={{ fontFamily: '"KIT ROUNDED BLACK", "KIT ROUNDED", "Fredoka One", ui-rounded, sans-serif' }}
          initial={false}
          animate={{ scale: isOpen ? 1 : 0.72, opacity: isOpen ? 1 : 0 }}
          transition={canAnimate && isOpen
            ? { scale: { type: "spring", stiffness: 300, damping: 13 }, opacity: { duration: 0.2 } }
            : { duration: canAnimate ? 0.2 : 0 }}
        >
          About QashCamp
        </motion.h2>
      </header>

      <motion.div
        className="mt-6"
        initial={false}
        animate={{ y: isOpen ? 0 : 80, scale: isOpen ? 1 : 0.95 }}
        transition={{ duration: canAnimate ? (isOpen ? 1.2 : 0.45) : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="space-y-4 text-base leading-7 text-[#e8e4db]">
          <p className="font-semibold text-[#faf7f0]">
            QashCamp is a camping equipment rental brand based in Petaling Jaya, Malaysia, with a mission to make outdoor adventures easier, more accessible, and more enjoyable for everyone.
          </p>
          <p>
            We believe camping is about more than just spending time outdoors. It&apos;s about escaping everyday routines, reconnecting with nature, sharing laughter, and creating meaningful memories with your favourite people.
          </p>
          <p>
            That&apos;s why we provide quality, well-maintained camping tents and outdoor equipment through a simple, hassle-free rental experience. Whether you&apos;re a first-time camper or a seasoned adventurer, you can enjoy the outdoors without worrying about purchasing, cleaning, or storing camping equipment.
          </p>
          <p>
            At QashCamp, we embrace a youthful, playful, and adventurous spirit. We believe camping should be fun, welcoming, and accessible to everyone, regardless of experience.
          </p>
          <p>
            More than just renting camping equipment, we want to inspire people to explore, experience new adventures, and discover the joy of the outdoors.
          </p>
        </div>

        <p
          className="mt-8 text-xl leading-snug text-white sm:text-2xl"
          style={{ fontFamily: '"KIT ROUNDED BLACK", "KIT ROUNDED", "Fredoka One", ui-rounded, sans-serif' }}
        >
          We take care of the gear, so you can enjoy the adventure.
        </p>
        <p className="mt-2 text-sm font-semibold text-[#e8e4db] sm:text-base">Jom Escape Bersama QashCamp! ⛺🌿</p>

        <ul ref={canAnimate ? benefitsRef : undefined} className="mt-8 grid grid-cols-2 gap-3 bg-black/25 px-4 py-5 sm:grid-cols-4 sm:px-8">
          {rentalBenefits.map(({ image, label, height }, index) => (
            <motion.li
              key={label}
              className="grid h-24 place-items-center"
              initial={false}
              animate={{ x: showBenefits ? 0 : (index % 2 === 0 ? -80 : 80), opacity: showBenefits ? 1 : 0 }}
              transition={{
                duration: canAnimate && showBenefits ? 0.6 : 0,
                delay: canAnimate && showBenefits ? index * 0.1 : 0,
                ease: "easeOut",
              }}
            >
              <img
                src={image}
                alt={label}
                width={240}
                height={height}
                loading="lazy"
                decoding="async"
                className="h-auto max-h-24 w-auto max-w-[112px] object-contain"
              />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.section>
  );
}
