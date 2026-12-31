/**
 * Bidi text splitting.
 *
 * Arabic paragraphs in this app quote English constantly: example sentences,
 * words, whole explanations. A Latin run inside an RTL paragraph gets its
 * trailing full stop or question mark resolved to the paragraph direction, so
 * the punctuation lands on the wrong side. The fix is to isolate each Latin run
 * as its own left-to-right unit, punctuation included.
 */

const LATIN_START = /[A-Za-z0-9]/;
const LATIN_BODY = /[A-Za-z0-9 .,'’"!?;:()\-/&%$]/;

export type Run = { latin: boolean; text: string };

/**
 * Splits text into Arabic and Latin runs. A Latin run keeps its internal spaces
 * and its trailing punctuation, because that punctuation belongs to the run and
 * must be laid out with it.
 */
export function splitBidi(text: string): Run[] {
    const runs: Run[] = [];
    let i = 0;
    let buffer = '';
    const flush = () => {
        if (buffer) runs.push({ latin: false, text: buffer });
        buffer = '';
    };
    while (i < text.length) {
        const ch = text[i];
        if (LATIN_START.test(ch)) {
            // Collect a Latin run: it starts at a letter or digit and continues
            // while the characters are Latin, digits, spaces or ASCII punctuation.
            let run = '';
            let j = i;
            while (j < text.length && LATIN_BODY.test(text[j])) {
                run += text[j];
                j++;
            }
            // Trailing spaces are not part of the run.
            run = run.replace(/\s+$/, '');
            j = i + run.length;
            if (run.trim()) {
                flush();
                runs.push({ latin: true, text: run });
            } else {
                buffer += run;
            }
            i = j;
        } else {
            buffer += ch;
            i++;
        }
    }
    flush();
    return runs;
}
