import { driveLinks } from "./drive-links";

export interface SocialLinks {
  instagram: string;
  github: string;
  telegram: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  mission: string;
  instagramHandle: string;
  githubHandle: string;
  socialLinks: SocialLinks;
  mainDriveUrl: string;
}

/**
 * Central brand and social link configuration.
 *
 * Leave any URL empty ("") to keep its icon hidden automatically.
 * To add Telegram later, paste its https://t.me/... URL below and push to GitHub.
 */
export const siteConfig: SiteConfig = {
  name: "MCA Notes Hub",
  tagline: "Learn Together. Grow Together.",
  mission: "Provide free educational resources to MCA students.",
  instagramHandle: "mastersid",
  githubHandle: "ogsiddharth/MCA-HUB",
  socialLinks: {
    instagram: "https://www.instagram.com/mastersid?jplx=N3N5YmM2cWNwc2s=",
    github: "https://github.com/ogsiddharth/MCA-HUB",
    telegram: "https://t.me/mcanoteshub",
  },
  mainDriveUrl: driveLinks.root,
};

export interface ActiveSocialLink {
  key: keyof SocialLinks;
  label: string;
  url: string;
  handle?: string;
}

/**
 * Returns only social links that have a non-empty URL configured.
 */
export function getActiveSocialLinks(): ActiveSocialLink[] {
  const items: ActiveSocialLink[] = [
    {
      key: "instagram",
      label: "Instagram",
      url: siteConfig.socialLinks.instagram.trim(),
      handle: siteConfig.instagramHandle,
    },
    {
      key: "github",
      label: "GitHub",
      url: siteConfig.socialLinks.github.trim(),
      handle: siteConfig.githubHandle,
    },
    {
      key: "telegram",
      label: "Telegram",
      url: siteConfig.socialLinks.telegram.trim(),
    },
  ];

  return items.filter((item) => item.url.length > 0);
}
