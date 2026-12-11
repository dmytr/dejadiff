import { api, prPath } from './api';
import type { PR } from './types';

// An ignore keeps a pull request out of the inbox, the bell and the
// notifications until the user un-ignores it: no event wakes it. At is when
// the user ignored it, which the row badge shows. The server keeps it with
// the pull request.
export interface Ignore {
  at: string;
}

// ignore ignores the pull request the flag says, or un-ignores it when the
// flag says so. No event wakes an ignored one: only the user un-ignores. It
// answers the pull request stored.
export const ignore = (ref: { owner: string; repo: string; number: number }, on: boolean) =>
  api<PR>(`${prPath(ref)}/ignore`, { method: 'PUT', body: { on } });

// ignoredSince is the badge text of an ignored pull request: when the user
// ignored it, in the day-count the idle badge uses, as "ignored 3d ago", or
// "ignored today" within the day.
export const ignoredSince = (z: { at: string }) => {
  const days = Math.floor((Date.now() - Date.parse(z.at)) / 86400000);
  return days >= 1 ? `ignored ${days}d ago` : 'ignored today';
};
