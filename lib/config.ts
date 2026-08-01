// Config file for contact details and environment variables

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

export const getWhatsAppLink = (customMessage?: string) => {
  const message = customMessage || "¡Hola! Quisiera información para ingresar.";
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
};

export const trackMetaContactEvent = () => {
  if (typeof window !== "undefined" && typeof (window as any).fbq === "function") {
    (window as any).fbq("track", "Contact");
  }
};
