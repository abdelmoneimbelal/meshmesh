import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mark } from './brand/mascot';
import { Splash } from './ds/ui';
import { initLang, setLang, t, useLang } from './i18n';
import { initTheme } from './i18n/theme';
import { TabBar } from './nav/tabbar';
import type { Route } from './nav/tabbar';
import { currentRoute, popRoute, pushRoute, startStack, tabStack } from './nav/stack';
import { holdHistory } from './sys/back';
import { Home } from './screens/Home';
import { Learn, Practice } from './screens/Simple';
import { Progress } from './screens/Progress';
import { Analytics } from './screens/Analytics';
import { Backup } from './screens/Backup';
import { useLearningClock } from './analytics/clock';
import { Profile } from './screens/Profile';
import { Settings } from './screens/Settings';
import { Onboarding } from './screens/Onboarding';
import { Placement } from './screens/Placement';
import { Review } from './screens/Review';
import { Vocabulary } from './screens/Vocabulary';
import { Grammar } from './screens/Grammar';
import { Listening } from './screens/Listening';
import { Speaking } from './screens/Speaking';
import { Tutor } from './screens/Tutor';
import { Reading } from './screens/Reading';
import { Writing } from './screens/Writing';
import { Rewards } from './screens/Rewards';
import { Celebration } from './rewards/celebrate';
import { clearDraft, emptyDraft, loadDraft, loadProfile, newProfile, saveDraft, saveProfile } from './store/profile';
import type { Draft, Profile as ProfileModel } from './store/profile';
import { loadAttempts, loadInProgress } from './store/attempts';
import type { Attempt, InProgress } from './store/attempts';

export function App() {
    useLang();
    const [booted, setBooted] = useState(false);
    const [profile, setProfile] = useState<ProfileModel | null>(null);
    const [draft, setDraft] = useState<Draft | null>(null);
    const [recovered, setRecovered] = useState(false);
    const [ready, setReady] = useState(false);
    // The app's own history. A notification opens on the screen where he
    // practises, with home underneath, so back lands on home rather than leaving.
    const [stack, setStack] = useState<Route[]>(() => {
        const hash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
        const known = ['home', 'learn', 'practice', 'progress', 'profile', 'settings', 'review', 'vocabulary', 'grammar', 'listening', 'speaking', 'tutor', 'reading', 'writing', 'rewards', 'analytics', 'backup'];
        return startStack(known.includes(hash) ? (hash as Route) : null);
    });
    const route = currentRoute(stack);
    const stackRef = useRef(stack);
    stackRef.current = stack;
    const [attempts, setAttempts] = useState<Attempt[]>([]);
    const [inProgress, setInProgress] = useState<InProgress | null>(null);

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
        setAttempts(loadAttempts().value || []);
        setInProgress(loadInProgress().value);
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
        const nextStack = pushRoute(stackRef.current, next);
        stackRef.current = nextStack;
        setStack(nextStack);
        window.scrollTo({ top: 0 });
    };

    /** A tab is a root move: the tab's page, with home underneath it. */
    const tab = (next: Route) => {
        const nextStack = tabStack(next);
        stackRef.current = nextStack;
        setStack(nextStack);
        window.scrollTo({ top: 0 });
    };

    // The hardware back button and Escape walk this history, sheet first.
    useEffect(() => {
        holdHistory(() => {
            const back = popRoute(stackRef.current);
            if (back.exited) return 'exit';
            stackRef.current = back.stack;
            setStack(back.stack);
            window.scrollTo({ top: 0 });
            return 'nav';
        });
    }, []);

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
                        setStack([ 'home' ]);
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
                return (
                    <Practice
                        onReview={() => go('review')}
                        onVocabulary={() => go('vocabulary')}
                        onGrammar={() => go('grammar')}
                        onListening={() => go('listening')}
                        onSpeaking={() => go('speaking')}
                        onTutor={() => go('tutor')}
                        onReading={() => go('reading')}
                        onWriting={() => go('writing')}
                        onRewards={() => go('rewards')}
                    />
                );
            case 'review':
                return <Review level={profile.cefrLevel || 'A1'} onBack={() => go('practice')} />;
            case 'vocabulary':
                return <Vocabulary onBack={() => go('practice')} />;
            case 'grammar':
                return <Grammar onBack={() => go('practice')} />;
            case 'listening':
                return <Listening onBack={() => go('practice')} />;
            case 'speaking':
                return <Speaking level={profile.cefrLevel || 'A1'} onBack={() => go('practice')} />;
            case 'tutor':
                return <Tutor level={profile.cefrLevel || 'A1'} onBack={() => go('practice')} />;
            case 'reading':
                return <Reading onBack={() => go('practice')} />;
            case 'writing':
                return <Writing onBack={() => go('practice')} />;
            case 'rewards':
                return <Rewards onBack={() => go('practice')} />;
            case 'analytics':
                return <Analytics level={profile.cefrLevel || null} onBack={() => go('progress')} />;
            case 'backup':
                return <Backup onBack={() => go('settings')} />;
            case 'profile':
                return <Profile profile={profile} onSave={save} onGo={go} lastAttempt={attempts[0] || null} />;
            case 'settings':
                return <Settings profile={profile} onSave={save} onBack={() => go('profile')} onGo={go} />;
            case 'placement':
                return (
                    <Placement
                        profile={profile}
                        attempts={attempts}
                        onAttempts={(list) => {
                            setAttempts(list);
                            setInProgress(loadInProgress().value);
                        }}
                        onAdoptLevel={(level) => setProfile(saveProfile({ ...profile, cefrLevel: level }))}
                        onBack={() => go('home')}
                        resumed={inProgress}
                    />
                );
            case 'progress':
                return <Progress lastAttempt={attempts[0] || null} onRewards={() => go('rewards')} onAnalytics={() => go('analytics')} onRoute={(next) => go(next as Route)} />;
            default:
                return <Home profile={profile} onGo={go} bestLevel={attempts.length ? attempts[0].result.level : null} />;
        }
    }, [ready, profile, draft, route, recovered, attempts, inProgress]);

    // The learning clock counts only while a learning screen is in front of him.
    useLearningClock(route === 'learn' || route === 'review' || route === 'vocabulary' || route === 'grammar' || route === 'listening' || route === 'speaking' || route === 'tutor' || route === 'reading' || route === 'writing');

    const here: Route = route === 'settings' ? 'profile' : route === 'placement' ? 'home' : route === 'review' || route === 'vocabulary' || route === 'grammar' || route === 'listening' || route === 'speaking' || route === 'tutor' || route === 'reading' || route === 'writing' || route === 'rewards' || route === 'analytics' ? 'practice' : route === 'backup' ? 'profile' : route;

    return (
        <div className="m-app" data-route={route}>
            {booted ? null : <Splash mark={<Mark size={64} />} name="Meshmesh" tagline={t('اتعلم إنجليزي مع مشمش', 'Learn English with Meshmesh')} />}
            {content}
            <Celebration />
            {profile ? <TabBar here={here} onGo={tab} /> : null}
        </div>
    );
}
