# Client conversion audit: Code Velocity portfolio

Date: 29 November 2026
Reviewed as: a sales and client-relationship lead, reading the site the way a busy business owner does.

## How a business owner reads this site

They give the home page about 10 seconds. In that time they want three answers:

1. Can these people fix my kind of problem?
2. Have they actually done it before, and can I check?
3. What happens if I get in touch, and will it be a waste of my time?

Everything below is judged against those three questions.

## What similar studios do

I read the home page, one case study and the contact page of three established software studios
(thoughtbot, Tighten, Planet Argon). Patterns worth copying:

- **A stance in the headline that a buyer can check.** Planet Argon: "Almost never a rewrite."
  Tighten: "We build and rescue web apps and dev teams." Neither says "we build great software".
- **A concrete next step.** Planet Argon offers a short call with a "what to expect" box. thoughtbot
  tells you the form takes under 5 minutes.
- **Real people.** All three show the people you'll work with by name and role.
- **Case studies that open with the result.** thoughtbot puts the headline metric before the story.
  Tighten and Planet Argon use Challenge, Process (or Plan), Result.
- **Plain, slightly opinionated voice.** "Experienced engineers, minus the magic tricks." "The
  judgment calls stay human." Short sentences, no buzzwords, admits trade-offs.
- **No prices shown**, but they describe the shape of an engagement and the first step.

Research on what makes copy read as machine-written points the same way: the giveaway is vague,
interchangeable claims, not any single punctuation mark. Specific numbers, names and opinions fix it.

## What already works

- Real, linked proof: live products, public code, honest labels on whose work each project is.
- Verified numbers on every case study.
- Problem-first services and a plain-English summary on every project.
- A strong visual identity after the redesign.

## Improvements

Priority: **P1** affects whether someone gets in touch, **P2** affects trust, **P3** is polish.

| # | Priority | Problem a client would notice | Fix |
|---|---|---|---|
| 1 | P1 | The headline "We build technology that builds your business" is a slogan almost any agency could use. It says nothing checkable. | A specific promise about hours saved, plus a subhead that names who builds it. |
| 2 | P1 | The live demo in the hero shows the address `arslans-macbook-air…`. To a buyer that reads as "running on someone's laptop". | Hide the raw address in browser frames; show the product name instead. |
| 3 | P1 | Calls to action vary ("Discuss Your Project", "Start a Project", "Start Your Project", "Talk to us about this") and none says what happens after you click. | One wording everywhere, plus a short "what happens next" panel on the home page and contact page. |
| 4 | P1 | Nobody can see who they would be dealing with. For a founder-led studio, the founder *is* the sales pitch. | A first-person note from Arslan on the home page: who he is, what he does himself, how he works. |
| 5 | P1 | The "Why us" principles are generic ("Business-First Thinking", "Purposeful Engineering", "Clear Collaboration"). Every agency claims these. | Replace with concrete promises a client can hold us to, each backed by real work. |
| 6 | P2 | A business owner can't quickly see whether we've worked in their industry. | An "Industries we've built for" strip, taken from the actual projects. |
| 7 | P2 | Case study headers open with a paragraph. The result is buried further down. | Put the headline result and the client/industry/role facts at the top, the way thoughtbot does. |
| 8 | P2 | No answer to "how do we start?" without a sales call. Cost questions put buyers off when there's no starting shape. | "Ways to start" on the Services page: three engagement shapes, with scope and price agreed in writing first. |
| 9 | P2 | The home page has 11 sections. The technology list is for engineers and competes for attention. | Move "Built with the right technology" to the About page. Fold the about teaser into the founder note. |
| 10 | P2 | The copy leans on writing tics that read as machine-written: about 110 long dashes, "instead of" ×16, "rather than" ×10, "in plain language" ×9, slogan pairs like "Built on engineering. Driven by possibility." and "More than code. A partner in progress." | Rewrite the visible copy in a plainer voice: shorter sentences, fewer dashes, no slogan pairs, more specifics. |
| 11 | P3 | Every section label is numbered (01, 02, 03 …). It looks like a template and means nothing to a client. | Drop the numbers from section labels. Keep them only where order matters (process steps). |
| 12 | P3 | "We're new and we don't pretend otherwise" appears in several places. Saying it once builds trust; repeating it starts to undercut you. | Keep it once, on the About page. |
| 13 | P3 | The closing call to action ("Have an idea? Let's build something that works.") is a stock line. | A closing line that sounds like a person talking. |

## Status

All 13 improvements above are implemented (29 November 2026):

1. New headline "Software that gives your team its hours back." and a subhead that names who builds it and promises the price up front.
2. Browser frames no longer show the laptop address.
3. One button wording, "Start a Project", across the site. The contact page's next steps now end in "a plan and a price".
4. "Hi, I'm Arslan" founder note on the home page.
5. "Four promises you can hold us to", each with evidence from real work.
6. "Industries our work covers" strip under the hero.
7. Case study headers open with the headline result and who it was for.
8. "Ways to start" on the Services page: three starting options.
9. Home page cut from 11 sections to 10. The technology list moved to About.
10. Visible copy rewritten: long dashes cut from about 110 to the few in page titles and code diagrams, repeated phrases and slogans removed, and a FAQ answer that implied overseas clients the studio doesn't have yet was fixed.
11. Numbers removed from section labels.
12. "We're new" said once, on the About page.
13. Closing call to action: "Tell us what's slowing you down."

Added on 29 November 2026 after your input: your photo (home founder note, About page, and the
site's search-engine data) and the "reply within one working day" promise (hero, founder note,
closing section, contact steps, form confirmation). The promise lives in `site.contact.replyTime`.

## Needs a decision from you

These would help, but I can't add them without facts only you have. I haven't put placeholders on
the site.

- **A real photo of you.** All three studios show faces. A good headshot is probably the single
  biggest trust gain left.
- **A reply-time promise**, e.g. "You'll hear back within one working day." Only add it if you can keep it.
- **A first call offer**, e.g. "free 30-minute call", ideally with a booking link (Cal.com or Calendly).
- **Done (30 Nov): price ranges** are on the Services page, in the FAQ and in the contact form budgets. Originally: **a typical project range**, e.g. "Most first versions are $8k–$25k." Even a wide range removes the biggest worry.
- **Testimonials.** A line from a former manager at Kinetic Intelligence or Inovaqo, with their
  name and title, would do more than any copy change. Ask for permission first.
- **Hosting Candor somewhere always-on.** Done on 30 November: the site now links to the Render deployment. Before, the link only worked while your Mac was awake. A
  client who clicks it and gets an error loses trust.

## Sources

- [Why most agency case studies fail (Codercops)](https://blog.codercops.com/blog/agency-case-studies-win-new-business-2026)
- [Case studies that convert (Pravin Kumar)](https://www.pravinkumar.co/blog/case-studies-convert-clients-webflow-cms-2026)
- [Dev agency landing page brief (Contra)](https://contra.com/p/UrMElek3-code-craft-solutions-dev-agency-website)
- [B2B website trust signals (LowCode Agency)](https://www.lowcode.agency/blog/b2b-website-trust-signals)
- [Outsourcing websites and client trust (Lilach Bullock)](https://www.lilachbullock.com/outsourcing-company-websites-win-client-trust/)
- [Founder photos and credibility (CXL)](https://cxl.com/research-study/appeal-to-authority-credibility/)
- [Content that sounds like AI (WordStream)](https://www.wordstream.com/blog/content-sounds-like-ai)
- [AI writing tics and engagement (Search Engine Land)](https://searchengineland.com/ai-writing-tics-engagement-study-470051)
- Studio sites reviewed: [thoughtbot](https://thoughtbot.com), [Tighten](https://tighten.com), [Planet Argon](https://www.planetargon.com)

## Final pass before launch (30 November 2026)

A last review of every page on desktop and on a phone. What changed:

| # | What a visitor would have noticed | Fix |
|---|---|---|
| 1 | On phones the logo broke onto two lines ("Code / Velocity") | The header button now really hides on small screens, and the logo can't wrap |
| 2 | The phone menu had no way to book a call | "Book a 30-minute call" added under "Start a Project" |
| 3 | The research card showed "10 min" three times | Removed the repeated stats row from featured project cards |
| 4 | Founder links wrapped awkwardly beside the buttons | Links moved to their own row |
| 5 | The FAQ sat in a narrow column with an empty right half | Two-column layout, with a "Something we haven't answered?" booking prompt |
| 6 | The home page ran to about 20,000px on a phone | The four-step process section was removed from the home page (it lives on About and the contact page). Phone height is now about 18,000px |
| 7 | "Client engagements will be added here" read like an admission of having none | Reworded: client work goes up once it's finished and the client agrees |
| 8 | "Ballogy Platform Architecture" sounded like an engineering document | Renamed "Ballogy Training Platform" |
| 9 | Case-study challenge paragraphs were set in headline-size type | A calmer, readable size |
| 10 | Process steps read like a template ("Engineer the software using technologies appropriate to the project") | Rewritten in plain words |
| 11 | A few long dashes remained in the AI Security intro and search-result descriptions | Rewritten |
| 12 | Two light sections ran together on the home page | The promises section has a soft tint and a divider |

## Competitor comparison (December 2026)

Five studio sites were compared: thoughtbot, 10Clouds, Monterail, Lazarev and tkxel. Netguru, Ramotion and Leanware couldn't be loaded.

### Elements most of them have

| Element | Code Velocity |
|---|---|
| Named client testimonials | **Missing.** Needs real quotes from clients or former colleagues; none were invented. |
| Client logos | Partly covered: the trust bar lists employers, not clients. |
| Case studies with numbers | Present. |
| Blog / insights | **Missing.** Needs owner decision. |
| Legal pages in footer | Privacy only; no terms page yet. |
| Social links | Present (LinkedIn, GitHub). |
| Industries served | Present. |
| Location / availability | **Added**: based in Pakistan, hours overlap US Eastern and Central European time. Shown on contact page, footer and FAQ. |
| Book a call alongside a form | Present. |
| Awards, Clutch rating, certifications | **Missing.** Create Clutch and GoodFirms profiles and ask past clients for reviews. |
| Process steps | **Added back** as "How a project runs" on Services (the content existed but wasn't shown). |
| NDA / IP ownership / data handling | **Added**: four promises on Services and Contact, plus a FAQ entry. These need the owner's confirmation. |
| Engagement models / pricing | Present (Ways to start). Pricing is now linked from the footer. |
| Response-time promise | Present. Now also in the footer. |
