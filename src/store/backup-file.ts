/**
 * Getting a backup out of the app and back in as a file.
 *
 * On the phone the WebView hands the bytes to the shell, which opens the system
 * "save as" picker: no storage permission, and the learner chooses where the
 * file goes. In a plain browser, and as a fallback, the same bytes become a
 * download. Reading a backup back is a file input, which the shell opens with
 * the system document picker.
 */

export type SaveMethod = 'bridge' | 'download' | 'none';

type Bridge = { saveFile: (name: string, base64: string) => boolean };

/** meshmesh-backup-2027-01-01.json */
export function backupFileName(createdAt: string): string {
    const day = createdAt.slice(0, 10);
    return `meshmesh-backup-${/^\d{4}-\d{2}-\d{2}$/.test(day) ? day : 'file'}.json`;
}

/** Base64 of the UTF-8 bytes, which is what the shell decodes. */
export function toBase64(text: string): string {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return typeof btoa === 'function' ? btoa(binary) : '';
}

/**
 * Save the backup as a file. Returns which route was used, so the screen can
 * say what happened instead of guessing.
 */
export function saveBackupFile(json: string, createdAt: string): { method: SaveMethod; name: string } {
    const name = backupFileName(createdAt);
    const bridge = (window as unknown as { MeshmeshFiles?: Bridge }).MeshmeshFiles;
    if (bridge && typeof bridge.saveFile === 'function') {
        try {
            if (bridge.saveFile(name, toBase64(json))) return { method: 'bridge', name };
        } catch {
            /* fall through to the download */
        }
    }
    try {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 10000);
        return { method: 'download', name };
    } catch {
        return { method: 'none', name };
    }
}
