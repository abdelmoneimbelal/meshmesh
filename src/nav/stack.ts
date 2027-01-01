/** The app's own history, so the hardware back button walks it instead of
 *  leaving the app. Pure functions: the screens own the state, this owns the
 *  rules, and the tests drive it without a browser. */
import type { Route } from './tabbar';

export const ROOT: Route = 'home';

/** Where the app starts: home, then the screen it was asked to open, so back
 *  from a notification lands on home instead of leaving the app. */
export function startStack(entry: Route | null | undefined): Route[] {
    if (!entry || entry === ROOT) return [ROOT];
    return [ROOT, entry];
}

export function currentRoute(stack: Route[]): Route {
    return stack.length ? stack[stack.length - 1] : ROOT;
}

/** Going somewhere already in front of him is not a new step. */
export function pushRoute(stack: Route[], next: Route): Route[] {
    if (currentRoute(stack) === next) return stack;
    return [...stack, next];
}

/** One step back. At the root there is nowhere left, which is the only case
 *  where the shell may leave the app. */
export function popRoute(stack: Route[]): { stack: Route[]; exited: boolean } {
    if (stack.length <= 1) return { stack: stack.length ? stack : [ROOT], exited: true };
    return { stack: stack.slice(0, -1), exited: false };
}

/** Tapping a tab is a root move: the tab's own page, with home underneath. */
export function tabStack(tab: Route): Route[] {
    return tab === ROOT ? [ROOT] : [ROOT, tab];
}
