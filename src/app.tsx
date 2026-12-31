import React, { useEffect, useMemo, useState } from 'react';
import { Mark } from './brand/mascot';
import { Splash } from './ds/ui';
import { initLang, setLang, t, useLang } from './i18n';
import { initTheme } from './i18n/theme';
import { TabBar } from './nav/tabbar';
import type { Route } from './nav/tabbar';
import { Home } from './screens/Home';
import { Learn, Practice, Progress } from './screens/Simple';
import { Profile } from './screens/Profile';
import { Settings } from './screens/Settings';
import { Onboarding } from './screens/Onboarding';
import { clearDraft, emptyDraft, loadDraft, loadProfile, newProfile, saveDraft, saveProfile } from './store/profile';
import type { Draft, Profile as ProfileModel } from './store/profile';

export function App() {
    useLang();
    const [booted, setBooted] = useState(false);
    const [profile, setProfile] = useState<ProfileModel | null>(null);
    const [draft, setDraft] = useState<Draft | null>(null);
    const [recovered, setRecovered] = useState(false);
    const [ready, setReady] = useState(false);
    const [route, setRoute] = useState<Route>('home');

    useEffect(() => {
        initLang();
        initTheme();
        const stored = loadProfile();
        if (stored.value) {
            setProfile(stored.value);
        } else {
            if (stored.reason === 'corrupt') setRecovered(true);
            const resumed = loadDraft();
            setDraft(resumed.value || emptyDraft(initLang()));
        }
        setReady(true);
        const id = window.setTimeout(() => setBooted(true), 700);
        return () => window.clearTimeout(id);
    }, []);

    // Accessibility preferences reach the document, so every screen obeys them.
    useEffect(() => {
        const el = document.documentElement;
        el.classList.toggle('m-reduce-motion', Boolean(profile?.reduceMotion));
        el.classList.toggle('m-large-text', Boolean(profile?.largeText));
    }, [profile?.reduceMotion, profile?.largeText]);

    const go = (next: Route) => {
        setRoute(next);
        window.scrollTo({ top: 0 });
    };

    const content = useMemo(() => {
        if (!ready) return null;
        if (!profile && draft) {
            return (
                <Onboarding
                    draft={draft}
                    recovered={recovered}
                    onLanguage={(l) => setLang(l)}
                    onDraft={(next) => {
                        setDraft(next);
                        saveDraft(next);
                    }}
                    onDone={(finished) => {
                        const created = saveProfile(newProfile(finished));
                        clearDraft();
                        setLang(created.interfaceLanguage);
                        setProfile(created);
                        setRoute('home');
                    }}
                />
            );
        }
        if (!profile) return null;
        const save = (next: ProfileModel) => setProfile(saveProfile(next));
        switch (route) {
            case 'learn':
                return <Learn />;
            case 'practice':
                return <Practice />;
            case 'progress':
                return <Progress />;
            case 'profile':
                return <Profile profile={profile} onSave={save} onGo={go} />;
            case 'settings':
                return <Settings profile={profile} onSave={save} onBack={() => go('profile')} onGo={go} />;
            default:
                return <Home profile={profile} onGo={go} />;
        }
    }, [ready, profile, draft, route, recovered]);

    const tab: Route = route === 'settings' ? 'profile' : route;

    return (
        <div className="m-app">
            {booted ? null : <Splash mark={<Mark size={64} />} name="Meshmesh" tagline={t('اتعلم إنجليزي مع مشمش', 'Learn English with Meshmesh')} />}
            {content}
            {profile ? <TabBar here={tab} onGo={go} /> : null}
        </div>
    );
}
