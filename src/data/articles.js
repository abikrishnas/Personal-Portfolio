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
    image: '/images/opt/whitespace_article.webp',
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
    slug: 'releasing-soon',
    title: 'Releasing Soon',
    category: 'Case Study',
    date: 'Coming Soon',
    dateISO: '2026-12-31',
    readTime: 'Coming Soon',
    excerpt: 'A new comprehensive design case study is currently in progress and will be released soon. Stay tuned for updates!',
    image: '/images/opt/whitespace_article.webp',
    isComingSoon: true,
    content: `
<div style="text-align: center; padding: 5rem 1rem;">
  <h2 style="font-family: 'DM Serif Display', serif; font-size: 2.5rem; margin-bottom: 1rem; color: #f0ece4;">Releasing Soon</h2>
  <p style="font-family: 'Inter', sans-serif; font-size: 1.1rem; color: #8a8680; max-width: 500px; margin: 0 auto; line-height: 1.6;">
    This case study is currently being documented and polished. Check back soon for full research insights, wireframes, and interactive design breakdowns.
  </p>
</div>
    `,
  },
];

export const getArticleBySlug = (slug) => articles.find(a => a.slug === slug);

export const getNextArticle = (currentSlug) => {
  const idx = articles.findIndex(a => a.slug === currentSlug);
  return articles[(idx + 1) % articles.length];
};
