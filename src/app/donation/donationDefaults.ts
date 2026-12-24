// Defaults for the CMS-editable fields on the Donation page. Keys must
// match FFFA-Backend-stage/src/site-content/manifests/donation.manifest.ts
// exactly — a mismatched key just silently falls back to its default
// instead of picking up an admin edit, so keep the two in sync.

export interface DonationAmountOption {
    value: string;
    label: string;
}

export interface DonationBenefit {
    title: string;
    text: string;
}

export interface DonationPageContent {
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    amountLabel: string;
    amountOptions: DonationAmountOption[];
    secureNoteText: string;
    benefits: DonationBenefit[];
    modalTitle: string;
    modalSubtitle: string;
    modalBody: string;
    modalCardTitle: string;
    modalCardSubtitle: string;
    modalBtnLabel: string;
}

export const DONATION_DEFAULTS: DonationPageContent = {
    heroEyebrow: 'Give Today',
    heroTitle: 'Your gift, made visible',
    heroLead: 'Give monthly or one time to support families, individuals and communities in need.',
    amountLabel: 'Choose an amount',
    amountOptions: [
        { value: '25', label: '1 family meal' },
        { value: '50', label: 'Shelter kit' },
        { value: '100', label: 'Youth mentor' },
        { value: '250', label: 'Relief supplies' },
        { value: '500', label: 'Rebuild fund' },
    ],
    secureNoteText: "Secure checkout via Stripe.",
    benefits: [
        { title: 'Simple and secure', text: 'Give in a minute. No account needed.' },
        { title: 'Boots on the ground', text: '963 missions delivered by real volunteers.' },
    ],
    modalTitle: 'Donation Successful!',
    modalSubtitle: 'Thank you for your contribution!',
    modalBody: 'Your support helps us continue our mission to strengthen faith, unity, and purpose across America.',
    modalCardTitle: 'Thank you for Supporting!',
    modalCardSubtitle: 'Together we can bring hope and rebuild lives',
    modalBtnLabel: 'Great!',
};
