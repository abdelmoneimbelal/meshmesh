/**
 * Backup and restore, on the device and nowhere else.
 *
 * Export writes one JSON file the learner can keep anywhere. Restore reads a
 * file, says what is in it and what is wrong with it, and only replaces the
 * device's data after every value passes the same validator the store uses.
 */
import React, { useMemo, useState } from 'react';
import { BackButton, Button, Card, Chip, Dialog, Note, Screen } from '../ds/ui';
import { formatDate, t } from '../i18n';
import { contentsSummary, exportBackup, inspectBackup, restoreBackup } from '../store/backup';
import type { Inspection } from '../store/backup';
import { saveBackupFile } from '../store/backup-file';
import { APP_VERSION } from './Settings';

const PROBLEM: Record<string, { ar: string; en: string }> = {
    'not-json': { ar: 'الملف مش JSON سليم: ممكن يكون اتقص أو اتعدّل.', en: 'The file is not valid JSON: it may be cut short or edited.' },
    'not-a-backup': { ar: 'الملف ده مش نسخة احتياطية من مشمش.', en: 'This file is not a Meshmesh backup.' },
    'newer-version': { ar: 'النسخة دي أحدث من التطبيق اللي عندك، فمش هتترجع.', en: 'This backup is newer than your app, so it will not be restored.' },
    'older-version': { ar: 'النسخة دي أقدم من اللي التطبيق بيفهمه.', en: 'This backup is older than this app understands.' },
    checksum: { ar: 'الملف اتغيّر بعد ما اتاخد: البصمة مش مطابقة.', en: 'The file changed after it was made: its checksum does not match.' },
    'no-data': { ar: 'الملف مفيهوش بيانات.', en: 'The file has no data in it.' },
    'bad-row': { ar: 'فيه جزء في الملف مش صالح، فمفيش حاجة هتترجع.', en: 'Part of the file is not valid, so nothing will be restored.' },
    ok: { ar: 'الملف سليم.', en: 'The file is intact.' },
};

export function Backup(props: { onBack: () => void }) {
    const [made, setMade] = useState<{ json: string; bytes: number; keys: string[]; createdAt: string; name: string; method: string } | null>(null);
    const [pasted, setPasted] = useState('');
    const [inspected, setInspected] = useState<Inspection | null>(null);
    const [restored, setRestored] = useState<string | null>(null);
    const [confirm, setConfirm] = useState(false);
    const [copied, setCopied] = useState(false);
    const contents = useMemo(() => contentsSummary(), []);

    const make = () => {
        const out = exportBackup(new Date(), APP_VERSION);
        const saved = saveBackupFile(out.json, out.createdAt);
        setMade({ ...out, name: saved.name, method: saved.method });
        setCopied(false);
    };

    const pickFile = async (file: File | null) => {
        if (!file) return;
        try {
            const text = await file.text();
            setPasted(text);
            setInspected(inspectBackup(text));
            setRestored(null);
        } catch {
            setInspected(null);
            setRestored('not-json');
        }
    };

    const copy = async () => {
        if (!made) return;
        try {
            await navigator.clipboard.writeText(made.json);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    const inspect = () => {
        setInspected(inspectBackup(pasted));
        setRestored(null);
    };

    const doRestore = () => {
        const result = restoreBackup(pasted);
        setConfirm(false);
        setRestored(result.ok ? 'ok' : result.problem);
    };

    return (
        <Screen>
            <BackButton label={t('رجوع للإعدادات', 'Back to settings')} onClick={props.onBack} />
            <div>
                <p className="m-tiny">{t('بياناتك', 'Your data')}</p>
                <h1 className="m-display">{t('النسخة الاحتياطية', 'Backup and restore')}</h1>
            </div>

            <Card>
                <div className="m-spread" style={{ marginBottom: 8 }}>
                    <h3 className="m-head">{t('صدّر نسخة', 'Export a backup')}</h3>
                    <Chip>{contents.length} {t('جزء', 'parts')}</Chip>
                </div>
                <p className="m-small">
                    {t(
                        'النسخة بتشمل كل حاجة محفوظة على الجهاز: حسابك، المراجعة، القواعد، القراءة والكتابة، المحادثات، النقط، الدروس، وقت التعلّم، والكلام.',
                        'The backup holds everything stored on the device: your profile, reviews, grammar practice, reading and writing, conversations, XP, lessons, learning time and speaking.',
                    )}
                </p>
                <div className="m-stack" style={{ marginTop: 12 }}>
                    <Button variant="brand" block onClick={make}>{t('نزّل ملف النسخة', 'Download the backup file')}</Button>
                    {made ? (
                        <>
                            <p className="m-small">
                                {t(
                                    `الملف: ${made.name} · ${made.keys.length} جزء · ${Math.round(made.bytes / 1024)} كيلوبايت`,
                                    `File: ${made.name} · ${made.keys.length} parts · ${Math.round(made.bytes / 1024)} KB`,
                                )}
                            </p>
                            <p className="m-small">
                                {made.method === 'bridge'
                                    ? t('اختار مكان الملف في النافذة اللي فتحت.', 'Choose where to put the file in the window that opened.')
                                    : made.method === 'download'
                                      ? t('الملف نزل في التنزيلات.', 'The file went to your downloads.')
                                      : t('التحميل مش متاح على الجهاز ده، استخدم النص تحت.', 'Downloading is not available on this device; use the text below.')}
                            </p>
                        </>
                    ) : null}
                    {made ? (
                        <details>
                            <summary className="m-small">{t('لو التحميل مش شغال: انسخ النص', 'If the download fails: copy the text')}</summary>
                            <textarea className="m-input" dir="ltr" readOnly value={made.json} rows={6} aria-label={t('نسختك', 'Your backup')} style={{ fontFamily: 'monospace', fontSize: 12, marginTop: 8 }} />
                            <Button block variant="quiet" onClick={copy}>
                                {copied ? t('اتنسخت', 'Copied') : t('انسخ النص', 'Copy the text')}
                            </Button>
                        </details>
                    ) : null}
                </div>
            </Card>

            <Card>
                <h3 className="m-head">{t('رجّع نسخة', 'Restore a backup')}</h3>
                <p className="m-small" style={{ marginTop: 4 }}>
                    {t('اختار ملف النسخة، وهنفحصه الأول. مفيش حاجة بتتغيّر قبل ما توافق.', 'Pick the backup file and it is checked first. Nothing changes until you agree.')}
                </p>
                <div className="m-stack" style={{ marginTop: 10 }}>
                    <label className="m-btn m-btn-quiet" style={{ display: 'flex', justifyContent: 'center', cursor: 'pointer' }}>
                        {t('اختار ملف النسخة', 'Choose the backup file')}
                        <input
                            type="file"
                            accept=".json,application/json"
                            style={{ display: 'none' }}
                            onChange={(e) => pickFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)}
                        />
                    </label>
                    <details>
                        <summary className="m-small">{t('أو الصق نص النسخة', 'Or paste the backup text')}</summary>
                        <textarea
                            className="m-input"
                            dir="ltr"
                            value={pasted}
                            onChange={(e) => {
                                setPasted(e.target.value);
                                setInspected(null);
                                setRestored(null);
                            }}
                            rows={6}
                            placeholder={t('الصق هنا', 'Paste here')}
                            aria-label={t('نص النسخة', 'The backup text')}
                            style={{ fontFamily: 'monospace', fontSize: 12, marginTop: 8 }}
                        />
                        <Button block variant="quiet" disabled={!pasted.trim()} onClick={inspect}>
                            {t('افحص النص', 'Check the text')}
                        </Button>
                    </details>

                    {inspected ? (
                        <div>
                            <Chip brand={inspected.ok}>{t(PROBLEM[inspected.problem].ar, PROBLEM[inspected.problem].en)}</Chip>
                            {inspected.createdAt ? (
                                <p className="m-small" style={{ marginTop: 6 }}>
                                    {t(`اتاخدت في ${formatDate(new Date(inspected.createdAt))} · نسخة ${inspected.version}`, `Made on ${formatDate(new Date(inspected.createdAt))} · version ${inspected.version}`)}
                                </p>
                            ) : null}
                            {inspected.badKeys.length ? (
                                <p className="m-small" style={{ marginTop: 6 }}>
                                    {t(`الأجزاء المش صالحة: ${inspected.badKeys.length}`, `Parts that are not valid: ${inspected.badKeys.length}`)}
                                </p>
                            ) : null}
                            {inspected.ok ? (
                                <div className="m-stack" style={{ marginTop: 8 }}>
                                    <p className="m-tiny">{t('اللي هيرجع', 'What would come back')}</p>
                                    {inspected.summary.map((row) => (
                                        <p key={row.key} className="m-small">· {t(row.label.ar, row.label.en)}</p>
                                    ))}
                                    <Button variant="brand" block onClick={() => setConfirm(true)}>
                                        {t('رجّع البيانات دي', 'Restore this data')}
                                    </Button>
                                </div>
                            ) : null}
                        </div>
                    ) : null}

                    {restored ? (
                        <Note>
                            {restored === 'ok'
                                ? t('اترجعت البيانات. اقفل التطبيق وافتحه تاني عشان كل الشاشات تقراها.', 'The data is back. Close and reopen the app so every screen reads it.')
                                : t(PROBLEM[restored] ? PROBLEM[restored].ar : PROBLEM['bad-row'].ar, PROBLEM[restored] ? PROBLEM[restored].en : PROBLEM['bad-row'].en)}
                        </Note>
                    ) : null}
                </div>
            </Card>

            <Note>
                {t(
                    'النسخة دي بتتولد وتتقرا على الجهاز بس. مفيش رفع ومفيش سيرفر ومفيش حساب. اللي بتحفظه إنت اللي بترجعه.',
                    'This backup is made and read on the device alone. Nothing is uploaded, there is no server and no account. What you keep is what you can restore.',
                )}
            </Note>

            <Dialog
                open={confirm}
                title={t('تأكيد الرجوع', 'Confirm the restore')}
                onClose={() => setConfirm(false)}
                actions={
                    <>
                        <Button variant="quiet" onClick={() => setConfirm(false)}>{t('إلغاء', 'Cancel')}</Button>
                        <Button variant="brand" onClick={doRestore}>{t('أكّد الرجوع', 'Confirm the restore')}</Button>
                    </>
                }
            >
                <p className="m-body">
                    {t(
                        'البيانات اللي على الجهاز دلوقتي هتتبدّل باللي في النسخة. مفيش رجوع بعد كده غير بنسخة تانية.',
                        'The data on this device will be replaced by the backup. There is no undo except another backup.',
                    )}
                </p>
            </Dialog>
        </Screen>
    );
}
