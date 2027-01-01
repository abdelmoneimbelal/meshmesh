/**
 * One place that answers the system back button and the Escape key.
 *
 * The shell asks `window.__meshBack()` and gets one word back: 'sheet' when a
 * sheet was closed, 'nav' when a screen was popped, 'exit' when there is
 * nothing left to go back to. So the order is the learner's: the sheet in front
 * of him, then his screens one at a time, and the app only leaves from home.
 */
type Closer = () => void;

const sheets: Closer[] = [];
let navigate: (() => 'nav' | 'exit') | null = null;
let installed = false;

function install() {
    if (installed || typeof window === 'undefined') return;
    installed = true;
    (window as unknown as { __meshBack: () => string }).__meshBack = () => {
        const top = sheets[sheets.length - 1];
        if (top) {
            top();
            return 'sheet';
        }
        return navigate ? navigate() : 'exit';
    };
    window.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !sheets.length) return;
        event.preventDefault();
        sheets[sheets.length - 1]();
    });
}

/** A sheet registers its close for as long as it is open; the last one wins. */
export function holdSheet(close: Closer): () => void {
    install();
    const held = () => close();
    sheets.push(held);
    return () => {
        const at = sheets.lastIndexOf(held);
        if (at >= 0) sheets.splice(at, 1);
    };
}

/** The screens register how to go back one step. */
export function holdHistory(step: () => 'nav' | 'exit') {
    install();
    navigate = step;
}
