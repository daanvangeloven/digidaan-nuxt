<template>
  <div class="p-5 mb-5 flex flex-col gap-5 overflow-y-auto max-w-[70vw] max-h-[70vh] max-md:max-w-full max-sm:max-h-none">
    <h1 class="text-2xl font-bold">
      Combie - Milestone Payments for Tradespeople
    </h1>

    <p class="text-xs">
      <a href="https://combie.nl" target="_blank" rel="noopener" class="underline">Combie</a>
      (started as SharePay) is a Dutch payment platform I'm building for tradespeople such as
      plasterers, tilers, carpenters, painters, plumbers and electricians. The client sets the money
      for each milestone aside upfront. When a milestone is done and the client approves it, the
      money is paid out to the tradesperson.
    </p>

    <h2 class="text-xl font-bold">
      The Problem
    </h2>

    <p class="text-xs">
      On renovation jobs both sides carry risk. A large deposit scares off new clients. Invoicing
      afterwards means the tradesperson waits and hopes. Combie sits in between: the money is there
      before work starts, and it only moves after approval.
    </p>

    <h2 class="text-xl font-bold">
      How It Works
    </h2>

    <ol class="text-xs flex flex-col gap-1 list-decimal list-inside">
      <li><span class="font-bold">Quote with milestones</span> - the job is split into milestones with an amount each. The client signs digitally.</li>
      <li><span class="font-bold">Client sets the money aside</span> - per milestone, paid upfront with iDEAL and held separately by Combie.</li>
      <li><span class="font-bold">Mark done, get paid</span> - the client approves the milestone and the amount is paid out.</li>
    </ol>

    <p class="text-xs">
      Extra work is added with a price and only starts after the client agrees. If the two sides
      disagree, only the money for that one milestone is paused and an independent expert decides.
    </p>

    <h2 class="text-xl font-bold">
      Status
    </h2>

    <p class="text-xs">
      Combie is running a pilot that is free for tradespeople. Sign-ups go through the
      <a href="https://combie.nl/pilot" target="_blank" rel="noopener" class="underline">Combie pilot page</a>.
    </p>

    <h2 class="text-xl font-bold">
      Links
    </h2>

    <ul class="text-xs flex flex-col gap-1">
      <li>
        <a href="https://combie.nl" target="_blank" rel="noopener" class="underline">combie.nl</a>
        - Live website
      </li>
      <li>
        <a href="https://combie.nl/gidsen/geld-veilig-verbouwing" target="_blank" rel="noopener" class="underline">Escrow for renovations</a>
        - Guide on combie.nl (Dutch)
      </li>
      <li>
        <a href="/articles/building-combie-milestone-payments" class="underline">Building Combie</a>
        - Article
      </li>
    </ul>
  </div>
</template>
