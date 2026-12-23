import { router } from '@forge/bridge';
import { useState } from 'react';

/** Set once the app has a Marketplace listing. Until then the banner never shows. */
const REVIEW_URL: string | null = null;
const DISMISSED_KEY = 'belvoid-gantt:review-dismissed';

/** After the first successful Apply or Export. Neutral, blocks nothing, and one click hides it for good. */
export function ReviewBanner({ hasSucceeded }: { hasSucceeded: boolean }) {
  const [isDismissed, setDismissed] = useState(() => localStorage.getItem(DISMISSED_KEY) !== null);
  if (!REVIEW_URL || !hasSucceeded || isDismissed) return null;
  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, '1');
    setDismissed(true);
  };
  return (
    <div className="banner">
      <span>You can leave a review of Belvoid Gantt on the Atlassian Marketplace.</span>
      <button
        type="button"
        onClick={() => {
          void router.open(REVIEW_URL!);
          dismiss();
        }}
      >
        Write a review
      </button>
      <button type="button" className="subtle" onClick={dismiss}>
        Don’t show again
      </button>
    </div>
  );
}
