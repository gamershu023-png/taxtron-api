// Content of belvoid.com/gantt: what Belvoid Gantt is, its guide and its policies. Built into guard/ by scripts/build-guard.mjs.
// Prices, scopes and claims must match belvoid-gantt/listing/listing.json and belvoid-gantt/manifest.yml (checked in tests).
import { productHero, GANTT_LISTING } from "./site-products.mjs";

const UPDATED = "23 December 2026";
const MAIL = "bliss@belvoid.com";
const mail = (subject, text = MAIL) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subject)}">${text}</a>`;

const STATUS = GANTT_LISTING ? "" : `<div class="callout"><strong>Not released yet.</strong> Belvoid Gantt is not on the Atlassian Marketplace so far. Prices are planned and can change before release. To hear when it is out, email ${mail("Belvoid Gantt release")}.</div>`;

const page = (key, path, name, title, description) => ({ key: "gantt-" + key, file: `gantt/${key}.html`, path, name, title: `${title} | Belvoid Gantt`, description, brand: "gantt", updated: UPDATED, lastmod: "2026-12-23" });
export const GANTT_PAGES = [
  { ...page("index", "/gantt", "Belvoid Gantt", "", "A Gantt chart for Jira Cloud with critical path, baselines, workload and a preview of every date change before it reaches Jira. No external servers."), title: "Belvoid Gantt: Gantt chart and critical path for Jira Cloud" },
  page("docs", "/gantt/docs", "Guide", "Guide", "How to open a plan, schedule issues, link them, preview and apply changes, compare baselines, export, and which Jira permissions Belvoid Gantt uses."),
  page("privacy", "/gantt/privacy", "Privacy", "Privacy policy", "Belvoid Gantt keeps plan data in Jira and in Atlassian's own app storage. Belvoid receives none of it."),
  page("terms", "/gantt/terms", "Terms", "Terms", "Terms for using Belvoid Gantt on Jira Cloud, next to the Atlassian Marketplace Terms of Use.")
];

export const GANTT_TIERS = [
  ["1 to 10 users", "Free"],
  ["11 to 100 users", "$1.25"],
  ["101 to 250 users", "$1.00"],
  ["251 to 1,000 users", "$0.80"],
  ["1,001 users and more", "$0.60"]
];

const FAQ = [
  ["Do I need to set anything up?", "No. Open the app in a project and the issues appear with the dates they already have. It finds the Start date and Due date fields and the site's Blocks links by itself. A Jira admin can choose other fields in the settings."],
  ["What if our issues have no dates?", "Click Auto-plan. It gives every open issue without dates a first schedule, based on what the issue waits for, its time estimate and who it is assigned to. You can adjust it before anything is saved to Jira."],
  ["Can it change Jira by accident?", "Moving bars changes nothing in Jira. Changes wait in a list until you click Apply to Jira, and the last Apply can be undone. Only dependency links are created or removed right away, after a confirmation."],
  ["Which users are billed?", "Atlassian bills Marketplace apps for every Jira user on the site, not only for the people who open the app. Sites with up to 10 users pay nothing."],
  ["Does our data leave Atlassian?", "No. The app has no external servers and no external network access."]
];

const SHOT = (name, alt) => `<img src="/guard/gantt/${name}.webp" alt="${alt}" width="1840" height="900" loading="lazy" style="width:100%;height:auto;border:1px solid var(--line);border-radius:var(--radius)">`;

export function ganttPages({ layout, docPage }) {
  const P = Object.fromEntries(GANTT_PAGES.map((p) => [p.key.slice(6), p]));
  const index = layout(P.index, `
${productHero("gantt", {
  heading: "See what a delay does before it reaches Jira.",
  lead: "Belvoid Gantt turns your Jira issues into a plan you can move. Drag one task, watch everything that depends on it follow, check the list of changes, and only then apply it.",
  cta: `${GANTT_LISTING ? `<a class="btn btn-solid" href="${GANTT_LISTING}">Get it on the Marketplace</a>` : `<a class="btn btn-solid" href="mailto:${MAIL}?subject=${encodeURIComponent("Belvoid Gantt release")}">Tell me when it is out</a>`}<a class="btn btn-line" href="/gantt/docs">Read the guide</a>`,
  note: GANTT_LISTING ? "Free for up to 10 users." : "Not on the Atlassian Marketplace yet."
})}

<section class="tint" id="features"><div class="wrap">
  <div class="sec-head"><h2>The tasks that decide your end date, in red</h2>
  <p class="lead">Belvoid Gantt reads the dates and links that are already in your issues. The summary shows when the plan ends, what is overdue and what still has no dates.</p></div>
  ${SHOT("critical-path", "Gantt chart of a customer portal project. Five tasks on the critical path are red, and arrows show what waits for what.")}
</div></section>

<section><div class="wrap">
  <div class="sec-head"><h2>Every change on one list, before you apply it</h2>
  <p class="lead">Here one task moved by three work days, and four others moved with it. If somebody changed an issue in Jira in the meantime, that issue is left alone and you are told. One click undoes the last Apply.</p></div>
  ${SHOT("preview", "A dialog lists five date changes with old and new dates. One was moved by hand and four were pushed by a dependency.")}
</div></section>

<section class="tint"><div class="wrap">
  <div class="sec-head"><h2>What slipped, and who has too much to do</h2>
  <p class="lead">Save a baseline when the plan is agreed. Later, grey lines show the old dates and labels show the slip in work days. The workload view adds up the remaining hours for each person and day.</p></div>
  ${SHOT("baseline-workload", "The chart with a baseline shows two tasks four work days late. Below it, hours per person and day, with three days over capacity.")}
</div></section>

<section id="prices"><div class="wrap">
  <div class="sec-head"><h2>${GANTT_LISTING ? "Prices" : "Planned prices"}</h2><p class="lead">Per user and month, in US dollars, billed by Atlassian. As with other Marketplace apps, each price applies to the users within its range.</p></div>
  <div class="table-wrap fit"><table>
    <thead><tr><th scope="col">Jira users on the site</th><th scope="col">Price per user per month</th></tr></thead>
    <tbody>
${GANTT_TIERS.map(([users, price]) => `      <tr><td>${users}</td><td>${price}</td></tr>`).join("\n")}
    </tbody>
  </table></div>
  <p class="note">Example: 50 users cost $62.50 a month. Every feature is in every size.${GANTT_LISTING ? "" : " Prices are pending approval of the Marketplace listing."}</p>
</div></section>

<section class="tint" id="questions"><div class="wrap narrow">
  <div class="sec-head"><h2>Questions</h2></div>
  <div>
    ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n    ")}
  </div>
</div></section>`, { faq: FAQ });

  const docs = docPage(P.docs, {
    eyebrow: "Belvoid Gantt", heading: "Guide",
    intro: "From the first chart to an applied plan, plus the settings, the limits and the permissions.",
    toc: [["start", "Your first plan"], ["schedule", "Schedule issues"], ["links", "Dependencies"], ["apply", "Preview, apply, undo"], ["path", "Critical path"], ["baselines", "Baselines"], ["workload", "Workload"], ["views", "Choose what to show"], ["export", "Export"], ["settings", "Site settings"], ["permissions", "Permissions"], ["limits", "Known limits"], ["trouble", "Troubleshooting"], ["support", "Support"]],
    content: `
${STATUS}
<h2 id="start">Your first plan</h2>
<ol>
  <li>A Jira admin installs the app and approves its permissions.</li>
  <li>Open a project and choose <em>Belvoid Gantt</em> in its menu. To plan across projects, open it from <em>Apps</em> and pick a project, a board, a filter or your own JQL.</li>
  <li>Issues with dates appear as bars. Issues without dates are counted as <em>unscheduled</em>. Click <em>Auto-plan</em> to give them all a first schedule, or click in an issue's empty row to place one bar.</li>
  <li>Adjust the bars. When the plan looks right, click <em>Preview diff</em>, then <em>Apply to Jira</em>.</li>
</ol>

<h2 id="schedule">Schedule issues</h2>
<ul>
  <li><strong>Move</strong> a bar by dragging it. It keeps its length in work days and never starts on a day off.</li>
  <li><strong>Change the length</strong> by dragging either end.</li>
  <li><strong>Type dates</strong> in the details panel, which opens when you click an issue.</li>
  <li><strong>Use the keyboard:</strong> Alt with the left or right arrow moves the selected bar by one work day. Add Shift to move only its due date. Ctrl+Z and Ctrl+Y undo and redo.</li>
  <li><strong>Move an epic</strong> to move all of its open issues. An epic's own bar always runs from its first issue to its last.</li>
</ul>
<p><strong>Auto-plan</strong> places each unscheduled issue after everything it waits for, starting today or when its sprint starts. Its length comes from the remaining time estimate, or one day without an estimate. A person gets one issue at a time, around the work they already have. Issues nobody is assigned to can overlap.</p>

<h2 id="links">Dependencies</h2>
<p>Dependencies are normal Jira issue links of the type <em>Blocks</em>. Create one by dragging from the dot at the end of a bar to another bar, or by typing an issue key in the details panel. The app asks first, then creates the link in Jira right away. Links that would go round in a circle are refused, and circles that already exist in Jira are reported and ignored.</p>
<p>With <em>Auto-cascade</em> on, moving an issue pushes everything that depends on it. If existing dates break a link, the button <em>Fix conflicts</em> moves the dependent issues later.</p>

<h2 id="apply">Preview, apply, undo</h2>
<p>Date changes wait in your browser until you apply them. <em>Preview diff</em> lists each issue with its old date, its new date and the reason. <em>Apply to Jira</em> writes the dates as you, with your own Jira permissions, so the issue history shows your name.</p>
<p>Before it writes, the app checks whether somebody else changed the same dates. Those issues are skipped and listed. If Jira refuses an issue, the reason is shown and the change stays in your list. <em>Undo last Apply</em> puts back the dates from before the last Apply of that view, whoever made it.</p>

<h2 id="path">Critical path</h2>
<p>The critical path is the chain of issues that decides the end date. If one of them slips by a day, the plan ends a day later. The details panel shows how many work days of slack every other issue has. The panel on the Jira issue itself shows the same.</p>

<h2 id="baselines">Baselines</h2>
<p>Save a baseline in <em>Settings</em> when the plan is agreed. Choose it in the toolbar to see the old dates under the bars and the slip in work days. You can keep 10 baselines for each view. People who may not see a project in Jira don't get its baseline dates either.</p>

<h2 id="workload">Workload</h2>
<p>The workload view spreads each open issue's remaining estimate over its work days and adds it up per person. Days above the hours set for the site are red. Issues without an estimate are counted separately.</p>

<h2 id="views">Choose what to show</h2>
<p>Zoom from days to quarters, search, filter by person, and use the counts for overdue, critical and unscheduled issues as filters. Bars can be coloured by schedule, status, person or issue type. A saved view keeps a JQL query under a name for everyone on the site.</p>

<h2 id="export">Export</h2>
<p>Export the whole chart as a PNG image, print it or save it as PDF through your browser, or download a CSV file for a spreadsheet. Exports are made in your browser. If they include changes you have not applied, they say so.</p>

<h2 id="settings">Site settings</h2>
<p>Jira admins can choose the start and due date fields, the link type, working days, holidays and hours per day. These settings apply to the whole site. Everyone else can see them but not change them.</p>

<h2 id="permissions">Permissions</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Scope</th><th>What Belvoid Gantt uses it for</th></tr></thead>
  <tbody>
    <tr><td><code>read:jira-work</code></td><td>Read the issues, links, projects and filters you open, and check what you are allowed to see and change.</td></tr>
    <tr><td><code>write:jira-work</code></td><td>Write start and due dates when you click Apply or Undo, and create or remove a dependency link after you confirm.</td></tr>
    <tr><td><code>read:jira-user</code></td><td>Show the names of assignees.</td></tr>
    <tr><td><code>read:board-scope:jira-software</code></td><td>List boards to choose from.</td></tr>
    <tr><td><code>read:project:jira</code></td><td>Atlassian requires it for the same list of boards.</td></tr>
    <tr><td><code>read:sprint:jira-software</code></td><td>Find the open sprints of the board you choose.</td></tr>
    <tr><td><code>read:field:jira</code></td><td>Find the Start date and Sprint fields.</td></tr>
    <tr><td><code>storage:app</code></td><td>Keep site settings, saved views, baselines and the last Apply in Atlassian's app storage.</td></tr>
  </tbody>
</table></div>
<p>The app reads and writes issues as the person who uses it. It never acts with rights of its own.</p>

<h2 id="limits">Known limits</h2>
<ul>
  <li>One chart shows up to 2,500 issues. With more, the app says so, and the critical path covers only the issues shown.</li>
  <li>Jira doesn't store a waiting time (lag) on a link, so the app can't save one.</li>
  <li>Other dependency types than finish-to-start need a Jira link type with a matching name.</li>
  <li>If somebody is kept from single issues by Jira's issue security, the keys and dates of those issues can still appear in the stored data of a baseline for a project they may browse. The chart doesn't show them.</li>
  <li>There is no Data Center version, no import from Microsoft Project and no time tracking.</li>
</ul>

<h2 id="trouble">Troubleshooting</h2>
<ul>
  <li><strong>"No Start Date field was found".</strong> A Jira admin can choose a date field in the settings. Until then you can plan due dates only.</li>
  <li><strong>"Add the field to the project's edit screen".</strong> Jira only accepts a date if the field is on the project's edit screen. A project admin can add it.</li>
  <li><strong>A grey box instead of the app.</strong> A network filter or ad blocker is stopping Atlassian's app servers. Try another network, or allow <code>*.atlassian-dev.net</code>.</li>
</ul>

<h2 id="support">Support</h2>
<p>Email ${mail("Belvoid Gantt support")}. A person replies within 24 to 48 business hours, Monday to Friday, 10:00 to 19:00 India time. For a security problem, write <code>[Security]</code> in the subject. We can't see your Jira, so describe what you did and what happened. Please leave out confidential content.</p>`
  });

  const privacy = docPage(P.privacy, {
    eyebrow: "Belvoid Gantt", heading: "Privacy policy",
    intro: "Belvoid Gantt runs on Atlassian's servers and in your browser. Belvoid receives none of your Jira data.",
    toc: [["reads", "What the app reads"], ["stores", "What it stores"], ["where", "Where it is kept"], ["we", "What Belvoid receives"], ["rights", "Your choices"], ["site", "This website"]],
    content: `
${STATUS}
<h2 id="reads">What the app reads</h2>
<p>To draw the plan, your browser reads issues straight from your Jira: summary, type, status, assignee name, parent, dates, sprint, estimates and links. It reads only what the signed-in person may see. This information is not stored by the app.</p>
<h2 id="stores">What it stores</h2>
<ul>
  <li><strong>Baselines and the last Apply:</strong> issue keys and dates, plus the name you give a baseline. No summaries and no names of people.</li>
  <li><strong>Saved views:</strong> their name and JQL query. Everyone who can open the app on your site can see them, so don't put confidential text in them.</li>
  <li><strong>Site settings:</strong> date fields, link type, working days, holidays and hours per day.</li>
  <li><strong>In your own browser:</strong> the last plan you opened and your display choices, such as the zoom.</li>
</ul>
<h2 id="where">Where it is kept</h2>
<p>Stored data is in Atlassian's app storage for your site and follows your site's data residency. The app has no external servers and can't send data to other hosts. After you uninstall it, Atlassian keeps the stored data for 28 days in case you reinstall, then deletes it. Dates you applied are part of your Jira issues and stay there.</p>
<h2 id="we">What Belvoid receives</h2>
<p>Atlassian gives us licence details for each installation, such as the site address, the number of users and the technical and billing contacts. We also receive what you write to us. We use this to provide support and to handle subscriptions. We don't sell it or use it for advertising. We keep it as long as you use the app and as tax law requires.</p>
<h2 id="rights">Your choices</h2>
<p>You can ask to see, correct or delete what we hold about you. Write to ${mail("Belvoid Gantt privacy")} and we reply within 30 days.</p>
<h2 id="site">This website</h2>
<p>These pages load Google Tag Manager, which can set cookies, only if you allow it. <a href="/privacy#cookies">See what it does and change your choice</a>. We also count page visits and clicks on buy, email and phone links as daily totals, without cookies and without keeping anything that identifies you. <a href="/privacy#website">How the count works</a>. Our hosting provider, Vercel, keeps standard server logs, which include IP addresses, to run and protect the site.</p>`
  });

  const terms = docPage(P.terms, {
    eyebrow: "Belvoid Gantt", heading: "Terms",
    intro: "These terms are between the organization that installs Belvoid Gantt and Belvoid. The Atlassian Marketplace Terms of Use apply to the purchase.",
    toc: [["licence", "Licence"], ["fees", "Prices, trials and refunds"], ["data", "Your data"], ["support", "Support and changes"], ["warranty", "Warranty"], ["liability", "Limits of liability"], ["end", "Ending"], ["general", "General"]],
    content: `
${STATUS}
<h2 id="licence">Licence</h2>
<p>While you hold a valid licence, you may install and use Belvoid Gantt on the Jira Cloud sites it covers, for your own organization and up to the licensed number of users. The licence is non-exclusive and can't be transferred or resold. Don't use the app to break the law or to interfere with Atlassian's services.</p>
<h2 id="fees">Prices, trials and refunds</h2>
<p>Atlassian bills the app at the prices on its Marketplace listing. Free use for up to 10 users and any trial are part of that listing. Refunds follow the <a href="https://www.atlassian.com/licensing/marketplace/termsofuse">Atlassian Marketplace Terms of Use</a>. When a trial or subscription ends, the app stops opening. Dates and links you applied stay in Jira.</p>
<h2 id="data">Your data</h2>
<p>Your data stays yours. The app handles it as described in the <a href="/gantt/privacy">privacy policy</a>. Changes you apply are written to Jira under your name, and you are responsible for checking them first.</p>
<h2 id="support">Support and changes</h2>
<p>Support is by email, as described in the <a href="/gantt/docs#support">guide</a>. We may update the app, and we give notice before we remove a major feature.</p>
<h2 id="warranty">Warranty</h2>
<p>We provide the app with reasonable skill and care. A schedule is a calculation from the dates, links and estimates in your Jira. It isn't a promise that work will finish on a date. Otherwise, to the extent the law allows, the app is provided "as is".</p>
<h2 id="liability">Limits of liability</h2>
<p>To the extent the law allows, neither side is liable for indirect or consequential loss, and Belvoid's total liability for the app is limited to what you paid for it in the 12 months before the claim. These limits don't apply where the law doesn't allow them.</p>
<h2 id="end">Ending</h2>
<p>You can stop at any time by uninstalling the app. We may end your use if you seriously breach these terms and don't put it right within 30 days of notice.</p>
<h2 id="general">General</h2>
<p>These terms are governed by the laws of India. The version in effect when you install or renew applies, and we give notice of important changes. Questions: ${mail("Belvoid Gantt terms")}.</p>`
  });

  return { "gantt/index.html": index, "gantt/docs.html": docs, "gantt/privacy.html": privacy, "gantt/terms.html": terms };
}
