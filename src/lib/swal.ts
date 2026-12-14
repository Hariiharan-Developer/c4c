import Swal from "sweetalert2";
import { themeTokens } from "@/assets";
import { ANALYTICS_EVENTS, BOOKING_SECTION_ID } from "@/constants";
import { trackEvent } from "./utils";
import { buildGenericWhatsAppLink } from "./whatsapp";

export async function openEnquiryChoiceModal(contextLabel: string): Promise<void> {
  const result = await Swal.fire({
    title: "How would you like to enquire?",
    text: "Fill in your car & slot details for an instant estimate, or send a quick WhatsApp message.",
    icon: "question",
    iconColor: themeTokens.primary,
    width: "400px",
    padding: "1.25rem",
    showDenyButton: true,
    showCloseButton: true,
    confirmButtonText: "Fill Details",
    denyButtonText: "Normal Enquiry",
    confirmButtonColor: themeTokens.primary,
    denyButtonColor: themeTokens.whatsapp,
    background: themeTokens.card,
    color: themeTokens.heading,
  });

  if (result.isConfirmed) {
    trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK, {
      source: contextLabel,
      mode: "fill_details",
    });
    if (typeof document !== "undefined") {
      const el = document.getElementById(BOOKING_SECTION_ID);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  } else if (result.isDenied) {
    trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK, {
      source: contextLabel,
      mode: "normal_enquiry",
    });
    const url = buildGenericWhatsAppLink(contextLabel);
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export async function confirmBookingModal(summaryHtml: string): Promise<boolean> {
  const result = await Swal.fire({
    title: "Verify Booking Details",
    html: summaryHtml,
    icon: "success",
    iconColor: themeTokens.whatsapp,
    width: "430px",
    padding: "1.25rem",
    showCancelButton: true,
    confirmButtonText: "Confirm & Send",
    cancelButtonText: "Edit Details",
    confirmButtonColor: themeTokens.whatsapp,
    cancelButtonColor: "#DC2626",
    background: themeTokens.card,
    color: themeTokens.heading,
    reverseButtons: true,
  });

  if (result.dismiss === Swal.DismissReason.cancel) {
    await Swal.fire({
      title: "Update Your Details",
      text: "Edit any field below and submit again.",
      icon: "info",
      iconColor: themeTokens.primary,
      width: "340px",
      padding: "1rem",
      timer: 1300,
      showConfirmButton: false,
      background: themeTokens.card,
      color: themeTokens.heading,
    });
    return false;
  }

  return Boolean(result.isConfirmed);
}
