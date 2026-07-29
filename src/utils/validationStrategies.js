// Strategy Design Pattern: each platform defines its own validation strategy.
// Adding a new platform only means adding a new entry here — no conditional
// branching needs to change anywhere else in the app (open/closed principle).

export const PLATFORM_LIMITS = {
  twitter: 280,
  linkedin: 3000,
  instagram: 2200, // caption + hashtags combined
};

// Each strategy returns { valid: boolean, message: string }
const strategies = {
  twitter: (text) => {
    const limit = PLATFORM_LIMITS.twitter;
    if (text.trim().length === 0) {
      return { valid: false, message: "Post content cannot be empty." };
    }
    if (text.length > limit) {
      return {
        valid: false,
        message: `Exceeds Twitter limit by ${text.length - limit} characters.`,
      };
    }
    return { valid: true, message: "" };
  },

  linkedin: (text) => {
    const limit = PLATFORM_LIMITS.linkedin;
    if (text.trim().length === 0) {
      return { valid: false, message: "Post content cannot be empty." };
    }
    if (text.length > limit) {
      return {
        valid: false,
        message: `Exceeds LinkedIn limit by ${text.length - limit} characters.`,
      };
    }
    return { valid: true, message: "" };
  },

  instagram: (text) => {
    const limit = PLATFORM_LIMITS.instagram;
    if (text.trim().length === 0) {
      return { valid: false, message: "Caption cannot be empty." };
    }
    if (text.length > limit) {
      return {
        valid: false,
        message: `Exceeds Instagram caption limit by ${text.length - limit} characters.`,
      };
    }
    const hashtagCount = (text.match(/#[\w]+/g) || []).length;
    if (hashtagCount > 30) {
      return {
        valid: false,
        message: "Instagram allows a maximum of 30 hashtags.",
      };
    }
    return { valid: true, message: "" };
  },
};

/**
 * Runtime strategy selection — picks the correct validation
 * function based on the currently selected platform.
 */
export function validateContent(platform, text) {
  const strategy = strategies[platform];
  if (!strategy) {
    return { valid: false, message: "Unknown platform selected." };
  }
  return strategy(text);
}

export function getCharLimit(platform) {
  return PLATFORM_LIMITS[platform] ?? 0;
}
