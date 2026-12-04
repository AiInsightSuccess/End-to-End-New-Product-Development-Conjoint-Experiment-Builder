/*
 * Connection settings for the Conjoint Experiment Builder.
 *
 * Leave both values empty to run in "this browser only" demo mode: everything
 * works, but experiments and responses are kept in this browser's storage, so
 * survey links only open on this computer.
 *
 * To collect real responses, create a free Supabase project, run
 * supabase/schema.sql in its SQL editor, and paste the project's URL and its
 * publishable key (or the older "anon" key) below. That key is designed to be
 * public; never put a secret or service_role key in this file.
 * Full steps: SETUP.md
 */
window.CBC_CONFIG = {
  supabaseUrl: "https://korjcygbgawedazjddms.supabase.co/rest/v1/",
  supabaseKey: "sb_publishable_odWkpIBTCxDPdRbdqxU-PQ_KFb4Qs78",
  // Linked from the privacy line under every questionnaire.
  privacyUrl: "https://www.aiinsightsuccess.com/privacy-policy",
};
