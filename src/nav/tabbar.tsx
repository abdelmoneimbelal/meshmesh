import React from 'react';
import { t } from '../i18n';

export type Route = 'home' | 'learn' | 'practice' | 'progress' | 'profile' | 'settings' | 'placement' | 'review' | 'vocabulary' | 'grammar' | 'listening' | 'speaking' | 'tutor' | 'reading' | 'writing' | 'rewards' | 'analytics' | 'backup';

const ICON: Record<string, string> = {
    home: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
    learn: 'M4 6.5A2.5 2.5 0 0 1 6.5 4H11v16H6.5A2.5 2.5 0 0 1 4 17.5zM20 6.5A2.5 2.5 0 0 0 17.5 4H13v16h4.5A2.5 2.5 0 0 0 20 17.5z',
    practice: 'M13 2 4 14h6l-1 8 9-12h-6z',
    progress: 'M4 20V10m5 10V5m5 15v-7m5 7V8',
    profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6.5 8-6.5s8 2.5 8 6.5',
};

export function TabBar(props: { here: Route; onGo: (route: Route) => void }) {
    const items: { key: Route; label: string }[] = [
        { key: 'home', label: t('الرئيسية', 'Home') },
        { key: 'learn', label: t('التعلّم', 'Learn') },
        { key: 'practice', label: t('تدريب', 'Practice') },
        { key: 'progress', label: t('تقدّمي', 'Progress') },
        { key: 'profile', label: t('حسابي', 'Profile') },
    ];
    return (
        <nav className="m-nav" aria-label={t('التنقل', 'Navigation')}>
            {items.map((it) => (
                <button key={it.key} type="button" className="m-nav-item" aria-current={props.here === it.key ? 'page' : undefined} onClick={() => props.onGo(it.key)}>
                    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
                        <path d={ICON[it.key]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>{it.label}</span>
                </button>
            ))}
        </nav>
    );
}
