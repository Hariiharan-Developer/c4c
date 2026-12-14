export const BOOKING_SECTION_ID = "booking";

export const TIME_SLOTS = [
  "07:00 AM - 09:00 AM",
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "04:00 PM - 06:00 PM",
] as const;

export const ANALYTICS_EVENTS = {
  WHATSAPP_CLICK: "c4c_whatsapp_click",
  CALL_CLICK: "c4c_call_click",
  BOOKING_SUBMIT: "c4c_booking_submit",
  VEHICLE_SELECT: "c4c_vehicle_select",
  SERVICE_SELECT: "c4c_service_select",
} as const;
