/**
 * Contact slots for the /services page.
 * Each one stays "coming soon" on the page until it is filled in here.
 * Do not guess these: Hunter fills them in.
 */
export const servicesContact = {
  /** Business email for direct contact, e.g. 'hello@example.com'. */
  businessEmail: null,
  /** Booking link for a free call (Calendly, Cal.com, Google Calendar booking page...). */
  bookingUrl: null,
  /**
   * Where the "have me reach out" form sends.
   * Not wired yet: until a backend exists, the form opens the visitor's email app
   * addressed to businessEmail with their answers filled in. Real inbox delivery needs
   * Cloudflare Email Routing (free, but a domain setting) or a form service.
   */
  formEndpoint: null,
};
