// Defaults for the CMS-editable fields on the FAQs page. Keys must match
// FFFA-Backend-stage/src/site-content/manifests/faqs.manifest.ts exactly —
// a mismatched key just silently falls back to its default instead of
// picking up an admin edit, so keep the two in sync.

export interface FaqItem {
    category: string;
    q: string;
    a: string;
}

export interface FaqsPageContent {
    eyebrow: string;
    title: string;
    subtitle: string;
    faqs: FaqItem[];
    ctaText: string;
    ctaBtnLabel: string;
}

export const FAQS_DEFAULTS: FaqsPageContent = {
    eyebrow: 'Help Center',
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to the most common questions about donations and our work.',
    faqs: [
        { category: 'Donations', q: 'How are donations used?', a: 'Donations support families, individuals and communities in need through faith-based initiatives and community outreach.' },
        { category: 'Donations', q: 'Can I set up recurring gifts?', a: 'Yes. Choose Monthly on the donation page to give $9.95 a month. You can cancel future gifts at any time from the same page.' },
        { category: 'Donations', q: 'Can I make a memorial donation?', a: 'Yes. We accept donations made in honor or memory of loved ones. Please contact us at info@faithfightersforamerica.com for arrangements.' },
        { category: 'Donations', q: 'What payment methods are accepted?', a: 'We accept credit and debit cards through our secure Stripe checkout.' },
        { category: 'Store', q: 'What products are available?', a: 'Our store will feature apparel, accessories, and faith-inspired items. Products are launching soon — subscribe to our newsletter for alerts.' },
        { category: 'Store', q: 'What is the return policy?', a: 'We offer a 14-day return window for unused items in their original condition.' },
        { category: 'Store', q: 'Do you ship internationally?', a: 'We currently ship within the United States only.' },
        { category: 'Giving Records', q: 'What is Faith Fighters For America?', a: 'Faith Fighters For America is a faith-based organization uniting communities to help American families.' },
        { category: 'Giving Records', q: 'Can I get a summary of my giving?', a: 'Yes. Email info@faithfightersforamerica.com and we will send you a summary of your donations.' },
        { category: 'Contact & Support', q: 'How can I contact you?', a: 'You can reach us via our online contact form or by emailing contact@faithfightersforamerica.org. We respond within 24–48 business hours.' },
        { category: 'Contact & Support', q: 'How do I volunteer?', a: 'Visit our Volunteer page to explore opportunities and submit your application. A coordinator will reach out to connect you.' },
        { category: 'Contact & Support', q: "I'm having a technical issue. Who do I contact?", a: 'Email our support team at info@faithfightersforamerica.com with a description of the issue, or use the contact form on our Contact page.' },
    ],
    ctaText: 'Still have questions?',
    ctaBtnLabel: 'Contact Us',
};
