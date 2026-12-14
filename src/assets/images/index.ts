/**
 * Central registry for logo, favicon, videos, and section images.
 * Leave an image path empty ("") to display the built-in <ImagePlaceholder /> card.
 * Replace the sample files inside /public/ or update the paths below
 * anytime—the site updates automatically with zero component changes.
 */
export const assetImages = {
  logo: "/images/c4c-logo.png",
  favicon: "/c4cimagelogo.jpg",
  loadingLogo: "/images/c4c-logo.png",
  heroVideo: "/herosectionbg.mp4",
  heroCar: "/images/hero-car.jpg",
  aboutTeam: "/images/about-team.jpg",
  aboutWork: "/images/about-work.jpg",
  serviceAreaMap: "/images/service-area-map.jpg",
  vehicles: {
    fiveSeater: "/images/vehicle-sedan.jpg",
    sevenSeater: "/images/vehicle-suv.jpg",
    luxury: "/images/vehicle-luxury.jpg",
  },
  services: {
    basicWash: "/images/service-basic-wash.jpg",
    eliteWash: "/images/service-foam-wash.jpg",
    detailing: "/images/service-premium-detailing.jpg",
  },
  serviceVideos: {
    pressureWash1: "/presserwash-1.mp4",
    pressureWash2: "/presserwash-2.mp4",
    foamWash1: "/foam-1.mp4",
    foamWash2: "/foam-2.mp4",
    vacuum1: "/vaccum-1.mp4",
    vacuum2: "/vaccum-2.mp4",
  },
} as const;
