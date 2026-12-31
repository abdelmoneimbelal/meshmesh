import React, { useEffect, useState } from 'react';
import { Mark, Mascot } from './brand/mascot';
import { Splash } from './ds/ui';
import { t, initLang, useLang } from './i18n';
import { initTheme } from './i18n/theme';
import { TabBar } from './nav/tabbar';
import type { Route } from './nav/tabbar';
import { Home } from './screens/Home';
import { Learn, Practice, Progress } from './screens/Simple';
import { Profile } from './screens/Profile';
import { Settings } from './screens/Settings';

export function App() {
    useLang();
    const [route, setRoute] = useState<Route>('home');
    const [booted, setBooted] = useState(false);

    useEffect(() => {
        initLang();
        initTheme();
        const id = window.setTimeout(() => setBooted(true), 850);
        return () => window.clearTimeout(id);
    }, []);

    const go = (next: Route) => {
        setRoute(next);
        window.scrollTo({ top: 0 });
    };

    const tab: Route = route === 'settings' ? 'profile' : route;

    return (
        <div className="m-app">
            {booted ? null : <Splash mark={<Mark size={64} />} name="Meshmesh" tagline={t('اتعلم إنجليزي مع مشمش', 'Learn English with Meshmesh')} />}
            {route === 'home' ? <Home onGo={go} /> : null}
            {route === 'learn' ? <Learn /> : null}
            {route === 'practice' ? <Practice /> : null}
            {route === 'progress' ? <Progress /> : null}
            {route === 'profile' ? <Profile onGo={go} /> : null}
            {route === 'settings' ? <Settings onBack={() => go('profile')} onGo={go} /> : null}
            <TabBar here={tab} onGo={go} />
        </div>
    );
}
