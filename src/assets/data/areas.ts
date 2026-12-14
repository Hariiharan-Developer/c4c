import { assetImages } from "@/assets/images";
import type { AreasData } from "@/types";

/**
 * Editable service areas list for Coimbatore, Tamil Nadu.
 * Toggle `active` to show/hide a locality, or add/remove rows anytime.
 */
export const areasData: AreasData = {
  eyebrow: "Coimbatore – Tamil Nadu",
  title: "Coimbatore – Service Areas",
  subtitle:
    "Our mobile doorstep teams operate daily across major residential layouts, gated communities, and business corridors in Coimbatore.",
  mapImage: assetImages.serviceAreaMap,
  mapImageAlt: "C4C – Care for Car Coimbatore doorstep service coverage map",
  mapImageLabel: "Coimbatore Doorstep Coverage Map",
  areas: [
    { id: "saibaba-colony", name: "Saibaba Colony", pincode: "641011", priority: "Existing", active: true },
    { id: "rs-puram", name: "R.S. Puram", pincode: "641002", priority: "Existing", active: true },
    { id: "ukkadam", name: "Ukkadam", pincode: "641008", priority: "Existing", active: true },
    { id: "ramanathapuram", name: "Ramanathapuram", pincode: "641045", priority: "Existing", active: true },
    { id: "nava-india", name: "Nava India", pincode: "641012 / 641004", priority: "Existing", active: true },
    { id: "peelamedu", name: "Peelamedu", pincode: "641004", priority: "Existing", active: true },
    { id: "chitra-kalapatti", name: "Chitra / Kalapatti", pincode: "641014 / 641048", priority: "Existing", active: true },
    { id: "saravanampatti", name: "Saravanampatti", pincode: "641035", priority: "Existing", active: true },
    { id: "thudiyalur", name: "Thudiyalur", pincode: "641034", priority: "Existing", active: true },
    { id: "ganapathy", name: "Ganapathy", pincode: "641006", priority: "Existing", active: true },
    { id: "kng-pudur", name: "KNG Pudur", pincode: "Verify exact locality", priority: "Existing", active: true },
    { id: "kavundampalayam", name: "Kavundampalayam", pincode: "641030", priority: "Existing", active: true },
    { id: "vadavalli", name: "Vadavalli", pincode: "641041", priority: "Existing", active: true },

    { id: "vilankurichi", name: "Vilankurichi", pincode: "641035", priority: "High", active: true },
    { id: "cheran-ma-nagar", name: "Cheran Ma Nagar", pincode: "641035", priority: "High", active: true },
    { id: "keeranatham", name: "Keeranatham", pincode: "641035", priority: "Medium", active: true },
    { id: "chinnavedampatti", name: "Chinnavedampatti", pincode: "641049", priority: "Medium", active: true },
    { id: "vellakinar", name: "Vellakinar", pincode: "641029", priority: "Medium", active: true },
    { id: "edayarpalayam", name: "Edayarpalayam", pincode: "641025", priority: "High", active: true },
    { id: "pn-pudur", name: "P.N. Pudur", pincode: "641041", priority: "Medium", active: true },
  ]
};
