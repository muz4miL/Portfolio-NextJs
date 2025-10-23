// Motion configuration constants
export const motionConfig = {
  // Spring physics for interactive elements
  spring: {
    type: "spring",
    stiffness: 300,
    damping: 30,
    mass: 0.5,
  },

  // Gentle spring for larger elements
  gentleSpring: {
    type: "spring",
    stiffness: 150,
    damping: 25,
    mass: 1,
  },

  // Easing curves
  ease: {
    out: [0.4, 0, 0.2, 1],
    inOut: [0.4, 0, 0.2, 1],
    sharp: [0.4, 0, 0.6, 1],
  },

  // Durations (in seconds)
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.6,
    verySlow: 0.8,
  },
};

// Stagger animations for lists
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: motionConfig.spring,
  },
};

// Page transitions
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionConfig.duration.normal,
      ease: motionConfig.ease.out,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: motionConfig.duration.fast,
      ease: motionConfig.ease.inOut,
    },
  },
};

// Text reveal animations
export const textReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.1,
      duration: motionConfig.duration.normal,
      ease: motionConfig.ease.out,
    },
  }),
};

// Scale in animations
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: motionConfig.spring,
  },
};

// Fade in from sides
export const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: motionConfig.spring,
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: motionConfig.spring,
  },
};

// Hover animations
export const hoverScale = {
  scale: 1.05,
  transition: { duration: motionConfig.duration.fast },
};

export const hoverLift = {
  y: -5,
  transition: { duration: motionConfig.duration.fast },
};

// Tap animations
export const tapScale = {
  scale: 0.95,
  transition: { duration: motionConfig.duration.fast },
};
