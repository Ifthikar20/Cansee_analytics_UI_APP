/**
 * Every email address the app shows. Pages import from here instead of
 * hard-coding an address, so a mailbox changes in one place.
 */
export const SUPPORT_EMAIL = 'support@cansee.ai'
export const SALES_EMAIL = 'sales@cansee.ai'
export const PRIVACY_EMAIL = 'privacy@cansee.ai'
export const SECURITY_EMAIL = 'security@cansee.ai'
export const LEGAL_EMAIL = 'legal@cansee.ai'
export const AI_SAFETY_EMAIL = 'ai-safety@cansee.ai'
export const GENERAL_EMAIL = 'hello@cansee.ai'

/** Prefilled subject so mailbox filters can route these. */
export const SUPPORT_SUBJECT = 'Cansee support request'

/**
 * Where "Book a demo" goes. A prefilled email to sales until there is a
 * booking page; swap this for a scheduling link and every button follows.
 */
export const DEMO_SUBJECT = 'Cansee demo request'
export const DEMO_HREF =
    `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(DEMO_SUBJECT)}` +
    `&body=${encodeURIComponent('Company:\nWebsite:\nWhat would you like to see?\n')}`
