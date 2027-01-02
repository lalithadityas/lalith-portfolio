/**
 * certifications.js — Professional certifications, newest first.
 * Used by: Certifications.jsx. Icon mapping is owned by Certifications.jsx.
 *
 * ── HOW TO UPDATE ────────────────────────────────────────────────────────────
 *
 *  • Edit an existing certification:
 *      Find the object by `title` and update any field in place.
 *      `date` is a display string — format as "Mon YYYY" (e.g. "Mar 2027").
 *
 *  • Add a new certification:
 *      Prepend a new object to the top of the array (keep newest first):
 *        {
 *          title:         "Full Certification Name",
 *          issuer:        "Issuing Organisation",
 *          date:          "Mon YYYY",
 *          credentialUrl: "https://...",
 *        }
 *
 *  • Remove a certification:
 *      Delete the entire { title, issuer, date } object from the array.
 *
 *  • Reorder certifications:
 *      Rearrange the objects — the component renders them in array order.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const certificationsSection = {
  id: 'certifications',
  title: 'CERTIFICATIONS',
  eyebrow: 'Verified Cloud & AI Credentials',
  align: 'left',
  barBg: '#4ADE80',
  textColor: '#0B0F19',
  btnVariant: 'light',
  summary:
    'Industry-recognized credentials across Cloud foundations, Oracle Cloud Infrastructure, Generative AI, and Data Science.',
};

export const certificationsData = [
  {
    title: "OCI 2025 Certified Generative AI & Data Science Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    credentialUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=7D8CA0B5929AD4EF915365E369CC4C89DA671661AB2498A63428F471FA0ADFA5",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jul 2026",
    credentialUrl: "https://www.credly.com/badges/a5e0bad7-5271-456a-9630-45dce809d4cc",
  },
];
