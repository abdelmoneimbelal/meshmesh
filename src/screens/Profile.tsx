import React, { useState } from 'react';
import { Avatar } from '../brand/mascot';
import { Button, Card, Chip, Dialog, Footer, Note, Screen } from '../ds/ui';
import { formatDate, t } from '../i18n';
import { AVATARS, GOALS, NAME_MAX, PURPOSES, SKILLS, validName } from '../store/profile';
import type { Cefr, Profile as ProfileModel, Purpose, Skill } from '../store/profile';
import type { Route } from '../nav/tabbar';
import type { Attempt } from '../store/attempts';
import { exportBackup } from '../store/backup';
import { saveBackupFile } from '../store/backup-file';
import { resetAccount, RESET_WORD } from '../store/reset';
import { APP_VERSION } from './Settings';

const PURPOSE_LABEL: Record<Purpose, [string, string]> = {
    work: ['الشغل', 'Work'],
    travel: ['السفر', 'Travel'],
    study: ['الدراسة', 'Study'],
    interviews: ['مقابلات عمل', 'Job interviews'],
    daily: ['الكلام اليومي', 'Everyday talk'],
    media: ['أفلام ومسلسلات', 'Films and series'],
};
const SKILL_LABEL: Record<Skill, [string, string]> = {
    speaking: ['الكلام', 'Speaking'],
    listening: ['الاستماع', 'Listening'],
    reading: ['القراءة', 'Reading'],
    writing: ['الكتابة', 'Writing'],
    vocabulary: ['الكلمات', 'Vocabulary'],
    grammar: ['القواعد', 'Grammar'],
};
const LEVELS: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export function Profile(props: {
    profile: ProfileModel;
    onSave: (next: ProfileModel) => void;
    onGo: (r: Route) => void;
    lastAttempt?: Attempt | null;
}) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState<ProfileModel>(props.profile);
    const [wipe, setWipe] = useState(false);
    const [word, setWord] = useState('');
    const [backupMade, setBackupMade] = useState(false);
    const p = editing ? draft : props.profile;
    const nameOk = validName(draft.displayName);
    const measured = props.lastAttempt ? props.lastAttempt.result.level : null;

    const begin = () => {
        setDraft(props.profile);
        setEditing(true);
    };
    const cancel = () => {
        setDraft(props.profile);
        setEditing(false);
    };
    const save = () => {
        props.onSave({ ...draft, displayName: draft.displayName.trim() });
        setEditing(false);
    };

    return (
        <Screen>
            <div className="m-spread">
                <div>
                    <p className="m-tiny">{t('بياناتك', 'Your details')}</p>
                    <h1 className="m-display">{t('حسابي', 'Profile')}</h1>
                </div>
                {editing ? null : (
                    <Button variant="ghost" onClick={begin}>{t('تعديل', 'Edit')}</Button>
                )}
            </div>

            <Card>
                <div className="m-row" style={{ gap: 14 }}>
                    <Avatar id={p.avatar} size={64} />
                    <div className="m-grow">
                        <h3 className="m-head">{p.displayName}</h3>
                        <div className="m-row" style={{ gap: 8, marginTop: 6 }}>
                            {p.cefrLevel ? <Chip brand>{p.cefrLevel}</Chip> : <Chip>{t('من غير مستوى', 'No level yet')}</Chip>}
                            <span className="m-small">
                                {measured === p.cefrLevel && measured
                                    ? t('مقاس بالاختبار', 'measured by the test')
                                    : t('نقطة البداية', 'starting point')}
                            </span>
                        </div>
                    </div>
                </div>
            </Card>

            {editing ? (
                <Card>
                    <div className="m-stack">
                        <div className="m-field">
                            <span className="m-tiny">{t('الاسم', 'Name')}</span>
                            <input className="m-input" value={draft.displayName} maxLength={NAME_MAX} onChange={(e) => setDraft({ ...draft, displayName: e.target.value })} />
                            {!nameOk ? <span style={{ color: 'var(--m-danger)', fontSize: 'var(--m-small)' }}>{t(`الاسم لازم يكون من حرف لـ ${NAME_MAX}`, `The name must be 1 to ${NAME_MAX} characters`)}</span> : null}
                        </div>
                        <div>
                            <p className="m-tiny">{t('الشكل', 'Avatar')}</p>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
                                {AVATARS.map((a) => (
                                    <button key={a} type="button" aria-pressed={draft.avatar === a} aria-label={a} onClick={() => setDraft({ ...draft, avatar: a })}
                                        style={{ display: 'grid', placeItems: 'center', minHeight: 54, borderRadius: 'var(--m-r-md)', cursor: 'pointer', border: `1px solid ${draft.avatar === a ? 'var(--m-brand)' : 'var(--m-line)'}`, background: draft.avatar === a ? 'var(--m-brand-soft)' : 'var(--m-surface)' }}>
                                        <Avatar id={a} size={40} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="m-tiny">{t('المجالات', 'Areas')}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                                {PURPOSES.map((x) => {
                                    const on = draft.purposes.includes(x);
                                    return (
                                        <button key={x} type="button" aria-pressed={on} onClick={() => setDraft({ ...draft, purposes: on ? draft.purposes.filter((y) => y !== x) : [...draft.purposes, x] })}
                                            className={`m-chip${on ? ' m-chip-brand' : ''}`} style={{ cursor: 'pointer', border: 0, font: 'inherit' }}>
                                            {t(...PURPOSE_LABEL[x])}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <p className="m-tiny">{t('المهارات', 'Skills')}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                                {SKILLS.map((x) => {
                                    const on = draft.skills.includes(x);
                                    return (
                                        <button key={x} type="button" aria-pressed={on} onClick={() => setDraft({ ...draft, skills: on ? draft.skills.filter((y) => y !== x) : [...draft.skills, x] })}
                                            className={`m-chip${on ? ' m-chip-brand' : ''}`} style={{ cursor: 'pointer', border: 0, font: 'inherit' }}>
                                            {t(...SKILL_LABEL[x])}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <p className="m-tiny">{t('المستوى', 'Level')}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                                {LEVELS.map((l) => (
                                    <button key={l} type="button" aria-pressed={draft.cefrLevel === l} onClick={() => setDraft({ ...draft, cefrLevel: draft.cefrLevel === l ? null : l })}
                                        className={`m-chip${draft.cefrLevel === l ? ' m-chip-brand' : ''}`} style={{ cursor: 'pointer', border: 0, font: 'inherit' }}>
                                        {l}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="m-tiny">{t('الوقت اليومي', 'Daily goal')}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                                {GOALS.map((g) => (
                                    <button key={g} type="button" aria-pressed={draft.dailyGoalMinutes === g} onClick={() => setDraft({ ...draft, dailyGoalMinutes: g })}
                                        className={`m-chip${draft.dailyGoalMinutes === g ? ' m-chip-brand' : ''}`} style={{ cursor: 'pointer', border: 0, font: 'inherit' }}>
                                        {g} {t('دقيقة', 'min')}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <Footer>
                        <Button variant="quiet" onClick={cancel}>{t('إلغاء', 'Cancel')}</Button>
                        <Button variant="brand" disabled={!nameOk} onClick={save}>{t('احفظ التعديلات', 'Save changes')}</Button>
                    </Footer>
                </Card>
            ) : (
                <>
                    <Card>
                        <h3 className="m-head">{t('هدفك', 'Your goal')}</h3>
                        <div className="m-stack" style={{ marginTop: 12 }}>
                            <div className="m-spread">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('المجالات', 'Areas')}</span>
                                <span className="m-small">{p.purposes.map((x) => t(...PURPOSE_LABEL[x])).join(' · ') || t('مش محدد', 'Not set')}</span>
                            </div>
                            <div className="m-spread">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('المهارات', 'Skills')}</span>
                                <span className="m-small">{p.skills.map((x) => t(...SKILL_LABEL[x])).join(' · ') || t('مش محدد', 'Not set')}</span>
                            </div>
                            <div className="m-spread">
                                <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('الوقت اليومي', 'Daily goal')}</span>
                                <Chip brand>{p.dailyGoalMinutes} {t('دقيقة', 'min')}</Chip>
                            </div>
                            {props.lastAttempt ? (
                                <div className="m-spread">
                                    <span className="m-body" style={{ color: 'var(--m-ink)' }}>{t('آخر اختبار', 'Last test')}</span>
                                    <span className="m-small">
                                        {props.lastAttempt.result.level} · {formatDate(new Date(props.lastAttempt.completedAt))}
                                    </span>
                                </div>
                            ) : null}
                        </div>
                        <div className="m-stack" style={{ marginTop: 14 }}>
                            <Button block variant="quiet" onClick={() => props.onGo('placement')}>{t('اختبار تحديد المستوى', 'Placement test')}</Button>
                            <Button block variant="quiet" onClick={() => props.onGo('settings')}>{t('افتح الإعدادات', 'Open settings')}</Button>
                        </div>
                    </Card>
                    <Card>
                        <div className="m-spread" style={{ marginBottom: 8 }}>
                            <h3 className="m-head" style={{ color: 'var(--m-danger)' }}>{t('ابدأ من الأول', 'Start over')}</h3>
                        </div>
                        <p className="m-small">
                            {t(
                                'ده بيمسح كل حاجة على الموبايل ويرجّعك لأول التطبيق. مفيش رجوع بعد التأكيد.',
                                'This wipes everything on this phone and takes you back to the first run. There is no undo after you confirm.',
                            )}
                        </p>
                        <div className="m-stack" style={{ marginTop: 12 }}>
                            <button
                                type="button"
                                className="m-btn m-btn-block"
                                style={{ color: 'var(--m-danger)', border: '1px solid var(--m-danger)', background: 'var(--m-danger-soft)' }}
                                onClick={() => {
                                    setWord('');
                                    setBackupMade(false);
                                    setWipe(true);
                                }}
                            >
                                {t('امسح حسابي وأبدأ من الأول', 'Reset my account')}
                            </button>
                        </div>
                    </Card>
                    <Note>{t('كل ده متخزن على الموبايل بس. مفيش حساب ولا إيميل ولا سيرفر.', 'All of this lives on this phone. No account, no email, no server.')}</Note>
                    <Dialog
                        open={wipe}
                        title={t('تبدأ من الأول؟', 'Start over?')}
                        onClose={() => setWipe(false)}
                        actions={
                            <>
                                <Button variant="quiet" onClick={() => setWipe(false)}>{t('إلغاء', 'Cancel')}</Button>
                                <button
                                    type="button"
                                    className="m-btn"
                                    disabled={word.trim() !== RESET_WORD}
                                    style={{
                                        color: word.trim() === RESET_WORD ? 'var(--m-on-brand)' : 'var(--m-muted)',
                                        background: word.trim() === RESET_WORD ? 'var(--m-danger)' : 'var(--m-surface-2)',
                                        border: '1px solid var(--m-danger)',
                                    }}
                                    onClick={() => {
                                        const out = resetAccount(word);
                                        if (!out.ok) return;
                                        setWipe(false);
                                        window.location.hash = '';
                                        window.location.reload();
                                    }}
                                >
                                    {t('امسح كل حاجة', 'Erase everything')}
                                </button>
                            </>
                        }
                    >
                        <p className="m-body" style={{ marginBottom: 8 }}>{t('هيضيع:', 'You will lose:')}</p>
                        <ul className="m-small" style={{ margin: '0 0 12px', paddingInlineStart: 18 }}>
                            <li>{t('الدروس اللي خلصتها والتقدم كله', 'Lessons finished and all progress')}</li>
                            <li>{t('السلسلة والنقط والإنجازات', 'Streak, XP and achievements')}</li>
                            <li>{t('المراجعة والكلمات الصعبة', 'Review history and difficult words')}</li>
                            <li>{t('القواعد والتدريب والكلام والوقت', 'Grammar, practice, speaking and time')}</li>
                            <li>{t('اختبارات المستوى ومحاولاتك', 'Placement tests and attempts')}</li>
                        </ul>
                        <p className="m-body" style={{ marginBottom: 8 }}>{t('مش هيضيع:', 'You will keep:')}</p>
                        <ul className="m-small" style={{ margin: '0 0 12px', paddingInlineStart: 18 }}>
                            <li>{t('أي نسخة احتياطية نزّلتها بنفسك (ملف على الموبايل)', 'Any backup you downloaded yourself (a file on the phone)')}</li>
                            <li>{t('التطبيق نفسه، زي ما هو', 'The app itself, unchanged')}</li>
                        </ul>
                        <p className="m-small" style={{ marginBottom: 10 }}>
                            {t(
                                'لو عايز ترجع للبيانات دي بعدين، نزّل نسخة احتياطية دلوقتي. بعد المسح مفيش حاجة ترجعها غير النسخة دي.',
                                'If you might want this data later, download a backup now. After the wipe nothing can bring it back except that file.',
                            )}
                        </p>
                        <div className="m-stack" style={{ marginBottom: 14 }}>
                            <Button
                                block
                                variant="quiet"
                                onClick={() => {
                                    const out = exportBackup(new Date(), APP_VERSION);
                                    saveBackupFile(out.json, out.createdAt);
                                    setBackupMade(true);
                                }}
                            >
                                {backupMade ? t('نزّلت النسخة ✔', 'Backup downloaded ✔') : t('نزّل نسخة احتياطية الأول', 'Download a backup first')}
                            </Button>
                        </div>
                        <p className="m-small" style={{ marginBottom: 6 }}>
                            {t(`اكتب «${RESET_WORD}» عشان تأكد إنك قاصد.`, `Type “${RESET_WORD}” to confirm you mean it.`)}
                        </p>
                        <input
                            className="m-input"
                            value={word}
                            onChange={(e) => setWord(e.target.value)}
                            aria-label={t('كلمة التأكيد', 'Confirmation word')}
                            autoComplete="off"
                        />
                    </Dialog>
                </>
            )}
        </Screen>
    );
}
