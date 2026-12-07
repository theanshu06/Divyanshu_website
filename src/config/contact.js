/**
 * The addresses the site shows for enquiries.
 *
 * They appear in more than one place (the Contact page, the footer and the
 * chatbot), so they live here rather than being typed out in each file —
 * changing this list changes them everywhere.
 */

// All addresses shown on the site, company inbox first.
export const CONTACT_EMAILS = ['skg.greenenergy@gmail.com', 'theanshu415@gmail.com']

// The main address, used where only one fits (e.g. the form's error message).
export const CONTACT_EMAIL = CONTACT_EMAILS[0]

// The Google Apps Script web-app URL that saves contact-form enquiries to
// Google Sheets and emails them to you. Paste the URL you get when you deploy
// google-apps-script/Code.gs (see SETUP_GOOGLE_SHEET.md). It ends in /exec.
// While it is empty, the form tells visitors to email or call instead.
export const CONTACT_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxRS8IfM6yfdfsmSJAwUBpo9GrFWFlqlX3OuO8aLujRFyf_A6blyZ_B24WsdcwTW-Ui-g/exec'

// WhatsApp number used by the chat widget, digits only with country code
// (the format wa.me links need). Currently the same as the phone line.
export const WHATSAPP_NUMBER = '917257081803'

export function whatsappLink(message = '') {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`
}
