// =========================================================================
// CRM WEBHOOK CONFIGURATION
// Paste your existing CRM API endpoint URL between the quotes below.
// When set, every form submission sends a JSON POST request with:
//   { name, email, whatsapp, topic, message, source_page }
// before redirecting the browser to the GoDaddy Thank-You page.
// =========================================================================
const CRM_WEBHOOK_URL = "";

export const THANK_YOU_REDIRECT_URL = "https://www.venturezoneuae.com/thank-you";

export interface LeadPayload {
  name: string;
  email: string;
  whatsapp: string;
  topic: string;
  message: string;
  source_page: string;
}

export async function submitLeadAndRedirect(payload: LeadPayload): Promise<void> {
  const endpoint = CRM_WEBHOOK_URL.trim();

  if (endpoint) {
    try {
      await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch (error) {
      console.error("CRM webhook submission failed:", error);
    }
  }

  if (typeof window !== "undefined") {
    window.location.href = THANK_YOU_REDIRECT_URL;
  }
}
