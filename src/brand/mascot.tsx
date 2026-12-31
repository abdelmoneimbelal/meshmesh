/**
 * Meshmesh — a ginger kitten: cream muzzle and chest, big eyes, small pink nose.
 * One artwork, four moods, so the character never drifts between screens.
 */
export type Mood = 'idle' | 'happy' | 'cheer' | 'sad';

export const AVATAR_TINTS: { id: string; fur: string; cream: string; ear: string }[] = [
    { id: 'ember', fur: '#F3A15C', cream: '#FCE3CB', ear: '#E08F4C' },
    { id: 'slate', fur: '#9AA6B2', cream: '#EDF1F5', ear: '#7C8794' },
    { id: 'mint', fur: '#7FD6B4', cream: '#E7FAF1', ear: '#5FB695' },
    { id: 'sky', fur: '#8FB8F0', cream: '#E7F0FE', ear: '#6C97D4' },
    { id: 'plum', fur: '#C39BE0', cream: '#F4EAFB', ear: '#A67CC6' },
    { id: 'sand', fur: '#E3C88E', cream: '#FBF1DC', ear: '#C9AC6E' },
];

/** The mascot's face, recoloured: the same character, six coats, no emoji font involved. */
export function Avatar(props: { id: string; size?: number; className?: string }) {
    const size = props.size || 56;
    const tint = AVATAR_TINTS.find((x) => x.id === props.id) || AVATAR_TINTS[0];
    const face =
        '<path d="M26 46 L19 12 L52 32 Z" fill="' + tint.fur + '" stroke="' + tint.fur + '" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M94 46 L101 12 L68 32 Z" fill="' + tint.fur + '" stroke="' + tint.fur + '" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M29 42 L25 23 L44 34 Z" fill="' + tint.cream + '"/>' +
        '<path d="M91 42 L95 23 L76 34 Z" fill="' + tint.cream + '"/>' +
        '<ellipse cx="60" cy="64" rx="41" ry="37" fill="' + tint.fur + '"/>' +
        '<ellipse cx="60" cy="77" rx="20" ry="14" fill="' + tint.cream + '"/>' +
        '<circle cx="46" cy="62" r="5.4" fill="#3B2417"/><circle cx="74" cy="62" r="5.4" fill="#3B2417"/>' +
        '<circle cx="47.8" cy="60" r="1.7" fill="#fff"/><circle cx="75.8" cy="60" r="1.7" fill="#fff"/>' +
        '<path d="M56.5 72 h7 l-3.5 4.2 z" fill="#C9603C"/>' +
        '<path d="M60 76 v4 M60 80 q-6 5 -11 1 M60 80 q6 5 11 1" fill="none" stroke="#8A5330" stroke-width="2.6" stroke-linecap="round"/>';
    return (
        <span
            className={props.className}
            style={{ display: 'inline-grid', placeItems: 'center', width: size, height: size, borderRadius: size * 0.28, background: 'color-mix(in srgb, ' + tint.fur + ' 18%, var(--m-surface))', overflow: 'hidden' }}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: '<svg viewBox="10 8 100 92" width="' + size + '" height="' + size + '">' + face + '</svg>' }}
        />
    );
}

const BASE =
    '<path d="M96 92 q16 2 12 -16 q-2 -8 -8 -6" fill="none" stroke="#E08F4C" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M26 46 L19 12 L52 32 Z" fill="#F3A15C" stroke="#F3A15C" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M94 46 L101 12 L68 32 Z" fill="#F3A15C" stroke="#F3A15C" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M29 42 L25 23 L44 34 Z" fill="#F8C6A5"/>' +
    '<path d="M91 42 L95 23 L76 34 Z" fill="#F8C6A5"/>' +
    '<ellipse cx="60" cy="64" rx="41" ry="37" fill="#F3A15C"/>' +
    '<ellipse cx="33" cy="74" rx="8" ry="5" fill="#EE7F5A" opacity="0.28"/>' +
    '<ellipse cx="87" cy="74" rx="8" ry="5" fill="#EE7F5A" opacity="0.28"/>' +
    '<ellipse cx="60" cy="77" rx="20" ry="14" fill="#FCE3CB"/>';

const EYES = '<circle cx="46" cy="62" r="5.4" fill="#3B2417"/><circle cx="74" cy="62" r="5.4" fill="#3B2417"/><circle cx="47.8" cy="60" r="1.7" fill="#fff"/><circle cx="75.8" cy="60" r="1.7" fill="#fff"/>';
const NOSE = '<path d="M56.5 72 h7 l-3.5 4.2 z" fill="#C9603C"/>';
const WHISKERS = '<g stroke="#C98A5A" stroke-width="2" stroke-linecap="round" opacity="0.85"><path d="M22 66 h-9 M22 72 h-8 M98 66 h9 M98 72 h8"/></g>';
const SMILE = '<path d="M60 76 v4 M60 80 q-6 5 -11 1 M60 80 q6 5 11 1" fill="none" stroke="#8A5330" stroke-width="2.6" stroke-linecap="round"/>';
const HAPPY_EYES = '<g fill="none" stroke="#3B2417" stroke-width="3.6" stroke-linecap="round"><path d="M40 62 q6 -8 12 0"/><path d="M68 62 q6 -8 12 0"/></g>';
const HAPPY_MOUTH = '<path d="M49 79 q11 14 22 0 q-11 6 -22 0 z" fill="#B4472B"/><path d="M55 86 q5 4 10 0 q-5 2 -10 0 z" fill="#F58F8F"/>';
const SPARKS =
    '<g fill="#F7B32B"><path d="M18 26 l2.6 5.6 5.9 0.6 -4.4 4 1.2 5.8 -5.3 -3 -5.3 3 1.2 -5.8 -4.4 -4 5.9 -0.6 z"/>' +
    '<path d="M100 20 l2 4.4 4.6 0.5 -3.5 3.1 1 4.6 -4.1 -2.4 -4.1 2.4 1 -4.6 -3.5 -3.1 4.6 -0.5 z"/>' +
    '<path d="M104 84 l1.8 3.8 4 0.4 -3 2.7 0.8 4 -3.6 -2.1 -3.6 2.1 0.8 -4 -3 -2.7 4 -0.4 z"/></g>';

const FACE: Record<Mood, string> = {
    idle: BASE + EYES + NOSE + SMILE + WHISKERS,
    happy: BASE + HAPPY_EYES + NOSE + HAPPY_MOUTH + WHISKERS,
    cheer: BASE + HAPPY_EYES + NOSE + HAPPY_MOUTH + WHISKERS + SPARKS,
    sad: BASE + '<g><ellipse cx="46" cy="63" rx="4.6" ry="5.4" fill="#3B2417"/><ellipse cx="74" cy="63" rx="4.6" ry="5.4" fill="#3B2417"/><circle cx="47.5" cy="61" r="1.5" fill="#fff"/><circle cx="75.5" cy="61" r="1.5" fill="#fff"/><g stroke="#3B2417" stroke-width="3" stroke-linecap="round" opacity="0.75"><path d="M39 51 l12 4"/><path d="M81 51 l-12 4"/></g></g>' + NOSE + '<path d="M53 84 q7 -4 14 0" fill="none" stroke="#8A5330" stroke-width="2.6" stroke-linecap="round"/>' + WHISKERS,
};

export function Mascot(props: { mood?: Mood; size?: number; className?: string }) {
    const mood = props.mood || 'idle';
    const size = props.size || 96;
    return (
        <span
            className={props.className}
            style={{ display: 'inline-block', width: size, height: size }}
            aria-hidden="true"
            dangerouslySetInnerHTML={{
                __html: `<svg viewBox="0 0 120 120" width="${size}" height="${size}" style="display:block">${FACE[mood]}</svg>`,
            }}
        />
    );
}

/** The mark: the kitten's face, cropped and simplified for small sizes. */
export function Mark(props: { size?: number }) {
    const size = props.size || 40;
    return (
        <span
            style={{ display: 'inline-grid', placeItems: 'center', width: size, height: size, borderRadius: size * 0.3, background: 'var(--m-brand)', overflow: 'hidden' }}
            aria-hidden="true"
            dangerouslySetInnerHTML={{
                __html: `<svg viewBox="8 6 104 100" width="${size}" height="${size}"><g>${BASE}${EYES}${NOSE}${WHISKERS}</g></svg>`,
            }}
        />
    );
}
