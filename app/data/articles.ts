export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  project: 'combie' | 'indoorgolfsimulator';
  // Trusted HTML written in this repo. External links are dofollow on purpose.
  body: string;
}

const ext = (href: string, text: string) =>
  `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

export const articles: Article[] = [
  {
    slug: 'building-combie-milestone-payments',
    title: 'Building Combie: milestone payments for tradespeople',
    description: 'Why I started Combie (formerly SharePay), a Dutch platform where clients set money aside per milestone and tradespeople get paid after approval.',
    date: '2026-12-08',
    project: 'combie',
    body: `
<p>${ext('https://combie.nl', 'Combie')} started as a side project called SharePay. The idea is simple: on a renovation job, the client sets the money for each milestone aside before work starts. When the milestone is done and the client approves it, the money goes to the tradesperson.</p>

<h2>The problem with deposits and invoices</h2>
<p>Tradespeople usually pick one of two options. They ask for a deposit, or they invoice afterwards. Both leave someone exposed.</p>
<ul>
  <li><strong>A deposit</strong> covers only part of the job, and a large one makes new clients hesitate. They are paying someone they just met.</li>
  <li><strong>Invoicing afterwards</strong> means the tradesperson does the work first and then waits, sends reminders, and hopes.</li>
</ul>
<p>Combie takes a third route. The client does not pay the tradesperson upfront. They set the money aside at Combie. The tradesperson can see it is there. The client knows it only moves after they approve the work.</p>

<h2>How a job runs through Combie</h2>
<ol>
  <li><strong>Quote with milestones.</strong> The job is split into steps with an amount per step. A bathroom might be demolition, pipework and tiling, and finishing. The client reads the quote and the terms and signs digitally.</li>
  <li><strong>The client sets the money aside.</strong> Per milestone, paid upfront with iDEAL. The money is held separately per job and per milestone.</li>
  <li><strong>Mark done, get paid.</strong> The tradesperson marks the milestone as done. The client approves and the amount is paid out. No invoice, no reminder.</li>
</ol>

<h2>The edge cases matter most</h2>
<p>Most payment disputes in renovation are not about the happy path. They are about extra work and silence. So the product handles those explicitly:</p>
<ul>
  <li><strong>Extra work</strong> is added in Combie with a price. Work only starts after the client agrees, so there is no "we discussed it on site" argument later.</li>
  <li><strong>A client who doesn't respond.</strong> The terms state after how many days a milestone counts as approved. After that, the amount is paid out.</li>
  <li><strong>Disagreement.</strong> Only the money for that one milestone is paused. If both sides can't agree, an independent expert looks at the work and decides.</li>
</ul>

<h2>Where it stands</h2>
<p>Combie is running a pilot that is free for tradespeople. It starts with one tradesperson and one client per job; working with several tradespeople on one job comes later. If you are a Dutch tradesperson, you can sign up on the ${ext('https://combie.nl/pilot', 'Combie pilot page')}.</p>
<p>For background reading, combie.nl has guides (in Dutch) on ${ext('https://combie.nl/gidsen/betalen-per-mijlpaal', 'paying per milestone')} and ${ext('https://combie.nl/gidsen/meerwerk-afspreken', 'agreeing on extra work')}.</p>
`,
  },
  {
    slug: 'deposit-invoice-or-escrow-renovation',
    title: 'Deposit, invoice afterwards or escrow? Getting paid on renovation jobs',
    description: 'A plain comparison of the three ways tradespeople get paid, and why escrow per milestone protects both the tradesperson and the client.',
    date: '2026-12-08',
    project: 'combie',
    body: `
<p>If you do renovation work, how you get paid shapes everything: how fast clients say yes, how long you wait for your money, and how messy a disagreement gets. Here are the three common options side by side.</p>

<h2>1. Invoice afterwards</h2>
<p>Easy for the client to accept. They pay nothing until the work is done. But you carry all the risk. You buy materials, do the work, and then wait. If the client stalls, you are chasing an unpaid invoice. Combie wrote a Dutch guide on ${ext('https://combie.nl/gidsen/klant-betaalt-niet', 'what to do when a client doesn\'t pay')}.</p>

<h2>2. Deposit</h2>
<p>A deposit gets part of the money in before you start. The rest is still an invoice afterwards. And a large deposit makes clients hesitate, especially new ones: they are handing money to someone they just met. For what is normal and what the law says in the Netherlands, see ${ext('https://combie.nl/gidsen/aanbetaling-verbouwing', 'this guide on renovation deposits')}.</p>

<h2>3. Escrow per milestone</h2>
<p>With escrow, a neutral party holds the money. The client pays upfront, but not to you. The money is released per milestone once the client approves the work.</p>
<ul>
  <li><strong>You</strong> know the full amount is there before you start a milestone.</li>
  <li><strong>The client</strong> knows the money only moves after they approve.</li>
  <li><strong>A dispute</strong> freezes only one milestone, not the whole job.</li>
</ul>
<p>${ext('https://combie.nl/gidsen/geld-veilig-verbouwing', 'How escrow keeps money safe during a renovation')} explains it with an example.</p>

<h2>Comparison</h2>
<table>
  <thead><tr><th>What you want</th><th>Invoice after</th><th>Deposit</th><th>Escrow per milestone</th></tr></thead>
  <tbody>
    <tr><td>Full amount secured before you start</td><td>No</td><td>No</td><td>Yes</td></tr>
    <tr><td>Client says yes easily</td><td>Yes</td><td>No</td><td>Yes</td></tr>
    <tr><td>Paid as soon as the client approves</td><td>No</td><td>No</td><td>Yes</td></tr>
    <tr><td>Extra work recorded with price and approval</td><td>No</td><td>No</td><td>Yes</td></tr>
  </tbody>
</table>

<h2>What it costs</h2>
<p>Escrow isn't free. On ${ext('https://combie.nl', 'Combie')}, tradespeople pay nothing during the pilot and 0.5% of the job afterwards. The client pays 1.5% of the job, with a minimum of €75 and a maximum of €600 (excluding VAT, and pilot prices may still change). The tradesperson can show that as a separate line on the quote or include it in their own price.</p>
<p>For most jobs, that is a small price for never chasing an invoice again.</p>
`,
  },
  {
    slug: 'building-indoorgolfsimulator-nl',
    title: 'Building indoorgolfsimulator.nl: a Dutch guide to home golf simulators',
    description: 'Why I built indoorgolfsimulator.nl, a Dutch site that answers what a home golf simulator costs, how much space it needs and which launch monitor fits.',
    date: '2026-12-08',
    project: 'indoorgolfsimulator',
    body: `
<p>I play golf, and in the Dutch winter that mostly means not playing golf. A simulator at home is the obvious fix. But when I started looking, the information was scattered, mostly in English, and often written to sell one specific device. So I built ${ext('https://indoorgolfsimulator.nl', 'indoorgolfsimulator.nl')}.</p>

<h2>Answer the real questions first</h2>
<p>Before anyone buys a simulator, they ask the same three things:</p>
<ul>
  <li><strong>What does it cost?</strong> Not just the launch monitor, but the net, mat, projector or screen, PC and software subscription. The site has a full ${ext('https://indoorgolfsimulator.nl/kosten', 'cost breakdown')}.</li>
  <li><strong>How much space do I need?</strong> Ceiling height and room depth rule out options before price does.</li>
  <li><strong>Which launch monitor fits?</strong> That depends on the room, not just the budget.</li>
</ul>
<p>The ${ext('https://indoorgolfsimulator.nl/golfsimulator-thuis', 'complete home simulator guide')} covers all three and is the starting point for most visitors.</p>

<h2>Specs that actually decide the purchase</h2>
<p>Every launch monitor page lists the same few facts: the technology (radar, camera, or both), where it sits (behind the ball, next to it, or on the ceiling), and how it measures spin. Those three fields explain most of the differences that matter indoors. A radar unit behind the ball needs room depth. A camera unit next to the ball fits a shorter room. A ceiling unit takes no floor space but needs a high ceiling.</p>

<h2>Editorial rules</h2>
<p>The site follows a few simple rules:</p>
<ul>
  <li>Only write about equipment we use ourselves.</li>
  <li>Put sources next to numbers.</li>
  <li>Show prices at several shops, not one.</li>
  <li>Date prices that change, like software subscriptions.</li>
</ul>
<p>The details are on the ${ext('https://indoorgolfsimulator.nl/over-ons', 'about page')}.</p>

<h2>Beyond simulators</h2>
<p>Not everyone needs a full setup. Some people just want to practise at home, so there are guides on ${ext('https://indoorgolfsimulator.nl/thuis-oefenen/golfnet', 'golf nets')} and ${ext('https://indoorgolfsimulator.nl/thuis-oefenen/puttingmat', 'putting mats')}, and a ${ext('https://indoorgolfsimulator.nl/golfcadeau', 'golf gift guide')} for the golfer who already has everything.</p>
`,
  },
  {
    slug: 'radar-vs-camera-launch-monitor',
    title: 'Radar or camera? Choosing a launch monitor for a home golf simulator',
    description: 'How radar, camera and hybrid launch monitors differ indoors, and how room size decides between the Garmin R10, R50, Rapsodo MLM2PRO, SkyTrak+, Square Golf and Trackman iO.',
    date: '2026-12-08',
    project: 'indoorgolfsimulator',
    body: `
<p>The launch monitor is the heart of a home golf simulator. It measures the ball (and sometimes the club) and feeds the data to simulator software. Price matters, but indoors your room usually decides first. This is a short summary of how I think about it on ${ext('https://indoorgolfsimulator.nl', 'indoorgolfsimulator.nl')}.</p>

<h2>Radar: behind the ball, needs depth</h2>
<p>Radar units sit behind the golfer and track the ball in flight. Outdoors that works well. Indoors the ball hits the screen after a few metres, so the unit needs enough room depth to read the flight.</p>
<ul>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/garmin-r10', 'Garmin Approach R10')}: compact radar behind the ball. Works indoors and outdoors, but needs a lot of depth indoors.</li>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/flightscope-mevo-plus', 'FlightScope Mevo+')}: radar behind the ball. Best outdoors; indoors it needs aluminium stickers on the ball to measure spin.</li>
</ul>

<h2>Camera: next to the ball, fits shorter rooms</h2>
<p>Camera units sit beside the ball and photograph it at impact. They don't need to see the full flight, so they fit shorter rooms.</p>
<ul>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/garmin-r50', 'Garmin Approach R50')}: camera next to the ball, with its own 10-inch touchscreen as a simulator. Fits a shorter room than the R10.</li>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/square-golf-home', 'Square Golf Home Edition')}: compact camera unit for indoors. Measures spin with marked balls, no subscription.</li>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/square-golf-omni', 'Square Golf Omni Edition')}: four cameras and its own screen. Works with normal balls, indoors and outdoors, no subscription.</li>
</ul>

<h2>Hybrid: radar plus camera</h2>
<ul>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/rapsodo-mlm2pro', 'Rapsodo MLM2PRO')}: radar plus cameras behind the ball. Measures spin with special RPT balls and films your swing. The app's full features sit behind a yearly subscription.</li>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/skytrak-plus', 'SkyTrak+')}: next to the ball. A camera for ball data plus radar for club data. Works with normal balls.</li>
  <li>${ext('https://indoorgolfsimulator.nl/launch-monitors/trackman-io', 'Trackman iO')}: mounted on the ceiling with radar and two cameras. Takes no floor space, but needs a ceiling of over 3 metres.</li>
</ul>

<h2>Don't forget the software</h2>
<p>The launch monitor only measures. To play courses you need simulator software. ${ext('https://indoorgolfsimulator.nl/software/gspro', 'GSPro')} is a popular choice on Windows, with thousands of user-made courses. It works with most launch monitors, but not with SkyTrak. Check compatibility before you buy the hardware.</p>

<h2>A quick rule of thumb</h2>
<ul>
  <li>Long, narrow room: radar behind the ball can work.</li>
  <li>Short room: pick a camera unit next to the ball.</li>
  <li>High ceiling and a bigger budget: a ceiling unit keeps the floor clear.</li>
</ul>
<p>For the full picture, including costs and space, read the ${ext('https://indoorgolfsimulator.nl/golfsimulator-thuis', 'home golf simulator guide')} (in Dutch).</p>
`,
  },
];

export const findArticle = (slug: string) => articles.find(a => a.slug === slug);
