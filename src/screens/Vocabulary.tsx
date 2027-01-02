/**
 * The vocabulary library: search, CEFR and category filters, a word's details,
 * its pronunciation, and the learner's own marks (saved, known, difficult).
 */
import React, { useMemo, useState } from 'react';
import { CONTENT } from '../content';
import type { Cefr, VocabularyEntry } from '../content/types';
import { Button, Card, Chip, Dialog, Note, Screen } from '../ds/ui';
import { SpeakButton } from '../ds/speak';
import { PronButton } from '../ds/pron';
import { t } from '../i18n';
import { categoriesOf, levelsOf, searchWords } from '../store/vocab';
import { dateKey, loadSrs, saveSrs, setDifficult, setKnown, setSaved } from '../store/srs';
import type { SrsState } from '../store/srs';

const ALL: VocabularyEntry[] = CONTENT.levels.flatMap((p) => p.vocabulary);

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

export function Vocabulary(props: { onBack: () => void }) {
    const today = dateKey(new Date());
    const [srs, setSrs] = useState<SrsState>(() => loadSrs(today));
    const [query, setQuery] = useState('');
    const [level, setLevel] = useState<Cefr | 'all'>('all');
    const [category, setCategory] = useState<string | 'all'>('all');
    const [open, setOpen] = useState<VocabularyEntry | null>(null);

    const levels = useMemo(() => levelsOf(ALL), []);
    const categories = useMemo(() => categoriesOf(ALL).slice(0, 10), []);
    const hits = useMemo(() => searchWords(ALL, { query, level, category }), [query, level, category]);

    const flags = (id: string) => srs.items.find((i) => i.id === id) || null;

    const apply = (next: SrsState) => {
        setSrs(next);
        saveSrs(next);
    };

    return (
        <Screen>
            <Header kicker={t('المفردات', 'Vocabulary')} title={t('مكتبة الكلمات', 'Word library')} />

            <Card>
                <input
                    className="m-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('ابحث بالكلمة أو بالمعنى', 'Search a word or a meaning')}
                    aria-label={t('بحث', 'Search')}
                />
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                    <button type="button" className="m-chip" aria-pressed={level === 'all'} onClick={() => setLevel('all')}>
                        {t('كل المستويات', 'All levels')}
                    </button>
                    {levels.map((l) => (
                        <button key={l.level} type="button" className="m-chip" aria-pressed={level === l.level} onClick={() => setLevel(l.level)}>
                            {l.level} · {l.count}
                        </button>
                    ))}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
                    <button type="button" className="m-chip" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
                        {t('كل الأنواع', 'All categories')}
                    </button>
                    {categories.map((c) => (
                        <button key={c.name} type="button" className="m-chip" aria-pressed={category === c.name} onClick={() => setCategory(c.name)}>
                            {c.name} · {c.count}
                        </button>
                    ))}
                </div>
                <p className="m-small" style={{ marginTop: 10 }}>
                    {t(`${hits.length} كلمة`, `${hits.length} words`)}
                </p>
            </Card>

            <Card>
                <div className="m-stack">
                    {hits.slice(0, 60).map((w) => {
                        const f = flags(w.id);
                        return (
                            <div key={w.id} className="m-spread" style={{ padding: '8px 0', borderBottom: '1px solid var(--m-line)' }}>
                                <button
                                    type="button"
                                    className="m-grow"
                                    style={{ background: 'none', border: 0, textAlign: 'start', padding: 0 }}
                                    onClick={() => setOpen(w)}
                                    aria-label={w.word}
                                >
                                    <span style={{ display: 'block', fontWeight: 700 }} dir="ltr">{w.word}</span>
                                    <span className="m-small">{w.meaning.ar} · {w.level}</span>
                                </button>
                                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                                    {f?.known ? <Chip brand>{t('عارفها', 'Known')}</Chip> : null}
                                    {f?.difficult ? <Chip>{t('صعبة', 'Hard')}</Chip> : null}
                                    <button
                                        type="button"
                                        className="m-icon-btn"
                                        aria-label={t('حفظ الكلمة', 'Save the word')}
                                        aria-pressed={Boolean(f?.saved)}
                                        onClick={() => apply(setSaved(srs, w.id, !f?.saved, today))}
                                    >
                                        <span aria-hidden="true">{f?.saved ? '★' : '☆'}</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
                {hits.length > 60 ? (
                    <p className="m-small" style={{ marginTop: 8 }}>
                        {t('أول 60 نتيجة. ضيّق البحث تشوف الباقي.', 'The first 60 results. Narrow the search for the rest.')}
                    </p>
                ) : null}
                {hits.length === 0 ? (
                    <p className="m-body">{t('مفيش كلمة بالبحث ده.', 'No word matches that search.')}</p>
                ) : null}
            </Card>

            <Dialog open={Boolean(open)} title={open ? open.word : ''} onClose={() => setOpen(null)}>
                {open ? (
                    <div className="m-stack">
                        <div className="m-spread" style={{ alignItems: 'center' }}>
                            <div>
                                <h2 className="m-display" dir="ltr" style={{ textAlign: 'start' }}>{open.word}</h2>
                                {open.ipa ? <p className="m-small" dir="ltr" style={{ textAlign: 'start' }}>{open.ipa}</p> : null}
                            </div>
                            <PronButton id={open.id} />
                        </div>
                        <p className="m-body">{open.meaning.ar}</p>
                        <p className="m-small">{t('في جملة', 'In a sentence')}</p>
                        <div className="m-spread">
                            <p className="m-body" dir="ltr" style={{ textAlign: 'start' }}>{open.example}</p>
                            <SpeakButton text={`${open.word}. ${open.example}`} />
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <Chip>{open.level}</Chip>
                            <Chip>{open.category}</Chip>
                        </div>
                        <Button block variant="brand" onClick={() => apply(setSaved(srs, open.id, !flags(open.id)?.saved, today))}>
                            {flags(open.id)?.saved ? t('شيلها من المحفوظة', 'Remove from saved') : t('احفظ الكلمة', 'Save the word')}
                        </Button>
                        <Button block variant="quiet" onClick={() => apply(setKnown(srs, open.id, !flags(open.id)?.known, today))}>
                            {flags(open.id)?.known ? t('مش عارفها', 'Not known') : t('أنا عارفها', 'I know this')}
                        </Button>
                        <Button block variant="quiet" onClick={() => apply(setDifficult(srs, open.id, !flags(open.id)?.difficult, today))}>
                            {flags(open.id)?.difficult ? t('شيل علامة الصعبة', 'Clear the hard mark') : t('علّمها صعبة', 'Mark as difficult')}
                        </Button>
                        <Note>
                            {t('المحفوظة والصعبة بتتخزن على الجهاز، وبتفضل معاك في المراجعة.', 'Saved and difficult words are stored on the device and stay with you in the review.')}
                        </Note>
                        <Button block variant="ghost" onClick={() => setOpen(null)}>{t('اقفل', 'Close')}</Button>
                    </div>
                ) : null}
            </Dialog>

            <Button block variant="quiet" onClick={props.onBack}>{t('رجوع للتدريب', 'Back to practice')}</Button>
        </Screen>
    );
}
