/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — PAGADALA MANOJ
 * ============================================================================
 * Edit ONLY this file to plug in your personal URLs, GitHub username,
 * Google Drive resume link, project repository/live links, and contact email
 * service credentials.
 *
 * Empty strings ("") are intentionally left blank so the site NEVER displays
 * fabricated links or fake stats. Once you paste your real URLs here and save,
 * every button, GitHub widget, and social link updates automatically.
 * ============================================================================
 */

export const PORTFOLIO_CONFIG = {
  // 1. Social & GitHub Profile
  githubUsername: 'manojpagadala1',
  githubProfileUrl: 'https://github.com/manojpagadala1',
  // Example: linkedinProfileUrl: "https://www.linkedin.com/in/pagadala-manoj"
  linkedinProfileUrl: '',

  // 2. Resume Destinations
  // Local PDF is already bundled at /resume.pdf for Download Resume.
  // Paste your Google Drive "Anyone with the link can view" URL below so
  // "View Resume" opens Google Drive in a new tab (falls back to /resume.pdf
  // in a new tab until you add your Google Drive link).
  googleDriveResumeUrl: '',
  localResumePdfPath: '/resume.pdf',
  resumeDownloadFilename: 'Pagadala_Manoj_Resume.pdf',

  // 3. Project Links (replace "" with your real GitHub & Live Demo / Video URLs)
  projectLinks: {
    'image-search-app': {
      githubUrl: 'https://github.com/manojpagadala1/image-search',
      liveUrl: 'https://real-world-project-11-image-search.vercel.app/',
      liveLabel: 'Live Demo',
    },
    'travel-trip-login': {
      githubUrl: 'https://github.com/manojpagadala1/TravelTrip_Simple_Login',
      liveUrl: 'https://travel-trip-simple-login.vercel.app/',
      liveLabel: 'Live Demo',
    },
    'solar-ev-charging': {
      githubUrl: '',
      liveUrl: '',
      liveLabel: 'Project Video',
    },
    'upcoming-fullstack-project': {
      githubUrl: '',
      liveUrl: '',
      liveLabel: 'Live Demo',
    },
  },

  // 4. Contact Form Integration (choose EmailJS OR Formspree; leave blank if not yet set)
  // EmailJS: https://www.emailjs.com/ (free tier supports 200 emails/month)
  emailjs: {
    serviceId: '',
    templateId: '',
    publicKey: '',
  },
  // Alternative: Formspree endpoint, e.g., "https://formspree.io/f/yourFormId"
  formspreeEndpoint: '',
};
