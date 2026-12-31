/** Learn, Practice and Progress in Phase 01: real screens with honest empty states. */
import React from 'react';
import { Mascot } from '../brand/mascot';
import { Card, Chip, Empty, Note, Ring, Screen } from '../ds/ui';
import { t } from '../i18n';

function Header(props: { kicker: string; title: string }) {
    return (
        <div>
            <p className="m-tiny">{props.kicker}</p>
            <h1 className="m-display">{props.title}</h1>
        </div>
    );
}

export function Learn() {
    return (
        <Screen>
            <Header kicker={t('المنهج', 'Curriculum')} title={t('التعلّم', 'Learn')} />
            <Card>
                <Empty
                    title={t('المنهج لسه بيتجهز', 'The curriculum is not here yet')}
                    line={t('وحدات A1–C2 والدروس هتتبني في المرحلة الجاية. مفيش دروس وهمية هنا.', 'The A1–C2 units and lessons are built in the next phase. No placeholder lessons here.')}
                >
                    <Mascot mood="idle" size={104} />
                </Empty>
            </Card>
            <Note>{t('الشاشة دي هتبقى خريطة المنهج: مستويات، وحدات، ودرس كل يوم.', 'This screen becomes the course map: levels, units, and one lesson a day.')}</Note>
        </Screen>
    );
}

export function Practice() {
    return (
        <Screen>
            <Header kicker={t('تدريب', 'Practice')} title={t('تدريب سريع', 'Practice')} />
            <Card>
                <Empty
                    title={t('مفيش تدريبات لسه', 'No exercises yet')}
                    line={t('الكلمات والمواقف والاستماع هييجوا مع المحتوى. مفيش حاجة بتشتغل بالمقلوب هنا.', 'Words, situations and listening arrive with the content. Nothing here pretends to work.')}
                >
                    <Mascot mood="idle" size={104} />
                </Empty>
            </Card>
        </Screen>
    );
}

export function Progress() {
    return (
        <Screen>
            <Header kicker={t('تقدّمك', 'Your progress')} title={t('تقدّمي', 'Progress')} />
            <Card>
                <div style={{ display: 'grid', placeItems: 'center', gap: 10 }}>
                    <Ring value={0} max={1} label="0%" size={112} />
                    <div>
                        <h3 className="m-head" style={{ textAlign: 'center' }}>{t('لسه مفيش بيانات', 'No data yet')}</h3>
                        <p className="m-small" style={{ marginTop: 4, textAlign: 'center' }}>
                            {t('أول ما تبدأ دروس، الأرقام دي هتبقى حقيقية: أيام متواصلة، كلمات، ووقت التعلّم.', 'Once lessons start, these become real numbers: streak, words, and study time.')}
                        </p>
                    </div>
                </div>
            </Card>
            <div className="m-stack">
                {[
                    { k: t('أيام متواصلة', 'Streak'), v: '0' },
                    { k: t('كلمات اتعلمتها', 'Words learned'), v: '0' },
                    { k: t('دقايق النهاردة', 'Minutes today'), v: '0' },
                ].map((row) => (
                    <Card key={row.k}>
                        <div className="m-spread">
                            <span className="m-body" style={{ color: 'var(--m-ink)' }}>{row.k}</span>
                            <Chip>{row.v}</Chip>
                        </div>
                    </Card>
                ))}
            </div>
            <Note>{t('الأصفار دي حقيقية: حساب جديد مفيهوش نشاط. مفيش أرقام مزوّقة.', 'These zeros are real: a new account has no activity. No invented numbers.')}</Note>
        </Screen>
    );
}
