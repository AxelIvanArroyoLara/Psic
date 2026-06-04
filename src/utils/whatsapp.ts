import { Linking } from "react-native";

export const WHATSAPP_NUMBER = "522221717495";

export function getWhatsAppUrl(customMessage?: string) {
    const message =
        customMessage ??
        "Hola, me gustaría recibir información para agendar una cita con la Lic. Guillermina Lara.";

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(customMessage?: string) {
    Linking.openURL(getWhatsAppUrl(customMessage));
}
