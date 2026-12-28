/* A primary link to /#install copies the commands instead of jumping: the first paragraph of the
   first terminal, or of the
   terminal next to it when the link sits in the install block. Without a terminal it stays a
   link. */
import { $, $$, copies } from './dom.js';

export default function copyInstall(scope, terminal) {
  $$('a.button.primary[href$="#install"]', scope).forEach((a) => copies(a, () => {
    const from = terminal || $('.install .term');
    const first = from && $('.term-lines p', from);
    return first ? $$('code', first).map((c) => c.textContent).join('\n') : '';
  }));
}
