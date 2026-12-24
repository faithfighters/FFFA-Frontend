import type { Metadata } from 'next';
import CampaignsContent from './CampaignsContent';

export const metadata: Metadata = {
    title: 'Campaigns – Faith Fighters For America',
    description: 'Choose a cause close to your heart. Your gift helps families and communities in need.',
};

export default function CampaignsPage() {
    return <CampaignsContent />;
}
