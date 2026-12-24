'use client';

import Image from 'next/image';
import { useState } from 'react';
import PageBanner from '@/components/frontend/PageBanner';
import { Video } from '@/lib/types';
import { useSiteContent } from '@/hooks/useSiteContent';
import { MEDIA_DEFAULTS } from './mediaDefaults';
import styles from './page.module.css';

type MediaVideo = Video & {
    createdAt?: string;
    submittedAt?: string;
};

interface MediaContentProps {
    videos: MediaVideo[];
}

function getVideoDate(video: MediaVideo) {
    return video.submittedAt || video.createdAt || new Date().toISOString();
}

function formatVideoDate(video: MediaVideo) {
    const date = new Date(getVideoDate(video));
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString();
}

function VideoPreview({ video, large = false }: { video: MediaVideo; large?: boolean }) {
    if (video.thumbnailUrl) {
        return (
            <Image
                src={video.thumbnailUrl}
                alt={video.title}
                fill
                className={styles.thumbImg}
                sizes={large ? '(max-width: 1024px) 100vw, 60vw' : '(max-width: 640px) 100vw, 33vw'}
            />
        );
    }

    if (video.videoUrl) {
        return (
            <video
                src={video.videoUrl}
                className={styles.thumbVideo}
                preload="metadata"
                muted
                playsInline
            />
        );
    }

    return <span className={styles.emptyThumb}>No preview</span>;
}

export default function MediaContent({ videos }: MediaContentProps) {
    const content = useSiteContent('media', MEDIA_DEFAULTS);
    const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
    const featured = videos.find(v => v.isFeatured) ?? videos[0];

    const selected = videos.find((video) => video.id === selectedVideoId);

    const openVideo = (video: MediaVideo) => {
        if (!video.videoUrl) return;
        setSelectedVideoId(video.id);
    };

    return (
        <>
            <PageBanner
                title={content.heroTitle}
                backgroundImage="/images/hero-flag.png"
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: content.heroTitle, href: '/media' },
                ]}
            />

            <section className={`section ${styles.featured}`}>
                <div className="container">
                    <span className="section-label">{content.featuredEyebrow}</span>
                    <h2 className="heading-lg">{content.featuredTitle}</h2>
                    {featured ? (
                        <div className={styles.featuredGrid}>
                            <button
                                type="button"
                                className={`${styles.videoThumb} ${styles.videoButton}`}
                                onClick={() => openVideo(featured)}
                                aria-label={`Play ${featured.title}`}
                            >
                                <VideoPreview video={featured} large />
                                <span className={styles.playBtn}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="white" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                </span>
                            </button>
                            <div className={styles.featuredInfo}>
                                <span className={styles.tag}>{featured.causeTag}</span>
                                <h3 className={styles.featuredTitle}>{featured.title}</h3>
                                <p className={styles.featuredDesc}>{featured.description}</p>
                                <p className={styles.featuredMeta}>
                                    By {featured.authorName}{formatVideoDate(featured) ? ` · ${formatVideoDate(featured)}` : ''}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            {content.emptyStateText}
                        </div>
                    )}
                </div>
            </section>

            <section className={`section section--light ${styles.gallery}`}>
                <div className="container">
                    <span className="section-label">{content.galleryEyebrow}</span>
                    <h2 className="heading-lg">{content.galleryTitle}</h2>
                    <div className={styles.videoGrid}>
                        {videos.map((video) => (
                            <button
                                key={video.id}
                                type="button"
                                className={styles.videoCard}
                                onClick={() => openVideo(video)}
                                aria-label={`Play ${video.title}`}
                            >
                                <span className={styles.videoThumbSmall}>
                                    <VideoPreview video={video} />
                                    <span className={styles.playBtnSmall}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="white" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                    </span>
                                </span>
                                <span className={styles.videoInfo}>
                                    <span className={styles.tagSmall}>{video.causeTag}</span>
                                    <span className={styles.videoTitle}>{video.title}</span>
                                    <span className={styles.videoMeta}>
                                        {video.authorName}{formatVideoDate(video) ? ` · ${formatVideoDate(video)}` : ''}
                                    </span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {selected && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selected.title}
                    onClick={() => setSelectedVideoId(null)}
                    onKeyDown={(e) => e.key === 'Escape' && setSelectedVideoId(null)}
                    style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px', background: 'rgba(0,0,0,0.92)' }}
                >
                    <button type="button" autoFocus onClick={() => setSelectedVideoId(null)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '16px', cursor: 'pointer' }}>Close ✕</button>
                    <video src={selected.videoUrl} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} style={{ maxWidth: '100%', maxHeight: '85vh' }} />
                </div>
            )}
        </>
    );
}
