import { practiceInfo } from "./utils/config";

// Web app manifest: name and icons used when the site is saved to a phone's home screen.
export default function manifest() {
  return {
    name: practiceInfo.name,
    short_name: "Phoenix Dental",
    description: "Gentle dental care for children and adults in Chitlapakkam, Chennai.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ec4899",
    // Android needs a 192 px icon and a "maskable" one (logo inside the central safe zone) to show the logo
    // on the home screen. Keep name and icons stable: Chrome asks installed users to confirm any change.
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
