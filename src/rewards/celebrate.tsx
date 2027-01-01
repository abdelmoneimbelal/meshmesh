/**
 * The moment something unlocks, said once and then gone.
 *
 * Screens report a finished activity through `earnedNow`, which pays it and, if
 * that unlocked an achievement, shows the celebration. Nothing else pops up, so
 * finishing an ordinary exercise stays quiet.
 */
import React, { useEffect, useState } from 'react';
import { Mascot } from '../brand/mascot';
import { Button, Dialog } from '../ds/ui';
import { t } from '../i18n';
import { ACHIEVEMENT_BY_ID } from './achievements';
import { earn, earnLesson } from './earn';
import type { ActivityKind } from '../store/rewards';

type Listener = (ids: string[]) => void;
let listener: Listener | null = null;

function announce(ids: string[]) {
    if (ids.length && listener) listener(ids);
}

/** Report a finished activity; celebrate if it unlocked anything. */
export function earnedNow(kind: Exclude<ActivityKind, 'challenge'>, id: string, at?: Date) {
    const result = earn(kind, id, at);
    announce(result.unlocked);
    return result;
}

/** Report a lesson the learner finished, and celebrate if it unlocked anything. */
export function lessonFinishedNow(lessonId: string, at?: Date) {
    const result = earnLesson(lessonId, at);
    announce(result.unlocked);
    return result;
}

export function Celebration() {
    const [ids, setIds] = useState<string[]>([]);
    useEffect(() => {
        listener = (next) => setIds(next);
        return () => {
            listener = null;
        };
    }, []);
    const items = ids.map((id) => ACHIEVEMENT_BY_ID[id]).filter(Boolean);
    return (
        <Dialog
            open={items.length > 0}
            title={t('إنجاز جديد', 'A new achievement')}
            onClose={() => setIds([])}
            actions={
                <Button variant="brand" onClick={() => setIds([])}>
                    {t('تمام', 'Good')}
                </Button>
            }
        >
            <div className="m-stack">
                <div style={{ display: 'grid', placeItems: 'center' }}>
                    <Mascot mood="cheer" size={96} />
                </div>
                {items.map((a) => (
                    <div key={a.id}>
                        <p className="m-head">{t(a.title.ar, a.title.en)}</p>
                        <p className="m-small" style={{ marginTop: 4 }}>{t(a.description.ar, a.description.en)}</p>
                    </div>
                ))}
                <p className="m-tiny">{t('الإنجاز بيتحسب لوحده، مفيش حاجة تتعمل.', 'The achievement is recorded on its own. Nothing to do.')}</p>
            </div>
        </Dialog>
    );
}
