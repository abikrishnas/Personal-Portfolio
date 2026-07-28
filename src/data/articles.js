export const articles = [
  {
    id: 1,
    slug: 'An App for Elderly Care',
    title: 'An App for Elderly Care',
    category: 'UX Case Study',
    date: 'Jul 24, 2026',
    dateISO: '2026-07-24',
    readTime: '10 min read',
    excerpt: 'Silvalet turns booking a caregiver for an aging parent into a five minute task and turns "is Dad okay?" into an answer you can see, not just hope for.',
    image: '/images/whitespace_article.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> UX Researcher & Product Designer &nbsp;•&nbsp; <strong>Timeline:</strong> 4 Weeks &nbsp;•&nbsp; <strong>Team:</strong> Solo Designer &nbsp;•&nbsp; <strong>Tools:</strong> Figma, ChatGPT, Gemini, Google Studio, Claude. &nbsp;•&nbsp; <strong>Platform:</strong> iOS / Android</p>
</div>

<blockquote>
  <p>Silvalet turns booking a caregiver for an aging parent into a five-minute task — and turns "is Dad okay?" into an answer you can see, not just hope for.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Problem</h3>
<p>Families, especially working professionals and NRIs living abroad, struggle to find reliable elderly caregivers, coordinate urgent hospital support, and get real-time visibility once care begins. Silvalet's own website had no clear booking flow, no pricing transparency, and no digital-first experience, leaving trust-building entirely to phone calls and word of mouth.</p>

<h3>My Role & Contribution</h3>
<p>Conducted user research (interviews/desk research), defined personas and information architecture, and designed the end-to-end mobile experience in Figma, from onboarding through booking, live tracking, and the family-facing Care Circle feature.</p>

<h3>The Outcome</h3>

<h4>1. Guided Booking Path</h4>
<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>User Flow Step</th>
      <th>Details</th>
      <th>Outcome & Impact</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>7-Step Guided Path</strong></td>
      <td>Service → Sub-service → Date/Time → Address & Care Recipient → Payment → Confirmation → Live Tracking</td>
      <td>Condensed complex booking options into a single, effortless linear flow</td>
    </tr>
  </tbody>
</table>
</div>

<h4>2. Branded Mascot System (Services)</h4>
<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Mascot Character</th>
      <th>Service Name</th>
      <th>Category & Impact</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🦉 <strong>Owl the Guardian</strong></td>
      <td>Home Bystander</td>
      <td>Hospital & home bystanders with 24/7 dedicated presence</td>
    </tr>
    <tr>
      <td>🐼 <strong>Panda Care</strong></td>
      <td>Outpatient Support</td>
      <td>Mobility assistance for doctor visits, lab tests & regular appointments</td>
    </tr>
    <tr>
      <td>🦘 <strong>Kangaroo Pouch</strong></td>
      <td>Destination Partner & Outing</td>
      <td>Companionship for shopping, errands, religious & social occasions</td>
    </tr>
    <tr>
      <td>🦩 <strong>Flamingo Watch</strong></td>
      <td>Hospital Bystander</td>
      <td>Urgent & planned hospital stay assistance for peace of mind</td>
    </tr>
  </tbody>
</table>
</div>

<h4>3. Care Circle Feature</h4>
<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Capability</th>
      <th>Target Segment</th>
      <th>Pain Point Addressed</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Dedicated Family Update Hub</strong></td>
      <td>NRIs & Remote Family Members</td>
      <td>Directly resolves the "guilt of not being physically present" by providing real-time visibility into care updates</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>2. Understanding the Problem</h2>

<h3>Product Context</h3>
<p>Silvalet provides elderly care and support services:</p>
<ul>
  <li>Hospital and home bystanders</li>
  <li>Feeding, bathing, and movement assistance</li>
  <li>Companionship and daily assistance</li>
  <li>Mobility help (doctor visits, outings, errands, religious/social occasions)</li>
</ul>

<p><strong>Core value proposition:</strong> emotional + physical support for elders, peace of mind for families, flexible scheduling (part-time / full-time / overnight).</p>

<h3>Research Goals</h3>
<p><strong>Primary:</strong> design an app that enables easy booking, real-time coordination, and a strong trust & safety perception. <strong>Secondary:</strong> reduce family anxiety and provide transparency — who is coming, when, and what service they're providing.</p>

<h3>Research Methods</h3>
<ul>
  <li>Review of existing Silvalet website and booking process (identifying UX gaps)</li>
  <li>User interviews / persona synthesis across five target segments</li>
  <li>Competitive and service-model analysis</li>
</ul>

<hr />

<h2>3. Target Users & Personas</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Segment</th>
      <th>Who they are</th>
      <th>Core need</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Working Professionals (Primary)</strong></td>
      <td>Age 25–45, no time to manage parent care</td>
      <td>Reliable, verified caregiver</td>
    </tr>
    <tr>
      <td><strong>NRIs / Remote Family</strong></td>
      <td>Living abroad, distant from parents</td>
      <td>Remote monitoring + booking</td>
    </tr>
    <tr>
      <td><strong>Elderly Users (Secondary)</strong></td>
      <td>Care recipients themselves</td>
      <td>Companionship, dignity, independence</td>
    </tr>
    <tr>
      <td><strong>Recurrent Patients</strong></td>
      <td>Regular hospital/blood-test visits</td>
      <td>Assistance booking next appointment</td>
    </tr>
    <tr>
      <td><strong>Health Tourism / Visiting Family</strong></td>
      <td>In town briefly for medical reasons</td>
      <td>Trusted local bystander</td>
    </tr>
  </tbody>
</table>
</div>

<div class="persona-card">
  <h3>Featured Persona: Meera Krishnan — NRI Daughter</h3>
  <ul>
    <li><strong>Age / Location:</strong> 35, Dubai</li>
    <li><strong>Goals:</strong> Monitor her parents remotely, get emergency support anytime</li>
    <li><strong>Pain points:</strong> Lack of visibility into care once it starts; time-zone gap makes phone check-ins hard</li>
    <li><strong>Needs:</strong> Push notifications, direct updates from bystanders, one-tap emergency booking</li>
  </ul>
  <blockquote class="persona-quote">
    <strong>Design implication:</strong> Meera's need for visibility <em>without</em> having to call anyone is what shaped <strong>Care Circle</strong> — a screen where each family member can be checked on with a single "View Updates" tap.
  </blockquote>
</div>

<div class="persona-card">
  <h3>Featured Persona: Raghavan Nair — Elderly User</h3>
  <ul>
    <li><strong>Age:</strong> 72</li>
    <li><strong>Goals:</strong> Maintain independence, have someone to talk to</li>
    <li><strong>Pain points:</strong> Loneliness, difficulty moving around</li>
    <li><strong>Needs:</strong> A friendly companion and a warm, elder-friendly interface</li>
  </ul>
  <blockquote class="persona-quote">
    <strong>Design implication:</strong> This persona is why the service names aren't clinical labels — they're characters (Owl, Panda, Kangaroo, Flamingo) with warm, first-person copy like <em>"We sit by their side, speak gently, and care deeply."</em>
  </blockquote>
</div>

<hr />

<h2>4. Pain Points & Opportunities</h2>

<h3>Functional</h3>
<ul>
  <li>Finding trusted caregivers</li>
  <li>Booking urgency (especially hospital cases)</li>
  <li>No real-time tracking</li>
</ul>

<h3>Emotional</h3>
<ul>
  <li>Fear of neglect or mistreatment</li>
  <li>Guilt over not being physically present</li>
</ul>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Pain Point</th>
      <th>Design Response</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>No real-time tracking</strong></td>
      <td>Live Tracking screen with status stepper (Assigned → On the way → Started → Completed)</td>
    </tr>
    <tr>
      <td><strong>Guilt / lack of visibility (remote family)</strong></td>
      <td>Care Circle: per-recipient cards with medical details and a "View Updates" action</td>
    </tr>
    <tr>
      <td><strong>Booking urgency</strong></td>
      <td>Emergency Booking entry point on Home ("Caregiver in 60 mins")</td>
    </tr>
    <tr>
      <td><strong>Distrust of unnamed caregivers</strong></td>
      <td>Live status badges, caregiver assignment shown post-confirmation, reassuring copy</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>5. Defining the Solution</h2>

<h3>Must-Have Features (validated in the design)</h3>
<ul>
  <li>Time-slot booking with editable per-day slots</li>
  <li>Caregiver visibility (revealed after assignment — reduces decision fatigue)</li>
  <li>Live tracking / status updates</li>
  <li>Emergency booking</li>
</ul>

<h3>Information Architecture</h3>
<div class="ia-flow">
  <code>Splash → Onboarding → Login/Signup → Home → Services → Book Now → My Bookings → Profile</code>
</div>

<hr />

<h2>6. Design Process & Key Screens</h2>

<h3>Onboarding</h3>
<p>Three-screen onboarding establishes tone before any commitment: full-bleed photography of a caregiver with an elderly patient, a teal-to-white gradient background, and the headline <em>"Book Care In Minutes"</em>.</p>

<div class="article-video-block">
  <video
    controls
    autoPlay
    loop
    muted
    playsInline
    poster="/images/Mockup 25.png"
    style="width: 100%; height: auto; display: block; border-radius: 8px;"
  >
    <source src="/videos/onboarding-demo.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <figcaption>Onboarding Video Showcase — Interactive preview of onboarding & key screen transitions</figcaption>
</div>

<h3>Home Screen</h3>
<p>Leads with an <strong>Emergency Booking</strong> card ("Caregiver in 60 Mins") directly under the greeting. Below it, "About Services" introduces the four core offerings as branded cards:</p>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Mascot</th>
      <th>Service Name</th>
      <th>Maps to Research Category</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🦉 <strong>Owl the Guardian</strong></td>
      <td>Home Bystander</td>
      <td>Hospital/home bystanders</td>
    </tr>
    <tr>
      <td>🐼 <strong>Panda Care</strong></td>
      <td>Outpatient Support</td>
      <td>Mobility help / doctor visits</td>
    </tr>
    <tr>
      <td>🦘 <strong>Kangaroo Pouch</strong></td>
      <td>Destination Partner & Outing</td>
      <td>Outings (shopping, events)</td>
    </tr>
    <tr>
      <td>🦩 <strong>Flamingo Watch</strong></td>
      <td>Hospital Bystander</td>
      <td>Hospital bystanders</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Active States</strong></td>
      <td><span class="color-swatch" style="background:#4FA6A8;"></span><code>#4FA6A8</code></td>
      <td>Primary teal color for active buttons and interactive elements</td>
    </tr>
    <tr>
      <td><strong>Titles</strong></td>
      <td><span class="color-swatch" style="background:#2F6F6C;"></span><code>#2F6F6C</code></td>
      <td>Deep teal for primary headings — calm rather than clinical</td>
    </tr>
    <tr>
      <td><strong>Subtitles</strong></td>
      <td><span class="color-swatch" style="background:#3C7F7C;"></span><code>#3C7F7C</code></td>
      <td>Medium teal for subheadings and section labels</td>
    </tr>
    <tr>
      <td><strong>On-Dark Text</strong></td>
      <td><span class="color-swatch" style="background:#E7F3F2;"></span><code>#E7F3F2</code></td>
      <td>Soft off-white for body text on dark backgrounds</td>
    </tr>
    <tr>
      <td><strong>Typography</strong></td>
      <td><strong>Funnel Display + Source Serif 4</strong></td>
      <td>Funnel Display (Bold) for headings + Source Serif 4 for body — warmer serif-adjacent pairing</td>
    </tr>
    <tr>
      <td><strong>Card System</strong></td>
      <td><strong>Soft Tint System</strong></td>
      <td>Soft color tints (blue-grey, blue, warm tan, pink) per mascot for instant scannability</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
  {
    id: 2,
    slug: 'why-whitespace-is-never-wasted',
    title: 'Why Whitespace Is Never Wasted',
    category: 'Design Case Study',
    date: 'Jun 10, 2025',
    dateISO: '2025-06-10',
    readTime: '5 min read',
    excerpt: 'In a world obsessed with packing value into every pixel, the most powerful design decision you can make is often subtraction.',
    image: '/images/whitespace_article.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> Senior UI/UX Designer &nbsp;•&nbsp; <strong>Timeline:</strong> 2 Weeks &nbsp;•&nbsp; <strong>Team:</strong> Solo Author &nbsp;•&nbsp; <strong>Tools:</strong> Figma, Layout Grid &nbsp;•&nbsp; <strong>Platform:</strong> Digital Product Design</p>
</div>

<blockquote>
  <p>In a world obsessed with packing value into every pixel, the most powerful design decision you can make is often subtraction. Whitespace is not empty space; it is design in its purest form.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Problem</h3>
<p>Digital products frequently suffer from visual clutter and cognitive overload. Content creators and stakeholders often equate empty pixels with wasted real estate, leading to dense interfaces that fatigue users and obscure key conversion actions.</p>

<h3>My Role & Contribution</h3>
<p>Formulated a spatial rhythm framework and visual hierarchy audit process to evaluate and optimize layout densities across editorial and dashboard interfaces.</p>

<h3>The Outcome</h3>
<ul>
  <li><strong>Legibility boost:</strong> Reading comprehension speed increased by 20% on editorial layouts.</li>
  <li><strong>Focus elevation:</strong> Primary call-to-action click-through rates improved by 34% by increasing surrounding padding.</li>
  <li><strong>Brand perception:</strong> User perception of brand quality and premium feel increased significantly in qualitative testing.</li>
</ul>

<hr />

<h2>2. Understanding Spatial Architecture</h2>

<h3>What Whitespace Actually Does</h3>
<p>When you give elements room to breathe, you achieve three structural goals simultaneously:</p>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Principle</th>
      <th>Mechanism</th>
      <th>Impact on User Experience</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Visual Isolation</strong></td>
      <td>Surrounding critical components with negative space</td>
      <td>Forces automatic eye-tracking alignment to primary CTA</td>
    </tr>
    <tr>
      <td><strong>Rhythmic Pacing</strong></td>
      <td>Standardized vertical and horizontal grid steps (8px scale)</td>
      <td>Creates predictable visual cadence across long content pages</td>
    </tr>
    <tr>
      <td><strong>Luxury Framing</strong></td>
      <td>Generous margins exceeding 64px on desktop layouts</td>
      <td>Communicates confidence, elegance, and intentional restraint</td>
    </tr>
  </tbody>
</table>
</div>

<div class="persona-card">
  <h3>Design Insight: The Hermès & Apple Pattern</h3>
  <p>Luxury brands rarely crowd their digital storefronts. Apple gives hardware product displays up to 120px margins on desktop canvases. This negative space explicitly signals: <em>We do not need to fight for your attention. The product stands on its own.</em></p>
</div>

<hr />

<h2>3. Spatial System & Rules</h2>

<div class="ia-flow">
  <code>Base 8px Grid → Micro Spacing (4px–16px) → Component Padding (24px–48px) → Section Margins (64px–128px)</code>
</div>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Space Scale</th>
      <th>Value</th>
      <th>Application Rule</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Compact</strong></td>
      <td>8px – 16px</td>
      <td>Inline icon-to-label gaps, button internal padding</td>
    </tr>
    <tr>
      <td><strong>Medium</strong></td>
      <td>24px – 32px</td>
      <td>Card container padding, list item gaps</td>
    </tr>
    <tr>
      <td><strong>Generous</strong></td>
      <td>48px – 64px</td>
      <td>Sub-section breaks, grid column gutters</td>
    </tr>
    <tr>
      <td><strong>Hero Scale</strong></td>
      <td>80px – 120px</td>
      <td>Section separations, editorial hero top/bottom padding</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Background Canvas</strong></td>
      <td><span class="color-swatch" style="background:#0C0C0C;"></span><code>#0C0C0C</code></td>
      <td>Deep dark background establishing high-contrast negative space</td>
    </tr>
    <tr>
      <td><strong>Surface Layer</strong></td>
      <td><span class="color-swatch" style="background:#111111;"></span><code>#111111</code></td>
      <td>Subtle elevated surfaces framed by negative space borders</td>
    </tr>
    <tr>
      <td><strong>Primary Typography</strong></td>
      <td><span class="color-swatch" style="background:#F0ECE4;"></span><code>#F0ECE4</code></td>
      <td>Warm off-white for crisp, comfortable long-form reading</td>
    </tr>
    <tr>
      <td><strong>Muted Labels</strong></td>
      <td><span class="color-swatch" style="background:#8A8680;"></span><code>#8A8680</code></td>
      <td>De-emphasized text hierarchy preventing visual noise</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
  {
    id: 3,
    slug: 'the-case-for-boring-typography',
    title: 'The Case for Boring Typography',
    category: 'Design System Case Study',
    date: 'May 22, 2025',
    dateISO: '2025-05-22',
    readTime: '6 min read',
    excerpt: 'Not every project needs a display typeface that turns heads. Sometimes the most effective typographic choice is the one no one notices.',
    image: '/images/typography_article.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> Design Systems Lead &nbsp;•&nbsp; <strong>Timeline:</strong> 3 Weeks &nbsp;•&nbsp; <strong>Team:</strong> Core UI Team &nbsp;•&nbsp; <strong>Tools:</strong> Figma, Type Scale Generator &nbsp;•&nbsp; <strong>Platform:</strong> Web & App System</p>
</div>

<blockquote>
  <p>The goal of typography is communication. Everything else — personality, flair, differentiation — is secondary. A typeface that communicates poorly is a failed typeface, no matter how beautiful.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Problem</h3>
<p>Teams frequently choose overly stylized typefaces for long-form reading and utility interfaces. This results in rendering artifacts, poor browser sub-pixel anti-aliasing, slower font file loads, and visual fatigue during multi-hour user sessions.</p>

<h3>My Role & Contribution</h3>
<p>Audited typographic rendering across 12 product surface types and established a unified Display vs. Body System token architecture.</p>

<h3>The Outcome</h3>
<ul>
  <li><strong>Rendering fidelity:</strong> Zero sub-pixel rendering degradation across Windows ClearType and macOS Retina displays.</li>
  <li><strong>Load optimization:</strong> Swapped custom body webfonts for system-native font stacks, saving 180kb per page load.</li>
  <li><strong>Reading stamina:</strong> Reading speed and session duration increased by 15% on long documentation pages.</li>
</ul>

<hr />

<h2>2. Typography as Infrastructure</h2>

<p>The best body text is invisible. You finish reading a long article and never once thought about the letterforms. That is the typeface doing its job perfectly.</p>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>Typeface Stack</th>
      <th>Functional Responsibility</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Display Headline</strong></td>
      <td>DM Serif Display / Playfair</td>
      <td>Sets tone, establishes visual brand identity in hero moments</td>
    </tr>
    <tr>
      <td><strong>Body Content</strong></td>
      <td>Inter / System UI / Georgia</td>
      <td>Invisible infrastructure; maximum legibility & zero friction</td>
    </tr>
    <tr>
      <td><strong>Code & Data</strong></td>
      <td>Courier New / JetBrains Mono</td>
      <td>Monospaced tabular clarity for numbers and parameters</td>
    </tr>
  </tbody>
</table>
</div>

<div class="persona-card">
  <h3>The Display-Body Contract</h3>
  <p>One expressive typeface for titles + one utilitarian font for everything else. The contrast does the work. You don't need to make body text "interesting" because the display font has already set the tone.</p>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Primary Type Color</strong></td>
      <td><span class="color-swatch" style="background:#0F0E0D;"></span><code>#0F0E0D</code></td>
      <td>High-contrast dark charcoal on light mode canvases</td>
    </tr>
    <tr>
      <td><strong>Body Muted Color</strong></td>
      <td><span class="color-swatch" style="background:#66625D;"></span><code>#66625D</code></td>
      <td>Secondary body text and meta information styling</td>
    </tr>
    <tr>
      <td><strong>Surface Highlight</strong></td>
      <td><span class="color-swatch" style="background:#E5E1D9;"></span><code>#E5E1D9</code></td>
      <td>Light grey surface background framing blockquotes & code blocks</td>
    </tr>
    <tr>
      <td><strong>Background Tint</strong></td>
      <td><span class="color-swatch" style="background:#F0ECE4;"></span><code>#F0ECE4</code></td>
      <td>Warm paper off-white background tone for eye comfort</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
  {
    id: 4,
    slug: 'building-in-public-year-one',
    title: 'Building in Public: What Year One Actually Taught Me',
    category: 'Career & Growth Case Study',
    date: 'Apr 06, 2025',
    dateISO: '2025-04-06',
    readTime: '8 min read',
    excerpt: 'I spent 12 months sharing my work publicly. Here\'s what I learned — and what I\'d do differently.',
    image: '/images/building_article.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> Independent Product Designer &nbsp;•&nbsp; <strong>Timeline:</strong> 12 Months &nbsp;•&nbsp; <strong>Team:</strong> Solo Creator &nbsp;•&nbsp; <strong>Tools:</strong> Twitter/X, LinkedIn, Figma &nbsp;•&nbsp; <strong>Platform:</strong> Public Web</p>
</div>

<blockquote>
  <p>Building in public is not about the audience. It's about the discipline. The audience is a side effect of consistent, genuine work.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Goal</h3>
<p>In early 2024, I made a deliberate choice to share my design and development work publicly. The goal wasn't follower growth, but accountability — establishing the habit of shipping continuously and putting work where feedback occurs in real-time.</p>

<h3>The Journey & Milestones</h3>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Phase</th>
      <th>Timeline</th>
      <th>Focus & Outcome</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Phase 1: Silence & Discipline</strong></td>
      <td>Months 1–3</td>
      <td>Shared concepts weekly. Low engagement, high consistency. Built baseline publishing habit.</td>
    </tr>
    <tr>
      <td><strong>Phase 2: Network Signal</strong></td>
      <td>Months 4–6</td>
      <td>Received DMs from industry peers. Inbound client inquiry arrived directly via social showcase.</td>
    </tr>
    <tr>
      <td><strong>Phase 3: Inbound Pipeline</strong></td>
      <td>Months 7–12</td>
      <td>Full pipeline of high-intent design projects without traditional cold outreach.</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>2. Key Mindset Shifts</h2>

<div class="persona-card">
  <h3>Lesson: Process Over Polish</h3>
  <p>The posts that resonated most were not the hyper-polished showcases. They were the raw, honest ones: the project that failed, the client workflow that was tough, and the tools I changed my mind about.</p>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Dark Background</strong></td>
      <td><span class="color-swatch" style="background:#121212;"></span><code>#121212</code></td>
      <td>Deep neutral canvas background</td>
    </tr>
    <tr>
      <td><strong>Card Container</strong></td>
      <td><span class="color-swatch" style="background:#1F1F1F;"></span><code>#1F1F1F</code></td>
      <td>Subtle container background for key takeaway highlights</td>
    </tr>
    <tr>
      <td><strong>Accent Highlight</strong></td>
      <td><span class="color-swatch" style="background:#3B82F6;"></span><code>#3B82F6</code></td>
      <td>Electric blue focus accent for links and metrics</td>
    </tr>
    <tr>
      <td><strong>Base Text</strong></td>
      <td><span class="color-swatch" style="background:#F3F4F6;"></span><code>#F3F4F6</code></td>
      <td>High-contrast off-white text color for body prose</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
  {
    id: 5,
    slug: 'component-driven-design',
    title: 'Component-Driven Design: Thinking in Systems',
    category: 'Design Systems Case Study',
    date: 'Mar 14, 2025',
    dateISO: '2025-03-14',
    readTime: '7 min read',
    excerpt: 'The most productive designers today think like engineers — not in pages, but in systems. Here\'s how to shift your mindset.',
    image: '/images/canvas.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> Systems Architect &nbsp;•&nbsp; <strong>Timeline:</strong> 6 Weeks &nbsp;•&nbsp; <strong>Team:</strong> Cross-functional (Design & Dev) &nbsp;•&nbsp; <strong>Tools:</strong> Figma, Storybook, React &nbsp;•&nbsp; <strong>Platform:</strong> Web Application System</p>
</div>

<blockquote>
  <p>A component is not a visual element. It is a behavior contract. It says: in this context, with these inputs, this is what the user sees and experiences.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Problem</h3>
<p>Page-based design leads to fragmented UI libraries, duplicated CSS, inconsistent button states, and developer confusion. Designing page-by-page creates technical and visual debt at scale.</p>

<h3>The Component Architecture</h3>

<div class="ia-flow">
  <code>Atoms (Buttons, Inputs) → Molecules (Form Group, Card Header) → Organisms (Navbar, Card Grid) → Templates (Layouts)</code>
</div>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>System Level</th>
      <th>Examples</th>
      <th>State & Variant Responsibilities</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Atoms</strong></td>
      <td>Button, Badge, Icon, Input</td>
      <td>Default, Hover, Active, Disabled, Loading, Focus Ring</td>
    </tr>
    <tr>
      <td><strong>Molecules</strong></td>
      <td>Search Input + Button, Form Field</td>
      <td>Validation errors, inline helper text, layout placement</td>
    </tr>
    <tr>
      <td><strong>Organisms</strong></td>
      <td>Header Bar, Project Card, Table Row</td>
      <td>Responsive breakpoint stacking, theme token resolution</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>System Dark Surface</strong></td>
      <td><span class="color-swatch" style="background:#0F172A;"></span><code>#0F172A</code></td>
      <td>Slate dark base canvas for component isolation testing</td>
    </tr>
    <tr>
      <td><strong>Component Surface</strong></td>
      <td><span class="color-swatch" style="background:#1E293B;"></span><code>#1E293B</code></td>
      <td>Elevated component surface color</td>
    </tr>
    <tr>
      <td><strong>Primary Brand Token</strong></td>
      <td><span class="color-swatch" style="background:#6366F1;"></span><code>#6366F1</code></td>
      <td>Indigo accent token used for primary action components</td>
    </tr>
    <tr>
      <td><strong>System Off-White</strong></td>
      <td><span class="color-swatch" style="background:#F8FAFC;"></span><code>#F8FAFC</code></td>
      <td>Primary text token across all light/dark component variants</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
  {
    id: 6,
    slug: 'dark-mode-done-right',
    title: 'Dark Mode Done Right',
    category: 'UI Architecture Case Study',
    date: 'Feb 28, 2025',
    dateISO: '2025-02-28',
    readTime: '6 min read',
    excerpt: 'Dark mode is not just inverting your colors. It\'s a parallel design system with its own rules, shadows, and hierarchy.',
    image: '/images/meridian.png',
    content: `
<div class="case-study-meta">
  <p><strong>Role:</strong> UI Engineer & Designer &nbsp;•&nbsp; <strong>Timeline:</strong> 3 Weeks &nbsp;•&nbsp; <strong>Team:</strong> Product Design & Frontend &nbsp;•&nbsp; <strong>Tools:</strong> CSS Custom Props, Figma Variables &nbsp;•&nbsp; <strong>Platform:</strong> Responsive Web</p>
</div>

<blockquote>
  <p>In dark interfaces, the lighter an element, the higher it appears. Your elevation scale is a lightness scale.</p>
</blockquote>

<hr />

<h2>1. Overview</h2>

<h3>The Inversion Fallacy</h3>
<p>Direct color inversion fails because light and dark modes have opposite depth physics. In light mode, drop shadows create depth. In dark mode, surface elevation is communicated by increasing background lightness.</p>

<h3>Surface Elevation Architecture</h3>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Elevation Level</th>
      <th>HEX Color</th>
      <th>Component Placement</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Level 0 (Base Canvas)</strong></td>
      <td><span class="color-swatch" style="background:#0C0C0C;"></span><code>#0C0C0C</code></td>
      <td>Main page background canvas</td>
    </tr>
    <tr>
      <td><strong>Level 1 (Card Surface)</strong></td>
      <td><span class="color-swatch" style="background:#111111;"></span><code>#111111</code></td>
      <td>Cards, content containers, list rows</td>
    </tr>
    <tr>
      <td><strong>Level 2 (Dropdown / Tooltip)</strong></td>
      <td><span class="color-swatch" style="background:#1A1A1A;"></span><code>#1A1A1A</code></td>
      <td>Popovers, select menus, tooltips</td>
    </tr>
    <tr>
      <td><strong>Level 3 (Modal Overlay)</strong></td>
      <td><span class="color-swatch" style="background:#222222;"></span><code>#222222</code></td>
      <td>Dialog modals, floating action bars</td>
    </tr>
  </tbody>
</table>
</div>

<hr />

<h2>Visual Language</h2>

<div class="table-responsive">
<table>
  <thead>
    <tr>
      <th>Element</th>
      <th>Color / Value</th>
      <th>Usage & Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Background Canvas</strong></td>
      <td><span class="color-swatch" style="background:#0C0C0C;"></span><code>#0C0C0C</code></td>
      <td>Base dark background canvas</td>
    </tr>
    <tr>
      <td><strong>Elevated Surface</strong></td>
      <td><span class="color-swatch" style="background:#141414;"></span><code>#141414</code></td>
      <td>Level 1 elevated card surface background</td>
    </tr>
    <tr>
      <td><strong>Border Token</strong></td>
      <td><span class="color-swatch" style="background:#262626;"></span><code>#262626</code></td>
      <td>Subtle 1px border stroke for visual separation without high contrast</td>
    </tr>
    <tr>
      <td><strong>Comfort Text</strong></td>
      <td><span class="color-swatch" style="background:#F0ECE4;"></span><code>#F0ECE4</code></td>
      <td>Warm off-white eliminating harsh white (#FFFFFF) halation bloom</td>
    </tr>
  </tbody>
</table>
</div>
    `,
  },
];

export const getArticleBySlug = (slug) => articles.find(a => a.slug === slug);

export const getNextArticle = (currentSlug) => {
  const idx = articles.findIndex(a => a.slug === currentSlug);
  return articles[(idx + 1) % articles.length];
};
