import type { BlogPost } from "@/types/paulmartyn";
import { BLOG_ART } from "./blogArt";

/**
 * Blog posts, newest first.
 *
 * REWRITTEN LONG-FORM 2026-09-04. Every post was previously three paragraphs —
 * about 210 words — and all fifteen shared the /blog URL, which is why none of
 * them ranked for anything. A 210-word page has nothing for Google to match a
 * real question against, and fifteen subjects on one URL can only ever have one
 * title tag. Posts now run 1,500–2,000 words and each has its own page at
 * /blog/{slug}. See src/app/blog/[slug]/page.tsx.
 *
 * The brief every post is written to, and the standard the automation has to
 * hit, is docs/BLOG_AUTOMATION.md. In short:
 *
 *   1. SEO FIRST, and the target is local. The commercial phrase this site has
 *      to win is "builders Cranleigh" / "Cranleigh builders". Individual posts
 *      will not rank for that head term themselves and should not try — they
 *      rank for the long questions a Cranleigh homeowner actually types, and
 *      then pass authority to /areas/cranleigh with that anchor text. Every
 *      post links there at least once, in a sentence, not as a footer.
 *   2. START FROM A PAIN POINT. Not "here is a regulation" but "here is the
 *      thing that costs you money or a season, and here is how to avoid it."
 *      Cost overruns and delay are the two things homeowners fear most —
 *      unforeseen costs are the single biggest cause of payment disputes in
 *      UK construction — so every post should say plainly what to budget and
 *      when to book it.
 *   3. SHOW THE SAVING. At least one callout per post that is worth real money
 *      or real weeks: a fee avoided, a survey booked in the right month, a
 *      re-quote that finds a wrong assumption.
 *   4. QUOTE THE TRADE. Paul's own words, attributed. This is the part a
 *      content farm cannot copy and the part Google's helpful-content signals
 *      are looking for: first-hand experience of the actual job.
 *   5. FACTS ARE CHECKED against named UK sources and the source is stated in
 *      the post, so a reader can verify it. Figures are guides with a "get it
 *      assessed" caveat, because they genuinely vary by site. Fee and
 *      regulation figures carry the date they applied from — a stale figure in
 *      a post that claims expertise does more damage than no post at all.
 *
 * Cost figures must agree with the rest of the site: /pricing and
 * /guides/house-extension-costs-surrey are the source of truth for rates.
 * If you change one, change all three.
 *
 * Art lives in blogArt.tsx, keyed by slug.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ventilation-extractor-fans-approved-document-f",
    title: "Ventilation in a new bathroom or kitchen: Approved Document F and why extractor fans fail inspection",
    category: "Building control",
    date: "2026-12-25",
    seoTitle: "Extractor Fan Ventilation Rules: Why Fans Fail Inspection",
    metaDescription:
      "Approved Document F sets minimum extract rates for every bathroom and kitchen, but most fans still fail inspection on the ducting, not the fan itself.",
    excerpt:
      "A fan rated correctly on the box can still fail its building control inspection — usually because of the duct run, not the fan. What Approved Document F actually requires, why most fans fall short once fitted, and how to avoid the two-to-four week delay a failed first fix causes.",
    imageAlt:
      "Illustration of a house roof cut away to show two duct routes side by side: on the left a grey flexible duct with two sharp bends running a long way to a gable vent, labelled less air, and on the right a short straight rigid duct running directly up through the roof to an outlet, labelled full rate, both rising from extractor fans fitted in a ceiling below",
    related: [
      "trickle-vents-approved-document-f",
      "bathroom-fitting-cost-cranleigh",
      "part-l-extension-insulation",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Approved Document F sets a minimum **intermittent extract rate** for every bathroom and kitchen — **15 l/s** for a bathroom, shower room or ensuite, **30 l/s** for a kitchen with a cooker hood ducted to outside, **60 l/s** for one without — but the number on the fan's box is rarely what comes out of the grille once it is actually ducted in.",
          "Most fans that fail a building control inspection are not faulty. Research cited by **BSRIA** found that more than **nine in ten** System 1 and System 3 extract fan installations failed to meet their minimum rate once fitted, and almost all of that traced back to the ducting, not the fan itself.",
          "Testing and commissioning a fixed extract fan has been a **legal requirement** since the 2010 revision of Part F, not a courtesy. Building control expects a signed commissioning record, not just a switch that works.",
          "A fan undersized for its duct run can lose roughly **half its rated airflow** to bends and duct length alone. The usual fix costs **£150–£400**, not a new bathroom.",
          "Work out the duct run before you order the fan, and book commissioning into the programme rather than leaving it to whoever is on site last — it is the difference between passing first time and a **two-to-four week wait** for a second inspection.",
        ],
      },
      {
        type: "p",
        text: "The call is never \"my extractor fan doesn't work.\" The fan runs. The light comes on with it, the way most are wired. You can hear it. It is plainly doing something. The complaint, when it comes, is that the mirror is still steamed up twenty minutes after the shower, or that a patch of black has started behind the sealant where the shower screen meets the tile, eighteen months after a nice new ensuite went in.",
      },
      {
        type: "p",
        text: "Go back further and the fan nearly always failed its own building control inspection first, and almost nobody explained why at the time. An electrician wired in a fan rated at 15 litres a second, because that is the figure Approved Document F asks for in a bathroom. The inspector turned up with an anemometer, measured what actually left the grille with the duct connected, and it fell well short. Someone had to come back, and the ceiling that was about to be boarded stayed open for another fortnight while a shorter duct run got sorted out.",
      },
      {
        type: "p",
        text: "This is one of the most common, most avoidable hold-ups on an ordinary bathroom or kitchen job, and it has almost nothing to do with buying a better fan.",
      },
      { type: "h2", text: "What ventilation rate does Approved Document F actually require?" },
      {
        type: "p",
        text: "Approved Document F Volume 1: Dwellings covers ventilation in homes in England, and the 2021 edition has applied since **15 June 2022** — a further edition is due to take effect on **24 March 2027**, so if your job straddles that date it is worth checking which version your building control body is working to. For an ordinary bathroom or kitchen, the figure that matters is the **minimum intermittent extract rate**: how much air the fan has to move, on demand, while the room is in use.",
      },
      {
        type: "table",
        caption: "Minimum intermittent extract rates set out in Approved Document F Volume 1. Figures are the fan's rated free-air output — not what the duct will let through.",
        head: ["Room", "Minimum rate"],
        rows: [
          ["Kitchen — cooker hood ducted to outside", "30 l/s, adjacent to the hob"],
          ["Kitchen — no cooker hood, or hood not ducted outside", "60 l/s"],
          ["Utility room", "30 l/s"],
          ["Bathroom, shower room or ensuite", "15 l/s"],
          ["Sanitary accommodation (separate WC)", "6 l/s"],
        ],
      },
      {
        type: "p",
        text: "Those figures are a minimum, not a target, and they are free-air output — what the fan achieves with nothing connected to it. Fit a duct, a grille and a bend or two to reach an outside wall or the eaves, and the fan has to push against resistance it was never tested against on the box. That gap between the rated figure and the delivered figure is where almost every failed inspection comes from.",
      },
      { type: "h2", text: "Why do extractor fans fail at building control inspection?" },
      {
        type: "p",
        text: "Research cited by the Building Services Research and Information Association (BSRIA) found that more than 90% of System 1 and System 3 installations failed to meet their minimum rate once installed, in the years after the 2010 tightening of Part F's commissioning rules. That is not a statistic about badly made fans — it describes how ventilation actually gets installed on a domestic job. The fan goes in first, the ducting route gets worked out afterwards around joists and tanks already in the loft, and nobody checks whether the fan can push air through the route that resulted.",
      },
      {
        type: "p",
        text: "The things that eat airflow, roughly in order of how often we see them: too much flexible ducting rather than rigid pipe, sharp 90-degree bends where two gentler 45s would cost less resistance, a run longer than the fan's static pressure was designed to overcome, a narrower duct diameter, and an external louvre with more resistance than allowed for. Any one alone might be tolerable; stack two or three together, the normal case on a real loft run, and a fan rated well above the Document F minimum can still fail on site.",
      },
      {
        type: "p",
        text: "On first fix, a building control inspector is really asking one question: not is there a fan, but does this system, as built, deliver the rate Part F requires. That is a test of the fan and the duct together, which is why fitting a bigger fan after the fact does not always fix a problem that started with the route.",
      },
      { type: "h2", text: "What is commissioning, and why can't I skip it?" },
      {
        type: "p",
        text: "Since the 2010 revision of Part F, testing and commissioning a fixed ventilation system is a legal requirement, not an optional extra. The fan has to be tested once fitted, adjusted if under-performing, and the result recorded. Building control is entitled to see that record, and without it a completion certificate can stall even on a job where the fan plainly runs, because sounding fine is not the test Part F sets.",
      },
      {
        type: "p",
        text: "We cover what that certificate actually signs off, and why it matters when you come to sell, in [what a completion certificate is actually for](/blog/building-control-completion-certificate). For ventilation specifically: get the commissioning done and the paperwork in hand before the ceiling goes up, because a fan buried behind plasterboard is a far more expensive thing to re-test and adjust.",
      },
      { type: "h2", text: "Continuous extract or an intermittent fan — which do I need?" },
      {
        type: "p",
        text: "Approved Document F sets out a small number of standard strategies, and the two that come up most on an ordinary job are System 1 and System 3. System 1 is the familiar pairing: an intermittent extract fan that comes on with the light or a separate switch, backed up by background ventilators — usually trickle vents — that let a steady trickle of fresh air in even when the fan is off. System 3 is continuous mechanical extract: a fan that runs constantly at a low rate and boosts automatically when the room is in use, triggered by a humidity sensor, a pull cord, or the light switch.",
      },
      {
        type: "p",
        text: "An intermittent System 1 fan suits most bathrooms with an openable window perfectly well. Continuous low-rate extract earns its keep in a windowless ensuite, because there is no openable window doing any background ventilation between showers, so the room relies entirely on the fan. Running quietly all the time tends to control condensation better than short bursts in that situation. We go into the trickle vents that make System 1 work at all in [trickle vents, condensation and Approved Document F](/blog/trickle-vents-approved-document-f).",
      },
      { type: "h2", text: "What does it cost to put a failed fan right?" },
      {
        type: "p",
        text: "None of the usual fixes are dramatic, which is exactly why it is worth sorting out before first fix rather than after.",
      },
      {
        type: "table",
        caption: "Figures are trade guides for the remedial work only — get a site-specific quote.",
        head: ["Fix", "Typical cost", "Typical delay if caught late"],
        rows: [
          ["Swap for a higher-rated fan to cover duct losses", "£80–£150 for the fan, plus labour", "a few days if caught before boarding"],
          ["Shorten or straighten the duct run, fewer bends", "£150–£400", "2–4 weeks if the ceiling is already closed"],
          ["Add an in-line booster fan mid-run", "£120–£250", "1–2 weeks"],
          ["Re-route the duct through the roof instead of a long horizontal run", "£200–£500", "1–3 weeks"],
        ],
      },
      {
        type: "quote",
        text: "Every fan box we open says fifteen litres a second or thirty, and that's true — in a lab, with nothing attached. Bolt three metres of flexible duct and two tight bends onto it to reach the eaves, and it is a different fan. We measure the actual route before anyone orders anything now, because re-opening a boarded ceiling to shorten a duct run costs far more than getting the route right the first time.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Checking the duct route against the fan's rated performance at first fix, before the ceiling goes up, avoids the two-to-four week delay and the £150–£400 remedial cost a failed inspection typically causes. It is a five-minute check against the datasheet, done once, instead of a second site visit, a second inspection fee, and a plasterer coming back.",
      },
      { type: "h2", text: "How do I make sure my new bathroom or kitchen passes first time?" },
      {
        type: "ul",
        items: [
          "Work out the duct run — length, number of bends, diameter — before you choose the fan, not after.",
          "Choose a fan whose rated free-air output is comfortably above the Approved Document F minimum for the room; one rated at exactly 15 l/s rarely clears 15 l/s once it is ducted.",
          "Use rigid ducting where you reasonably can, and keep any flexible duct short — every metre of flex and every sharp bend costs airflow a datasheet figure does not account for.",
          "Favour two gentle 45-degree bends over one sharp 90 wherever the route allows it.",
          "Book commissioning with whoever fitted the fan before the ceiling is closed up, and get the signed commissioning record before you settle the final invoice.",
          "Ask your building control body early how it wants the commissioning record submitted, and by when — it is an easy step to miss and a cheap one to get right.",
        ],
      },
      {
        type: "p",
        text: "A bathroom or kitchen fan is a small line on a quotation and an easy thing to assume will simply work, which is why it causes a disproportionate share of hold-ups at first fix. Check the duct route against the fan before it is ordered, book commissioning in rather than hoping someone remembers, and it becomes a non-event rather than a second inspection. If you are planning a bathroom, kitchen or extension and want the ventilation specified properly from the outset, that is exactly the kind of detail [builders in Cranleigh](/areas/cranleigh) should get right as a matter of course, not as an afterthought once the plasterboard is up.",
      },
    ],
    faqs: [
      {
        question: "Do I legally need an extractor fan in a new bathroom or kitchen?",
        answer:
          "In almost every case, yes. Approved Document F requires mechanical extract ventilation — a fan, ducted outside — in any kitchen, bathroom, shower room, ensuite or utility room, whether or not the room has an openable window. The only situations where it can be avoided involve alternative, equally compliant ventilation strategies agreed with building control in advance, not an assumption made on site.",
      },
      {
        question: "What ventilation rate does my bathroom extractor fan need to meet?",
        answer:
          "Approved Document F's minimum intermittent extract rate for a bathroom, shower room or ensuite is 15 litres per second. A kitchen needs 30 l/s if extraction is via a cooker hood ducted to the outside, or 60 l/s if it relies on a fan elsewhere in the room. These are minimums measured on the fan's free-air rating, not guaranteed delivered rates once ducted.",
      },
      {
        question: "Why did my extractor fan fail its building control inspection if it's rated at the correct figure on the box?",
        answer:
          "Because the box figure is a free-air rating with nothing attached, and the inspection tests what the fan actually delivers through the duct as installed. Long runs, excess flexible duct, sharp bends and narrow diameters all reduce the delivered airflow below the rated figure — research cited by BSRIA found this happens in the large majority of System 1 and System 3 installations. The fan is rarely at fault; the duct route usually is.",
      },
      {
        question: "Can I use a continuous low-rate fan instead of an intermittent one?",
        answer:
          "Yes — Approved Document F's System 3 (continuous mechanical extract) is a recognised alternative to the more familiar System 1 (intermittent fan plus background ventilators), and it suits a windowless bathroom or ensuite particularly well, since there is no openable window providing any background ventilation between uses. Either system has to be designed and commissioned to meet the same underlying rates.",
      },
      {
        question: "Who has to commission and sign off my extractor fan?",
        answer:
          "Whoever installs the fixed ventilation system is responsible for testing and commissioning it and providing a record to building control — that has been a legal requirement since the 2010 revision of Part F. Ask for the signed commissioning record before you pay the final invoice; it is also something a buyer's solicitor may ask to see when you come to sell.",
      },
      {
        question: "What happens if the duct run to my fan is very long?",
        answer:
          "A long run, especially with bends or narrow-diameter or flexible ducting, increases resistance and can reduce the delivered airflow well below what the fan achieves in free air. The usual fixes are a higher-rated fan, a shorter or straighter route, an in-line booster fan partway along the run, or re-routing the duct altogether — all straightforward if caught before the ceiling is closed, all more disruptive if caught after.",
      },
    ],
    art: BLOG_ART["ventilation-extractor-fans-approved-document-f"],
  },
  {
    slug: "flat-roof-extensions-cranleigh",
    title: "Flat roof extensions in Cranleigh: materials, warranties and Part L requirements",
    category: "Extensions",
    date: "2026-12-23",
    seoTitle: "Flat Roof Extensions In Cranleigh: Materials, Cost & Part L",
    metaDescription:
      "Most flat roofs fail on the fall, not the material. What a warm-deck build-up, a 1:40 fall and Part L actually require on a Cranleigh extension — and what it costs.",
    excerpt:
      "Most flat roof problems on a Cranleigh extension trace back to the fall, not the covering. What warm-deck construction, a 1:40 design fall and Part L actually require, what EPDM, single-ply and GRP fibreglass cost, and why the warranty is only as good as the installer who registered it.",
    imageAlt:
      "Illustration of a Cranleigh house with a single-storey flat-roof kitchen extension in cross-section, showing the warm-deck layers of membrane, amber insulation and timber deck sloping gently to an outlet with a 1:40 design fall arrow and dashed callout naming each layer, beside a small comparison vignette of a level roof with no fall labelled ponding",
    related: [
      "part-l-extension-insulation",
      "tiles-are-not-waterproof",
      "kitchen-extensions-cranleigh-layout-budget",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Most flat roof failures on a Cranleigh extension are a **fall problem, not a material problem** — NHBC Standards call for a design fall of **1:40**, and getting that wrong causes ponding whatever covering you choose.",
          "**Warm deck** construction — insulation above the deck, below the waterproofing — is now the default for a new extension roof. A **cold deck**, with insulation between the joists, risks interstitial condensation and is best avoided.",
          "The new roof must meet **0.15 W/m²K** under Table 4.2 of Approved Document L, Volume 1 — tighter than the wall figure, because heat escapes fastest through the roof.",
          "EPDM, single-ply and GRP fibreglass all comfortably outlast the old felt roofs common on 1960s to 1980s Cranleigh rear additions, but the manufacturer's warranty is only as good as the **accredited installer** who registers it.",
          "Expect roughly **£80 to £150 per square metre** for the covering itself, on top of the structural build in our [extension cost guide](/guides/house-extension-costs-surrey) — get the fall and build-up right once and it should not need touching again for 25 years or more.",
        ],
      },
      {
        type: "p",
        text: "Every few months we get the same call about a rear extension built sometime in the 1970s or 80s. The flat roof over the kitchen has started letting water through at one corner, a dark stain is spreading across the ceiling underneath, and the roofer who last patched it has retired or moved on. Nobody kept the paperwork, if there was ever any to keep.",
      },
      {
        type: "p",
        text: "Flat roofs still have a reputation problem in this country, and it is mostly earned by one dated construction: timber joists, insulation squeezed between them so the deck sits directly on top, and bitumen felt dressed over the deck in three layers. That is a cold deck roof, and the fault was never really the felt — it was what happened underneath it. Warm, moist air from the room below rises, meets the cold underside of the deck above the insulation, and condenses there, out of sight, for years. By the time it shows as a stain or a smell, the deck and the joist ends are often already soft.",
      },
      {
        type: "p",
        text: "Cranleigh's housing stock makes this a genuinely common local question rather than a textbook one — a lot of the single-storey rear and side additions behind the village's 1930s semis and post-war bungalows went up exactly this way, and plenty are now reaching the point where the covering is due for replacement regardless of how it has performed. That is not what goes on a new extension today, and the roofs that do fail early now almost always fail for a small, repeatable set of reasons — none of which is simply \"it's flat\".",
      },
      {
        type: "p",
        text: "Get the fall, the build-up and the installer right, and a modern flat roof extension will comfortably outlast the rest of the build around it. Get any one of those wrong, and you are back to the phone call above, usually a few years after the warranty everyone assumed was sitting in a drawer somewhere turns out not to cover what has actually failed.",
      },
      { type: "h2", text: "Warm deck or cold deck — which does my extension need?" },
      {
        type: "p",
        text: "For a new extension roof, the answer is warm deck almost every time. In a warm deck build-up the insulation sits above the structural deck and below the waterproofing membrane, so the deck itself stays warm and dry and there is nowhere for interstitial condensation to form. It is the construction most insulation manufacturers and NHBC's own guidance now specify as the default, and it is what we build unless there is a specific reason not to.",
      },
      {
        type: "p",
        text: "A cold deck roof only works with a cross-ventilated void and a vapour control layer, properly detailed, and is harder to get consistently right. Worth knowing too is the inverted, or \"upside-down\", roof, where the insulation sits above the membrane under stone ballast — useful for a roof terrace, and it shields the membrane from UV and temperature swings besides. Which of the three you want is a decision for before the joists are cut, not after the membrane is ordered.",
      },
      { type: "h2", text: "What fall does a flat roof actually need, and why does standing water matter?" },
      {
        type: "p",
        text: "This is the single biggest cause of an early flat roof failure, whatever the covering. **NHBC Standards, Chapter 7.1**, calls for a flat roof to be designed to a fall of **1:40** — roughly 25mm per metre run — to allow for a timber or steel deck deflecting slightly under its own weight and the roof's loading once finished. The code of practice **BS 6229** sets a lower target once built and loaded, a minimum finished fall of **1:80**, which is why the design figure starts at roughly double what the finished roof needs to achieve.",
      },
      {
        type: "p",
        text: "Skip this and the roof looks fine on handover day, then ponds within the first winter. Standing water loads the structure with weight it was not designed to carry, finds every pinhole and lap faster than running water ever does, and overwhelms an outlet sized for drainage rather than storage the moment a heavy shower arrives. The fix — tapered insulation or firrings set out against a drawing — is cheap at design stage and expensive once the covering is already down.",
      },
      { type: "h2", text: "EPDM, single-ply membrane or GRP fibreglass — which covering should I choose?" },
      {
        type: "p",
        text: "Felt is not really on this list any more for a new extension; EPDM rubber, single-ply membranes (PVC or TPO) and GRP fibreglass have replaced it, and the choice between the three comes down to budget, detailing and how the roof will be used.",
      },
      {
        type: "table",
        caption: "Figures are trade guides for the covering only, on top of the structural build — get a site-specific quote.",
        head: ["Covering", "Typical cost fitted", "Typical lifespan", "Typical manufacturer warranty"],
        rows: [
          ["EPDM rubber", "roughly £80–£120 per m²", "25–40 years", "around 20 years"],
          ["Single-ply membrane (PVC/TPO)", "roughly £100–£150 per m²", "30–40 years", "20–25 years"],
          ["GRP fibreglass", "roughly £90–£140 per m²", "25–30 years", "15–25 years"],
          ["Built-up felt (largely superseded)", "roughly £50–£90 per m²", "10–20 years in practice", "rarely more than 10–15 years"],
        ],
      },
      {
        type: "p",
        text: "EPDM is a single bonded sheet with the fewest joints and the fewest places to go wrong — the one we reach for most often on a straightforward rectangular roof. GRP fibreglass gives a hard, walk-on finish that suits a roof doubling as a small terrace, but needs a dry, settled deck and a skilled layer, since movement in the substrate cracks the gel coat. Single-ply membranes suit an awkward shape with lots of upstands and detailing, and generally carry the longest warranty, at a higher upfront cost.",
      },
      {
        type: "quote",
        text: "We get asked to re-quote more flat roofs for \"should never have failed that early\" than for genuine old age. Nine times out of ten the fall is wrong, not the material — someone has levelled the insulation instead of tapering it to the drawing, and the first heavy winter finds the low spot. A flat roof is still built on a slope. It just does not look like one from the ground.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What U-value does Part L actually require for a flat roof extension?" },
      {
        type: "p",
        text: "A new extension roof is a new thermal element, and it has to meet **Table 4.2 of Approved Document L, Volume 1 (2021 edition)**: a limiting U-value of **0.15 W/m²K**, against **0.18** for the walls and floor and **1.4** for the windows and doors. The roof figure is tighter than the wall figure because heat escapes fastest through the top of a building, and the area-weighted calculation Table 4.2 allows for means a small cold spot, such as a rooflight upstand, can be balanced against better performance elsewhere in the same roof.",
      },
      {
        type: "p",
        text: "In practice, hitting 0.15 in a warm deck build-up usually means around 140mm to 180mm of PIR insulation above the deck, depending on the product and how the fall is achieved within it — a meaningful depth to allow for where the new roof ties into an existing eaves or parapet height. We cover what Part L does to the rest of the extension in [Part L and why your extension needs more insulation than the house](/blog/part-l-extension-insulation); the roof is simply the tightest figure in that table.",
      },
      { type: "h2", text: "What does a flat roof extension actually cost, and is the warranty worth relying on?" },
      {
        type: "p",
        text: "The covering itself is only one line in the job. A typical single-storey kitchen or rear extension roof in Cranleigh — structure, insulation, covering, upstands, outlets and flashings — sits within the per-square-metre figures in our [extension cost guide](/guides/house-extension-costs-surrey), with the covering choice above moving the total by a few hundred pounds either way on an ordinary domestic roof.",
      },
      {
        type: "p",
        text: "The warranty is where most of the real disappointment happens, and it is rarely the product's fault. Manufacturer warranties on EPDM, single-ply and GRP systems are almost always conditional on the installer holding accreditation and registering the finished roof within a set number of days of completion. Skip that, or use an unaccredited installer, and the paperwork in the drawer can turn out worthless exactly when it is needed. Always ask to see the installer's current accreditation and the registration certificate for your specific roof, not a general leaflet.",
      },
      { type: "h2", text: "What else needs signing off once the roof is on?" },
      {
        type: "p",
        text: "Building control checks the finished roof the same as any other part of a new extension — the U-value calculation, the structural design and the waterproofing detailing — before issuing the [completion certificate](/blog/building-control-completion-certificate), so it is worth agreeing that detail at building notice stage rather than on site. If the roof includes rooflights or a lantern, as many kitchen extensions here do, read [Overheating and Approved Document O in a glazed extension](/blog/overheating-glazed-extension-part-o) alongside this one — a bigger rooflight can trip a different set of rules entirely.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Specify the design fall — 1:40 under NHBC Standards, Chapter 7.1 — on the drawing before the first delivery arrives, and insist on tapered insulation or firrings rather than a levelled deck. Re-covering a flat roof that has already ponded typically costs **£3,000 to £5,000** on a 20 square metre single-storey rear extension roof, because the existing covering has to come off before the fall underneath it can be corrected. Getting it right on paper first means that cost is never spent at all.",
      },
      {
        type: "p",
        text: "A flat roof extension is one of the more straightforward builds we take on around Cranleigh, provided the fall, the build-up and the installer's accreditation are settled on the drawing before the first joist goes down, not argued about once the covering is on. That is exactly the kind of detail worth raising early with [builders in Cranleigh](/areas/cranleigh) who register every covering they fit as a matter of course, rather than leaving the warranty to chance.",
      },
    ],
    faqs: [
      {
        question: "How long does a flat roof on an extension actually last?",
        answer:
          "A correctly built warm deck roof in EPDM or single-ply should comfortably reach 25 to 40 years before the covering needs replacing. The manufacturer's registered warranty is usually shorter than that, typically 15 to 25 years depending on the system, because a warranty period and a realistic service life are not the same figure.",
      },
      {
        question: "What is the difference between a warm roof and a cold roof?",
        answer:
          "In a warm roof the insulation sits above the structural deck, below the waterproofing, so the deck stays warm and dry. In a cold roof the insulation sits between the joists and the deck sits above it, which risks interstitial condensation unless a ventilated void and vapour control layer are both detailed correctly. Warm deck is the standard specification for a new extension.",
      },
      {
        question: "Do I need building regulations approval for a new flat roof on an extension?",
        answer:
          "Yes. A new extension roof is assessed under Part L for its thermal performance — a limiting U-value of 0.15 W/m²K under Table 4.2 of Approved Document L, Volume 1 — and under the structural and weatherproofing provisions building control checks before issuing a completion certificate.",
      },
      {
        question: "EPDM or GRP fibreglass — which is better for a Cranleigh extension?",
        answer:
          "EPDM suits a straightforward rectangular roof well, with the fewest joints and a long service life for a mid-range cost. GRP fibreglass gives a harder, walk-on finish that suits a roof used as a terrace, but needs a stable, dry deck and skilled application, since movement in the substrate can crack the gel coat.",
      },
      {
        question: "Why would a flat roof warranty be refused when something goes wrong?",
        answer:
          "Almost always because the installer was not accredited by the manufacturer, or the roof was never registered with them after completion. The warranty attaches to the registration, not simply to buying the product, so always ask to see the installer's current accreditation and the completed registration certificate for your roof.",
      },
      {
        question: "What fall does a flat roof need to avoid standing water?",
        answer:
          "NHBC Standards, Chapter 7.1, calls for a design fall of 1:40 to allow for deck deflection, with a minimum finished fall of 1:80 once built and loaded, under the code of practice BS 6229. Falling short of either figure is the most common cause of ponding and early failure, whatever covering is chosen.",
      },
    ],
    art: BLOG_ART["flat-roof-extensions-cranleigh"],
  },
  {
    slug: "listed-building-consent-curtilage-cranleigh",
    title:
      "Extending a listed building in Cranleigh: what Listed Building Consent actually covers, and curtilage listing",
    category: "Heritage",
    date: "2026-12-21",
    seoTitle: "Listed Building Consent In Cranleigh: What's Covered And Why",
    metaDescription:
      "Listed Building Consent covers more than the features named in the list entry — and can reach a garage or garden wall through curtilage listing. What it covers, costs and how long it takes.",
    excerpt:
      "Listing a house doesn't just protect the bits mentioned in the list entry — it can reach the whole building, and sometimes the garage or garden wall beside it too. What curtilage listing actually catches, and what happens if you miss it.",
    imageAlt:
      "Illustration of a timber-framed listed cottage inside a dashed amber curtilage boundary that also loops around an old brick garage and a garden wall, both labelled pre-1948 and inside the boundary so listed too, next to a modern shed sitting outside the boundary line and labelled not caught",
    related: [
      "cranleigh-buildings-of-local-merit",
      "cranleigh-conservation-area-consent",
      "replacing-windows-cranleigh-conservation-area",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Listing protects the **whole building**, inside and out, not just the features named in the list entry — a council officer can pursue works nowhere near the parts your research turned up.",
          "A garage, wall or outbuilding can become **curtilage listed** automatically if it pre-dates **1 July 1948** and sits within the grounds of a listed building, with no separate listing of its own and no notice sent to tell you.",
          "There is **no application fee** for Listed Building Consent itself — but carrying out the work first is a criminal offence, and unlike ordinary planning breaches, enforcement carries **no time limit**.",
          "Cranleigh parish has **81 nationally listed buildings** — 80 Grade II and one Grade II*, the Church of St Nicolas — so the odds of owning one, or standing next to one, are real.",
          "A short pre-application check with Waverley's heritage team before quoting for demolition or alteration work is the cheapest insurance against either a refused retrospective application or an order to put the work back.",
        ],
      },
      {
        type: "p",
        text: "The call usually starts the same way. Someone has bought a cottage near the centre of the village, the old brick garage at the side has seen better days, and it's coming down to make room for a proper extension. The house itself is listed — everyone knows that — but the garage is a separate building, standing on its own footing. Surely that's just a garage.",
      },
      {
        type: "p",
        text: "Sometimes it is. Sometimes it isn't, and the only way to find out before the digger turns up is to ask the right question first. Listing doesn't stop at the front door, and it doesn't always stop at the boundary of the building itself either. Getting that wrong is one of the few mistakes on an older Cranleigh property that can turn into a criminal matter rather than a planning one.",
      },
      {
        type: "p",
        text: "None of this is a reason to avoid buying or extending a listed house — it's one of the more rewarding things we work on. It is a reason to find out what you're actually dealing with before any quote is firm.",
      },
      { type: "h2", text: "What does Listed Building Consent actually cover?" },
      {
        type: "p",
        text: "**Listed Building Consent** is a separate control from ordinary planning permission, and it protects the entire building, not a curated highlights reel. The written description in a list entry — \"timber-framed hall house, 17th century, refronted in brick\" — helps identify the building; it doesn't draw a line around what's protected. Historic England and the Planning Portal are both clear that listing covers a building's exterior and interior, and any object or structure fixed to it, whether or not that feature is named in the citation.",
      },
      {
        type: "p",
        text: "That reaches further than most owners expect. An altered Victorian staircase, a later fireplace surround, a lean-to kitchen added in the 1960s — all of it is potentially covered, because the test is whether a change affects the building's special architectural or historic interest, not whether that specific feature was singled out when it was listed. Repairs genuinely identical in design, material and technique don't normally need consent; a repair that changes any of those three does, and that line is where most disputes start.",
      },
      { type: "h2", text: "What is curtilage listing — and could my garage or garden wall already have it?" },
      {
        type: "p",
        text: "This is the part that catches people who've done their homework on the house and stopped there. Under the **Planning (Listed Buildings and Conservation Areas) Act 1990**, a structure within the **curtilage** of a listed building — broadly, the land and other buildings around and associated with it — is treated in law as part of that listed building, provided it has formed part of the land **since before 1 July 1948**. Historic England's Advice Note 10, *Listed Buildings and Curtilage*, sets out the test in full, and it applies whether or not the structure has ever appeared on a list entry of its own.",
      },
      {
        type: "p",
        text: "A curtilage-listed structure gets exactly the same statutory protection as the main house — the same consent requirement, the same offence if you skip it. The courts have been consistent that working out what counts as curtilage is genuinely case-specific: a wall a few metres from the house is a different question from a former coach house at the far end of a long garden, and there is no fixed distance that settles it either way. Where a straight answer matters — before quoting for demolition, say — Historic England's paid Listing Enhancement service, or a conservation officer's pre-application view, gets a definitive ruling rather than a guess.",
      },
      { type: "h2", text: "Which of Cranleigh's buildings does this actually affect?" },
      {
        type: "p",
        text: "More than you'd think for a village this size. The parish has **81 nationally listed buildings** under the **Cranleigh Neighbourhood Plan**, made on 15 July 2024 — 80 Grade II and a single Grade II*, the **Church of St Nicolas**. Most date from the 15th to 17th centuries, timber-framed, many refronted in brick or stone during the 18th and 19th. A fair number sit on generous older plots with a genuine outbuilding, coach house or garden wall predating 1948 — exactly the setup curtilage listing was written for.",
      },
      {
        type: "p",
        text: "It's worth being precise about what this doesn't cover. Cranleigh also has a second, larger list — **174 Buildings of Local Merit**, a non-designated heritage list Waverley still weighs as a material consideration. That list carries no statutory protection and needs no Listed Building Consent, covered in full in [Cranleigh heritage: the second list your house might be on](/blog/cranleigh-buildings-of-local-merit). The two regimes look similar on paper and behave very differently in practice — one is a criminal offence to breach, the other a factor a case officer weighs. Confusing one for the other, in either direction, is an easy mistake and a costly one.",
      },
      { type: "h2", text: "What does Listed Building Consent cost, and how long does it take?" },
      {
        type: "p",
        text: "This is the detail that surprises most owners, and it's a genuinely good one: **there is no application fee for Listed Building Consent itself**, under the Planning Portal's own fee guidance. If the same project also needs full or householder planning permission — a side extension alongside internal alterations to a listed cottage, say — the standard planning fee applies to that half of the submission, but the heritage consent runs alongside it at no extra charge. Waverley's heritage team also offers a separate, paid pre-application advice service specifically for listed buildings, which is the route to ask whether an outbuilding is curtilage listed before you commit to a design.",
      },
      {
        type: "p",
        text: "Timing is less generous than the fee. The Planning Portal sets the same **8-week** statutory target for a decision as an ordinary full application, measured from validation and including a 21-day period for neighbours and interested parties to comment. It isn't possible to apply for outline consent as a way of testing the water early, and an application returned as invalid or incomplete resets that clock, which is the single most common reason a straightforward-looking job ends up taking considerably longer than eight weeks in practice.",
      },
      { type: "h2", text: "What happens if you do the work before consent is granted?" },
      {
        type: "p",
        text: "Carrying out works that affect a listed building's character — the main house or a curtilage-listed structure beside it — without first obtaining consent is a **criminal offence** under Section 9 of the 1990 Act, regardless of whether the work was well-intentioned, carried out by a reputable contractor, or finished to a high standard. The maximum penalty is an unlimited fine and up to two years' imprisonment. A retrospective application can be submitted, and Historic England is clear that granting it afterwards does not undo the fact that an offence has already been committed the moment the work started.",
      },
      {
        type: "p",
        text: "Enforcement is also where listed buildings part company with ordinary planning breaches. A normal planning enforcement action is subject to strict time limits — typically four or ten years depending on the breach. A listed building enforcement notice carries **no such time limit**: a council can act whenever it becomes aware of unauthorised work, however long ago it happened, though the length of time elapsed is one of the things it will weigh in deciding whether to. In the worst outcome, an authority can require unauthorised work to be reversed — the demolished garage rebuilt, the replaced window swapped back — entirely at the owner's cost, on top of any fine.",
      },
      {
        type: "table",
        caption: "What doing it properly costs, against what skipping it risks",
        head: ["Item", "Figure"],
        rows: [
          ["Listed Building Consent application", "No fee (Planning Portal)"],
          ["Householder planning fee, if also required alongside it", "£548 from 1 Apr 2026; ~£575 from 8 Dec 2026"],
          ["Target decision period, validation to decision", "8 weeks (Planning Portal)"],
          ["Structural engineer, where works affect the structure", "£1,500 – £3,000"],
          ["Party wall surveyor, where works meet a shared wall", "from £1,000"],
          ["Unauthorised work, if the council requires it reversed", "full cost of rebuilding, plus an unlimited fine and up to 2 years' imprisonment possible (Section 9, 1990 Act)"],
        ],
      },
      {
        type: "quote",
        text: "People assume the garage will be the easy part of the job because it's the newest-looking building on the plot. The ones that actually catch us out are the old brick lean-tos and garden walls nobody's thought twice about in forty years — because the test isn't how it looks, it's whether it was standing before 1948 and whether it's inside the boundary. Ten minutes on the phone to Waverley's heritage team before the quote is drawn up has saved more than one client from taking down something they'd have had to put back.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A heritage pre-application enquiry, asking specifically whether an outbuilding, wall or lean-to is curtilage listed, typically gets an answer in a matter of days and costs a fraction of a single structural engineer's visit. Skipping it and finding out after the fact can mean the full cost of rebuilding what was taken down, an unlimited fine, and the **8 weeks or more** a retrospective application takes to resolve — against a question that didn't need to be guessed at in the first place.",
      },
      { type: "h2", text: "How do I find out before I commit to drawings?" },
      {
        type: "p",
        text: "Start with the list entry itself on the National Heritage List for England, which gives the grade and the description, but don't expect it to settle a curtilage question — list entries are rarely detailed enough to say one way or the other about a separate structure on the plot. For anything that isn't the main house, raise it directly with Waverley's heritage pre-application service, or with Historic England's Listing Enhancement service if a definitive, documented answer is needed before a demolition contract is signed. Either route is faster and cheaper than finding out from an enforcement notice.",
      },
      {
        type: "p",
        text: "The same early check is worth doing alongside the other designations that can stack on a Cranleigh property — the [Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) if the house also sits inside it, and the local list covered in [the second heritage list your house might be on](/blog/cranleigh-buildings-of-local-merit) if it doesn't. Getting all three answered at the same time, before drawings are commissioned, is the difference between a straightforward heritage consent running alongside the main application and a project that stalls halfway through. It's exactly the kind of question worth raising early with [builders in Cranleigh](/areas/cranleigh), who will have had the curtilage conversation with Waverley's heritage team before and know which structures on an older plot are worth checking first.",
      },
    ],
    faqs: [
      {
        question: "Does Listed Building Consent cover the inside of the house, or just the outside?",
        answer:
          "Both. Listing protects a building's whole character, including its interior layout, staircases, fireplaces and fixed features, not only what's visible from the street. A change inside a listed building can need consent just as much as one to its façade.",
      },
      {
        question: "What counts as the curtilage of a listed building?",
        answer:
          "Broadly, the land and other buildings around and associated with the main listed building. There's no fixed distance or size that decides it — Historic England's Advice Note 10 confirms the courts treat it as case-specific. A structure that pre-dates 1 July 1948 and sits within that curtilage is treated in law as part of the listed building itself.",
      },
      {
        question: "Is there a fee for Listed Building Consent in Cranleigh?",
        answer:
          "No — there's no application fee for Listed Building Consent itself, under the Planning Portal's fee guidance. If the project also needs ordinary planning permission, the standard fee applies to that part of the application, but the heritage consent doesn't add to it.",
      },
      {
        question: "What happens if I do work on a listed building without consent?",
        answer:
          "It's a criminal offence under Section 9 of the Planning (Listed Buildings and Conservation Areas) Act 1990, carrying an unlimited fine and up to two years' imprisonment. Unlike ordinary planning enforcement, there's no time limit on when a council can act, and it can require unauthorised work to be reversed at the owner's cost.",
      },
      {
        question: "How do I find out if my garage or garden wall is curtilage listed?",
        answer:
          "Ask Waverley's heritage pre-application service directly, or apply for Historic England's Listing Enhancement service for a definitive ruling. The main list entry for the house rarely answers the question on its own, since it describes the principal building rather than everything standing within its grounds.",
      },
      {
        question: "How many listed buildings are there in Cranleigh?",
        answer:
          "81, under the Cranleigh Neighbourhood Plan — 80 Grade II and one Grade II*, the Church of St Nicolas. That's separate from the parish's 174 Buildings of Local Merit, a non-designated local list that doesn't require Listed Building Consent.",
      },
    ],
    art: BLOG_ART["listed-building-consent-curtilage-cranleigh"],
  },
  {
    slug: "minimum-ceiling-height-loft-basement",
    title: "Minimum ceiling heights and head height: what Building Regulations actually say for a loft or basement room",
    category: "Building control",
    date: "2026-12-18",
    seoTitle: "Loft Or Basement Ceiling Height: What Building Regs Say",
    metaDescription:
      "There's no fixed minimum ceiling height for a loft or basement conversion — but stair headroom, escape routes and valuation rules all carry real numbers that do apply.",
    excerpt:
      "Homeowners often assume the Building Regulations set a fixed minimum ceiling height — they don't, not for an existing room. What actually has a number attached is narrower, and missing it can mean a loft or basement that passes building control but still doesn't count toward the home's value.",
    imageAlt:
      "Illustration of a house cross-section split into a loft above ground and a basement below: the loft shows a pitched roof with a dashed ridge-height line marked 2.4 metres ideal and 2.2 metres minimum usable, with the low triangular eaves corners shaded and labelled under 1.5 metres excluded from RICS floor area measurement; below a dashed ground-level line the basement shows a stair marked 2 metres standard headroom with a note that the loft stair's 1.9 to 1.8 metre exception does not apply there, and an escape window with an arrow up to a safe exit labelled Part B escape route",
    related: [
      "loft-conversions-cranleigh-roof-types",
      "basements-cellars-cranleigh-weald-clay",
      "fire-doors-escape-routes-loft-conversion",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "There’s **no general minimum ceiling height** in the Building Regulations — not for a loft, not for a basement, not anywhere else in an existing house.",
          "What the regulations do fix is **headroom on a stair**: **2 metres** as the standard, reduced for a loft stair specifically to **1.9 metres at the centre, 1.8 metres at the side**, where the existing roof genuinely won’t allow more (Approved Document K).",
          "The number that actually decides whether a loft room is worth building is a trade and valuation convention, not a regulation: **2.2 metres minimum, ideally 2.4 metres**, floor joists to ridge.",
          "A basement habitable room is controlled by its **escape route** under Approved Document B, not by a fixed ceiling figure — get that wrong and the height stops mattering.",
          "Floor space with headroom under **1.5 metres** is routinely excluded from a property's usable area under RICS measurement practice, even where building control has signed the room off.",
        ],
      },
      {
        type: "p",
        text: "The question comes in almost the same words every time. Someone has been up in the loft with a tape measure and found 2.1 metres at the centre of the ridge, or they're standing in an old cellar looking at a plan that shows 2.3 metres floor to ceiling, and they want to know whether that number passes or fails. Both callers are usually looking for a rule that doesn't exist. There is no single figure in the Building Regulations that says a habitable room — in a loft, in a basement, anywhere in an existing house — has to be any particular height.",
      },
      {
        type: "p",
        text: "That isn't an oversight. The rules that do fix a number are about getting into the room safely, principally the stair, not about standing in the room once you're there. The figure that actually decides whether a loft or basement is worth converting comes from somewhere else entirely — building control's judgement on the stair, a trade convention on what counts as a usable room, and a valuer's own measuring rules once the work is done. Mix those up and it's possible to end up with a fully signed-off room that still doesn't add what it cost.",
      },
      {
        type: "p",
        text: "Sorting out which number applies to which part of the job, before the roof comes off or the dig starts, is the difference between a conversion that adds real value and one that adds a room nobody wants to use.",
      },
      { type: "h2", text: "Is there a minimum ceiling height in the Building Regulations?" },
      {
        type: "p",
        text: "Not a single, general one, no. Older sets of building rules did fix a minimum habitable room height, which is probably where the idea persists that there's a number like 2.3 metres written into the regulations somewhere. Today's Building Regulations for England don't carry that requirement for a room in an existing house being converted or extended. The part of the regulations most often mistaken for a height rule is **Approved Document K**, covering protection from falling, collision and impact — and that's about the stair, not the room at the top of it.",
      },
      {
        type: "p",
        text: "The regulation people usually mean to ask about is actually a planning one, and it doesn't reach most loft or basement jobs at all. The government's **Nationally Described Space Standard** sets a minimum floor-to-ceiling height of **2.3 metres across at least 75% of the gross internal area** — but only for new dwellings, and only where the local planning authority has chosen to adopt it as a planning policy requirement. Converting an existing loft or basement isn't building a new dwelling, so this standard simply doesn't apply to it.",
      },
      { type: "h2", text: "What headroom does a loft stair actually need?" },
      {
        type: "p",
        text: "This is where a real, numeric rule does exist, and it's usually the one that actually decides whether a loft conversion is viable. **Approved Document K** sets a standard minimum headroom of **2 metres** above the whole of a stair's going — the clear vertical space you walk through climbing it. On a new staircase built inside an existing roof, that full 2 metres often isn't available without raising the ridge or cutting into the ceiling below, which is rarely practical on an ordinary house.",
      },
      {
        type: "p",
        text: "Where 2 metres genuinely can't be achieved because of the roof's existing structure, building control has long accepted a reduced figure specifically for loft stairs: **1.9 metres measured at the centre of the stair's width, reducing to a minimum of 1.8 metres at the edge**. It isn't automatic — it's agreed case by case on safety grounds, and a further reduction below that is unlikely to be accepted. It's worth being clear this relaxation covers the stair alone. It's not a licence to drop the ceiling height of the room at the top of it.",
      },
      { type: "h2", text: "What head height actually makes a loft room usable?" },
      {
        type: "p",
        text: "Once the stair gets you there, the number that decides whether the room itself is worth having isn't a Building Regulations figure at all — it's a trade and valuation convention. Across the industry, the practical minimum for a workable loft room is widely put at **2.2 metres**, ideally **2.4 metres**, measured from the top of the floor joists to the underside of the ridge beam. Below roughly 2.2 metres, most builders will say the room is technically convertible but will feel cramped, and will struggle to sell itself as a genuine bedroom or office rather than storage with a bed pushed into it.",
      },
      {
        type: "p",
        text: "That distinction matters again when the property gets valued, not only when it's built. **RICS's own property measurement practice** treats floor space with headroom under **1.5 metres** as excluded from a home's usable internal area — exactly the sloped zone under the eaves in most loft rooms. A loft conversion can pass building control in full and still add less to a valuation than it cost, if too much of its footprint sits under that line, as covered from the structural side in [loft conversions in Cranleigh: which roofs work and which do not](/blog/loft-conversions-cranleigh-roof-types).",
      },
      { type: "h2", text: "Does a basement need a minimum ceiling height too?" },
      {
        type: "p",
        text: "The same answer applies below ground: no fixed figure, but a different practical limit. Building control's real concern with a basement room isn't the ceiling, it's the way out. **Approved Document B** requires a habitable room below ground to have its own means of escape that doesn't rely solely on the internal stair — typically either a protected stairway running all the way to a final exit, or an escape window or door opening onto a safe route out. Get that wrong and the ceiling height becomes academic; the room won't be signed off regardless of how tall it is.",
      },
      {
        type: "p",
        text: "Most builders work to a practical target of around **2 to 2.4 metres** finished ceiling height in a basement, once the slab, insulation and any waterproof tanking render have taken their bite out of the original void — worth checking against the actual dig depth before committing to drawings, since every layer added to the floor build-up eats into the clearance you started with. The loft stair's reduced-headroom allowance above doesn't carry over to a new basement staircase; a basement stair is generally held to the ordinary 2-metre standard unless the existing structure genuinely won't allow it, in the way covered for ground conditions in [basements and cellars in Cranleigh: what the Weald clay means for digging down](/blog/basements-cellars-cranleigh-weald-clay).",
      },
      { type: "h2", text: "What else does building control check once the room is habitable?" },
      {
        type: "p",
        text: "Height is only one part of what turns a loft or basement into a room building control will sign off as habitable. **Approved Document F** sets ventilation rates once the space has an opening window or mechanical extract — covered in full in [trickle vents, condensation and Approved Document F](/blog/trickle-vents-approved-document-f). A smoke alarm is required on every storey of the house, basement included. And in a loft specifically, the escape-route and fire-door requirements that apply to any new storey are their own topic, covered in [fire doors and escape routes in a loft conversion](/blog/fire-doors-escape-routes-loft-conversion) — worth reading alongside this one, since building control usually checks both on the same visit.",
      },
      { type: "h2", text: "What does getting head height wrong actually cost?" },
      {
        type: "p",
        text: "Finding out too late that a loft or basement won't clear the height that makes a room genuinely usable almost always means one of two expensive fixes: raising the roof structure to create headroom a flat ceiling can't give you, or digging and underpinning a basement floor deeper than first planned. Neither is cheap, and both are far cheaper decided at the design stage than halfway through the build.",
      },
      {
        type: "table",
        caption: "What raising headroom actually costs, against the figures everywhere else on this site",
        head: ["Item", "Figure"],
        rows: [
          ["Loft conversion, no change to roof height, per m²", "£2,000 – £2,800"],
          ["Dormer added specifically to gain head height", "£40,000 – £60,000 (national guide)"],
          ["Lowering and underpinning an existing basement floor, per m²", "£1,500 – £2,250 (national guide)"],
          ["Structural engineer", "£1,500 – £3,000"],
          ["Party wall surveyor, where underpinning meets a shared wall", "from £1,000"],
        ],
      },
      {
        type: "quote",
        text: "The call we dread is the one where drawings are already done and the roof's come off before anyone's actually stood a tape measure against the ridge. Head height is the cheapest thing in the whole job to check and one of the most expensive to get wrong after the fact — ten minutes with a tape before you commission drawings, against a dormer you didn't budget for.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A roof or floor survey measuring actual head height across the whole space, before drawings are even commissioned, costs a few hundred pounds and about an hour on site. Skipping it and discovering at first-fix that the ridge won't give 2.2 metres over enough of the floor can mean paying for a dormer you hadn't budgeted for — **£40,000–£60,000** against a straightforward conversion at £2,000–£2,800 per m² — or scrapping a set of drawings and starting again, losing **4–6 weeks**.",
      },
      {
        type: "p",
        text: "None of this is complicated once the right rule is matched to the right part of the job — a stair's headroom is a safety figure, a basement's escape route is a safety figure, and the ceiling height everyone actually worries about is a judgement call about whether the finished room earns its keep. Getting a proper measurement before anyone commits to drawings is the kind of question worth raising early with [builders in Cranleigh](/areas/cranleigh), who can tell within minutes whether a loft or basement is going to need more than a straightforward conversion to clear the height that makes it worth having.",
      },
    ],
    faqs: [
      {
        question: "Is there a minimum ceiling height for a loft conversion?",
        answer:
          "Not in the Building Regulations themselves — there's no fixed figure for an existing room. The practical minimum used across the trade is around 2.2 metres floor-to-ridge, ideally 2.4 metres, and floor space under 1.5 metres of headroom is typically excluded from a property's usable area under RICS measurement practice, even where building control has approved the work.",
      },
      {
        question: "What headroom do Building Regulations require on loft stairs?",
        answer:
          "The standard minimum under Approved Document K is 2 metres of clear headroom above the stair's going. Where the existing roof genuinely can't give that, building control has long accepted a reduced figure specifically for loft stairs — 1.9 metres at the centre of the stair's width, reducing to 1.8 metres at the side — agreed case by case on safety grounds.",
      },
      {
        question: "Does a basement conversion need a minimum ceiling height?",
        answer:
          "No fixed figure applies. Building control's main concern with a basement room is its escape route under Approved Document B, not its height. Most builders work to a practical target of around 2 to 2.4 metres finished ceiling height once the floor build-up and any tanking are accounted for.",
      },
      {
        question: "Can I still convert a loft if the ridge height is under 2.2 metres?",
        answer:
          "Often, yes, but usually not without altering the roof — a dormer, a hip-to-gable conversion or raising the ridge are the common ways to gain the headroom a flat ceiling can't give. Each adds significant cost over a straightforward conversion, so it's worth having a roof surveyed before commissioning drawings rather than after.",
      },
      {
        question: "Does the Nationally Described Space Standard apply to my loft or basement conversion?",
        answer:
          "No. That standard sets a 2.3 metre minimum ceiling height for at least 75% of a dwelling's floor area, but it only applies to new dwellings, and only where the local planning authority has adopted it as planning policy. Converting an existing loft or basement isn't creating a new dwelling, so the standard doesn't reach it.",
      },
      {
        question: "What's the first thing to check before designing a loft or basement room?",
        answer:
          "Get the actual head height measured across the whole space — not just at the centre — before commissioning drawings. It takes about an hour, costs a few hundred pounds, and tells you immediately whether you're looking at a straightforward conversion or one that needs a dormer, a raised ridge or a deeper dig to clear the height that makes the room worth having.",
      },
    ],
    art: BLOG_ART["minimum-ceiling-height-loft-basement"],
  },
  {
    slug: "oil-tank-heat-pump-cranleigh-off-grid",
    title: "Replacing an oil tank or fitting a heat pump in a Cranleigh home off the gas grid: planning and building control",
    category: "Heating & services",
    date: "2026-12-16",
    seoTitle: "Off The Gas Grid In Cranleigh: Oil Tank Or Heat Pump Rules",
    metaDescription:
      "Replacing a failed oil tank or fitting a heat pump off the gas grid near Cranleigh: the planning permission, building control rules, grants and real costs explained.",
    excerpt:
      "A good number of homes around Cranleigh were never on mains gas, so when the oil tank finally fails the question isn't just who to call — it's whether you're still allowed to replace it like for like, and whether a heat pump needs permission instead.",
    imageAlt:
      "Illustration of a Cranleigh house off the gas grid split into two scenes: on the left an oil tank on a bunded base beside the house with fire-separation distances marked to the wall and boundary fence; on the right the same house with a wall-mounted heat pump, warm air waves, a crossed-out line showing the 1-metre boundary rule was dropped in 2025, and a small flag noting a listed building still needs consent, above a dark caption band reading off the grid still means on the rules",
    related: [
      "ev-chargers-cranleigh-permitted-development",
      "septic-tanks-private-drainage-cranleigh",
      "cranleigh-buildings-of-local-merit",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "There is **no outright ban** on replacing a failed oil tank like for like. A 2021 consultation floated phasing out fossil-fuel heating off the gas grid, but no commencement date has been set in law — check gov.uk before assuming otherwise.",
          "A domestic oil tank up to **3,500 litres** is normally **permitted development**, but siting it forward of a wall facing the road, or within a **listed building's** curtilage, pulls it back into needing full planning permission.",
          "An **air source heat pump** got easier to fit from **29 May 2025**, when England dropped the rule requiring permission for a unit within 1 metre of a boundary — it still has to pass a noise test, and size and siting carry their own conditions.",
          "The **Boiler Upgrade Scheme** pays **£7,500** towards a heat pump as standard, rising to **£9,000** for an off-grid home moving off oil or LPG between **21 July 2026 and 31 March 2027** — real money against a typical £10,000–£14,000 install.",
          "Cranleigh's listed buildings and conservation area keep their own tighter rules regardless of any national relaxation — get the site checked before ordering either a tank or a heat pump, not after.",
        ],
      },
      { type: "p", text: "The call usually comes in January, with the tank already weeping oil onto frozen ground and the house a day or two from running cold. For plenty of homes around Cranleigh — the farms and cottages toward Rowly, the properties that never got a mains gas connection — oil has always been the default, and replacing a failed tank has always been a straightforward job. What's changed is it no longer feels that way, because every homeowner who's read a heat pump mandate headline now asks the same thing first: am I still allowed to just put another oil tank in?" },
      { type: "p", text: "The honest answer is usually yes, with conditions that have nothing to do with climate policy and everything to do with planning and building control rules that predate the news. The heat pump side has its own conditions too, and they got noticeably easier in 2025 — which matters, since the Boiler Upgrade Scheme now pays more for an off-grid home switching off oil than for anyone else." },
      { type: "p", text: "Both routes are live options here. Waverley is **92% rural**, and a meaningful share of that is off the mains gas network entirely — not a niche case in Cranleigh the way it might be in a town built around a gas main. Getting the rules right before the tank fails, rather than during the week it does, is the difference between a planned job and an emergency one." },
      { type: "h2", text: "Can I still just replace a failed oil tank with another oil tank?" },
      { type: "p", text: "Yes, in the great majority of cases. A 2021 consultation proposed ending new fossil-fuel heating installations in off-grid homes from the mid-2020s, with a heat-pump-first approach for replacements, and floated an eventual end to oil heating in this sector by the late 2030s. That consultation has not become law, and there is currently no statutory ban on fitting a new oil tank or boiler in an off-grid English home — the government's own timeline has visibly slipped since 2021. Treat any claim that you \"have to\" fit a heat pump by a fixed date with suspicion until you've checked gov.uk." },
      { type: "p", text: "That's the moment to compare both routes properly rather than reflexively replacing like for like, since the sums have shifted." },
      { type: "h2", text: "What planning and building control rules apply to replacing an oil tank?" },
      { type: "p", text: "A domestic oil storage container up to **3,500 litres** is normally **permitted development** under Part 1, Class E of the Town and Country Planning (General Permitted Development) (England) Order 2015 — no planning application for a straightforward like-for-like swap. Two things take that right away:" },
      {
        type: "ul",
        items: [
          "Siting the tank **forward of a wall that fronts a highway**, on what the GPDO calls \"designated land\" — which includes a conservation area, and the whole of the **Cranleigh Conservation Area** on the High Street counts.",
          "Any container within the **curtilage of a listed building** needs full planning permission regardless of size or siting — Cranleigh has **81 nationally listed buildings** per the Cranleigh Neighbourhood Plan, so this isn't a rare case here.",
        ],
      },
      { type: "p", text: "Building control is the part people miss, because it isn't a planning question. Installing or replacing an oil tank is covered by **Approved Document J** (combustion appliances and fuel storage systems). An **OFTEC-registered technician** installing under the competent person scheme can self-certify the work, which is why most replacements never touch council building control. Use an unregistered installer and you're responsible for notifying building control yourself and paying for the inspection." },
      { type: "p", text: "OFTEC's own domestic oil storage guidance (PUB19) sets the fire-separation distances a competent installer checks: roughly **1.8 metres from any building** unless a fire-resisting barrier is fitted, **760mm from a non-fire-rated boundary** such as a timber fence, and **600mm from screening or foliage** that isn't part of the boundary. Near a watercourse or drain, the installer also assesses whether it needs a **bund** holding at least 110% of the tank's capacity." },
      { type: "h2", text: "Do I need planning permission for a heat pump at a Cranleigh home?" },
      { type: "p", text: "For most houses, no — and this got easier in 2025. An air source heat pump is permitted development under Part 14, Class G of the GPDO. The big change: from **29 May 2025**, England dropped the long-standing rule requiring planning permission for a unit within 1 metre of a boundary. Several council websites still quote the old 1-metre rule — it's out of date, not a local variation." },
      {
        type: "ul",
        items: [
          "The outdoor unit's volume must not exceed **1.5 cubic metres** on a house (0.6m³ for a block of flats).",
          "It must pass the **MCS Planning Standard (MCS 020)** noise test — the predicted level at the nearest noise-sensitive window, adjusted for distance and directivity, is capped at **42 dB(A)**.",
          "A **pitched roof** installation isn't permitted development; on a **flat roof**, every part of the unit must sit at least 1 metre from the edge.",
          "Only **one** heat pump per dwelling under permitted development, unless an existing one is being replaced.",
        ],
      },
      {
        type: "quote",
        text: "Most of the heat pump jobs we quote off the gas grid round here never need a planning application these days — the boundary rule that used to catch people out on a tight plot is gone. What actually stops a job is the noise test on a close-set cottage, or finding out partway through that the house is listed. Get both checked before you order the unit, not after.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What's different if the house is listed or inside the conservation area?" },
      { type: "p", text: "Permitted development for heat pumps doesn't apply within the **curtilage of a listed building** — any installation needs a full householder planning application and a separate **Listed Building Consent**, the same way covered for [EV chargers at a Cranleigh home](/blog/ev-chargers-cranleigh-permitted-development). Waverley's conservation officers typically want the unit sited away from the principal elevation and the pipework run to minimise damage to historic fabric." },
      { type: "p", text: "Inside the **Cranleigh Conservation Area**, or any \"Article 2(3) land\", the permitted development right is narrower even where the building isn't listed: a heat pump can't go on a wall or roof fronting a highway, or sit closer to a highway than the nearest part of the original house — separate from the noise and volume conditions above." },
      { type: "p", text: "None of this touches the **174 Buildings of Local Merit** the same way — that list is a material planning consideration Waverley weighs, not a statutory designation, so a heat pump there usually follows the ordinary permitted development route unless the conservation area or another designation also applies, covered fully in [Cranleigh heritage: the second list your house might be on](/blog/cranleigh-buildings-of-local-merit)." },
      { type: "h2", text: "What does a heat pump actually cost, and what does the grant pay?" },
      { type: "p", text: "As a national guide, an air source heat pump installed at a three-bedroom house runs **£10,000–£14,000** before any grant, depending on radiator or pipework upgrades and the hot water cylinder needed. Ground source systems cost considerably more — commonly **£15,000–£30,000**, more again with a borehole rather than trenching — and suit a bigger plot more readily than most Cranleigh cottages have." },
      {
        type: "table",
        caption: "What's on the table, in money and time",
        head: ["Item", "Figure"],
        rows: [
          ["Oil tank replacement, typical bunded tank, installed", "£1,500 – £3,500"],
          ["Air source heat pump, installed, 3-bed house (before grant)", "£10,000 – £14,000"],
          ["Ground source heat pump, installed (before grant)", "£15,000 – £30,000+"],
          ["Boiler Upgrade Scheme grant, standard rate", "£7,500"],
          ["Boiler Upgrade Scheme grant, off-grid oil/LPG switch (21 Jul 2026 – 31 Mar 2027)", "£9,000"],
          ["Noise test result needed to stay permitted development", "42 dB(A) at nearest noise-sensitive window"],
        ],
      },
      { type: "p", text: "The **Boiler Upgrade Scheme** grant is paid through an MCS-certified installer, not claimed directly, and the £9,000 off-grid rate is aimed squarely at this kind of Cranleigh property. Net of the grant, a typical off-grid air source install lands around **£1,000–£5,000** out of pocket — in the same ballpark as replacing the oil tank outright once the boiler itself is accounted for." },
      { type: "h2", text: "How do I actually decide, and when should I book the work?" },
      { type: "p", text: "The worst time to decide is the week the tank fails, with the house getting cold and a like-for-like swap the only option fast enough. The right time is 6–12 months before, when there's room for a proper heat pump survey — a heat loss calculation, a check on the existing radiators and pipework, and a genuine installed quote — weighed against a straight tank replacement with eyes open, rather than defaulting to whoever can turn up this week." },
      { type: "p", text: "A failing tank usually gives some warning — a rusting base, a weeping seam, or simply age, since most tanks are rated for around 20 years. If yours is approaching that without a leak yet, that's the window to get both routes quoted calmly, check whether the property sits inside the conservation area or a listed curtilage, and book whichever survey the chosen route needs before winter forces the decision for you." },
      {
        type: "callout",
        title: "The saving",
        text: "An off-grid Cranleigh home switching from oil to a heat pump between **21 July 2026 and 31 March 2027** gets **£9,000** from the Boiler Upgrade Scheme rather than the standard **£7,500** — an extra **£1,500** that costs nothing beyond booking the work inside that window with an MCS-certified installer. Missing it by waiting for an emergency tank failure in January can cost that £1,500 outright, on top of whichever route you end up taking in a hurry.",
      },
      { type: "p", text: "Off the gas grid, the rules have eased for heat pumps and stayed put for oil — the decision comes down to money and timing, not a permission you're not allowed to get. Either way, it's worth having that conversation with [builders in Cranleigh](/areas/cranleigh), who deal with both oil tank fire-separation distances and heat pump noise tests, rather than finding out which rule applies mid-emergency." },
    ],
    faqs: [
      {
        question: "Do I need planning permission to replace an oil tank in Cranleigh?",
        answer:
          "Usually not. A domestic oil tank up to 3,500 litres is normally permitted development under Part 1, Class E of the GPDO. You need full planning permission if the tank sits forward of a wall fronting the highway in the Cranleigh Conservation Area, or anywhere within the curtilage of one of the parish's 81 listed buildings.",
      },
      {
        question: "Is there a ban on installing a new oil boiler or tank in England?",
        answer:
          "No, not currently. A 2021 government consultation proposed phasing out new fossil-fuel heating installations off the gas grid, but it has not become law and no commencement date has been confirmed. There is no statutory ban on fitting a new oil tank or boiler in an existing off-grid home at the time of writing — check gov.uk for the current position before assuming otherwise.",
      },
      {
        question: "Do I need planning permission for an air source heat pump at my Cranleigh home?",
        answer:
          "Usually not, since a 2025 amendment dropped the old rule requiring permission for a unit within 1 metre of a boundary. It still needs to pass the MCS 020 noise test (42 dB(A) at the nearest noise-sensitive window), stay under 1.5 cubic metres, and avoid a pitched roof. The curtilage of a listed building and parts of the Cranleigh Conservation Area keep their own, stricter rules regardless.",
      },
      {
        question: "What's different about fitting a heat pump on a listed Cranleigh building?",
        answer:
          "Permitted development for heat pumps doesn't apply within the curtilage of a listed building at all. You'll need a full householder planning application and a separate Listed Building Consent, and Waverley's conservation officers will usually want the unit sited away from the principal elevation.",
      },
      {
        question: "How much does the Boiler Upgrade Scheme pay towards a heat pump?",
        answer:
          "£7,500 as standard. Off-gas-grid homes switching from oil or LPG qualify for an uplifted £9,000 between 21 July 2026 and 31 March 2027. The grant is applied for through an MCS-certified installer, not claimed directly by the homeowner.",
      },
      {
        question: "Does an oil tank have to be a set distance from my house or the boundary?",
        answer:
          "Yes. OFTEC's domestic oil storage guidance (PUB19) sets fire-separation distances a competent installer checks: roughly 1.8 metres from any building unless a fire-resisting barrier is fitted, 760mm from a non-fire-rated boundary such as a timber fence, and 600mm from screening or foliage that isn't part of the boundary itself.",
      }
    ],
    art: BLOG_ART["oil-tank-heat-pump-cranleigh-off-grid"],
  },
  {
    slug: "rights-of-light-overlooking-cranleigh",
    title: "Rights of light and overlooking when extending in Cranleigh: what actually stops a project",
    category: "Planning & surveys",
    date: "2026-12-14",
    seoTitle: "Rights Of Light And Overlooking: What Stops An Extension",
    metaDescription:
      "A Cranleigh extension can pass planning and still face a neighbour's right-to-light claim — two separate problems, and what getting either wrong costs.",
    excerpt:
      "Getting planning permission for a Cranleigh extension settles nothing about a neighbour's right to light — and that gap is exactly how a finished project ends up back in court. Here's what the two separate problems actually involve.",
    imageAlt:
      "Illustration split into two scenes: on the left, sunlight rays reaching a window across a dashed boundary line beside a small scale-of-justice icon, labelled right to light; on the right, two houses facing each other with a dashed measuring line and an eye icon between their upper windows, labelled overlooking, both above a dark band reading permission settles one of these — not both.",
    related: [
      "fences-gates-boundary-walls-cranleigh",
      "party-wall-notice-timing",
      "cranleigh-conservation-area-consent",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Right to light and overlooking are two separate problems: one decided by a court under the **Prescription Act 1832**, the other by Waverley's planning officers as a material consideration. Confusing the two is how homeowners get blindsided.",
          "**Planning permission does not protect you from a right-to-light claim.** A neighbour whose window has had uninterrupted daylight for **20 years** can still bring a civil claim against a fully-permitted, fully-built extension — permission has no power over it at all.",
          "**Overlooking is assessed before you build, not after.** Waverley weighs it under its adopted Residential Extensions SPD, looking at distance and the angle of view between windows rather than one fixed rule — get the design right at the application stage, because there's no equivalent fix once consent is granted.",
          "A **light obstruction notice** under the Rights of Light Act 1959 lets you register a notional obstruction as a local land charge, stopping a neighbour's 20-year clock running — worth knowing if you plan to extend later and want to protect your options now.",
          "Get this wrong and the downside isn't a redesign — courts have ordered completed extensions cut back years after the roof went on, regardless of planning consent. Checking it first costs a conversation with a surveyor; not checking it can cost the extension itself.",
        ],
      },
      {
        type: "p",
        text: "Every so often we get a call from a homeowner who did everything right — planning permission granted, extension built — and is now holding a solicitor's letter saying a neighbour's bathroom window has had an unobstructed view of the sky for thirty years, and the new roofline has taken enough of it to matter. The question that follows is always some version of 'but we got planning permission — doesn't that cover this?' It doesn't, and that gap is where this kind of dispute comes from.",
      },
      {
        type: "p",
        text: "Overlooking causes the opposite confusion. Homeowners often treat it as a minor courtesy issue — something a chat over the fence can sort out — when it's actually one of the things Waverley's planning officers weigh formally against any extension that puts a new window, balcony or roof terrace within sight of next door. Get it wrong at the drawing stage and the fix is a redesign or a refusal, not a legal letter years later.",
      },
      {
        type: "p",
        text: "Both issues are genuinely local on Cranleigh's tighter plots — the close-set Victorian and Edwardian cottages near the High Street, and the 1930s semis extending into gardens that back almost onto a neighbour's. The closer two houses sit, the more both are worth checking properly before anyone picks up a spade.",
      },
      { type: "h2", text: "Right to light and overlooking: why they're not the same problem" },
      {
        type: "p",
        text: "It's an easy mix-up, because both involve a neighbour's windows. But they sit in different parts of the law, decided by different people, at different points in a project.",
      },
      {
        type: "ul",
        items: [
          "**Right to light** is a private civil right between two property owners, regardless of planning permission, enforced by the courts, not the council.",
          "**Overlooking**, sometimes called loss of privacy, is a planning issue — a material consideration a council weighs when deciding whether to grant permission, with no life outside that process.",
          "A right-to-light claim can be brought years after a building is finished. An overlooking objection only has teeth at the application and appeal stage — once permission is granted and unchallenged, it's settled.",
        ],
      },
      { type: "h2", text: "What is a right to light, and how does my neighbour get one?" },
      {
        type: "p",
        text: "Under **section 3 of the Prescription Act 1832**, a window that has enjoyed daylight continuously for **20 years** acquires a legal right to that light — an 'ancient light', in older case law. The neighbour can't then build something that cuts it below what the law treats as adequate, even on their own land, even with planning permission in hand.",
      },
      {
        type: "ul",
        items: [
          "The 20 years must be **uninterrupted** — RICS guidance notes a hoarding or wall blocking the window for a year or more resets the clock.",
          "A right can also arise at common law under **lost modern grant**, which doesn't depend on the same fixed 20-year run.",
          "It attaches to the **window**, not the building — a right for one window says nothing about any other opening.",
          "It's a right to adequate light for the room's ordinary use, not to every bit of sky currently visible.",
        ],
      },
      { type: "h2", text: "Does my planning permission protect me from a right-to-light claim?" },
      {
        type: "p",
        text: "No — and this is the single most common misunderstanding we come across. **Planning permission and a civil right to light work completely independently.** A council granting consent is testing the proposal against planning policy; it has no power to extinguish a neighbour's private legal right, and doesn't attempt to.",
      },
      {
        type: "p",
        text: "In practice, a scheme can clear every planning hurdle, get built, and still face a claim for an injunction or damages, because the two systems were never answering the same question. The government's own **Practice Guide 62a** on rights to light makes the same point: a registered title doesn't record whether a neighbour holds a right to light over it, so a title search won't flag the risk either.",
      },
      {
        type: "quote",
        text: "We've had a scheme get full planning permission and still end up in a difficult conversation, because nobody checked how long next door's kitchen window had looked out over open sky. Planning doesn't touch that at all — on Cranleigh's older, tighter plots it's worth sorting before the trench is dug, not after the scaffolding goes up.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "How do I check for a right-to-light risk before I build?" },
      {
        type: "p",
        text: "There's no register listing every right to light in Cranleigh, because most are never formally recorded — they simply exist once 20 years has passed. The practical check is a site-specific one.",
      },
      {
        type: "ul",
        items: [
          "Look at how long the neighbouring window has existed, and whether it's had a clear, unobstructed outlook for anything like 20 years.",
          "A **right-to-light assessment** from a chartered surveyor models the loss against the existing level, using the method in the RICS professional standard on rights of light.",
          "Check the **Local Land Charges register** for any **light obstruction notice** already registered against your own property under the Rights of Light Act 1959.",
          "To protect your own future plans, you can register a light obstruction notice now, via a certificate from the **Upper Tribunal (Lands Chamber)** — it stops a neighbour's 20-year clock before it starts.",
        ],
      },
      {
        type: "p",
        text: "None of this is usually needed for a modest single-storey rear extension well clear of a boundary. It becomes worth doing properly on a tighter plot, a two-storey addition close to a long-standing neighbouring window, or anywhere a loft conversion or dormer changes a roofline that's sat unchanged for decades.",
      },
      { type: "h2", text: "Is overlooking a planning issue, and how does Waverley assess it?" },
      {
        type: "p",
        text: "Yes — unlike right to light, overlooking is squarely a planning matter, assessed before a brick is laid. Loss of privacy is a recognised **material consideration**, weighed against every application under Waverley's adopted **Residential Extensions SPD** (12 October 2010).",
      },
      {
        type: "ul",
        items: [
          "There's no single national metre rule — officers weigh **distance and the angle of view** between facing habitable-room windows. Some councils use a rule of thumb of around 21 metres between facing windows, but that's guidance, not a figure fixed in law.",
          "A high-level or secondary window, or one with a raised sill, is often judged less harmful than a full-height window at eye level, even over a shorter distance.",
          "Obscure glazing, or a high-level-only opening, is a common condition used to make a borderline design acceptable, rather than an outright refusal.",
          "**Loss of property value** from being overlooked is not itself a material consideration — councils and the Local Government and Social Care Ombudsman have both confirmed that.",
        ],
      },
      {
        type: "p",
        text: "Get the design wrong and the outcome is a refusal now, or a redesign at your own cost — not a letter years later. **gov.uk's own figures** put the median decision time for a householder appeal at around **12 weeks**, on top of the original application — real time, lost because a window or balcony wasn't set back far enough at the drawing stage.",
      },
      { type: "h2", text: "Does the Party Wall Act deal with rights of light?" },
      {
        type: "p",
        text: "No — and this is the other common mix-up. The **Party Wall etc. Act 1996** covers shared walls, structures near the boundary, and excavation close to a neighbour's foundations. It has its own notice periods, covered in [the party wall notice that sets your start date](/blog/party-wall-notice-timing), and its own surveyors, from **£1,000** where a neighbour dissents. None of that touches daylight — serving a party wall notice does nothing to protect, or threaten, anyone's light.",
      },
      {
        type: "p",
        text: "The same goes for a [fence, gate or boundary wall](/blog/fences-gates-boundary-walls-cranleigh): raising or lowering one changes what's visible over it, which can affect overlooking, but that's a different consent question entirely from either right to light or a planning privacy objection.",
      },
      { type: "h2", text: "What does getting this wrong actually cost?" },
      {
        type: "table",
        caption: "Right to light and overlooking — two different problems",
        head: ["", "Right to light", "Overlooking / loss of privacy"],
        rows: [
          ["Legal basis", "A private civil right (Prescription Act 1832, or lost modern grant)", "A planning consideration under Waverley's SPD"],
          ["Who decides", "The courts, if a neighbour claims", "Waverley's officers, or an appeal inspector"],
          ["When it bites", "Any time, even after completion", "At the application and appeal stage"],
          ["Effect of planning permission", "None — it can't remove a civil right", "Decisive once granted and unchallenged"],
          ["Typical remedy", "Damages, or an injunction to alter or remove works", "A refusal, a glazing condition, or a redesign"],
        ],
      },
      {
        type: "table",
        caption: "What a dispute over light or overlooking can cost, in money and time",
        head: ["Item", "Figure"],
        rows: [
          ["Householder planning application fee", "£575, from 8 December 2026"],
          ["Householder appeal, written representations", "Median 12 weeks, mean 14 weeks to decision (gov.uk)"],
          ["Right to light by uninterrupted daylight", "20 years (Prescription Act 1832), or longer under lost modern grant"],
          ["Challenge window after a Light Obstruction Notice", "12 months, or the neighbour's 20-year clock keeps running"],
          ["Party wall surveyor, on dissent (unrelated to light)", "from £1,000"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Checking before you dig costs a conversation and a few sketches; checking after you build can cost far more. In **HKRUK II (CHC) Ltd v Heaney [2010]**, the High Court ordered a completed extension cut back despite the loss of light being under 1% — the developer's own estimate for the remedial work ran past **£1 million**. Most Cranleigh projects are nowhere near that scale, but the principle holds regardless: permission doesn't decide this, and a court can act after the roof's gone on.",
      },
      {
        type: "p",
        text: "On Cranleigh's older, close-set plots — the cottages inside the [Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) as much as the tighter 1930s semis further out — both issues are worth raising at the first sketch, not after an application's gone in. Getting them right at that stage is the kind of local judgement call worth having from [builders in Cranleigh](/areas/cranleigh) who've had both conversations before, rather than discovering either one by letter.",
      },
    ],
    faqs: [
      {
        question: "Does planning permission give me a right to block my neighbour's light?",
        answer:
          "No. Planning permission and the right to light are decided under completely separate systems — a council grants permission based on planning policy, and has no power to remove a neighbour's civil right to light under the Prescription Act 1832. A fully-permitted, fully-built extension can still be the subject of a right-to-light claim.",
      },
      {
        question: "How many years does a neighbour need before they have a right to light?",
        answer:
          "Generally 20 years of uninterrupted daylight to a window, under section 3 of the Prescription Act 1832. A right can also arise at common law under the doctrine of lost modern grant, which doesn't depend on the same fixed period. An interruption lasting a year or more, such as a hoarding left in place, resets the 20-year clock.",
      },
      {
        question: "Can my neighbour stop my extension because it overlooks their garden?",
        answer:
          "They can object, and the council will weigh overlooking as a material consideration when deciding the application — but it's the council's decision, not the neighbour's. Waverley assesses it under its Residential Extensions SPD, looking at the distance and angle of view between facing windows rather than a single fixed rule.",
      },
      {
        question: "What is a light obstruction notice?",
        answer:
          "A mechanism under the Rights of Light Act 1959 that lets a property owner register a notional obstruction as a local land charge, via a certificate from the Upper Tribunal (Lands Chamber). It stops a neighbour's 20-year prescriptive clock running against that notional obstruction, unless they challenge it within 12 months of registration.",
      },
      {
        question: "Does the Party Wall Act deal with rights of light?",
        answer:
          "No. The Party Wall etc. Act 1996 covers shared walls, structures on or near the boundary, and excavation close to a neighbour's foundations — it has nothing to do with daylight. A right-to-light claim and a party wall notice are entirely separate processes, with separate surveyors.",
      },
      {
        question: "Can a right-to-light claim force me to pull down a finished extension?",
        answer:
          "In principle, yes. Courts have ordered completed buildings altered or partly removed after a right-to-light claim succeeded, even where planning permission had been granted and the loss of light was assessed as small — it happened in the landmark case HKRUK II (CHC) Ltd v Heaney [2010]. It's uncommon, and usually avoidable by checking the risk before building, but the power to order it exists regardless of planning consent.",
      },
    ],
    art: BLOG_ART["rights-of-light-overlooking-cranleigh"],
  },
  {
    slug: "cavity-wall-insulation-damp",
    title: "Cavity wall insulation: when it helps, and when it causes damp",
    category: "Insulation & energy",
    date: "2026-12-11",
    seoTitle: "Cavity Wall Insulation: When It Helps, When It Causes Damp",
    metaDescription:
      "Cavity wall insulation can cut heat loss, but fitted in the wrong wall it can trap damp instead. How to tell if your house is a suitable candidate first.",
    excerpt:
      "A warm, dry house can turn damp two winters after someone fills the cavity wall — not because the insulation failed, but because the wall was never checked properly first. Here's how to tell if yours is a suitable candidate.",
    imageAlt:
      "Illustration comparing two house wall cutaways: on the left, a cavity evenly filled with insulation and a dry brick face; on the right, insulation only in the lower cavity with mortar debris bridging the gap and a track of water running down to a damp patch inside, the two joined by an amber VS badge",
    related: [
      "part-l-extension-insulation",
      "damp-rising-penetrating-condensation",
      "extending-1930s-semi-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cavity wall insulation only works where there's a genuine cavity to fill. A **pre-1920s solid-wall** cottage has nothing to insulate this way, and some early cavity walls from the 1920s are narrow enough that Historic England advises treating them as solid too.",
          "Correctly installed in a suitable wall, it rarely causes damp. When it does, the cause is almost always a defect a proper survey should have caught — mortar or debris bridging the cavity, a cracked render or leaking gutter already letting water in, or a cavity narrower than about **50mm** — not the insulation material itself.",
          "A **borescope survey** before any hole is drilled checks the cavity's width, condition and exposure. Skipping it is how a warm, dry house ends up with a damp patch two winters later.",
          "**CIGA** issues a **25-year guarantee** through the installer — keep the certificate. Removing a failed installation typically costs **£1,500–£2,600**, roughly what it cost to install in the first place.",
          "The **Great British Insulation Scheme** closed to new applications on **31 March 2026** and **ECO4** runs out on **31 December 2026**, mostly for homes with the lowest EPC ratings. The **Warm Homes Plan** is meant to replace both, but 2026 eligibility details are still being finalised — check gov.uk before assuming you qualify.",
        ],
      },
      {
        type: "p",
        text: "We get the call most often in late winter: a patch of damp has appeared on a wall dry for decades, and the one thing that changed was filling the cavity with insulation a year or two before. The first assumption is always that the insulation is to blame.",
      },
      {
        type: "p",
        text: "It almost never is, on its own. Cavity wall insulation has been fitted in millions of British homes since the 1970s without a problem, and usually does exactly what it says on the leaflet. Where it does go wrong, the insulation is usually the thing that exposed a defect that was already there — cracked render, an overflowing gutter, debris left in the cavity from the original build — rather than the thing that caused the problem itself. The expensive version of this mistake is paying to install it, then paying again a year or two later to take it out, when a proper survey beforehand would have caught the problem for the price of an afternoon.",
      },
      { type: "h2", text: "Does my house actually have a cavity to insulate?" },
      {
        type: "p",
        text: "Not every wall has one. Cavity wall construction — two separate brick or block leaves with a gap between them — became standard from around the 1920s onward. Before that, most houses were solid brick or stone, with nothing to fill at all.",
      },
      {
        type: "ul",
        items: [
          "All-stretcher brickwork on the outer leaf (every brick laid lengthways) usually points to a cavity wall from the 1920s onward — not conclusive by itself.",
          "A mix of headers and stretchers in a Flemish or English bond pattern usually means a solid wall, typically pre-1920.",
          "A wall over about 260mm thick (roughly 10 inches) is more likely solid; a cavity wall is usually nearer 250–300mm including the gap.",
          "The only reliable check is a borescope look inside the cavity, which a competent installer should do before quoting, not after taking a deposit.",
        ],
      },
      {
        type: "p",
        text: "Cranleigh has both kinds of stock standing side by side. The parish's timber-framed cottages and its more than eighty listed buildings, covered in [Cranleigh heritage: the second list your house might be on](/blog/cranleigh-buildings-of-local-merit), are solid-walled and simply aren't candidates for cavity fill — they need internal or external wall insulation instead, a different job entirely. The 1930s semis covered in [extending a 1930s semi in Cranleigh](/blog/extending-1930s-semi-cranleigh) are a different story: proper cavity construction, and usually a reasonable candidate, subject to the checks below.",
      },
      { type: "h2", text: "What does cavity wall insulation cost, and what does it actually save?" },
      {
        type: "p",
        text: "As a national guide, a typical three-bedroom semi costs roughly **£1,000–£2,700** to insulate, and the **Energy Saving Trust**'s own figures put the typical annual saving for a gas-heated semi at around **£200–£300**. Get a site-specific quote: cavity size, wall area, wall condition and heating fuel all move that number.",
      },
      {
        type: "table",
        caption: "What cavity wall insulation costs — and what it costs to put right if the wall wasn't suitable",
        head: ["Item", "Typical figure (national guide)"],
        rows: [
          ["Installing cavity wall insulation, typical 3-bed semi", "£1,000 – £2,700"],
          ["Typical annual saving, gas-heated semi (Energy Saving Trust)", "£200 – £300"],
          ["Borescope suitability survey", "Often free with an accredited installer"],
          ["Removing a failed cavity fill", "£1,500 – £2,600"],
        ],
      },
      { type: "h2", text: "When does cavity wall insulation actually cause damp?" },
      {
        type: "p",
        text: "The insulation itself doesn't generate water. What it can do is stop a cavity doing the one job it has always done — breaking the path for water that gets past the outer leaf, so it runs down the brick and away rather than reaching the inner leaf and the plaster. Fill that badly, or fill a cavity that was never a good candidate, and water that used to drain harmlessly can bridge across to the inner wall instead.",
      },
      {
        type: "ul",
        items: [
          "Mortar or building debris left in the cavity from construction, bridging the gap and giving water a route across",
          "Cracked render, a slipped tile or an overflowing gutter already letting more water into the cavity than the design assumed",
          "A cavity narrower than about **50mm**, which most installers treat as unsuitable for standard fill",
          "A wall facing severe wind-driven rain, where the fill type or cavity width wasn't right for the exposure (see below)",
        ],
      },
      {
        type: "p",
        text: "That's also why a new damp patch after cavity fill is so often mistaken for the insulation failing, when it's really one of three quite different problems covered properly in [damp: rising, penetrating and condensation are three different problems](/blog/damp-rising-penetrating-condensation). A gutter that's been overflowing onto the same patch of wall for two winters shows up as damp whether or not the cavity's been filled — the insulation just happened to be the most recent thing anyone did to the wall.",
      },
      {
        type: "quote",
        text: "We get called out more for cavity wall insulation that's gone wrong than we ever get called to fit it ourselves. Nine times out of ten the insulation isn't the real problem — it's a cracked bit of render or a gutter that's been overflowing for two winters that nobody looked at before the hole got drilled. Get the wall checked properly first and most of these jobs never happen at all.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Is a Cranleigh house too exposed for cavity fill?" },
      {
        type: "p",
        text: "Exposure to wind-driven rain is assessed using BRE's own mapping, drawn from **BRE Report BR 262** and the calculation method in **BS 8104**, which sorts a site into one of four zones from sheltered to very severe. A narrow cavity is riskier the more exposed the site is — **NHBC**'s own guidance only accepts full-fill insulation in the most exposed, very severe zone where the cavity is at least **150mm** wide.",
      },
      {
        type: "table",
        caption: "Wind-driven rain exposure zones (BRE BR 262 / BS 8104) and what they generally mean for cavity fill",
        head: ["Exposure zone", "Typical driving rain index", "What it generally means for cavity fill"],
        rows: [
          ["Sheltered", "Up to 33 litres/m² per spell", "Standard fill normally suitable, subject to survey"],
          ["Moderate", "33 – 56.5 litres/m² per spell", "Usually suitable; cavity width and wall condition checked"],
          ["Severe", "56.5 – 100 litres/m² per spell", "Needs a sound external leaf, often a wider cavity; some fill types ruled out"],
          ["Very severe", "100+ litres/m² per spell", "Full fill usually unsuitable below about 150mm; partial fill or external insulation often preferred"],
        ],
      },
      {
        type: "p",
        text: "Cranleigh sits inland on the Low Weald, away from the coastal and hilltop sites that carry the highest exposure ratings, so most houses here fall toward the sheltered or moderate end of the map. That's a general steer, not a certificate for your own wall — an exposed gable, a south-westerly elevation, or a site up on the Surrey Hills fringe can sit in a higher band, and the map can't account for local shelter. A site-specific check under BS 8104 is what actually settles it, not a postcode guess.",
      },
      { type: "h2", text: "What should happen before anyone drills a hole?" },
      {
        type: "ul",
        items: [
          "A borescope survey of the cavity itself for debris, mortar bridging and wall tie condition — not just a look at the brickwork from the pavement",
          "A check for existing damp or defects — cracked render, failed pointing, a leaking gutter — fixed before insulation goes in, not after",
          "An exposure assessment, and a fill material chosen to suit it: mineral wool, EPS beads and polyurethane foam each behave differently in a wet cavity",
          "Installation by a company certified under a recognised scheme, with the material itself holding current BBA certification",
          "A CIGA (or equivalent) guarantee certificate, issued and kept somewhere you can find it — not just promised verbally",
        ],
      },
      {
        type: "p",
        text: "Any publicly funded installation also has to follow **PAS 2035/2030**, the retrofit standard that requires this kind of assessment before work starts — worth asking for even if you're paying yourself.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A borescope survey before installation — often free, rarely more than a couple of hundred pounds where it isn't — is what catches debris bridging the cavity or a wall that's genuinely too exposed, before anyone drills a single hole. Skip it and the sequence is usually: **£1,000–£2,700** to install, a damp patch within a couple of winters, then **£1,500–£2,600** to take it all back out again — most of a job's cost, twice, for nothing.",
      },
      { type: "h2", text: "What funding is available in 2026?" },
      {
        type: "p",
        text: "Less than there was. The **Great British Insulation Scheme** closed to new applications on **31 March 2026**, and **ECO4** ends on **31 December 2026**, with funding by this stage weighted heavily toward homes with the lowest EPC ratings — broadly F and G. The government's **Warm Homes Plan**, a roughly £15bn programme over this Parliament, is meant to pick up where both leave off, including cavity insulation, but its detailed 2026 eligibility rules were still being worked through at the time of writing. Check gov.uk directly rather than relying on an installer's sales pitch.",
      },
      { type: "h2", text: "What if I already have cavity wall insulation and now have damp?" },
      {
        type: "p",
        text: "Find the installation certificate first — **CIGA**'s 25-year guarantee is only as good as the paperwork behind it — and go to the installer before anyone else. Before assuming the insulation is at fault at all, rule out the far more common causes covered in [damp: rising, penetrating and condensation are three different problems](/blog/damp-rising-penetrating-condensation), including condensation from a failed extract fan, which is also where [trickle vents, condensation and Approved Document F](/blog/trickle-vents-approved-document-f) comes in. If the cavity fill genuinely is the cause, removal is a specialist job, typically **£1,500–£2,600** for an ordinary semi.",
      },
      {
        type: "p",
        text: "If you're not sure whether your own walls are a good candidate, it's worth having someone look at the cavity itself before a single hole gets drilled — the kind of check that [builders in Cranleigh](/areas/cranleigh) who've seen both the successes and the comebacks will happily do before recommending anything.",
      },
    ],
    faqs: [
      {
        question: "Does cavity wall insulation cause damp?",
        answer:
          "Rarely on its own, in a wall that was a suitable candidate to begin with. Where damp follows an installation, the cause is almost always a pre-existing defect the survey should have found — mortar or debris bridging the cavity, a cracked render or faulty gutter already letting water in, or a cavity narrower than around 50mm — rather than the insulation material itself failing.",
      },
      {
        question: "How do I know if my house has a cavity wall?",
        answer:
          "Houses built from the 1920s onward are usually cavity-walled; most built before that are solid brick or stone. All-stretcher brickwork on the outer leaf and a wall around 250–300mm thick both point to a cavity, but the only reliable check is a borescope survey of the cavity itself, which a competent installer should carry out before quoting.",
      },
      {
        question: "How much does cavity wall insulation cost, and how much does it save?",
        answer:
          "As a national guide, a typical three-bedroom semi costs roughly £1,000–£2,700 to insulate, with the Energy Saving Trust putting the typical annual saving for a gas-heated semi at around £200–£300. Get a site-specific quote, since cavity size, wall area and fuel type all change the figure.",
      },
      {
        question: "Is cavity wall insulation still funded in 2026?",
        answer:
          "Only partly. The Great British Insulation Scheme closed to new applications on 31 March 2026, and ECO4 runs out on 31 December 2026 with funding now weighted toward the lowest-EPC homes. The government's Warm Homes Plan is meant to take over from both, but its detailed eligibility rules for 2026 were still being finalised at the time of writing — check gov.uk before assuming you qualify.",
      },
      {
        question: "What do I do if I already have cavity wall insulation and now have a damp patch?",
        answer:
          "Find your installation certificate first — CIGA's 25-year guarantee is only as good as the paperwork behind it — and contact the installer before anyone else. Rule out the other common causes of damp, such as a blocked gutter, cracked render or poor bathroom ventilation, before assuming the insulation is at fault, since those are far more common and cheaper to fix. If the cavity fill genuinely is the cause, removal typically costs £1,500–£2,600.",
      },
      {
        question: "Can a solid-wall Cranleigh cottage have cavity wall insulation?",
        answer:
          "No — a solid brick or stone wall has no cavity to fill, and some early cavity walls from the 1920s are narrow enough that Historic England advises treating them the same way. A solid-walled cottage needs internal or external wall insulation instead, a different product and a different survey entirely.",
      },
    ],
    art: BLOG_ART["cavity-wall-insulation-damp"],
  },
  {
    slug: "underpinning-subsidence-weald-clay-cranleigh",
    title: "Underpinning and subsidence repair in Cranleigh: what triggers it on Weald clay, and what it costs",
    category: "Foundations",
    date: "2026-12-09",
    seoTitle: "Subsidence Cracks In Cranleigh: Signs And Underpinning Costs",
    metaDescription:
      "A seasonal crack on Cranleigh's Weald clay isn't always subsidence. What actually triggers it, what your insurer does before underpinning, and what it costs.",
    excerpt:
      "An August crack above a window can look like the start of a five-figure underpinning job. On Cranleigh's Weald clay it's almost always a tree, a dry summer and a cause worth diagnosing properly before anyone reaches for a digger.",
    imageAlt:
      "Illustration of a ground cutaway showing a tree's roots drawing moisture from shrunken, fissured Weald clay on one side, and a house wall with a diagonal crack widening toward the top sitting on an original shallow footing, with a new mass-concrete underpinning block added beneath it, reaching below the root zone",
    related: [
      "building-on-weald-clay-cranleigh-footings",
      "trees-and-foundation-depth-cranleigh",
      "party-wall-notice-timing",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A hairline crack that opens up every August and closes again by winter is usually the **Weald clay** drying and shrinking near a tree root, not a structural fault — but a crack over **3mm** wide, diagonal, and wider at the top than the bottom is worth getting looked at.",
          "**Subsidence, settlement and heave** are three different movements with three different fixes. Treating one as another is the single most common reason homeowners end up paying for the wrong remedy.",
          "Insurers monitor a moving crack for a full season — often through a dry summer — before agreeing a remedy, and most Cranleigh subsidence claims are resolved by managing a tree, not by underpinning.",
          "Underpinning itself typically runs **£1,000–£3,000 per linear metre** depending on the method, with a full job on an ordinary house commonly landing between **£5,000 and £15,000** — and that's before the months of monitoring that usually come first.",
          "Underpinning is **notifiable Building Regulations work** whatever its size, and if it touches a shared wall it needs a **party structure notice** under the Party Wall etc. Act 1996 — two months' notice, not the one month an ordinary foundation dig needs.",
        ],
      },
      {
        type: "p",
        text: "Every August we get the same phone call. A crack's appeared above a window or door that wasn't there in spring, and somebody's already read three forums and decided the house needs underpinning before anyone's actually looked at it. Most of the time it doesn't.",
      },
      {
        type: "p",
        text: "Cranleigh sits on Weald clay — one of the most shrink-swell reactive soils in the country, which the British Geological Survey blames for roughly £540 million of UK subsidence damage after the 1991 drought alone. A dry summer, a mature tree pulling moisture out of the clay under a shallow Victorian or Edwardian footing, and a crack opens up that genuinely wasn't there the year before. It's common here, and it's also, in most cases, nothing like the disaster it looks like from the kitchen table.",
      },
      {
        type: "p",
        text: "The expensive mistake isn't missing a real subsidence problem — it's assuming every seasonal crack is one, and either panicking into structural work that was never needed, or ignoring a crack that's actually getting worse until a second dry summer makes it harder and more expensive to put right.",
      },
      { type: "h2", text: "How do I know if a crack is subsidence, or just the house settling?" },
      {
        type: "p",
        text: "Engineers and insurers both lean on **BRE Digest 251**, which classifies cracking by width and behaviour into six categories, from cosmetic hairline cracking up to damage serious enough to affect stability. Width matters, but it's not the whole story — whether a crack is still moving matters more than how wide it measures on the day you find it, which is why an assessment looks at trend as well as size.",
      },
      {
        type: "ul",
        items: [
          "It's diagonal, and wider at the top than the bottom",
          "It's wider than about 3mm — roughly the edge of a 10p coin",
          "It runs through brickwork or render, not just internal plaster",
          "Doors and windows have started sticking at the same time",
          "It gets worse through a dry summer and doesn't fully close up over winter",
        ],
      },
      {
        type: "p",
        text: "A crack missing most of those — vertical, hairline, appeared in the first year or two after the house was built or extended, and hasn't changed size since — is almost always ordinary settlement as new work beds in and plaster dries out. It needs decorating, not a structural engineer.",
      },
      {
        type: "table",
        caption: "BRE Digest 251: how crack width is generally read",
        head: ["Category", "Typical crack width", "What it usually points to"],
        rows: [
          ["0 – 1", "Hairline, up to 1mm", "Cosmetic — normal shrinkage, decorating only"],
          ["2", "Up to 5mm", "Minor — commonly settlement; monitor for change"],
          ["3", "5 – 15mm", "Moderate — get a professional assessment"],
          ["4", "15 – 25mm", "Severe — structural repair likely, possibly underpinning"],
          ["5", "Over 25mm", "Serious — stability affected; underpinning likely needed"],
        ],
      },
      {
        type: "p",
        text: "Treat these bands as a guide, not a diagnosis — BRE's own Digest is clear that several factors beyond width affect the category, and two cracks of the same width can mean very different things depending on where they are and whether they're still growing. That judgement is what you're paying a structural engineer for, not a tape measure.",
      },
      { type: "h2", text: "What actually causes subsidence on Cranleigh's Weald clay?" },
      {
        type: "p",
        text: "Cranleigh's clay is shrink-swell reactive: it loses volume as it dries out and regains it as it wets back up, and that movement happens mostly in the top metre or so of ground — exactly where an older, shallow footing usually sits. We've covered the mechanism in full in [the tree in your garden sets your foundation depth](/blog/trees-and-foundation-depth-cranleigh) and [building on Weald clay around Cranleigh](/blog/building-on-weald-clay-cranleigh-footings): a mature tree within its root influence pulls moisture out of the clay faster than rainfall can replace it, especially through a dry summer, and the ground beneath the footing shrinks away from it unevenly.",
      },
      {
        type: "p",
        text: "Older houses are more exposed than newer ones. A Victorian or Edwardian cottage sits on a shallow footing designed for the loads of its day, long before anyone thought about root influence zones — a modern extension, by contrast, is expected to go in well below the depth clay near a mature tree can reach. That's a large part of why subsidence on this clay reads as an old-house problem.",
      },
      { type: "h2", text: "What happens when I report a crack to my insurer?" },
      {
        type: "p",
        text: "A loss adjuster or structural engineer visits first, then — assuming the damage could be subsidence — the insurer usually fits crack monitoring gauges and watches the crack over a full season, often deliberately through a dry summer. That's standard practice, not the insurer dragging its feet: clay movement is seasonal, and a crack that looks alarming in August can close most of the way back up by the following spring on its own.",
      },
      {
        type: "quote",
        text: "Nine times out of ten the call in August is the same tree doing the same thing it did last August, on the same clay. We've had people ring convinced they need a six-figure underpinning job over a crack that quietly closed back up by November. Get it monitored properly first — it's usually the cheaper answer, and it's almost always the right one.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "p",
        text: "If you're not going through insurance — buying a house with a disclosed history, say — a structural engineer's own site visit and report typically costs **£1,500–£3,000**, the same figure as for any other structural question on this site. It's worth having before you decide anything, insured route or not.",
      },
      { type: "h2", text: "Does the house actually need underpinning?" },
      {
        type: "p",
        text: "Less often than the word gets used. Where the cause is a tree and the damage is moderate, the usual fix is tree management — a qualified arboriculturalist pollarding, crown-reducing or removing it — rather than underpinning the building. Once the tree's demand on the clay eases, the ground typically rehydrates over the following wetter seasons and the movement stops. Underpinning tends to be reserved for continuing or severe movement (BRE Category 4 or 5), or where the cause genuinely can't be removed.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A full underpinning job on an ordinary semi commonly runs to £10,000–£15,000 or more. A site investigation and a season of proper monitoring that shows the real cause was a tree needing a few hundred pounds of crown-reduction — rather than the building itself failing — can mean no underpinning at all. Paying for the diagnosis first is routinely the difference between a four-figure job and a five-figure one.",
      },
      {
        type: "p",
        text: "One real caution: felling a tree outright, rather than managing it gradually, can cause the opposite problem. The clay it was drawing moisture from starts to rehydrate and swell, which can push a shallow foundation upward — **heave** — and heave can be slower to resolve and just as damaging as the subsidence it's meant to fix. NHBC's own Standards set out heave precautions for building near trees for exactly this reason. Don't reach for a chainsaw before someone's looked at the ground.",
      },
      { type: "h2", text: "What does underpinning cost, and how long does it take?" },
      {
        type: "table",
        caption: "Underpinning methods and what they typically cost",
        head: ["Method", "Typical cost", "Suits"],
        rows: [
          [
            "Mass concrete underpinning (traditional)",
            "£1,000 – £2,000 per linear metre",
            "Straightforward access, dug and poured in short sections",
          ],
          [
            "Mini-piled underpinning",
            "£1,500 – £3,000 per linear metre",
            "Deeper or unstable ground, or where plant access is tight",
          ],
          [
            "Resin injection underpinning",
            "£800 – £1,500 per injection point",
            "Lighter movement, less disruptive, where ground conditions suit it",
          ],
        ],
      },
      {
        type: "p",
        text: "None of those figures are a quote — the right method depends on what a ground investigation finds, not a price list. A typical whole-house job lands around **£5,000–£15,000**; a large or hard-to-access property can run well past **£60,000** once fees, scaffolding and reinstatement are added. The works themselves are usually quicker than people expect — dug and poured in short bays over a few weeks so the wall's never left unsupported — but the monitoring beforehand, often a full season or more, is usually the longer part.",
      },
      { type: "h2", text: "Will I need a party wall notice or building control sign-off?" },
      {
        type: "p",
        text: "Yes to building control, essentially always. Underpinning counts as **building work** under the Building Regulations whatever its size, so it needs an application — see [what a completion certificate is actually for](/blog/building-control-completion-certificate) for how that process ends.",
      },
      {
        type: "p",
        text: "The Party Wall etc. Act 1996 can also apply. Underpinning that touches, cuts into or supports a **shared party wall** needs a party structure notice — the same **two months'** notice as cutting into, raising or removing part of a shared wall, set out in full in [the party wall notice that sets your start date](/blog/party-wall-notice-timing). A dig alone within **three metres** of a neighbour's building, and deeper than their foundations — or **six metres** on the 45-degree rule — needs the shorter one-month adjacent excavation notice instead, even with no shared wall involved.",
      },
      { type: "h2", text: "Does a past subsidence claim make the house harder to sell later?" },
      {
        type: "p",
        text: "Not impossible, but it has to be handled properly. Sellers are expected to disclose a known subsidence history on the standard property information form, and a buyer's solicitor or lender will usually want evidence the cause was identified and professionally repaired, sometimes with an ongoing monitoring certificate. Specialist insurers will generally still cover a properly repaired property, typically at a higher premium than one with no history — a good reason to diagnose and properly fix a crack now, even with no sale in mind.",
      },
      {
        type: "p",
        text: "If a crack's opened up since the summer and you're not sure whether to worry, get it looked at before doing anything else — someone who's dug footings into this clay for years can usually tell a seasonal shrinkage crack from a real subsidence problem in the time it takes to walk round the garden, which beats researching underpinning costs at midnight. It's the kind of judgement [builders in Cranleigh](/areas/cranleigh) who know this ground make routinely, long before anyone needs to say the word underpinning.",
      },
    ],
    faqs: [
      {
        question: "How do I know if a crack in my house is subsidence?",
        answer:
          "Look at the shape and the trend, not just the width. A diagonal crack that's wider at the top than the bottom, runs through brickwork as well as plaster, is over about 3mm wide, and gets worse through a dry summer without closing up over winter is worth a professional assessment. A vertical hairline crack that appeared in the first year or two after building work and has stayed the same size since is almost always ordinary settlement.",
      },
      {
        question: "What's the difference between subsidence, settlement and heave?",
        answer:
          "Settlement is a new or altered part of the building bedding down onto its own foundations — normal, and it usually stabilises within a year or two. Subsidence is the ground itself moving down, typically because clay has dried out and shrunk, often near a tree. Heave is the opposite: clay swelling back up, usually once a tree's removed and the moisture it was drawing out returns to the ground, which can push a shallow foundation upward just as damagingly as subsidence pulls it down.",
      },
      {
        question: "Will my home insurance pay for underpinning?",
        answer:
          "If subsidence is confirmed as the cause, most buildings policies cover the repair, underpinning included where it's genuinely needed — but insurers monitor a moving crack over a full season, often through a dry summer, before agreeing a remedy, and plenty of cases are resolved by managing a tree rather than underpinning at all. Report a suspected subsidence crack promptly; letting it sit while it gets worse rarely helps the claim.",
      },
      {
        question: "How much does underpinning cost in Cranleigh?",
        answer:
          "As a guide, underpinning itself typically runs £1,000–£3,000 per linear metre depending on the method, with a full job on an ordinary house commonly totalling £5,000–£15,000, and considerably more on a larger or harder-to-access property once fees, scaffolding and reinstatement are added. Get a site-specific assessment — the right figure depends entirely on what's found once the ground investigation's done.",
      },
      {
        question: "Do I need planning permission or building control for underpinning?",
        answer:
          "Underpinning doesn't normally need planning permission, but it's notifiable Building Regulations work regardless of size, so a building control application is needed. If it touches or supports a shared party wall, it also needs a party structure notice under the Party Wall etc. Act 1996, with two months' notice to the neighbour before work can start.",
      },
      {
        question: "Does a past subsidence claim make a house harder to sell?",
        answer:
          "Not impossible, but it does need handling properly. Sellers are expected to disclose a known subsidence history, and buyers' solicitors and lenders usually want evidence the cause was identified and properly repaired, sometimes with an ongoing monitoring certificate. Specialist insurers will generally still cover a well-repaired property, typically at a higher premium than an undamaged one.",
      },
    ],
    art: BLOG_ART["underpinning-subsidence-weald-clay-cranleigh"],
  },
  {
    slug: "render-cranleigh-conservation-area",
    title: "Rendering a house in Cranleigh: lime render, cement render and what the conservation area expects",
    category: "Heritage",
    date: "2026-12-07",
    seoTitle: "Rendering A House In A Conservation Area: Lime Or Cement?",
    metaDescription:
      "Thinking of rendering a Cranleigh house? What needs planning permission in the conservation area, lime render versus cement, and what it costs per m².",
    excerpt:
      "A render that looks the same from the pavement can still need planning permission inside Cranleigh's conservation area — and the wrong mix can trap damp in a wall that's stood dry for two hundred years.",
    imageAlt:
      "Illustration of a cutaway house wall split in two: the left side built up with breathable lime render and small vapour arrows escaping outward through healthy brick, the right side built up with cracked cement render trapping a blue pool of water against a damp-stained brick base, the two halves joined by an amber VS badge",
    related: [
      "re-roofing-cranleigh-cottage-conservation-area",
      "cranleigh-conservation-area-consent",
      "part-l-extension-insulation",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Rendering a wall that **wasn't rendered before** — or changing how it looks — is not permitted development inside the **Cranleigh Conservation Area**: the General Permitted Development Order withdraws that right on **Article 2(3) land**, so you need planning permission first.",
          "**Replacing existing render with render of a similar appearance** is normally fine without permission, even in the conservation area — the rule only bites when the look of the wall changes.",
          "**Lime render breathes; cement render doesn't.** On Cranleigh's older timber-framed and solid-wall cottages, a hard cement coat traps the moisture the wall was built to let out, and the damp usually shows up as cracking, frost damage or a patch that never quite dries.",
          "Re-render **25% or more of a wall** and Building Regulations would normally expect the insulation behind it upgraded too — a separate sign-off from planning, and one that's easy to miss until building control asks for it.",
          "Budget roughly **£40–£60 per m²** for a standard sand-and-cement render and **£60–£100 per m²** for a traditional lime render, plus scaffolding — get a site visit before assuming either figure, because the backing wall decides which system will actually work.",
        ],
      },
      {
        type: "p",
        text: "The call we get isn't usually about planning permission. It's eighteen months after a cheap re-render, when the hairline cracks that seemed cosmetic have let in enough water that the wall's gone damp from the inside, and nobody can work out why — because the new render still looks fine from the street.",
      },
      {
        type: "p",
        text: "Render is one of those jobs that looks like a straightforward like-for-like swap and sometimes genuinely is one — and sometimes very much isn't, because what's underneath changes everything. A 1960s cavity wall and a 17th-century timber-framed cottage refronted in brick don't want the same coat on them, and getting it wrong doesn't show up on day one. It shows up two winters later, as damp, as spalling brick, or as a letter from a conservation officer asking why the elevation facing the High Street looks different from the last photograph on file.",
      },
      {
        type: "p",
        text: "There's also a permission question hiding inside what sounds like a maintenance job, because the planning system treats \"rendering a wall\" and \"re-rendering a wall\" quite differently — one usually needs nothing from the council, the other can need an application you didn't know to make.",
      },
      { type: "h2", text: "Do I need planning permission to render a house in Cranleigh?" },
      {
        type: "p",
        text: "It depends on what's there already, not on how big the job is. Under the General Permitted Development Order, a dwelling on \"Article 2(3) land\" — which covers every conservation area, Cranleigh's included — loses the automatic right to clad its exterior with stone, artificial stone, pebble dash, render, timber, plastic or tiles. Put plainly: rendering a wall that's currently bare brick, or changing the appearance of what's there now, needs planning permission first, wherever in the conservation area the house sits.",
      },
      {
        type: "p",
        text: "The exception is doing what's already there again. Planning Portal guidance is clear that replacing existing render with render of a similar appearance doesn't need permission, inside a conservation area or out of it — because the rule targets a change in how a wall looks, not maintaining it. The practical test is simple: are you putting a new finish on a wall that didn't have one, or changing its colour or texture noticeably? That needs an application. Matching what's failing, with the same kind of render in roughly the same finish? That doesn't.",
      },
      {
        type: "p",
        text: "If the house is listed — and Cranleigh parish has around eighty, almost all Grade II, plus **174 Buildings of Local Merit** that Waverley still weighs in a decision even though they carry no statutory listing — none of the permitted development rights above apply at all. Any change to a listed building's external finish needs **Listed Building Consent**, regardless of how modest it looks on paper.",
      },
      { type: "h2", text: "What's the actual difference between lime render and cement render?" },
      {
        type: "p",
        text: "Pretty much everything that matters on an old wall, and almost nothing on a modern one. Lime render is vapour-permeable — moisture that gets into the wall, from driving rain or rising damp, can evaporate back out through it. Cement render is close to the opposite: hard, largely impermeable, and very good at sealing moisture in rather than out. The Society for the Protection of Ancient Buildings (SPAB) sets this out plainly in its technical guidance on breathability: water that gets past a cement coat — usually through the hairline cracks a strong cement mix develops as it cures — has nowhere to go but further into the wall, because the render itself won't let it back out again.",
      },
      {
        type: "p",
        text: "On a 20th-century cavity wall built to take a harder modern finish, that's rarely a problem. On the 15th–17th century timber-framed cottages Cranleigh's High Street is largely built from — most refronted in brick or stone during the 18th and 19th centuries, over a softer original wall — it's a real one. A cement coat applied over a wall that was built, and has stood for two centuries, to breathe through a lime finish can trap enough moisture to rot timber, break down soft brick and push damp through to the inside. By the time it shows, the render's usually been on for years.",
      },
      {
        type: "quote",
        text: "We get called out to strip cement render off a cottage wall more often than we get called to put it on. Nine times out of ten the house was rendered with the wrong mix twenty or thirty years ago, it's looked fine the whole time, and then one winter the damp comes through on the inside and nobody can explain it, because the outside's untouched. Match the render to the wall, not to whatever's cheapest that week.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Will Building Regulations get involved as well as planning permission?" },
      {
        type: "p",
        text: "Often, yes, and it's a separate hurdle from planning that catches people who've only thought about the council's planning department. Where **25% or more of an external wall** is re-rendered, re-clad or re-plastered, Planning Portal guidance on Building Regulations says the regulations would normally apply, and the wall's insulation would normally need upgrading as far as is technically and economically feasible alongside the new finish — the same \"25% of an element\" trigger that applies when a roof's re-covered, which we've covered in full in [why your extension needs more insulation than the house](/blog/part-l-extension-insulation).",
      },
      {
        type: "p",
        text: "It's worth raising with building control before the scaffold goes up, not after, because the answer changes what goes under the new coat. A thin layer of external insulation behind a breathable lime system can often meet the upgrade requirement without changing how the wall performs — but it has to be designed in, not bolted on once the old render's already off the wall.",
      },
      { type: "h2", text: "What does render cost in Cranleigh, and how long does it take?" },
      {
        type: "table",
        caption: "What render costs in Cranleigh, roughly, per m² installed",
        head: ["System", "Typical cost", "What it needs underneath"],
        rows: [
          [
            "Sand-and-cement render (2–3 coat)",
            "£40 – £60 per m²",
            "A sound, modern masonry or blockwork wall — rarely right for soft or historic brick",
          ],
          [
            "Traditional lime render (3-coat, lime putty or NHL)",
            "£60 – £100 per m²",
            "Timber-framed, cob or soft old brick walls, and any conservation area repair",
          ],
          [
            "Modern through-colour or silicone render system",
            "£70 – £110 per m²",
            "New build or a wall already externally insulated — rarely right for an old cottage",
          ],
        ],
      },
      {
        type: "p",
        text: "None of those figures are a quote — get two or three for your own wall, because the price swings on how much of the old coat has to come off first, and hacking off failed cement render usually costs more than the new render itself. Scaffolding sits on top again, and if it has to stand on the pavement rather than entirely on your own land, it needs its own licence from Surrey County Council, which [we've covered separately](/blog/scaffolding-licence-pavement-neighbour-access).",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Checking before you instruct a renderer, rather than after a neighbour or the council spots the change: a retrospective application still costs the **£548** householder planning fee (rising to roughly **£575** from 8 December 2026), and a scaffold that has to come down and go back up once consent's granted can mean several weeks of lost season on top — against a conversation with a conservation officer that costs nothing and usually takes one phone call.",
      },
      { type: "h2", text: "What does Waverley actually want to see on a conservation area application?" },
      {
        type: "p",
        text: "A householder application to render a wall in the conservation area isn't judged against a generic checklist. Waverley's Residential Extensions SPD, adopted 12 October 2010, sets the general expectation that an alteration should respect the character of the host building and the wider street scene, and a conservation officer reading a render application for the Cranleigh Conservation Area is looking for exactly that: a finish, texture and colour that sits with the house's own age and its neighbours', not whatever's quickest to buy. A smooth modern render on a timber-framed High Street cottage reads as wrong in a way an officer will usually ask you to change before approval, however tidy the workmanship is.",
      },
      {
        type: "p",
        text: "Bring a sample panel and the proposed colour to that conversation early, and be ready to say what render type you're matching and why — \"lime, because the original wall is\" or \"cement, because that's what's there now and the wall's modern\" is a far easier conversation than turning up with a finish already decided and an officer working backwards from it.",
      },
      { type: "h2", text: "Can I patch a cracked section instead of re-rendering the whole wall?" },
      {
        type: "p",
        text: "Sometimes, and it's usually the cheaper first move — but patch it with the wrong mix and you've made the same mistake in miniature. A cement patch dropped into a lime render repair does what a full cement re-render does, just on a smaller scale: it seals that one section while the surrounding lime keeps breathing, and the patch usually cracks at its own edge within a season or two, because the two materials move differently as they dry and expand. SPAB's own guidance on render repair is consistent on this: match the patch to what's already there, not to what's in the merchant's yard that week.",
      },
      {
        type: "p",
        text: "On a conservation area wall, a small like-for-like patch repair is also the job least likely to need permission at all — it's maintenance, not a change of appearance — which makes it the sensible route when the damage is genuinely local rather than a sign the whole coat has failed.",
      },
      {
        type: "p",
        text: "If the wall's failing and you're weighing a quick cement patch against doing it properly, it's worth getting the backing wall looked at before either — what's underneath decides which render will actually last, and that's a site-specific question no price list can answer for you. It's the kind of thing worth putting to [builders in Cranleigh](/areas/cranleigh) who've stripped enough cement off enough old cottages round the village to know which wall is which before the first scraper goes in.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to render my house in Cranleigh?",
        answer:
          "If the wall isn't rendered now and you want to render it, or you're changing the appearance of an existing finish, yes — rendering is excluded from permitted development on Article 2(3) land, which covers the whole Cranleigh Conservation Area. Replacing existing render with render of a similar appearance doesn't need permission. If the house is listed, any change needs Listed Building Consent regardless.",
      },
      {
        question: "What's the difference between lime render and cement render?",
        answer:
          "Lime render is vapour-permeable, so moisture that gets into an old wall can evaporate back out through it. Cement render is largely impermeable and tends to trap that moisture instead, which is why a cement coat on a timber-framed or soft-brick cottage often ends in damp or cracking, even though the problem can take a couple of winters to show.",
      },
      {
        question: "Does rendering a house trigger Building Regulations as well as planning permission?",
        answer:
          "It can. Where 25% or more of an external wall is re-rendered, re-clad or re-plastered, Building Regulations would normally expect the wall's insulation to be upgraded as far as is technically and economically feasible, separately from any planning permission needed for the change of appearance. Raise it with building control before the old render comes off.",
      },
      {
        question: "How much does it cost to render a house in Cranleigh?",
        answer:
          "As a guide: roughly £40–£60 per m² for a standard sand-and-cement render, and £60–£100 per m² for a traditional lime render, before scaffolding and before stripping any failed existing coat, which usually adds to the price. Get a site visit rather than relying on a figure per m² alone — what's underneath the old render decides which system will actually work.",
      },
      {
        question: "Can I patch cracked render instead of redoing the whole wall?",
        answer:
          "Often, yes, and it's usually the sensible first move — as long as the patch matches what's already there. Dropping a cement patch into a lime-rendered wall tends to fail at its own edges within a season or two, because the two materials expand and dry at different rates. A genuine like-for-like patch is also the repair least likely to need planning permission in a conservation area.",
      },
      {
        question: "Does a listed building in Cranleigh need separate consent to be rendered?",
        answer:
          "Yes. Listed buildings carry no permitted development rights for external alterations, so any change to the render — including switching from cement back to lime — needs Listed Building Consent from Waverley, whatever the conservation area rules would otherwise allow. Around eighty buildings in the parish are listed, almost all Grade II.",
      },
    ],
    art: BLOG_ART["render-cranleigh-conservation-area"],
  },
  {
    slug: "flood-risk-assessment-extensions",
    title: "Flood risk and new extensions: what a Flood Risk Assessment covers",
    category: "Planning & surveys",
    date: "2026-12-04",
    seoTitle: "Flood Risk Assessment For An Extension: Do You Need One?",
    metaDescription:
      "An extension in Flood Zone 2 or 3 needs a site-specific Flood Risk Assessment whatever size it is. What it has to cover, what it costs, and how to check your zone first.",
    excerpt:
      "Planning permission is one hurdle for an extension; the Environment Agency's own Flood Zone map is a separate one, and it doesn't care how small the job is. What a Flood Risk Assessment has to contain, and the ten-minute check that avoids a returned application.",
    imageAlt:
      "Illustration of a hillside cross-section running down to a watercourse, banded into Zone 1, Zone 2 and Zone 3, with a house built on a raised plinth straddling the Zone 2/3 boundary, a dashed estimated flood level line reaching the house's raised threshold, and a flood gauge post marked with past local flood years",
    related: [
      "drainage-soakaways-weald-clay-cranleigh",
      "building-on-weald-clay-cranleigh-footings",
      "cranleigh-driveways-permeable-paving-dropped-kerbs",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "An extension doesn't need to be large to need a **Flood Risk Assessment (FRA)** — in **Flood Zone 2 or 3**, a site-specific FRA is required for all development, extensions included, whatever route the planning application takes.",
          "Flood Zone 1 usually needs no FRA at all, with three exceptions: a site of **one hectare or more**, a **Critical Drainage Area**, or a risk flagged by the council's own Strategic Flood Risk Assessment.",
          "Check your zone on the **Flood Map for Planning** service, not the general 'check your long-term flood risk' tool most homeowners find first — that one is built for a different question and isn't accepted for a planning application.",
          "A proper FRA follows a fixed checklist: the flood zone, the source of flooding, the **estimated flood level**, and the flood-resistant or flood-resilient measures the design includes — not a paragraph bolted onto a planning statement.",
          "Cranleigh Waters and the Littlemead Brook have a flooding history going back to **1852**, with High Street flooding bad enough in 1979 and 1981 that the council built flood relief works — reason enough to check before assuming your plot is fine.",
        ],
      },
      {
        type: "p",
        text: "We get the call about six months after the extension's finished, not before. The garden's underwater again, the new slab's made the puddle worse, and somebody's asking whether the drawings ever mentioned the brook at the end of the plot. Nobody sets out to build something that floods — it's just that \"flood risk\" sounds like someone else's problem, right up until the Environment Agency's own map says otherwise about your own garden.",
      },
      {
        type: "p",
        text: "A Flood Risk Assessment, or FRA, is the document that's supposed to catch this before the contract's signed. It isn't needed on every job — most Cranleigh extensions never trigger one — but where it is, it's needed regardless of how small the extension is or how straightforward the planning permission otherwise looks. Treating it as an afterthought is how a simple application comes back invalid.",
      },
      {
        type: "p",
        text: "This isn't a hypothetical risk for every postcode round here, either. Cranleigh Waters and the Littlemead Brook run through the parish, and between them they've got a flooding history that predates the motor car.",
      },
      { type: "h2", text: "Does my extension need a Flood Risk Assessment?" },
      {
        type: "p",
        text: "Whether you need an FRA comes down to one thing: which **Flood Zone** your site sits in, checked against the Environment Agency's own map — not how big or small the extension is. Flood Zones 2 and 3 require a site-specific FRA for all development, including minor householder extensions, with no size exemption. A twenty-square-metre rear extension is treated the same as a much bigger scheme if it's standing in the same zone.",
      },
      {
        type: "p",
        text: "Flood Zone 1 catches people out the other way: most householder extensions here need no FRA at all, but three situations still require one — a site of **one hectare or more**; a **Critical Drainage Area**, flagged by the council or Environment Agency for a flooding history the main map doesn't capture; or where the council's own Strategic Flood Risk Assessment (Waverley's, prepared by AECOM, was updated November 2018) shows a future risk the national map hasn't caught up with, in which case the site is treated as Zone 2.",
      },
      {
        type: "p",
        text: "None of this turns on planning permission status. A garden room built as Permitted Development, with no planning application at all, can still sit in a zone that would have required an FRA had you applied — the Building Regulations haven't gone away just because planning has.",
      },
      { type: "h2", text: "How do I actually check which zone I'm in?" },
      {
        type: "p",
        text: "This is the step that gets skipped because homeowners find the wrong government service. \"Check your long-term flood risk\" is useful for understanding whether a property might flood day to day, but it explicitly isn't the tool for a planning application. The service you need is the **Flood Map for Planning**, which gives the formal Flood Zone classification an FRA and a planning officer will actually work from.",
      },
      {
        type: "p",
        text: "Check it before you instruct an architect, not after the drawings are done — moving a WC six inches on a drawing is free; moving it once the foundations are in rarely is. Surrey County Council, as **Lead Local Flood Authority**, holds separate surface water and watercourse data outside the Environment Agency's main river and sea map, so a site can clear the Flood Zone test and still carry a real surface water risk worth checking too.",
      },
      {
        type: "table",
        caption: "Flood Zones, and what each means for an extension",
        head: ["Flood Zone", "What it means", "FRA needed for a householder extension?"],
        rows: [
          [
            "Zone 1",
            "Less than 1-in-1,000 annual chance of river or sea flooding",
            "Usually not — unless the site is 1 hectare+, in a Critical Drainage Area, or flagged by the council's own flood risk assessment",
          ],
          [
            "Zone 2",
            "Between 1-in-100 and 1-in-1,000 annual chance (river)",
            "Yes — for all development, including minor and householder",
          ],
          [
            "Zone 3a",
            "1-in-100 or greater annual chance (river) / 1-in-200 (sea)",
            "Yes — the sequential or exception test may also apply",
          ],
          [
            "Zone 3b",
            "Functional floodplain — land that has to flood somewhere",
            "Yes — new building is rarely accepted here at all",
          ],
        ],
      },
      { type: "h2", text: "What does a site-specific Flood Risk Assessment actually have to contain?" },
      {
        type: "p",
        text: "An FRA isn't a paragraph bolted onto a planning statement — gov.uk's own site-specific flood risk assessment checklist sets out what has to be in it, and a council can refuse an application if what's submitted doesn't cover it. At minimum: the site address and a description of the development; the confirmed Flood Zone; the source or sources of flooding being assessed (river, sea, surface water, groundwater, a sewer, a reservoir — often more than one); the **estimated flood level**, meaning the 1-in-100-year river level or 1-in-200-year tidal level; and what flood-resistant or flood-resilient measures the design includes.",
      },
      {
        type: "p",
        text: "That last point sits in **Approved Document C** of the Building Regulations, which covers resistance to contaminants and moisture and includes guidance on building more resilience into a design in a flood risk area. Flood-resistant construction tries to keep water out altogether, for shallow, short flooding; flood-resilient construction accepts water may get in and is designed to recover quickly — sockets and kitchen units set above a calculated level, non-return valves on drainage, solid rather than cavity construction below the flood line. On Cranleigh Waters, where flooding has historically been fast rather than slow, resilience matters as much as resistance.",
      },
      { type: "h2", text: "Do I need to pass the sequential test too?" },
      {
        type: "p",
        text: "The **sequential test** is separate from the FRA: it asks whether reasonably available land at lower flood risk exists instead, and it lives in the National Planning Policy Framework rather than Building Regulations. It's aimed at major development and local plan allocations, not a homeowner extending the house they live in — there's rarely an \"alternative site\" question to ask of your own garden. The **exception test**, which follows for categories such as essential infrastructure in Zone 3, is even less likely to touch an ordinary extension — though the NPPF's December 2024 revision widened the sequential approach to cover flooding from any source, not just rivers and the sea, so a surface-water history shouldn't be waved away just because a site is nowhere near Cranleigh Waters itself.",
      },
      { type: "h2", text: "What does a Flood Risk Assessment cost, and what does it do to the timeline?" },
      {
        type: "p",
        text: "There's no fixed national fee, because there's no fixed site: a consultant's price follows the flood zone, the site's size and how many flood sources need assessing, and a well-scoped householder FRA costs considerably less than a complex multi-source one written for a bigger scheme. Get a quote once you know your zone, and be wary of a brief pitched at a far more complex assessment than a single-storey extension needs — a proportionate FRA is cheaper and faster than an over-specified one.",
      },
      {
        type: "p",
        text: "Where it bites on programme is timing, not the FRA's own turnaround. An application submitted without a required FRA, or with one the Environment Agency's consultation finds inadequate, comes back invalid or gets recommended for refusal — which means resubmitting, with a second householder planning fee: **£548** from 1 April 2026, rising to roughly **£575** from 8 December 2026. Checking the Flood Map for Planning before a single drawing is instructed costs nothing and takes minutes; finding out from a returned application costs weeks and a repeated fee.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A ten-minute check on the Flood Map for Planning service, before an architect's brief is even written, against the alternative — a second £548 (soon roughly £575) householder planning fee and several weeks of lost determination time when an application comes back invalid for a missing or inadequate Flood Risk Assessment.",
      },
      {
        type: "quote",
        text: "We've had the Environment Agency ask harder questions about a twenty-square-metre single-storey extension than some much bigger jobs get asked on a different street, purely because of where the plot sits against Cranleigh Waters. Check your flood zone before you fall in love with a layout — moving a WC six inches on a drawing is free; moving it once the foundations are in isn't.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Building resilience in anyway — and why that matters more here than most postcodes" },
      {
        type: "p",
        text: "Even on a site that clears the FRA threshold comfortably, some flood-resilient thinking at design stage is cheap insurance: sockets and consumer units set above likely flood height, drainage with non-return valves rather than straight gravity runs, solid rather than easily-ruined floor and wall build-ups. None of it costs much to specify at the drawing stage; most of it costs a great deal to retrofit afterwards.",
      },
      {
        type: "p",
        text: "Cranleigh's own record makes this a local point, not a generic one. The parish's flood history, documented in the Cranleigh Neighbourhood Plan's own flood risk evidence, goes back as far as **1852**, and the High Street flooded badly enough in December 1979 and June 1981 that the council commissioned an engineering assessment and built flood relief works soon after. Cranleigh Waters and the Littlemead Brook both carry current Environment Agency flood alert areas, with alerts issued repeatedly through winter 2025–26. That doesn't mean every plot is at risk — plenty sit comfortably in Zone 1 — but it's why checking, rather than assuming, is the sensible first move near either watercourse, and why the rainwater strategy matters as much as the flood zone, which is the ground covered in [drainage and soakaways on Cranleigh's Weald clay](/blog/drainage-soakaways-weald-clay-cranleigh).",
      },
      {
        type: "p",
        text: "If you're at the sketch stage and haven't checked the Flood Map for Planning yet, that's the first thing to do before anything else gets drawn. It's also the kind of site-specific question worth putting to [builders in Cranleigh](/areas/cranleigh) who've priced jobs against this ground and these watercourses for years, rather than working it out from a national template once the drawings are already done.",
      },
    ],
    faqs: [
      {
        question: "Do I need a Flood Risk Assessment for a small single-storey extension?",
        answer:
          "It depends entirely on your Flood Zone, not the extension's size. In Flood Zone 2 or 3, a site-specific Flood Risk Assessment is required for all development, including a small single-storey extension — there's no minor-development exemption. In Flood Zone 1 you usually don't need one, unless the site is a hectare or more, sits in a Critical Drainage Area, or is flagged by the council's own flood risk evidence.",
      },
      {
        question: "How do I check what flood zone my house is in?",
        answer:
          "Use the Environment Agency's Flood Map for Planning service, which gives the formal Flood Zone classification used for planning applications. The separate 'check your long-term flood risk' tool is useful for general awareness but isn't the service to rely on for a planning submission — check this before instructing an architect, so the layout can be designed around it from the start.",
      },
      {
        question: "What's the difference between flood resistant and flood resilient construction?",
        answer:
          "Flood-resistant construction tries to keep water out of the building altogether, which works best for shallow, short-duration flooding. Flood-resilient construction accepts that water may get in anyway and is designed to recover quickly afterwards — sockets and kitchen units set above a calculated flood level, non-return valves on drainage, and solid rather than cavity construction below the flood line. Approved Document C covers both approaches.",
      },
      {
        question: "Is Cranleigh itself at risk of flooding?",
        answer:
          "Parts of the parish are. Cranleigh Waters and the Littlemead Brook have a documented flooding history going back to 1852, and the High Street flooded badly enough in 1979 and 1981 that the council built flood relief works afterwards. Both watercourses carry current Environment Agency flood alert areas. It doesn't mean every plot is affected — many sit comfortably in Flood Zone 1 — but it's worth checking rather than assuming either way.",
      },
      {
        question: "What happens if my planning application is missing a required Flood Risk Assessment?",
        answer:
          "The council can return the application as invalid, or the Environment Agency's consultation response can recommend refusal if the FRA submitted doesn't cover what's required. Either way, you're resubmitting with a second householder planning fee — £548 from 1 April 2026, rising to roughly £575 from 8 December 2026 — and losing several weeks of determination time that a ten-minute check on the Flood Map for Planning would have avoided.",
      },
      {
        question: "Does a Flood Risk Assessment affect my home insurance?",
        answer:
          "Not directly — an FRA is a planning document, not an insurance one. But the flood-resilient measures it can prompt at design stage, such as raised sockets or non-return valves on drainage, genuinely reduce future flood damage, which is the kind of thing insurers and schemes like Flood Re care about when pricing a property that sits in a known flood risk area.",
      },
    ],
    art: BLOG_ART["flood-risk-assessment-extensions"],
  },
  {
    slug: "drainage-soakaways-weald-clay-cranleigh",
    title:
      "Drainage and soakaways for a Cranleigh extension: SuDS rules and why the Weald clay makes them harder to design",
    category: "Foundations",
    date: "2026-12-02",
    seoTitle: "Soakaways In Cranleigh: Why Weald Clay Changes The Design",
    metaDescription:
      "A Cranleigh extension's rainwater has to pass a soakaway test first, under Approved Document H — and Weald clay often fails it. What that means for your design and budget.",
    excerpt:
      "Building Regulations put a soakaway ahead of a sewer connection for a reason, but Cranleigh's Weald clay often won't take the water fast enough to make one work on its own. What the percolation test decides, and what it costs to find that out too late.",
    imageAlt:
      "Cross-section illustration of a Cranleigh garden: a house's gutter and downpipe feed an underground soakaway crate, but a band of Weald clay beneath it is shown blocking drainage, with water pooling around the crate and an overflow pipe running off to a watercourse or sewer as a last resort, next to a dashed percolation test hole",
    related: [
      "building-on-weald-clay-cranleigh-footings",
      "cranleigh-driveways-permeable-paving-dropped-kerbs",
      "flood-risk-assessment-extensions",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Planning permission for a Cranleigh extension is one hurdle; where the rainwater off the new roof actually goes is another, and it's decided by **Building Regulations Approved Document H**, not by the planning drawings.",
          "The regulations set a hierarchy: a **soakaway or other infiltration system** comes first, where practicable, then a watercourse, then a sewer — in that order, not whichever is cheapest to connect to.",
          "Cranleigh sits on the **Weald clay of the Low Weald**, exactly the ground that makes a soakaway hardest to get working. A **percolation test**, to BRE Digest 365, tells you before you dig whether infiltration is realistic at all.",
          "An ordinary extension almost never counts as **'major development'** under the NPPF's 10-dwelling/0.5-hectare threshold, so the formal SuDS approval process built new estates go through doesn't apply directly — but Waverley's validation checklist and Surrey County Council's non-major drainage guidance still expect a proper surface water strategy.",
          "Book the percolation test at design stage, not after the soakaway's dug. On Weald clay, a failed test can mean a different, more expensive drainage solution and weeks lost to a revised submission.",
        ],
      },
      {
        type: "p",
        text: "We get called in more than you'd think once the roof's already on: a neighbour complaining their lawn's gone soft, water backing up against a new extension's own wall, a soakaway that fills in winter and never quite drains by spring. None of it's usually a building fault — it's a drainage decision nobody made properly before the extension went up, because the planning drawings showed a lovely new kitchen and said nothing about where an extra roof's worth of rainwater was going to go.",
      },
      {
        type: "p",
        text: "Add a single-storey extension to a typical Cranleigh house and you can easily add twenty to thirty square metres of new roof, patio or hardstanding that used to be lawn. Every bit of that is now impermeable, and every drop of rain that used to soak into the ground where it fell now has somewhere specific it has to go instead — which is exactly the question Approved Document H, and on Cranleigh's clay a simple test with a spade and a tape measure, are there to answer before the contract's signed.",
      },
      { type: "h2", text: "Where does my extension's rainwater legally have to go?" },
      {
        type: "p",
        text: "**Approved Document H** to the Building Regulations sets a hierarchy for where rainwater from a new roof, patio or driveway is allowed to go, and it applies whether or not the extension itself needed planning permission. The order runs: an adequate **soakaway or other infiltration system** first, where one is reasonably practicable; then a watercourse; then, only if neither of those will work, a sewer. Building control is checking that order was actually followed, not just that the water goes somewhere.",
      },
      {
        type: "p",
        text: "That ranking exists because a sewer is a shared, finite resource. Every roof piped straight into the public surface water sewer instead of soaking away on its own plot adds to the load that sewer has to carry in a storm — part of why so many older systems struggle in heavy rain. If your plot isn't on mains drainage at all, the same hierarchy still applies to rainwater even though foul waste is a separate question; see [septic tanks and private drainage for Cranleigh homes](/blog/septic-tanks-private-drainage-cranleigh) for that side of it.",
      },
      { type: "h2", text: "Why does Weald clay make a soakaway harder to design here?" },
      {
        type: "p",
        text: "This is the part a national guide written for sandy Hampshire heathland won't tell you. Cranleigh sits on the **Weald clay of the Low Weald** — stiff, fissured ground that is slow to let water through and prone to shrink and swell around mature trees, as covered in [building on the Weald clay around Cranleigh](/blog/building-on-weald-clay-cranleigh-footings). That's exactly the kind of ground a soakaway struggles with, because a soakaway only works if the surrounding soil can actually absorb the water fast enough to empty between storms.",
      },
      {
        type: "p",
        text: "The way you find out is a **percolation test**, carried out to **BRE Digest 365**, the long-standing reference most building control officers and drainage designers still use for sizing a soakaway. A test hole is dug to the planned depth, filled with water and timed as it drains away; the result tells you how large a soakaway needs to be, or whether infiltration is realistic on that plot at all. On a lot of Cranleigh ground, particularly anywhere the clay sits close to the surface, the test comes back slow enough that a standard soakaway can't cope with the volume a full roof will shed in a downpour.",
      },
      { type: "h2", text: "What happens if the percolation test fails?" },
      {
        type: "p",
        text: "It doesn't mean the extension can't be built — it means the drainage design changes. The usual fallback is an **attenuation system**: a larger underground tank or crate run that holds rainwater back and releases it slowly through a flow control device, with a controlled overflow into a watercourse or, last of all, a sewer. That costs more and takes up more garden than a simple soakaway, and on some plots needs a bigger excavation than the extension itself — exactly why finding this out before the drawings are finalised matters more than finding it out once groundworks have started.",
      },
      {
        type: "quote",
        text: "We had a job last year where the plot looked straightforward on paper and the client already had quotes assuming a simple soakaway. The percolation test came back so slow on the clay that a standard soakaway would have needed to be the size of a small swimming pool to cope. We redesigned it as an attenuation tank with a controlled overflow before anyone broke ground — it cost more than the soakaway would have, but a fraction of what digging the whole thing out again halfway through the job would have cost, and it didn't delay the build by a single day, because we knew before we started.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A percolation test costs roughly £150–£400 and takes an afternoon. Skip it, dig a soakaway that won't drain on Weald clay, and you're looking at digging it back out, fitting an attenuation tank instead, and typically two to four weeks lost waiting for a revised drainage scheme to go back through building control — on top of whatever the redesign itself costs. The test is the cheapest insurance on the whole job.",
      },
      { type: "h2", text: "Does my Cranleigh extension need a SuDS assessment, or is that only for big developments?" },
      {
        type: "p",
        text: "The full sustainable drainage requirements attached to new housing estates are aimed at what the National Planning Policy Framework calls **'major development'** — 10 or more dwellings, or a site of half a hectare or more. An ordinary extension doesn't meet that definition, so the formal SuDS approval process new estates go through doesn't apply directly to a Cranleigh householder project.",
      },
      {
        type: "p",
        text: "That doesn't mean nobody's checking. **Surrey County Council**, as the area's Lead Local Flood Authority, publishes separate non-major drainage guidance that still expects a proposal to demonstrate it won't increase flood risk even below the major-development threshold, and **Waverley's** own planning validation checklist can ask for a surface water drainage strategy on smaller applications too — particularly where a meaningful area of new hardstanding is involved, which is worth bearing in mind alongside [permeable paving for a Cranleigh driveway](/blog/cranleigh-driveways-permeable-paving-dropped-kerbs). Nationally, the stricter statutory SuDS regime under Schedule 3 of the Flood and Water Management Act 2010 still hasn't been switched on in England — Defra reiterated in 2026 that it remains committed to doing so — so it's today's lighter-touch rules that actually apply to your extension, not the ones still awaiting commencement.",
      },
      { type: "h2", text: "Where can a soakaway actually go on a Cranleigh plot?" },
      {
        type: "p",
        text: "This is the practical catch on a lot of Cranleigh gardens, especially the smaller plots around the older parts of the village. Guidance commonly applied by building control keeps a soakaway at least **5 metres** from any building, to avoid undermining foundations, and at least **2.5 metres** from a boundary, to avoid flooding a neighbour's land instead of your own. On a modest rear garden with a new single-storey extension eating into the space, those two distances alone can rule out more of the plot than you'd expect, before you've even reached the percolation test — which is exactly when an attenuation tank, discussed above, tends to become the realistic answer instead.",
      },
      { type: "h2", text: "What should I budget, and when should I book the percolation test?" },
      {
        type: "p",
        text: "These are general guide figures from current UK trade cost data, not a quote — get a site-specific price once the ground's actually been tested.",
      },
      {
        type: "table",
        caption: "Typical costs and timing for drainage on a Cranleigh extension",
        head: ["Item", "Guide figure", "Notes"],
        rows: [
          ["Percolation test (BRE Digest 365)", "£150 – £400", "Book at design stage, before the drainage is finalised"],
          ["Simple soakaway (crate system)", "£1,500 – £4,000", "Wide range — depends on depth and the test result"],
          ["Attenuation tank, where infiltration fails", "from £1,000 – £3,000+ extra", "Needed when Weald clay won't take the volume"],
          ["Building control sign-off", "£200 – £400", "Often quoted separately — check it's included"],
        ],
      },
      {
        type: "p",
        text: "Book the percolation test alongside your structural engineer, at design stage, not after the planning application has gone in. A failed test rarely stops an extension going ahead, but it can change the drainage design — and changing a drainage design after building control has already approved a scheme means a resubmission and a wait, not a quick tweak on site.",
      },
      {
        type: "p",
        text: "Getting the drainage right the first time is one of those jobs that's invisible when it's done properly and expensive when it isn't, which is exactly why it's worth raising with [builders in Cranleigh](/areas/cranleigh) who've already tested the ground on the clay nearby, rather than finding out the hard way once the extension's finished and the first wet winter arrives.",
      },
    ],
    faqs: [
      {
        question: "Does my extension need planning permission for drainage, or is that separate from the building work?",
        answer:
          "Drainage is governed separately, by the Building Regulations rather than planning permission. Approved Document H sets the rules for where a roof's or a patio's rainwater can go, and that applies to an extension built under permitted development just as much as one that needed a full planning application.",
      },
      {
        question: "Can I just connect my new extension's gutters to the existing drains?",
        answer:
          "Sometimes, if the existing system has the capacity and a suitable connection point — but Approved Document H's hierarchy puts an infiltration system such as a soakaway ahead of a sewer connection where one is practicable, so building control will usually expect you to have ruled out a soakaway first, not simply tapped into what's already there.",
      },
      {
        question: "Why does a soakaway sometimes not work on Cranleigh ground?",
        answer:
          "Cranleigh sits on the Weald clay of the Low Weald, which is stiff and slow to let water through. A percolation test, carried out to BRE Digest 365, measures how quickly a test hole empties on your specific plot; on clay it often shows that a standard soakaway can't cope with the volume, which is why the test needs doing before the drainage design is finalised, not after.",
      },
      {
        question: "Do I need a SuDS (sustainable drainage) assessment for a house extension?",
        answer:
          "The full sustainable drainage requirements that apply to new housing estates are aimed at 'major development' — 10 or more dwellings, or a site of half a hectare or more — so an ordinary extension doesn't trigger them automatically. Waverley's own validation checklist and Surrey County Council's non-major drainage guidance can still expect a surface water strategy for smaller schemes, particularly where a significant area of new hardstanding is involved, so it's worth checking before you submit.",
      },
      {
        question: "How much does a soakaway cost for a Cranleigh extension?",
        answer:
          "As a general guide, a percolation test runs to roughly £150–£400, and a standard crate-system soakaway installation to around £1,500–£4,000, with building control sign-off often charged separately at £200–£400. Costs vary with how deep the test shows you need to go and how far the soakaway has to sit from the house and boundary, so treat these as a starting point rather than a quote.",
      },
      {
        question: "Where can a soakaway be positioned on a small garden?",
        answer:
          "Guidance commonly used by building control requires a soakaway to sit at least 5 metres from any building and at least 2.5 metres from a boundary, which on a modest Cranleigh plot can rule out more positions than you'd expect. It's worth checking this distance against your own garden before relying on a soakaway at all.",
      },
    ],
    art: BLOG_ART["drainage-soakaways-weald-clay-cranleigh"],
  },
  {
    slug: "self-build-infill-plots-cranleigh",
    title: "Self-build and infill plots in Cranleigh: what the settlement boundary and neighbourhood plan mean for a new house",
    category: "Planning & surveys",
    date: "2026-11-30",
    seoTitle: "Self-Build Plots In Cranleigh: What The Boundary Decides",
    metaDescription:
      "A Cranleigh self-build plot lives or dies on the settlement boundary, the neighbourhood plan, a 2026 biodiversity net gain change, and the CIL exemption.",
    excerpt:
      "A garden or paddock plot in Cranleigh can look straightforward until you check the settlement boundary, the neighbourhood plan and a biodiversity net gain rule that changed in August 2026. What a genuine infill plot needs settled before the first drawing is paid for.",
    imageAlt:
      "Illustration of a village edge split by a dashed amber settlement boundary line: on the left, inside the boundary, an existing brick house stands next to a dashed outline of a proposed self-build house with a green tick marked 'inside — acceptable in principle', and on the right, outside the boundary, a lone tree with roots reaching into the soil stands beside a red cross marked 'outside — countryside, exceptions only'",
    related: [
      "cranleigh-settlement-boundary",
      "cranleigh-neighbourhood-plan-householders",
      "building-on-weald-clay-cranleigh-footings",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "An infill or self-build plot in Cranleigh is judged first by one line on Waverley's map: the **settlement boundary**. Inside it, **Policy DM13** treats new housing as acceptable in principle; outside it, the position is the opposite.",
          "Since the **Cranleigh Neighbourhood Plan was made on 15 July 2024**, a new single house here is tested against local policy too — a document most plot-owners have never opened.",
          "You don't have to join Waverley's **self-build register** to apply for permission, but it's what forces the council to release enough permissions to meet demand within **three years** — and checking eligibility costs nothing.",
          "**Biodiversity net gain changed for self-builders on 6 August 2026.** The exemption that used to cover a single plot outright was withdrawn; most small sites now rely on a new **0.2-hectare** exemption, unless a priority habitat is present.",
          "Build it yourself and the **CIL exemption can bring the levy to nil** — but only if the right form is acknowledged before the first spade goes in. Miss that step and the full charge, easily a five-figure sum, is payable immediately with no appeal.",
        ],
      },
      {
        type: "p",
        text: "We get this call from two kinds of people: someone who's just been left, or bought cheaply, a strip of garden or paddock corner at the edge of a Cranleigh plot and wants to know if they can put a house on it, and someone who already holds outline permission and wants to know what it'll cost to build their own home rather than buy one off a developer's plan. Both start in the same place — not the design, but one line drawn on Waverley's map.",
      },
      {
        type: "p",
        text: "A self-build or infill plot lives or dies on planning policy before it reaches a builder, and Cranleigh is an unusually well-documented example of why. The parish got its own neighbourhood plan in 2024, the national rules on habitat loss changed again in August 2026, and the levy funding roads and school places carries an exemption for people building their own home — provided the right form is filed on the right day. Get any one wrong and a straightforward-looking plot stalls for a season.",
      },
      { type: "h2", text: "What actually counts as an infill plot in Cranleigh, and where can you build one?" },
      {
        type: "p",
        text: "Waverley doesn't zone land street by street; it draws a **settlement boundary** around each built-up area, and that line is the biggest factor in whether a new house gets permission at all. Inside Cranleigh's boundary, **Policy DM13 of the Waverley Local Plan Part 2** treats new residential development as acceptable in principle, subject to the rest of the plan — design, parking, trees, drainage and the effect on neighbours. Outside it, the position reverses: a short list of exceptions an ordinary self-build doesn't fall into.",
      },
      {
        type: "p",
        text: "That's the practical difference between an infill plot and a field. A garden, a paddock corner or a gap between two houses only behaves like a building plot if it sits inside the boundary; the same-sized plot a field's width outside it needs a genuine agricultural dwelling or exception-site case, neither of which a private self-build qualifies for. The line has moved before and can move again as the Local Plan Part 2 is reviewed — see [Cranleigh's settlement boundary](/blog/cranleigh-settlement-boundary) for how to find out which side you're on.",
      },
      { type: "h2", text: "Does the Cranleigh Neighbourhood Plan help a new single house, or make it harder?" },
      {
        type: "p",
        text: "Since it was made on **15 July 2024**, the **Cranleigh Neighbourhood Plan** sits alongside Waverley's Local Plan as part of the statutory development plan, and a self-build application here is weighed against both together. For an infill plot that usually means more detail to satisfy: local character, the spacing and scale of existing plots, and the gaps between buildings that give the village its edge.",
      },
      {
        type: "p",
        text: "It isn't automatically bad news. A plan written by people who live with the result tends to be specific about what a new house in a particular street should look like, which cuts both ways: a scheme respecting the plot sizes and building lines around it has a locally written document on its side; one that doesn't has a harder case to answer than under borough policy alone. More in [the Cranleigh Neighbourhood Plan](/blog/cranleigh-neighbourhood-plan-householders).",
      },
      { type: "h2", text: "Do I need to join Waverley's self-build register before I apply?" },
      {
        type: "p",
        text: "No — you can submit a planning application for your own plot without joining a register. What the **Self-build and Custom Housebuilding Register**, kept by every council under the Self-build and Custom Housebuilding Act 2015, actually does is force Waverley's hand: the council has a duty to grant enough permissions for serviced plots to meet demand recorded on the register within **three years**.",
      },
      {
        type: "p",
        text: "Waverley's register carries a local connection test, set under the 2016 regulations: broadly, having lived in the borough for at least three of the previous five years, or having a close relative there for five. None of that stops someone without a local connection applying for permission on a plot they already own — it only governs who counts toward demand. Joining costs nothing, and it's free leverage over a council required to act on the numbers.",
      },
      { type: "h2", text: "Will my plot need a biodiversity net gain assessment?" },
      {
        type: "p",
        text: "Probably, and this is the one that's changed most recently. **Biodiversity net gain** became mandatory for almost all new planning permissions under the Environment Act 2021, requiring a measurable **10%** improvement in habitat value. Self-build and custom-build housing was one of the original exemptions — up to nine dwellings, on a site no bigger than 0.5 hectares, built exclusively as self-build, skipped the calculation altogether.",
      },
      {
        type: "p",
        text: "That exemption was withdrawn for new applications from **6 August 2026**, under gov.uk's updated guidance on biodiversity net gain exempt developments. A scheme submitted on or after that date no longer qualifies automatically; most ordinary plots instead rely on a newer exemption for sites under **0.2 hectares** — but that doesn't apply if a recognised priority habitat is present, in which case a full net gain plan is required regardless of size. Applications submitted before 6 August 2026 keep the old exemption even if decided later.",
      },
      {
        type: "table",
        caption: "Biodiversity net gain and a Cranleigh self-build plot",
        head: ["", "Before 6 Aug 2026", "From 6 Aug 2026"],
        rows: [
          ["Self-build exemption", "Automatic, up to 9 dwellings, under 0.5ha", "Withdrawn"],
          ["Small plot relies on", "The self-build exemption", "New 0.2ha exemption, unless priority habitat present"],
          ["Priority habitat present", "Not relevant", "Full net gain plan required, whatever the size"],
        ],
      },
      {
        type: "p",
        text: "On an ordinary Cranleigh garden plot that's good news — most gardens and paddocks are well under 0.2 hectares and hold nothing a habitat survey would flag. The exception is the kind of plot a self-builder is often drawn to: an overgrown corner with mature hedgerow, a pond or unmanaged scrub. Get that checked before relying on the small-site exemption, not after a refusal.",
      },
      { type: "h2", text: "What will the Community Infrastructure Levy cost me, and how do I avoid it?" },
      {
        type: "p",
        text: "Waverley charges the **Community Infrastructure Levy** on most new residential floorspace, under its own charging schedule — check the council's current indexed rate before budgeting. What matters more for an ordinary self-build is the exemption: the **CIL Regulations 2010** let someone genuinely building their own home claim whole-house self-build relief, bringing the charge to nil.",
      },
      {
        type: "p",
        text: "The exemption carries two conditions that trip people up more than the application itself. First, a Commencement Notice has to be submitted and acknowledged before the first material operation on site. Second, the claimant has to own and occupy the finished house as their main residence for **three years**; selling or letting it inside that window triggers the full charge, registered against the land as a legal charge.",
      },
      {
        type: "quote",
        text: "We've had clients ring up mid-groundworks asking about the self-build exemption, assuming it's claimed at completion, like a grant. It isn't. If the form isn't in and acknowledged before anyone's turned a sod, the exemption is gone for good and the full levy lands on a brand new house with no appeal. It's the easiest cost on a self-build to avoid, and the easiest to miss, because it happens before the part everyone's excited about.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Getting the self-build exemption acknowledged before groundworks start keeps the Community Infrastructure Levy at nil on a new house. Miss that step and it's lost for good: the full charge becomes payable immediately, calculated on every square metre of new floorspace, typically tens of thousands of pounds on an ordinary plot. It's a form, not a redesign — the cheapest thing on this list to get right.",
      },
      { type: "h2", text: "What should I budget for the build itself, and what's different about the ground here?" },
      {
        type: "p",
        text: "Once planning, net gain and the levy are settled, the build prices the same way any new house does: on floor area. Our new-build rate — the figure underpinning [our Surrey house extension cost guide](/guides/house-extension-costs-surrey) — runs at **£2,700 per m²**, against **£2,700–£3,100 per m²** for a single-storey extension. An infill plot, with foundations and services from scratch, is rarely cheaper once you add a drainage connection, a driveway and a full structural design — but it buys a layout nobody's lived in before.",
      },
      {
        type: "table",
        caption: "Typical costs on a Cranleigh self-build or infill plot",
        head: ["Item", "Guide figure", "Notes"],
        rows: [
          ["New build construction", "£2,700 per m²", "Shell to fit-out; get a site-specific quote once designed"],
          ["Structural engineer", "£1,500 – £3,000", "More on Weald clay or near mature trees"],
          ["Party wall surveyor", "from £1,000", "Only if the plot shares a wall or foundations with a neighbour"],
          ["Planning application (new dwelling)", "Check Planning Portal's fee", "Higher band than the £548 householder fee"],
          ["CIL self-build exemption", "Nil, if claimed correctly", "Full charge if not acknowledged before work starts"],
        ],
      },
      {
        type: "p",
        text: "The ground matters as much as the paperwork. Cranleigh sits on the **Weald clay of the Low Weald** — stiff, fissured and prone to shrink-swell near mature trees — which sets foundation depth on a new build just as on an extension. A mature oak or willow near a boundary can push a design from a standard strip footing to a piled or deep trench-fill solution, a call to make at design stage, not once footings are being dug. More in [the tree in your garden sets your foundation depth](/blog/trees-and-foundation-depth-cranleigh) and [building on the Weald clay around Cranleigh](/blog/building-on-weald-clay-cranleigh-footings).",
      },
      {
        type: "p",
        text: "None of this is a reason to rule out a plot that looks right. It's a reason to check the boundary, the neighbourhood plan, the net gain position and the levy exemption in that order, before paying for a design that a line on a map or a missed form could undo. It's exactly the kind of question worth putting to [builders in Cranleigh](/areas/cranleigh) who've taken an infill plot through the process before, rather than finding out which applies once the mower's already been sold.",
      },
    ],
    faqs: [
      {
        question: "Can I build a new house in my garden in Cranleigh?",
        answer:
          "Possibly, if the garden sits inside Waverley's settlement boundary, where Policy DM13 of the Local Plan Part 2 treats new housing as acceptable in principle, subject to the rest of the plan — design, access, trees, drainage and the effect on neighbours. Outside the boundary, the starting position is the opposite, and an ordinary self-build rarely qualifies for one of the exceptions that apply in the countryside.",
      },
      {
        question: "Do I need to join a self-build register before I can apply for planning permission?",
        answer:
          "No. You can apply for planning permission on your own plot without being on any register. Waverley's Self-build and Custom Housebuilding Register instead measures demand for serviced plots across the borough, and puts the council under a duty to grant enough permissions to meet that demand within three years — it's worth joining because it's free, not because it's required to apply.",
      },
      {
        question: "Will I have to pay the Community Infrastructure Levy on a self-build home?",
        answer:
          "Not if the self-build exemption is claimed correctly: a Commencement Notice has to be submitted and acknowledged before any work starts on site, and the finished house has to be owned and lived in as the main residence for three years afterwards. Miss the timing and the full levy becomes payable immediately, with no right of appeal.",
      },
      {
        question: "Does a single self-build house need a biodiversity net gain assessment?",
        answer:
          "It's more likely to now than it was before. The exemption that used to cover self-build and custom-build housing outright was withdrawn for new planning applications from 6 August 2026. Most small plots instead rely on a newer exemption for sites under 0.2 hectares, which doesn't apply if the site holds a recognised priority habitat — in that case a full net gain plan is needed regardless of size.",
      },
      {
        question: "How much does it cost to build a new house in Cranleigh?",
        answer:
          "As a guide, construction runs from around £2,700 per m² for a straightforward new build, before a structural engineer's fee of £1,500–£3,000 and the full planning application fee for a new dwelling, which sits in a different, higher band than the £548 fee for a householder extension. Every plot varies with ground conditions and access, so treat this as a starting point for a site-specific quote, not a fixed price.",
      },
      {
        question: "What's the difference between an infill plot and a plot with outline planning permission already?",
        answer:
          "An infill plot with no permission at all needs the full planning case made from scratch — the settlement boundary, the neighbourhood plan and design policies all have to be satisfied before anything else is confirmed. A plot already holding outline permission has had that principle established, usually leaving a reserved matters application to settle the detailed design, a shorter and more predictable step — though the biodiversity net gain and CIL positions still need checking against today's rules rather than the date the outline permission was granted.",
      },
    ],
    art: BLOG_ART["self-build-infill-plots-cranleigh"],
  },
  {
    slug: "epc-rating-what-it-actually-measures",
    title: "What an EPC rating actually measures, and why it matters before you renovate",
    category: "Insulation & energy",
    date: "2026-11-27",
    seoTitle: "What An EPC Rating Actually Measures, And Why It Matters",
    metaDescription:
      "An EPC rates the building, not your bills. What it actually measures, when you legally need one, and whether your extension, loft or annexe needs a fresh certificate.",
    excerpt:
      "An EPC number can look wrong against your own energy bills and still be doing exactly what it's designed to do. What the rating actually measures, when a renovation needs a fresh one, and the real saving a recent rule change makes to a heat pump grant.",
    imageAlt:
      "Illustration contrasting two versions of the same house at dusk: on the left a flat, dashed schematic house under a generic sun labelled 'the model, standard occupant, standard weather', and on the right a warmly lit brick cottage with a glowing window and chimney smoke labelled 'the home, real woodburner, real draughts', with dashed lines from both converging on a single amber badge marked 'D' and labelled 'same EPC rating'",
    related: [
      "sap-calculations-when-you-need-one",
      "part-l-extension-insulation",
      "trickle-vents-approved-document-f",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "An EPC's headline A–G rating — the **Energy Efficiency Rating** — is built from standardised assumptions about occupancy, heating and fuel prices, not your actual bills. A RdSAP assessment and your last gas statement can disagree, and both can be right.",
          "You're legally required to hold a valid EPC whenever a home is **built, sold or let**, under the Energy Performance of Buildings (England and Wales) Regulations 2012 — and it stays valid for **ten years**, whatever happens to the property in that time.",
          "Most renovations — an extension, a loft conversion, a new kitchen — don't trigger a fresh EPC on their own. A garden room or annexe with its **own kitchen, bathroom and entrance** is usually treated as a new dwelling, needing its own SAP calculation and certificate.",
          "The free recommendations report that comes with every EPC is a ready-made priority list for a retrofit — and since **28 April 2026**, you no longer have to complete its loft and cavity wall insulation items before claiming a Boiler Upgrade Scheme heat pump grant.",
          "A better rating is starting to carry a price. Several lenders now offer preferential \"green mortgage\" rates for **EPC C or above**, and policy is heading toward a similar minimum for private rented homes, on top of today's EPC E floor.",
        ],
      },
      {
        type: "p",
        text: "We get asked about EPCs in two quite different moods. One is the homeowner who's just had the assessment done ahead of putting the house on the market, ringing up slightly annoyed because the number doesn't match what they actually pay their energy supplier. The other is halfway through costing a loft conversion or a kitchen extension, wanting to know whether the work will move the rating at all.",
      },
      {
        type: "p",
        text: "Both questions come from the same misunderstanding — that an EPC measures the house as it's actually lived in. It doesn't. It measures the building itself, assessed against a fixed, standardised assumption of how someone uses it. That's exactly why it can look \"wrong\" against your own bills and still be doing precisely what it's designed to do.",
      },
      {
        type: "p",
        text: "That distinction matters before a renovation for reasons that have nothing to do with being pedantic. Some projects move the rating and some don't. Some trigger a legal requirement for a brand new certificate, and most don't. And the report behind the rating can genuinely save money on a retrofit, read before the quote stage rather than filed away after.",
      },
      { type: "h2", text: "What does an EPC rating actually measure?" },
      {
        type: "p",
        text: "A domestic EPC is produced using **RdSAP** — the Reduced Data Standard Assessment Procedure, a simplified, survey-based version of the government's energy model, built for assessing existing homes rather than new ones. An assessor records the building's fabric and services — wall construction, loft and cavity insulation, glazing, the age of the boiler or heat pump, the hot water system — then runs those figures through the model to produce the headline **Energy Efficiency Rating**, shown as a letter from A to G.",
      },
      {
        type: "p",
        text: "The important word is \"standardised\". gov.uk's own technical notes on what EPCs measure confirm the model assumes a standard occupancy pattern — a fixed assumption about how many people live there and how they heat, light and ventilate it — rather than the real household. The same standard weather is applied everywhere, regardless of whether the house sits on an exposed hillside or a sheltered street, and the cost estimate uses standardised fuel prices that don't track what any individual household actually pays.",
      },
      {
        type: "p",
        text: "There's also a second rating most people never notice: the **Environmental Impact Rating**, based on carbon emissions rather than running cost, lower down the same certificate. The Energy Efficiency Rating is the one everyone means by \"my EPC\", and the only one used in lending and policy decisions — but an unusually efficient heating fuel can pull the two apart.",
      },
      { type: "h2", text: "Why doesn't my EPC match my actual energy bill?" },
      {
        type: "p",
        text: "Because it was never trying to. Government describes the model's cost estimate as indicative rather than predictive — it is very likely the modelled figure and the bill a household actually pays will differ, because real occupancy, real tariffs and real behaviour all vary from the standard assumptions. Government-commissioned research into the gap has identified specific places the model drifts, including a tendency to overpredict space heating demand in gas-heated homes.",
      },
      {
        type: "p",
        text: "We see the practical version of this on site constantly. A solid-walled Cranleigh cottage with a D rating and a woodburner going most of a winter evening can cost less to run day to day than a nominally more efficient C-rated house where the heating's left running on a timer nobody's touched since it moved in. The certificate isn't lying in either case — it describes what the building is capable of, not what's actually happening inside it this winter.",
      },
      {
        type: "quote",
        text: "An EPC tells you what the building can do, not what it's doing. We've stood in Cranleigh cottages with a D rating that are warmer on a cold evening than houses with a C, because somebody's kept on top of the loft insulation and the draughts round the old sash windows an assessment can't fully see in fifteen minutes with a torch and a tape measure.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "When am I legally required to have one?" },
      {
        type: "p",
        text: "An EPC is a legal requirement whenever a home is **built, marketed for sale, or let** — the Energy Performance of Buildings (England and Wales) Regulations 2012. Once produced, it's valid for **ten years** or until a newer one is registered, whichever comes first, so a house that hasn't changed hands in that time doesn't need a repeat assessment. You can look up any property's current certificate free on gov.uk's \"Find an energy certificate\" service before paying for a new one.",
      },
      {
        type: "p",
        text: "Selling without being able to produce an EPC when asked carries a fixed penalty, commonly reported at **£200**, under the same regulations. A domestic assessment from an accredited domestic energy assessor typically costs in the region of **£60–£120**, depending on the size of the property and where you are.",
      },
      { type: "h2", text: "Does my renovation actually need its own EPC?" },
      {
        type: "table",
        caption: "Does your project trigger a new EPC?",
        head: ["Project", "New EPC needed?", "Why"],
        rows: [
          ["Extension to the existing house", "No", "Assessed for Part L on the new work; the existing certificate still applies"],
          ["Loft conversion, extra bedrooms in the roof", "No", "Same Part L route as an extension"],
          ["Garden room, barn conversion or annexe with its own kitchen, bathroom and entrance", "Yes — its own", "Usually a new dwelling, needing full SAP and its own EPC"],
          ["Full retrofit — boiler, insulation, windows, no sale planned", "Optional, but worth it", "Captures the improvement rather than relying on a stale certificate later"],
          ["Selling or letting the property afterwards", "Yes", "Required before marketing; reflects what's just been spent"],
        ],
      },
      {
        type: "p",
        text: "The row that catches people out is the annexe. A garden room with a shower and a kettle is one thing; a garden room with its own kitchen, bathroom and a front door independent of the main house is, in building control's eyes, usually a new dwelling — bringing in full SAP and its own EPC, not the lighter rules for an ordinary extension. We've written more on exactly where that line falls in [our guide to SAP calculations](/blog/sap-calculations-when-you-need-one), because it trips up more self-build and annexe projects than almost anything else on the planning side.",
      },
      {
        type: "p",
        text: "Outside the annexe case, most building work leaves the existing EPC technically still valid, even though it no longer reflects the house. A prospective buyer or mortgage valuer will still be shown the old certificate until a new one's commissioned — meaning a genuinely improved house can be marketed on a rating that undersells it, simply because nobody's booked the reassessment.",
      },
      { type: "h2", text: "How can the recommendations report help plan a retrofit budget?" },
      {
        type: "p",
        text: "Every EPC comes with a free recommendations report, listing measures in a rough fabric-first order — insulation, draught-proofing and glazing before heating and renewables — each with an indicative cost and saving. Treated as a shopping list rather than small print, it's a genuinely useful way to sequence a retrofit so money spent on insulation isn't wasted heating air that a leaky wall lets straight back out.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Ofgem's Boiler Upgrade Scheme guidance, updated from **28 April 2026**, dropped the previous rule that an EPC had to show no outstanding loft or cavity wall insulation recommendations before a heat pump grant — up to **£7,500**, or **£9,000** off the gas grid — would be approved. For a solid-walled Cranleigh cottage with no cavity to insulate in the first place, that old rule could mean weeks of delay and an extra **£1,000–£2,000** of work just to qualify. Under current guidance, that prerequisite is gone.",
      },
      { type: "h2", text: "Does a better rating affect what the house is worth, or what it costs to borrow against?" },
      {
        type: "p",
        text: "It's starting to. Several mainstream lenders, including Halifax and HSBC, now offer preferential \"green mortgage\" pricing to borrowers whose home holds an EPC of C or above, on the reasoning that a more efficient property is lower-risk to lend against. None of that is a universal rule — terms vary by lender — but it's a real reason to care about the number beyond curiosity.",
      },
      {
        type: "p",
        text: "For landlords, the legal position today is a floor: most privately rented homes in England and Wales must hold at least an **EPC E** to be let. Government's response to its 2025/26 consultation has set a direction toward a materially higher standard — broadly a C-equivalent — for all private tenancies from **1 October 2030**, with homes already holding a valid C recognised as compliant until that certificate expires. That's the current policy position rather than settled law, so check gov.uk for the final regulations before relying on a date quoted here.",
      },
      {
        type: "table",
        caption: "Where the EPC minimum stands today",
        head: ["Situation", "Current position"],
        rows: [
          ["Selling your own home", "No minimum rating — a valid certificate just has to exist"],
          ["Letting privately, today", "EPC E or above required for a new tenancy"],
          ["Letting privately, proposed future standard", "Broadly C-equivalent for all tenancies from 1 October 2030 (proposed)"],
          ["Preferential \"green mortgage\" rate", "No legal minimum; C or above typically sought by lenders"],
        ],
      },
      {
        type: "p",
        text: "None of this is a reason to delay a renovation waiting for the \"right\" rating, or to assume a new kitchen will move the certificate when it almost certainly won't on its own. It's one more thing worth raising at the costing stage, alongside the structural survey and the planning position, so insulation, glazing and heating decisions get made in the right order rather than retrofitted around a finished room. It's exactly the kind of question worth putting to [builders in Cranleigh](/areas/cranleigh) used to the parish's older, solid-walled cottages, where a D or E rating is often just what pre-cavity-wall construction looks like on paper, not a verdict on how the house feels to live in.",
      },
    ],
    faqs: [
      {
        question: "Do I need a new EPC if I extend or renovate my house?",
        answer:
          "Not usually. An ordinary extension, loft conversion or refit is assessed under Part L of the Building Regulations for the new work itself; your existing EPC remains technically valid. The main exception is a self-contained annexe or converted outbuilding with its own kitchen, bathroom and entrance, which is normally treated as a new dwelling needing its own SAP calculation and EPC.",
      },
      {
        question: "How long does an EPC last?",
        answer:
          "Ten years from registration, or until a newer one is produced for the same property, whichever happens first — under the Energy Performance of Buildings (England and Wales) Regulations 2012. Check any property's current certificate free via gov.uk's \"Find an energy certificate\" service before paying for a new one.",
      },
      {
        question: "What counts as a good EPC rating now?",
        answer:
          "C or above is increasingly the practical threshold — commonly the level lenders set for a preferential \"green mortgage\" rate, and the direction policy is heading for private rented homes by 2030. There's no legal minimum at all for selling your own home, only the requirement that a valid certificate exists.",
      },
      {
        question: "How much does an EPC assessment cost?",
        answer:
          "Typically in the region of £60–£120, depending on the size of the property and the local assessor's pricing, though it can run higher for a larger home. It must be carried out by an accredited domestic energy assessor.",
      },
      {
        question: "Will building work automatically update my EPC rating?",
        answer:
          "No. The certificate only changes when a new assessment is actually carried out and registered — finishing an insulation job or a new boiler doesn't retrospectively update the EPC on record, which can leave an improved house marketed on an outdated rating until someone books the reassessment.",
      },
      {
        question: "Do I need a separate EPC for a granny annexe I'm planning to let out?",
        answer:
          "Yes, if it's genuinely self-contained — its own kitchen, bathroom and entrance separate from the main house. Letting it brings in the same legal requirement as letting any other home, on top of building control usually having required its own EPC when it was built as a new dwelling in the first place.",
      },
    ],
    art: BLOG_ART["epc-rating-what-it-actually-measures"],
  },
  {
    slug: "removing-internal-wall-cranleigh-cottage",
    title: "Removing an internal wall in a Cranleigh cottage: when you need a structural engineer and building control sign-off",
    category: "Building control",
    date: "2026-11-25",
    seoTitle: "Removing An Internal Wall In A Cranleigh Cottage: The Rules",
    metaDescription:
      "Taking out a wall in an older Cranleigh cottage isn't always a simple stud-wall job. When you need a structural engineer, building control, and when listed building consent applies.",
    excerpt:
      "Pulling out a wall between two rooms looks like the easiest job in a renovation — until the 'partition' in your cottage turns out to be the timber frame holding the roof up. What a structural engineer and building control actually need to see before it comes down.",
    imageAlt:
      "Illustration comparing two wall cross-sections side by side inside a cottage: the left wall is an oak timber frame with wattle infill carrying floor joists above, marked structural frame with a red cross, and the right wall is a thin lath-and-plaster stud partition with no load above it, marked non-structural with a green tick, with a magnifying glass between them asking 'can you tell by eye?'",
    related: [
      "structural-calculations-building-control",
      "steel-beam-padstones",
      "cranleigh-buildings-of-local-merit",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Removing an internal wall always starts with one question: is it holding anything up? A load-bearing wall needs a structural engineer's calculation and building control sign-off before it comes out, under **Part A of the Building Regulations 2010**.",
          "In a Cranleigh cottage you can't judge this by eye the way you can in a 1990s stud-walled house. A **timber-framed building's internal walls are often part of the structural frame itself**, and a solid wall that looks like a plain partition can be carrying a floor above it.",
          "If the cottage is **listed** — and the parish has **81** nationally listed buildings — removing or altering an internal wall almost always needs **Listed Building Consent** too, because the historic layout is protected. There's **no planning fee** for the application.",
          "A structural engineer's site visit and calculation typically costs **£1,500–£3,000**, whatever the size of the opening — get this agreed before a kitchen or knock-through layout is designed around the wall coming out, not after.",
          "If the cottage was split into two homes at some point, the wall or the floor above it can be a **party structure** under the **Party Wall etc. Act 1996**, even though it sits entirely inside what is now one half of the building.",
        ],
      },
      {
        type: "p",
        text: "We get the call most often from someone who has just exchanged on a cottage near the High Street and wants to knock the front room and the parlour into one before they move in. They've done this before, in a 1930s semi somewhere, where the wall between the lounge and the dining room turned out to be two sheets of plasterboard round a few timber studs, and it came out in an afternoon. They assume this one will be the same.",
      },
      {
        type: "p",
        text: "It usually isn't. A lot of Cranleigh's older housing stock — the 15th to 17th-century timber-framed cottages the parish is known for, and the brick and stone cottages refronted over them in the centuries since — was built with internal walls that are nothing like a modern stud partition. In a timber frame, the wall you're looking at might be formed by the same oak posts and rails holding up the floor above and part of the roof, with the panels between them filled with wattle and daub or brick nogging that genuinely isn't carrying anything. From inside the room, both the frame and the infill can look exactly the same: a flat, plastered wall.",
      },
      {
        type: "p",
        text: "None of that means the wall has to stay. It means the order has to be right: work out what the wall is actually doing before anyone reaches for a crowbar, not after.",
      },
      { type: "h2", text: "Do I need planning permission to remove an internal wall in a Cranleigh cottage?" },
      {
        type: "p",
        text: "Generally not, on an ordinary unlisted house. Planning Portal's guidance on internal alterations is that moving or removing an internal wall does not usually need planning permission, because it isn't normally treated as development affecting the outside of the building. That holds across Waverley the same as everywhere else.",
      },
      {
        type: "p",
        text: "What changes it is the building's status. Inside the Cranleigh Conservation Area, an internal wall on its own rarely triggers a planning question, because conservation area control is mainly about what's visible from outside — though see our guide to [what needs consent inside the conservation area](/blog/cranleigh-conservation-area-consent) for where that line actually sits. On a listed cottage, it's a different regime entirely, covered below.",
      },
      { type: "h2", text: "How do you tell whether a wall in an older cottage is actually load-bearing?" },
      {
        type: "p",
        text: "In a modern house there are rules of thumb: a load-bearing wall usually runs perpendicular to the floor joists above it, sits above a wall or beam on the floor below, and is thicker than a stud partition. None of those rules of thumb are reliable in an old cottage.",
      },
      {
        type: "ul",
        items: [
          "A solid masonry wall is not automatically structural — some were built as simple room dividers, carrying nothing but their own weight.",
          "A stud-look partition is not automatically safe to remove — in a timber frame, what looks like a stud wall from the room can be the building's actual frame, with lightweight infill between genuinely structural posts.",
          "The only way to be certain is to look at what the wall meets at floor and ceiling level — in the loft, under the floorboards, or from a cellar — and have someone qualified trace what each post, beam or joist is actually carrying.",
        ],
      },
      {
        type: "p",
        text: "Several councils' own building control guidance makes the same point about older housing generally: it is not always obvious which walls are holding the building up and which are simple partitions, and assuming from appearance alone is exactly how a wall gets opened up before anyone has worked that out.",
      },
      { type: "h2", text: "Do I need a structural engineer, and what's different about a timber-framed cottage?" },
      {
        type: "p",
        text: "If the wall is carrying any load, yes — and in a cottage, \"any load\" deserves a careful look rather than an assumption. A structural engineer's visit and calculation for a single opening typically costs **£1,500–£3,000**, the same bracket as most domestic structural work, covering the beam or support design, the bearing detail and the drawing building control needs to see. We've covered [what a building control officer actually checks a calculation against](/blog/structural-calculations-building-control) and [why a steel beam needs a padstone](/blog/steel-beam-padstones) in detail elsewhere — the mechanics are the same whatever the house.",
      },
      {
        type: "p",
        text: "What's different in a timber frame is the support itself. An engineer working on a historic frame has to tie any new support into oak posts and rails that may be three or four hundred years old, rather than uniform blockwork — sometimes a new member let in alongside the frame, sometimes extra support below rather than a beam above. It isn't a job for a generic calculation lifted from a different house.",
      },
      {
        type: "p",
        text: "Building control approval is needed either way, through Waverley's Full Plans or Building Notice routes — Full Plans checks the calculation before you start, which matters more on a cottage than almost anywhere else, because a wrong guess on an unusual structure is hard to undo once it's built.",
      },
      { type: "h2", text: "Does a listed Cranleigh cottage need Listed Building Consent to remove an internal wall?" },
      {
        type: "p",
        text: "Almost always, yes. Listing protects a building's interior and historic plan form, not just its façade — and the parish has a lot to protect: **81 nationally listed buildings** per the Cranleigh Neighbourhood Plan, plus a further **174 Buildings of Local Merit** that Waverley still weighs as non-designated heritage assets. See [the second heritage list your house might be on](/blog/cranleigh-buildings-of-local-merit) if you're not sure which category a cottage falls into.",
      },
      {
        type: "p",
        text: "Removing or altering an internal wall in a listed building, moving a historic partition, or taking out an original fireplace or staircase is exactly the kind of work councils' own guidance lists as needing **Listed Building Consent** — separate from, and in addition to, Building Regulations approval. Doing it without consent is a criminal offence, not a paperwork oversight to sort out afterwards. The good news: there is **no planning fee** for a listed building consent application, whatever Waverley charges for the rest of the project.",
      },
      {
        type: "p",
        text: "A Building of Local Merit carries no consent requirement, but it's still worth a call to Waverley's conservation team before an original partition comes out — the list exists so a non-designated feature doesn't get lost by accident.",
      },
      { type: "h2", text: "What does it cost, and how long does it take?" },
      {
        type: "p",
        text: "Cost depends on whether the wall is structural, and whether a heritage consent sits on top of the building work.",
      },
      {
        type: "table",
        caption: "Trade-cost ranges; get a written, site-specific quote, since access, floor count and the condition of a historic frame all move the price.",
        head: ["Job", "Typical cost", "Typical time"],
        rows: [
          ["Structural engineer's site visit and calculation", "£1,500 – £3,000", "1 – 2 weeks for the visit and the calculation"],
          ["Removing a non-load-bearing stud or lath partition, no beam needed", "£500 – £1,200", "1 – 2 days, plus making good"],
          ["Removing a load-bearing wall, beam or support fitted", "£1,800 – £4,500", "1 – 2 weeks, plus making good"],
          ["Listed Building Consent application, if needed", "No planning fee", "Typically 8 weeks once submitted, longer with a conservation referral"],
        ],
      },
      {
        type: "quote",
        text: "In a modern house you can nearly always tell a stud wall from a brick one by knocking on it. In a three-hundred-year-old cottage that test doesn't work — I've seen a 'partition' that turned out to be the frame holding half the roof up, and a solid wall that wasn't carrying anything at all. Guessing which is which is how a ceiling cracks, or how someone does unauthorised work to a listed building without meaning to.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "That engineer's assessment is part of the same **£1,500–£3,000** you'll need for the calculation anyway — it just has to happen before, not after, a kitchen or knock-through layout is designed around the wall coming out. Skip that order, strip the wall, and find a loaded frame or a floor it was carrying, and the realistic cost is a redesigned support, reordered units, and typically **four to six weeks** added while a revised calculation goes back through building control.",
      },
      { type: "h2", text: "Does the Party Wall Act apply to an internal wall if my cottage has been split into two homes?" },
      {
        type: "p",
        text: "Possibly, and it's easy to miss because the wall sits entirely inside what's now one half of a converted building. Several of Cranleigh's older cottages, and the Victorian terraces covered in our guide to [a sympathetic rewire and replumb](/blog/cranleigh-victorian-cottage-rewire-replumb), were split into two dwellings at some point in their history. Where that's happened, the wall or floor between the two halves is a **party structure** under the **Party Wall etc. Act 1996** — the same Act that applies to [any other party wall](/blog/party-wall-notice-timing) — and a notice is needed before work starts, even though both halves are technically next door rather than physically a different building.",
      },
      {
        type: "p",
        text: "An internal wall that sits wholly within your own half of the building, with no connection to the neighbouring home, doesn't trigger the Act. The point worth checking, on an older conversion, is whether the wall you're planning to remove is actually one of those — rather than assuming, because it's \"inside\", that it automatically isn't.",
      },
      {
        type: "p",
        text: "None of this is a reason to live with a room shape you don't like. Get a structural engineer to look at the wall before a layout is designed around it coming out, check with Waverley if the cottage might be listed or on the Buildings of Local Merit list, and a wall that could have become a six-week argument with building control stays a straightforward fortnight's work — the sequencing any of the [builders in Cranleigh](/areas/cranleigh) who deal with these older cottages every week will insist on before anyone picks up a crowbar.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to remove an internal wall in a Cranleigh cottage?",
        answer:
          "Usually not, if the cottage is unlisted — removing or moving an internal wall is generally treated as outside the planning system under Planning Portal's guidance. Inside the Cranleigh Conservation Area it's rarely an issue on its own, because conservation area control is mainly about what's visible from outside. On a listed cottage, Listed Building Consent applies instead, and that is a separate requirement.",
      },
      {
        question: "How can I tell if a wall in my old cottage is load-bearing?",
        answer:
          "You can't reliably tell by eye in an older building — a solid masonry wall isn't automatically structural, and a stud-look partition in a timber frame can be exactly that frame. The only reliable way is to trace what the wall actually carries, from the loft, the floor void or a cellar, which is what a structural engineer's site visit is for.",
      },
      {
        question: "How much does a structural engineer cost to assess an internal wall?",
        answer:
          "Typically £1,500–£3,000 for the visit, the calculation and the drawing building control needs, whatever the size of the opening. Get this done before you commit to a kitchen or living-room design built around the wall coming out.",
      },
      {
        question: "Do I need Listed Building Consent to remove an internal wall in a listed Cranleigh cottage?",
        answer:
          "Almost always, yes. Listing protects a building's interior and historic layout as well as its exterior, so removing or significantly altering an internal wall, partition, fireplace or staircase in a listed building needs Listed Building Consent, in addition to Building Regulations approval. There's no planning fee for the application itself.",
      },
      {
        question: "What's the difference between a Building Notice and Full Plans for removing a wall?",
        answer:
          "A Building Notice, through Waverley, lets work start within a couple of days, but the calculation is checked on site rather than in advance. Full Plans checks the calculation before you start, which matters more on an older or timber-framed cottage, where an unusual structural detail is harder to put right once it's built.",
      },
      {
        question: "Does the Party Wall Act apply to an internal wall in my own cottage?",
        answer:
          "Only if the wall or the floor above it is a party structure — most often because the cottage was split into two homes at some point. A wall entirely within your own half of the building, with no connection to next door, doesn't trigger the Party Wall etc. Act 1996.",
      },
    ],
    art: BLOG_ART["removing-internal-wall-cranleigh-cottage"],
  },
  {
    slug: "removing-chimney-capping-flue-cranleigh",
    title: "Removing a chimney or capping a flue in a Cranleigh house: what building control and conservation ask for",
    category: "Building control",
    date: "2026-11-23",
    seoTitle: "Removing A Chimney In Cranleigh: What The Rules Require",
    metaDescription:
      "Removing a chimney breast is notifiable building work, and conservation area or listed rules can affect the stack above it. What it costs, and what to check first.",
    excerpt:
      "Pulling down a chimney breast looks like a weekend job with a sledgehammer. It's actually structural work on a load-bearing part of the house, and in an older Cranleigh building there's often a planning question and a bat question stacked on top.",
    imageAlt:
      "Illustration comparing two house cutaways side by side: the left house has its chimney breast removed with a steel beam fitted above the stack, marked supported with a green tick, and the right house has the breast removed with only corbelled brickwork, marked unsupported with a crack and a red cross, with a small bat silhouette near the roof voids marked check for bats first.",
    related: [
      "cranleigh-conservation-area-consent",
      "bat-surveys-timing-cranleigh",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Removing a chimney breast is **always notifiable work under the Building Regulations**, because the breast and the masonry above it are part of the house's structure — regardless of whether the room is \"just\" being opened up for a bigger sofa.",
          "A chimney stack above the roofline can usually come down **without planning permission** on an ordinary unlisted house outside a conservation area. Inside the **Cranleigh Conservation Area**, or on a listed building, that changes — check with **Waverley** first, not after.",
          "Older Cranleigh roof voids and disused flues are a plausible bat roosting spot. A **preliminary roost assessment can be booked at any time of year**; the follow-up emergence survey, if one turns out to be needed, can only run **May to September**.",
          "If the chimney breast sits on a shared wall with next door — the case in most of Cranleigh's Victorian terraces and semis — the **Party Wall etc. Act 1996** applies before work starts, not once the dust has settled.",
          "Capping an unused flue rather than removing the whole chimney is the smaller job, but it still needs air to move through it — **sealing a flue solid is a well-known cause of trapped damp** in the breast.",
        ],
      },
      {
        type: "p",
        text: "Every year or so we get called to a knocked-through lounge where the fireplace has gone, the chimney breast has been chased out at ground floor, and a crack has opened in the ceiling running the length of the room. Nobody set out to cause that. They hired someone to take the breast out, nobody told building control, and a year on, the chimney stack two floors up — still there, resting on nothing much — has started to move.",
      },
      {
        type: "p",
        text: "It is one of the more deceptive jobs in a house. Pulling down a chimney breast looks like demolition: a sledgehammer, a skip, a weekend. What it actually is, in regulatory terms, is structural alteration to a load-bearing part of the building, and in an older Cranleigh cottage or Victorian semi it usually comes with a second and third question stacked on top of the first — is there a bat roost up there, and does the stack above the roofline need permission to come down at all.",
      },
      {
        type: "p",
        text: "None of that is a reason to leave a dead chimney as it is — it is a reason to put the steps in the right order: survey, then structure, then consent, then the sledgehammer. The phone calls we get tend to run the other way round.",
      },
      { type: "h2", text: "Do I need planning permission to remove a chimney in Cranleigh?" },
      {
        type: "p",
        text: "It depends what is coming down, and off what kind of building. On an ordinary unlisted house outside the conservation area, removing a chimney stack above roof level is generally not \"development\" needing planning permission — demolishing part of a building, rather than the whole of it, usually sits outside the planning system. Planning Portal's own guidance says this changes inside a conservation area, where a council may treat altering or removing a chimney as affecting the building's appearance, and advises checking with the local planning authority first.",
      },
      {
        type: "p",
        text: "Waverley is one of the councils worth asking first. The Cranleigh Conservation Area, covered in our guide to [what needs consent inside the conservation area](/blog/cranleigh-conservation-area-consent), already restricts some flues and satellite dishes on elevations facing a highway; a chimney stack on a street-facing roof slope is exactly the kind of feature a conservation officer may want kept, even where the letter of the rules does not demand a full application.",
      },
      {
        type: "p",
        text: "If the house is listed — and the parish has **81** of them under the Cranleigh Neighbourhood Plan — the position is simpler and stricter: removing, altering or capping a chimney on a listed building needs **listed building consent**, separate from both planning permission and Building Regulations approval, because the chimney is routinely part of what makes the building special.",
      },
      { type: "h2", text: "Does removing a chimney breast need building regulations approval?" },
      {
        type: "p",
        text: "Yes, always — and this is the part people most often get wrong, because it does not feel like \"building work\" in the way a new wall does. A chimney breast is part of the structure, and several councils' own building control guidance states plainly that approval always applies to removing a chimney breast, because it is part of the building's structure, not a fixture inside it.",
      },
      {
        type: "p",
        text: "The reason is what sits above it. A chimney breast usually carries the stack running up through every floor above, and sometimes the roof too. Remove it without putting something else there to carry that weight — a steel beam built in at ceiling level, or gallows brackets suspending the stack from the floor structure above — and the stack has nothing left to stand on but the brickwork of the chimney itself, corbelled out over thin air. Council guidance is explicit that **corbelling alone is not adequate support**. Get it wrong and the first sign is usually a cracked ceiling, not a sudden collapse — which is often how it goes unnoticed until a structural survey ahead of a sale finds it.",
      },
      {
        type: "p",
        text: "Beyond structure, a proper check also covers fire safety, sound insulation, damp-proofing where the breast used to keep an outer wall dry, ventilation to any room that has lost its flue, and — in a terrace or semi — whether your neighbour's own chimney still relies on the same stack.",
      },
      { type: "h2", text: "What does it actually cost, and how long does it take?" },
      {
        type: "p",
        text: "Cost depends mainly on how many floors are involved and whether the breast carries real weight:",
      },
      {
        type: "table",
        caption: "Trade-cost ranges; always get a written, site-specific quote, since access and the number of floors involved both move the price a lot.",
        head: ["Job", "Typical cost", "Typical time on site"],
        rows: [
          ["Non-load-bearing or \"false\" chimney breast", "£500 – £1,300", "1 – 2 days"],
          ["Load-bearing ground or first-floor breast, with steel beam and support fitted above", "£1,500 – £3,000 per floor", "3 – 5 days, plus making good"],
          ["Stack removed down to roof level only, breast left in place", "£900 – £2,300", "1 – 2 days, plus scaffolding"],
          ["Full removal — stack and every breast beneath it, roof reinstated", "from about £4,500", "1 – 2 weeks"],
        ],
      },
      {
        type: "quote",
        text: "People ring us about the sledgehammer part and never ask about the steel. The steel is the job. Any builder who will take a chimney breast out without talking you through what is holding the stack up afterwards is the one to walk away from.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Could there be bats living in my chimney before you touch it?" },
      {
        type: "p",
        text: "An open, undisturbed flue behind a capped or disused pot is a plausible roost in an older Cranleigh roof void — see our wider guide to [bat survey timing](/blog/bat-surveys-timing-cranleigh) for what else can trigger one. A chimney is not the most common roost feature — soffits, fascias and hanging tile are more usual — but an ecologist carrying out a preliminary roost assessment still checks a disused flue, and droppings or staining near the base of the breast or in the grate are the usual evidence.",
      },
      {
        type: "ul",
        items: [
          "Dark staining or small, crumbly droppings on the hearth or in the grate",
          "A musty smell from a long-disused flue",
          "Scratching or squeaking at dusk from an otherwise quiet chimney",
          "A roof void that is open and rarely visited — the single biggest risk factor of the lot",
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A preliminary roost assessment can be booked **at any time of year**, including the middle of winter, and usually rules the question in or out within a day. Skip it and find evidence mid-job instead, and the follow-up emergence survey can only run **May to September** — miss that window on a Cranleigh roof and the honest answer, as on any bat-affected building, is **next May**, not next month.",
      },
      { type: "h2", text: "What does capping a flue instead of removing it involve?" },
      {
        type: "p",
        text: "If the chimney is not in the way of a room layout and the only goal is to stop rain or draughts coming down it, capping the flue rather than removing the breast and stack is the smaller, cheaper job — but capping does not mean sealing.",
      },
      {
        type: "p",
        text: "A flue sealed completely, with no air moving through it, is a well-understood cause of damp: moisture generated inside the house has nowhere to go, condenses inside the masonry, and the breast can stay permanently damp with nothing leaking in from outside. The fix across building guidance is a **ventilated terminal** — a perforated or mushroom-shaped cowl that keeps rain and birds out while still letting air move through — rather than a solid cap with no vent. See [why damp has three different causes](/blog/damp-rising-penetrating-condensation) for why trapped moisture, not a leak, is so often the real culprit in an older house.",
      },
      {
        type: "p",
        text: "Where the flue previously served a working fire or boiler, reusing or relining it counts as building work in its own right — worth checking with building control before assuming a cowl is all that is needed.",
      },
      { type: "h2", text: "What does a shared chimney mean under the Party Wall Act?" },
      {
        type: "p",
        text: "Cranleigh's Victorian terraces and semis — the housing stock covered in [our guide to extending a 1930s semi](/blog/extending-1930s-semi-cranleigh) and the older cottages beyond them — very often share a chimney breast and stack with next door, built straddling the boundary rather than sitting on one side of it. Where that is the case, the breast is a party structure and the **Party Wall etc. Act 1996** applies before work starts, the same as [any other party wall notice](/blog/party-wall-notice-timing).",
      },
      {
        type: "p",
        text: "It also carries a trap specific to chimneys. Where a neighbour has already removed their breast and is relying on gallows brackets to hold the remaining stack up on their side, council guidance is explicit that a second set of gallows brackets **cannot** then go into the same party wall to support your side — it was never designed to carry both. That is exactly what a party wall surveyor should be checking before either side starts work.",
      },
      {
        type: "p",
        text: "None of this is a reason to live with a dead chimney, or a crack nobody will own up to. Get the roost check and the structural engineer's sign-off — typically **£1,500 to £3,000**, the same bracket as most domestic structural work — sorted before the sledgehammer comes out, keep the completion certificate once building control has signed it off (see [what that certificate is actually for](/blog/building-control-completion-certificate)), and a job that could turn into a six-month headache stays a straightforward week or two. It is exactly the sequencing any of the [builders in Cranleigh](/areas/cranleigh) worth using will insist on before they pick up a hammer.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to remove a chimney stack in Cranleigh?",
        answer:
          "Usually not, if the house is unlisted and outside the Cranleigh Conservation Area — demolishing part of a building, rather than all of it, generally sits outside the planning system. Inside the conservation area, or on a listed building, check with Waverley first: some councils treat chimney removal as needing permission there, and a listed building will need listed building consent regardless.",
      },
      {
        question: "Does removing a chimney breast always need building control approval?",
        answer:
          "Yes. Several councils' own guidance states that building regulations approval always applies to chimney breast removal, because the breast is part of the building's structure. You will need either a building notice or full plans application, and an inspection before it is covered up.",
      },
      {
        question: "What holds the chimney stack up once the breast below it is removed?",
        answer:
          "Usually a steel beam built into the wall at the level the breast used to occupy, or gallows brackets suspending the remaining stack from the floor structure above. Corbelling the brickwork out over the gap, on its own, is not adequate support — council guidance says so explicitly.",
      },
      {
        question: "Could there be bats in my chimney?",
        answer:
          "It is possible, especially in an older Cranleigh building with a disused or open flue — droppings, staining or a musty smell are the usual signs. A preliminary roost assessment can be done at any time of year; if evidence turns up, the follow-up emergence survey can only run May to September.",
      },
      {
        question: "Is it cheaper to just cap the flue instead of removing the chimney?",
        answer:
          "Usually, if the room layout does not need the breast gone. But the cap needs to let air through — a fully sealed flue is a recognised cause of trapped damp in the chimney breast, so a ventilated cowl is the standard fix rather than a solid cap.",
      },
      {
        question: "Do I need to tell my neighbour before removing a shared chimney breast?",
        answer:
          "If the chimney straddles the boundary with next door, as it does in most Cranleigh terraces and semis, yes — it is a party structure under the Party Wall etc. Act 1996, and a notice is needed before work starts, the same as for any other party wall.",
      },
    ],
    art: BLOG_ART["removing-chimney-capping-flue-cranleigh"],
  },
  {
    slug: "japanese-knotweed-mortgage-rics-survey",
    title: "Japanese knotweed and your mortgage: what a RICS survey actually checks",
    category: "Planning & surveys",
    date: "2026-11-20",
    seoTitle: "Japanese Knotweed And Your Mortgage: The 2022 Rules",
    metaDescription:
      "Found Japanese knotweed before a sale or a project? How RICS's 2022 risk categories A to D work, what a lender needs, and what treatment or removal costs.",
    excerpt:
      "RICS dropped its old \"seven-metre rule\" for Japanese knotweed in 2022 for a four-category risk assessment — and category matters more to a lender now than distance ever did. Here's what a survey actually checks, and what sorting it out costs.",
    imageAlt:
      "Illustration of a garden cutaway showing a Japanese knotweed clump with heart-shaped leaves and red-flecked stems, its rhizome roots creeping underground toward a house's foundation, beside a crossed-out tape measure marked 7m rule, with a legend of four coloured risk category badges A to D below and the usual dark caption band.",
    related: [
      "asbestos-survey-pre-2000-house",
      "structural-calculations-building-control",
      "extension-value-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "RICS scrapped its old **\"seven-metre rule\"** for Japanese knotweed in **March 2022**. Surveyors now sort an infestation into one of four management categories, **A to D**, based on how much it's actually affecting the property and neighbouring land — not simply how far away it's growing.",
          "Having Japanese knotweed on your own land has never been illegal. What the **Wildlife and Countryside Act 1981** actually bans is causing it to spread — into the wild, onto a neighbour's garden, a verge or a watercourse.",
          "Category is what a lender cares about now, not distance. **Category A or B** usually means a professional treatment plan and an insurance-backed guarantee before a mortgage offer is confirmed; **Category C or D** rarely holds a loan up at all.",
          "Dug-up knotweed and any soil it has grown through counts as **controlled waste** under the Environmental Protection Act 1990 — it cannot simply go in a skip or get buried in next door's garden, and moving it off site has its own paperwork.",
          "The seller's **TA6 property information form** asks the knotweed question directly. Answering \"no\" without being certain is a misrepresentation risk that can resurface years after completion, not just a lower offer today.",
        ],
      },
      {
        type: "p",
        text: "The call comes at the worst possible moment, almost every time. A buyer's survey has come back with knotweed flagged in a corner of the garden, or a builder clearing a plot before a new extension has turned up the unmistakable red-flecked stems and heart-shaped leaves along a fence line, and the first thing anyone finds online is a now out-of-date \"seven-metre rule\" that was dropped years ago. Panic sets in, and panic is expensive — a rushed, badly specified removal job costs considerably more than a calm, correctly sequenced one.",
      },
      {
        type: "p",
        text: "The second thing most people find out, usually from a lender rather than a surveyor, is that \"how far away is it\" stopped being the question some time ago. Since 2022, a RICS-qualified surveyor doing a Home Survey assesses the plant against a four-category scale, and it's the category — not the tape measure — that decides whether a mortgage offer sails through or stalls.",
      },
      {
        type: "p",
        text: "None of it has to be a crisis, and treating it like one is usually the expensive mistake. Japanese knotweed is one of the most studied, best-understood garden problems in the country — what actually matters is getting the category right, choosing the correct treatment route for your timescale, and handling the waste properly, in that order.",
      },
      { type: "h2", text: "Is it illegal to have Japanese knotweed in my garden?" },
      {
        type: "p",
        text: "No — and this is the single most common misunderstanding about the plant. Simply having Japanese knotweed growing on your own property has never been a criminal offence in England and Wales. What **section 14 of the Wildlife and Countryside Act 1981** actually prohibits is \"planting or otherwise causing [it] to grow in the wild\" — in other words, letting it spread beyond your boundary, onto a neighbour's land, a public verge, a riverbank or any other ground you don't control. Local authorities and the police both have powers to enforce against that, and a council can also serve a **community protection notice**, under the Anti-social Behaviour, Crime and Policing Act 2014, on a landowner who lets an infestation encroach onto a neighbour's property and does nothing about it.",
      },
      { type: "h2", text: "What actually changed in RICS's knotweed guidance in 2022?" },
      {
        type: "p",
        text: "For a decade, the industry worked from a 2012 RICS information paper built around a single rule of thumb: if the nearest knotweed stand was within seven metres of a building, it was treated as a material risk, almost regardless of anything else. A parliamentary inquiry into the plant concluded that approach was overly cautious and not well supported by the evidence on how far its underground stems, called rhizomes, actually spread, or the real damage it does to a typical building. RICS responded with a new guidance note, which took effect in **March 2022**, dropping the blanket distance rule in favour of a four-category risk assessment that looks at where the plant actually is, how it's growing, and what it's realistically affecting.",
      },
      { type: "h2", text: "What are the RICS A to D categories, and which one stops a mortgage?" },
      {
        type: "p",
        text: "A RICS-qualified surveyor doing a Home Survey now records Japanese knotweed against four management categories rather than a single distance measurement:",
      },
      {
        type: "table",
        caption: "RICS's 2022 knotweed management categories; a lender's own policy on each one can still vary.",
        head: ["Category", "What it means", "Typical lender response"],
        rows: [
          ["A", "Causing, or has already caused, actual damage to a permanent structure, a drive or a boundary wall", "Usually declined until treated, or lent against only with a full remediation plan"],
          ["B", "Growing within 7m of a habitable space or garage, but not yet causing damage", "Normally needs a management plan and an insurance-backed guarantee before completion"],
          ["C", "Present on the property but more than 7m from any building, or already under a monitored treatment plan", "Often proceeds with a lower-cost management plan; sometimes no guarantee required"],
          ["D", "No live plant seen, but evidence it has been present nearby in the past three growing seasons", "Usually no lending impact beyond disclosure"],
        ],
      },
      {
        type: "p",
        text: "Most lenders have aligned their own policy to something close to this scale, but each one sets its own rules on top of it, and some still lean on older criteria — so a mortgage broker who knows the specific lender's current position is worth involving as soon as a survey flags it, rather than assuming the RICS category settles the question on its own.",
      },
      { type: "h2", text: "How is knotweed material allowed to be disposed of?" },
      {
        type: "p",
        text: "Once Japanese knotweed is cut, dug up or mixed into soil, it stops being a weed problem and becomes a waste problem. Any plant material, and any soil it has grown through, is classified as **controlled waste** under the Environmental Protection Act 1990 and the regulations made under it. That means it cannot go into an ordinary skip or household bin, cannot be buried on someone else's land, and moving it off site at all requires a registered waste carrier and a transfer note recording where it went — in roughly the same way builders have to account for other hazardous material once it's identified, covered in [our guide to asbestos surveys](/blog/asbestos-survey-pre-2000-house). Burying it on your own land, deep enough and under a root barrier membrane, is permitted in limited circumstances, but it has to follow published Environment Agency practice rather than a rule of thumb from whoever's doing the digging.",
      },
      { type: "h2", text: "What does treatment or removal cost, and how long does it take?" },
      {
        type: "p",
        text: "There are two realistic routes, and the right one depends on your timescale and whether you need a guarantee a lender will actually accept:",
      },
      {
        type: "table",
        caption: "Typical UK trade-cost ranges; get a site visit and a written treatment plan before assuming either figure.",
        head: ["Route", "Typical cost", "Typical timescale"],
        rows: [
          ["Herbicide treatment programme, with insurance-backed guarantee", "roughly £1,000 – £3,000 for a domestic infestation", "2 – 3 growing seasons of repeat treatment, plus the guarantee term"],
          ["Full excavation and removal to licensed landfill", "roughly £4,000 – £20,000+, depending on area and access", "Days to a couple of weeks on site, once the waste route is arranged"],
          ["Routine monitoring under an existing treatment plan", "often included in the original programme price", "Annual site visits over the guarantee term"],
        ],
      },
      {
        type: "p",
        text: "Herbicide treatment is the slower, cheaper route — usually glyphosate-based, applied by a specialist over two or three growing seasons — and it's what most insurance-backed guarantees are actually built around, because a lender wants evidence the plant has been monitored and controlled over more than one season, not just sprayed once. Excavation is faster and suits a building project with a fixed start date, since the ground can be cleared and a guarantee issued once the material is off site, but it costs more and still needs the waste rules above followed to the letter — a contractor who just digs it out and takes it away without a transfer note is creating a second problem, not solving the first one.",
      },
      {
        type: "quote",
        text: "The question we get isn't usually \"is it dangerous\" — it's \"will it stop my mortgage going through\". If we're clearing a plot before building and knotweed turns up, the slow route and the fast route both work. What doesn't work is guessing which one you need and finding out from the lender's surveyor instead of your own.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A properly specified treatment programme with a Property Care Association-accredited contractor and an insurance-backed guarantee typically costs **£1,000 – £3,000**. Get the category wrong, or skip the guarantee a lender actually wants, and the realistic alternative is a stalled mortgage offer, a buyer walking away, or a full **£4,000 – £20,000+** excavation bill once it's been left to spread for another season.",
      },
      { type: "h2", text: "Do I have to declare knotweed when I sell my house?" },
      {
        type: "p",
        text: "Yes, in practice. The Law Society's **TA6 property information form**, completed by the seller as part of the standard conveyancing pack, asks directly whether the property is, or has been, affected by Japanese knotweed, with an option to answer \"not known\" rather than guess. Answering \"no\" is a high bar — you need to be genuinely confident it's true, not simply unaware of a problem you haven't looked for — because a wrong answer can expose a seller to a misrepresentation claim from the buyer long after completion, once the plant resurfaces under their ownership instead.",
      },
      {
        type: "p",
        text: "The safer position, if there's any doubt at all, is \"not known\" rather than a confident \"no\" that later turns out to be wrong — or better still, getting it checked and recorded properly before the house goes on the market, so the question doesn't come up for the first time when a buyer's solicitor raises it.",
      },
      { type: "h2", text: "What should I do if a survey flags knotweed before I build or buy?" },
      {
        type: "ol",
        items: [
          "Get the category confirmed properly — a RICS-qualified surveyor or a specialist knotweed surveyor, not a guess based on how far away it looks.",
          "Get a written treatment plan and, if a mortgage is involved, check what guarantee term and provider your specific lender will actually accept before signing up to one.",
          "If you're building rather than buying, get the treatment plan priced alongside the rest of the job — much like agreeing [structural calculations with building control](/blog/structural-calculations-building-control) early, it's far cheaper to plan around knotweed from the start than to discover it mid-groundworks.",
          "Keep every certificate — the treatment plan, the insurance-backed guarantee, any waste transfer notes — with the rest of your building paperwork. A future buyer's solicitor will ask for exactly these documents.",
          "Don't panic-spray or dig it up yourself before getting advice — a botched DIY attempt can spread rhizome fragments further than leaving it alone, and makes the eventual professional job harder.",
        ],
      },
      {
        type: "p",
        text: "None of this is a reason to walk away from a plot, a renovation or a house purchase — knotweed is one of the best-understood problems in the business, and a correctly specified treatment plan nearly always costs less than the panic the plant tends to provoke. It's exactly the kind of question worth raising early with [builders in Cranleigh](/areas/cranleigh), alongside the structural and planning side of a project, so the treatment programme and the building work get planned together rather than racing each other for time.",
      },
    ],
    faqs: [
      {
        question: "Is Japanese knotweed illegal to have in my garden?",
        answer:
          "No. Having it on your own land has never been a criminal offence. What's illegal, under section 14 of the Wildlife and Countryside Act 1981, is causing it to spread into the wild — onto a neighbour's land, a verge or a watercourse, for example. A council can also serve a community protection notice on a landowner who lets it encroach and does nothing about it.",
      },
      {
        question: "What are the RICS knotweed risk categories A to D?",
        answer:
          "Introduced in March 2022 to replace the old seven-metre rule, they run from Category A (actual damage to a structure, drive or wall) through B (within 7m of a habitable space, no damage yet) and C (present but further away, or already under a managed treatment plan) to D (no live plant seen, but evidence it was nearby in the past three growing seasons). Category and condition matter more to most lenders now than simple distance.",
      },
      {
        question: "Will Japanese knotweed stop me getting a mortgage?",
        answer:
          "It can, but it depends heavily on the category and on your specific lender's own policy. Category A or B infestations usually need a professional treatment plan and an insurance-backed guarantee in place before a lender will confirm an offer. Category C or D rarely holds lending up at all. A mortgage broker who knows the lender's current criteria is worth involving as soon as a survey flags it.",
      },
      {
        question: "How much does Japanese knotweed treatment cost?",
        answer:
          "A herbicide treatment programme with an insurance-backed guarantee typically costs in the region of £1,000 to £3,000 and runs over two to three growing seasons. Full excavation and removal to licensed landfill is quicker but costs more — typically £4,000 to £20,000 or more depending on the area affected and site access. Get a site visit and a written quote before assuming either figure applies to your garden.",
      },
      {
        question: "Do I have to tell a buyer about Japanese knotweed when I sell my house?",
        answer:
          "In practice, yes. The TA6 property information form asks directly whether the property is or has been affected, and answering \"no\" without being genuinely certain is a misrepresentation risk that can resurface after completion. If there's any doubt, \"not known\" is the honest answer — or get it checked and treated before marketing the house, so the question doesn't come up for the first time with a buyer's solicitor.",
      },
      {
        question: "Can I dig up and remove Japanese knotweed myself?",
        answer:
          "You can, but it rarely goes well without professional advice first. Any material you dig up, and any soil it's grown through, counts as controlled waste under the Environmental Protection Act 1990 — it can't go in a normal skip or bin, and moving it off site needs a registered waste carrier and a transfer note. A botched DIY dig can also spread rhizome fragments further than leaving the plant alone, which is why most insurance-backed guarantees require a specialist contractor rather than homeowner work.",
      },
    ],
    art: BLOG_ART["japanese-knotweed-mortgage-rics-survey"],
  },
  {
    slug: "septic-tanks-private-drainage-cranleigh",
    title: "Septic tanks and private drainage for Cranleigh homes off the mains network: what replacing one costs",
    category: "Planning & surveys",
    date: "2026-11-18",
    seoTitle: "Septic Tanks In Cranleigh: Replacement Rules And Costs",
    metaDescription:
      "Replacing a septic tank or treatment plant in Cranleigh? What the general binding rules require, why Weald clay complicates a drainage field, and what it costs.",
    excerpt:
      "A meaningful share of Cranleigh's housing stock sits on a septic tank or private treatment plant rather than the public sewer, and a tank still draining straight to a ditch has been non-compliant since 2020. Here's what replacing one actually costs, and why the parish's clay makes the drainage field the part to get right.",
    imageAlt:
      "Illustration of a garden cutaway on Cranleigh's clay soil, split in two: the left side shows an old septic tank discharging through a pipe straight into a ditch marked with a red warning badge for non-compliant, the right side shows a modern sewage treatment plant discharging clean water into a properly sized drainage field under the lawn, marked with a green tick, with a house gable and sky above and the usual dark caption band below.",
    related: [
      "building-on-weald-clay-cranleigh-footings",
      "basements-cellars-cranleigh-weald-clay",
      "cranleigh-settlement-boundary",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A meaningful share of homes in Cranleigh parish — especially beyond the **settlement boundary**, out toward Rowly and the surrounding lanes — were never connected to the public sewer and rely on a septic tank or a private sewage treatment plant instead.",
          "Since **1 January 2020**, a septic tank discharging straight to a ditch or stream has been **non-compliant** with the Environment Agency's general binding rules. If that's still happening on your property, it needed sorting years ago, not at the next house sale.",
          "Cranleigh sits on the **Weald clay** of the Low Weald, and clay's poor percolation is the single biggest reason a replacement drainage field fails its test — get the ground surveyed before you order a tank, not after.",
          "There is no blanket permitted development right for replacing a septic tank, unlike a driveway or an EV charger. Most like-for-like swaps proceed without a planning fuss, but it is always worth a quick check with **Waverley Borough Council** first.",
          "Building control sign-off under **Approved Document H** is needed regardless of the planning position — expect a Building Notice, a site inspection while the tank or plant is still in the ground and uncovered, and a completion certificate at the end.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes in one of two ways. Either the garden has started smelling of sewage after a wet week, or a buyer's solicitor has come back with a question about the septic tank nobody in the house has thought about since it was fitted. Either way, the homeowner on the phone is finding out for the first time that the rules around private drainage changed years ago, and that whatever is in the ground at the bottom of the garden might already be breaking them.",
      },
      {
        type: "p",
        text: "That's not a scare story — most systems we're asked to look at are perfectly fine. But a good number of Cranleigh's older septic tanks were installed long before anyone wrote down a rule for where the outflow was allowed to go, and the pipe nobody has looked at in twenty years sometimes turns out to run straight into the ditch at the bottom of the garden rather than into a drainage field in the ground.",
      },
      {
        type: "p",
        text: "None of this needs to be a crisis. A septic tank or treatment plant is a straightforward, well-understood piece of a house's drainage, and replacing one is a known job with a known cost once the ground has actually been surveyed. The expensive version is the one where a system gets ordered, installed, and then fails its own compliance test once it's already in the ground.",
      },
      { type: "h2", text: "Why doesn't my Cranleigh home have mains drainage?" },
      {
        type: "p",
        text: "Cranleigh's village centre sits on the public foul sewer network, but a large share of the parish does not — the land beyond the **settlement boundary** is where the built-up area gives way to farms, smallholdings and houses down lanes a sewer was never run to, because extending the public network out to a handful of properties was never going to be cost-effective for the water company. Rowly, in the same parish, is one example of an area sitting outside the built-up area in exactly this way.",
      },
      {
        type: "p",
        text: "Those properties fall back on one of three private systems, in the order Building Regulations **Approved Document H** sets out as its own hierarchy: a connection to the public sewer where one can be reached (always the preferred option, and worth re-checking even on an older property, since networks do get extended); failing that, a septic tank or a package sewage treatment plant, which both treat wastewater on site and discharge it to the ground or, for a properly treated plant, in limited cases to a watercourse; and, as the option of last resort, a cesspool — a sealed tank with no outflow at all, which has to be emptied by tanker on a regular and fairly expensive basis. Most Cranleigh properties off mains use the middle option, which is also the one this post is about.",
      },
      { type: "h2", text: "Is my septic tank actually compliant? The general binding rules explained" },
      {
        type: "p",
        text: "A septic tank or small sewage treatment plant can operate without an **environmental permit** from the Environment Agency, provided it meets the **general binding rules** set out under the Environmental Permitting Regulations 2016 — the current statutory version has applied since 2 October 2023. The rules exist precisely so that an ordinary household system doesn't need a permit application, but they come with real conditions attached, and it's the homeowner — the \"operator\", in the rules' own language — who is responsible for checking their own system meets them, not the Environment Agency.",
      },
      {
        type: "p",
        text: "The two conditions that matter most for an existing Cranleigh property: a discharge to the ground, via a proper drainage field, is limited to **2 cubic metres a day** — comfortably enough for an ordinary household, but worth checking on a larger house or an annexe sharing the same system; and a septic tank must **not** discharge raw, untreated effluent straight to a watercourse at all. If your system was draining to a ditch or stream, it should have been replaced with a small sewage treatment plant, or had a drainage field added, by **1 January 2020** — or at the point of sale if that came sooner. That date has now passed, so a system still doing this is not borderline or due for an upgrade soon; it is already non-compliant, and the fix needed years ago.",
      },
      {
        type: "p",
        text: "A properly treated discharge to surface water from a small sewage treatment plant (not a septic tank) is permitted under the same general binding rules up to **5 cubic metres a day**, and anything above either threshold needs a formal environmental permit application rather than relying on the exemption — gov.uk currently lists £141.43 as the fee for one specific permit tier, though it's worth confirming the current figure and the right category directly before assuming it applies to your situation.",
      },
      { type: "h2", text: "Why Cranleigh's clay makes this harder than it looks" },
      {
        type: "p",
        text: "A septic tank only works if the drainage field it feeds can actually absorb what comes out of it, and that depends entirely on the ground. Cranleigh sits on the **Weald clay** of the Low Weald — the same stiff, fissured, shrink–swell clay that [sets local foundation depths](/blog/building-on-weald-clay-cranleigh-footings) and complicates [digging a basement](/blog/basements-cellars-cranleigh-weald-clay) — and clay is exactly the ground type that most often fails the **percolation test** a drainage field has to pass before it's installed.",
      },
      {
        type: "p",
        text: "That test is set out in **BS 6297:2007**, the British Standard code of practice for the design and installation of drainage fields — a code of practice, not a regulation in its own right, but one building control will expect to see followed as a matter of course. On genuinely heavy clay, a standard-sized field can simply fail the test, which is why a site survey before ordering equipment matters more here than in sandier parts of Surrey. The usual fixes are a larger, specially designed field, a raised mound system that gives the effluent more clean soil to pass through, or — often the simpler and more reliable route on clay — a package sewage treatment plant, which does most of the treatment mechanically before the water ever reaches the ground, rather than relying on the soil to finish the job.",
      },
      { type: "h2", text: "Do I need planning permission to replace a septic tank in Cranleigh?" },
      {
        type: "p",
        text: "Unlike a driveway dropped kerb or an EV charger, there is no single, nationwide permitted development class written specifically for septic tank or treatment plant work, so the honest answer is \"usually not, but check\". A straightforward like-for-like replacement, in the same position, serving the same house, is routinely carried out without a planning application being raised — but a first-time package treatment plant replacing a basic tank, a system resited closer to a boundary or a neighbour's garden, work within the **Cranleigh Conservation Area** or a listed building's curtilage, or groundworks near a protected tree's root zone are all situations where it is genuinely worth a call to Waverley before the digger arrives, rather than after.",
      },
      {
        type: "p",
        text: "What is not optional, whatever the planning answer turns out to be, is **Building Regulations** sign-off under **Approved Document H**, Section H2. That means a Building Notice (or Full Plans application) to Waverley's building control team, a site inspection while the excavation and the new tank or plant are open to view — the one stage that can't be checked once it's backfilled — and a completion certificate once the connections and backfilling are done.",
      },
      { type: "h2", text: "What does replacing a septic tank or fitting a treatment plant cost in Cranleigh?" },
      {
        type: "p",
        text: "As a guide only — every quote should follow a proper site visit and, where the ground is in doubt, a percolation test, rather than a figure taken off a chart:",
      },
      {
        type: "table",
        caption: "Indicative UK trade-cost ranges; always get a site-specific quote once the ground has been surveyed.",
        head: ["Item", "Typical cost"],
        rows: [
          ["Like-for-like septic tank replacement, existing drainage field reused", "£3,000 – £8,000"],
          ["New package sewage treatment plant, fully installed (small domestic, up to around six people)", "£6,000 – £12,000"],
          ["Routine desludging, septic tank (typically annual)", "£150 – £300 per visit"],
          ["Routine emptying and service, treatment plant (typically annual)", "£200 – £350 per visit"],
        ],
      },
      { type: "h2", text: "How long does it take, start to finish?" },
      {
        type: "table",
        caption: "A straightforward replacement on a reasonable site; a failed percolation test or a planning query adds weeks, not days.",
        head: ["Stage", "Typical time"],
        rows: [
          ["Site visit, percolation test and design", "1 – 2 weeks to arrange and complete"],
          ["Building Notice to Waverley's building control", "At least 2 working days' notice before work starts"],
          ["Ordering the tank or treatment plant", "2 – 4 weeks, depending on the model"],
          ["Excavation, installation and backfill", "2 – 5 days on site"],
          ["Final building control inspection and completion certificate", "A further visit once connections and backfilling are complete"],
        ],
      },
      {
        type: "quote",
        text: "The job that goes wrong is always the one where the tank gets ordered before anyone's tested the ground. On Cranleigh's clay, a drainage field sized for sandy soil somewhere else can simply fail, and then you're digging it all back out. A proper percolation test costs a few hundred pounds and tells you exactly what you're dealing with before a single bag of aggregate turns up.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A percolation test and a proper site assessment, done before a tank or treatment plant is ordered rather than after, typically costs a few hundred pounds. Skip it on Cranleigh's clay and the risk is a drainage field that fails its own compliance test once it's already in the ground — meaning some or all of a **£3,000 – £8,000** groundworks job has to be dug up and redone, on top of the cost already spent.",
      },
      { type: "h2", text: "Will a non-compliant septic tank stop me selling my house in Cranleigh?" },
      {
        type: "p",
        text: "It can certainly slow it down. The seller's Property Information Form specifically asks about any non-mains drainage system, including when it was installed and last serviced, and a buyer's solicitor who spots a system discharging to a ditch, or who can't get a straight answer about where the outflow goes, will usually ask for it to be fixed or for the price to reflect the cost of doing so. Since the 2020 deadline for surface-water discharges has already passed, that conversation is no longer a formality — it's a live compliance question a careful solicitor is trained to raise.",
      },
      {
        type: "p",
        text: "The straightforward way to avoid that conversation happening at the worst possible moment — mid-sale, with a buyer's survey already booked — is to have the system checked well before the house goes on the market, while there's time to fix it calmly rather than under pressure. It's exactly the kind of question worth raising early with [builders in Cranleigh](/areas/cranleigh) alongside anything else a pre-sale survey turns up, rather than leaving it for a buyer's solicitor to find first.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to replace a septic tank in Cranleigh?",
        answer:
          "Usually not for a straightforward like-for-like replacement in the same position. There is no dedicated permitted development right for septic tanks the way there is for a driveway or an EV charger, so it's worth a quick check with Waverley Borough Council first — especially for a first-time treatment plant, a system moved closer to a boundary, or work in the Cranleigh Conservation Area or a listed building's curtilage. Building Regulations sign-off under Approved Document H is needed either way.",
      },
      {
        question: "What's the difference between a septic tank, a sewage treatment plant and a cesspool?",
        answer:
          "A septic tank settles solids and discharges the liquid to a drainage field in the ground, where the soil finishes the treatment. A package sewage treatment plant does more of that treatment mechanically on site, which generally means it needs a smaller field and can, within strict limits, discharge treated effluent to a watercourse. A cesspool has no outflow at all and simply stores waste until it's emptied by tanker — Building Regulations Approved Document H treats it as the option of last resort.",
      },
      {
        question: "How do I know if my septic tank meets the general binding rules?",
        answer:
          "Check two things: where it discharges to, and how much. A septic tank must discharge to a drainage field in the ground, never straight to a ditch or stream — if yours does, it should have been replaced or upgraded by 1 January 2020. And a discharge to ground is limited to 2 cubic metres a day under the Environment Agency's general binding rules. If you're not sure which applies, a drainage specialist can check the system and the paperwork for you.",
      },
      {
        question: "How much does a new sewage treatment plant cost in Cranleigh?",
        answer:
          "As a guide, a fully installed small domestic package treatment plant typically runs £6,000 – £12,000, against roughly £3,000 – £8,000 for a like-for-like septic tank replacement reusing the existing drainage field. The real cost driver is the ground: a percolation test on Cranleigh's clay sometimes means a larger field, a mound system, or a treatment plant instead of a simple tank, which changes the quote before any digging starts.",
      },
      {
        question: "Will Cranleigh's clay affect my drainage field?",
        answer:
          "It can. Cranleigh sits on the Weald clay of the Low Weald, and clay's poor percolation is one of the most common reasons a drainage field fails the percolation test required under BS 6297:2007 before it's installed. A site-specific test before ordering any equipment tells you whether a standard field will work, or whether you need a larger field, a mound system, or a package treatment plant instead.",
      },
      {
        question: "Can I sell a house in Cranleigh with a non-compliant septic tank?",
        answer:
          "You can, but expect it to come up. The seller's Property Information Form asks about non-mains drainage directly, and a buyer's solicitor who finds a system discharging to a ditch — against the rules since 1 January 2020 — will typically ask for it to be fixed or for the price to reflect the cost. Getting it checked and, if needed, fixed before the house is marketed avoids that conversation happening mid-sale.",
      },
    ],
    art: BLOG_ART["septic-tanks-private-drainage-cranleigh"],
  },
  {
    slug: "ev-chargers-cranleigh-permitted-development",
    title: "EV charger installation at a Cranleigh home: permitted development, and the listed building exception",
    category: "Planning & surveys",
    date: "2026-11-16",
    seoTitle: "EV Charger Planning Permission In Cranleigh: The Rules",
    metaDescription:
      "Do you need planning permission for an EV charger in Cranleigh? The permitted development rules, the listed building exception, and what changed in October 2026.",
    excerpt:
      "Most Cranleigh driveways can take an EV charger with no planning application at all — but a listed building's curtilage, of which the parish has 81, always needs full permission and a separate Listed Building Consent.",
    imageAlt:
      "Illustration contrasting two Cranleigh driveways side by side: an ordinary house with a car plugged into a wall-mounted EV charger marked with a tick for no planning application needed, and a timber-framed listed cottage with a heritage plaque, a charging cable and a warning mark showing planning permission and listed building consent are needed.",
    related: [
      "oil-tank-heat-pump-cranleigh-off-grid",
      "garage-conversions-cranleigh-permitted-development",
      "cranleigh-buildings-of-local-merit",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Fitting an EV charger on an ordinary driveway in Cranleigh is normally **permitted development** — no planning application needed — under Part 2 of the Town and Country Planning (General Permitted Development) (England) Order 2015 (the GPDO).",
          "That right was widened again on **21 October 2026**: a charge point no longer has to sit strictly inside the existing parking bay, and a new route was added for pavement-crossing cable channels run through an approved council scheme.",
          "The exception that hasn't moved: a charger within the **curtilage of a listed building** always needs full planning permission and a separate **Listed Building Consent** — and Cranleigh's parish has **81 listed buildings**, per the Cranleigh Neighbourhood Plan.",
          "The old £350 government grant towards a home chargepoint closed to owner-occupiers with their own driveway back in **2022** — what's left under gov.uk's EV chargepoint grant guidance is mostly for renters, leaseholders and landlords, not most Cranleigh homeowners.",
          "Getting the planning question right before the unit is ordered saves the **£548 householder planning fee** (around £575 from 8 December 2026) and an eight-week-plus wait most Cranleigh driveways never needed to spend in the first place.",
        ],
      },
      {
        type: "p",
        text: "We get two kinds of phone call about EV chargers. One is a homeowner who's been told, by an installer or somewhere online, that they need planning permission for a wall box on their own driveway — and in the overwhelming majority of cases they don't, and a straightforward job has now stalled for weeks over a question that never needed asking. The other is a homeowner halfway through fitting one on a Grade II cottage who hasn't been told anything at all, because the installer assumed a driveway charger is always permitted development and nobody checked whether the house itself changes that.",
      },
      {
        type: "p",
        text: "Both calls are avoidable, and both come down to the same gap: permitted development rights for EV chargers in England are genuinely generous, but they carve out one exception that doesn't move for anybody — and Cranleigh has more houses sitting inside it than most towns its size.",
      },
      {
        type: "p",
        text: "The rules have also just changed again. An amendment that came into force on **21 October 2026** widened what counts as permitted development for a home charger, on top of an earlier change in 2025 — so advice that was correct eighteen months ago may now be more generous than you think, and anything older than that is worth re-checking either way.",
      },
      { type: "h2", text: "Do I need planning permission for an EV charger at a Cranleigh home?" },
      {
        type: "p",
        text: "For the great majority of houses, no. Installing an electrical outlet, or an upright charging unit (an \"upstand\"), to charge a vehicle at a private house is covered by its own permitted development right, under **Part 2, Classes D and E** of the GPDO 2015 — separate from the rules covering an extension or a garden room. Subject to the conditions below, no planning application and no fee is needed.",
      },
      {
        type: "p",
        text: "The right applies to a **dwellinghouse** — a self-contained house, in planning terms — not to a flat. If your Cranleigh home is a flat or a converted maisonette, the same right doesn't automatically carry over, and it's worth checking with Waverley's planning team, or getting written confirmation, before an electrician turns up to fit one.",
      },
      {
        type: "p",
        text: "A height condition has applied to ground-mounted upstand units since the right was first introduced, and until recently the unit also had to sit within the specific part of the garden already used for off-street parking — which, in practice, is where most installers want to put it anyway, next to the car.",
      },
      { type: "h2", text: "What changed on 21 October 2026, and why it matters now" },
      {
        type: "p",
        text: "The Town and Country Planning (General Permitted Development) (England) (Amendment) (No. 2) Order 2026 came into force on **21 October 2026**, on top of an earlier amendment from May 2025. Before this latest change, a charge point under Classes D and E had to sit within the specific part of the garden lawfully used for parking a car off the road. The October amendment widened that, so a charger can now be positioned more generally within a dwellinghouse's curtilage, subject to the same safety and height conditions, rather than being confined strictly to the parking bay itself.",
      },
      {
        type: "p",
        text: "The same order introduced a new permitted development right for a cable channel run under a pavement, connecting a house to a car parked on the road outside — but only where that channel is installed as part of a scheme a local authority has formally approved, not as a DIY cut across a public footway. A **transitional period**, running to 20 October 2027, lets work already under way be judged against whichever version of the rules applies to it. Worth checking the date on any advice you read about this, including this post.",
      },
      { type: "h2", text: "The listed building exception — and Cranleigh has 81 of them" },
      {
        type: "p",
        text: "Neither the 2025 nor the 2026 amendment touched the one exclusion that has applied since Classes D and E were first written: permitted development for an EV charger **does not apply within the curtilage of a listed building**. That isn't a Cranleigh-specific rule, but it is a genuinely local issue here, because Cranleigh's parish has **81 nationally listed buildings** — 80 Grade II and the Grade II* **Church of St Nicolas** — per the [Cranleigh Neighbourhood Plan](/blog/cranleigh-neighbourhood-plan-householders), and a sizeable share of the village's older cottages, farmhouses and High Street buildings sit inside that list or its curtilage.",
      },
      {
        type: "p",
        text: "If your house is listed, or sits within the curtilage of one, fitting a charger — wall-mounted or on an upstand — needs **both** a full householder planning application and a separate **Listed Building Consent**, whatever the size of the unit. Waverley's conservation officers will usually want to know where the cable runs, how it's fixed to historic fabric, and whether the unit can be sited somewhere less visible than the principal elevation — much the same conversation as the one covered on [Cranleigh's second heritage list, the Buildings of Local Merit](/blog/cranleigh-buildings-of-local-merit), which non-designated older buildings can also sit on.",
      },
      { type: "h2", text: "Does being inside Cranleigh's conservation area change anything on its own?" },
      {
        type: "p",
        text: "Not automatically — being inside the **Cranleigh Conservation Area** is a different thing from being a listed building, and the GPDO's own exclusion is written around listed buildings and scheduled monuments rather than conservation areas as a category. That said, a council can remove permitted development rights locally with an **Article 4 direction**, and the only safe way to know whether one applies to your road is to ask Waverley's planning team before ordering a unit, not after it's fitted — a five-minute phone call against a fitting that might have to come straight back off the wall.",
      },
      { type: "h2", text: "What about flats, rented homes, and the EV charger grant?" },
      {
        type: "p",
        text: "As above, the dwellinghouse-based permitted development right generally doesn't extend to flats, so a Cranleigh flat owner or a leaseholder in a converted house should check with the freeholder, and with Waverley if there's any doubt, before assuming the driveway rules apply to them too.",
      },
      {
        type: "p",
        text: "On the money side, it's worth knowing what's no longer available. The government's original EV chargepoint grant — worth up to £350 towards a home unit — closed to owner-occupiers with their own off-street parking back in **March 2022**. What remains under gov.uk's current EV chargepoint and infrastructure grant guidance is aimed mainly at **renters and leaseholders** installing a charger with their landlord's consent, and at landlords installing for tenants, plus separate workplace and on-street chargepoint schemes — not most Cranleigh homeowners with a driveway of their own.",
      },
      { type: "h2", text: "What a compliant installation actually involves" },
      {
        type: "p",
        text: "Permitted development status only answers the planning question — it doesn't replace the electrical one. A dedicated EV charging circuit is **notifiable work** under Part P of the Building Regulations, and the wiring itself follows **Section 722** of BS 7671, the IET Wiring Regulations — a code of practice, not a statute, but one every competent electrician works to as a matter of course for this kind of installation.",
      },
      {
        type: "ul",
        items: [
          "Get the installation carried out, or signed off, by a **registered electrician** — usually NICEIC or NAPIT registered — who can self-certify the Part P notification rather than involving building control separately.",
          "Ask for a proper **load assessment** of the existing supply before the unit is ordered, not after — an older Cranleigh property with a smaller incoming supply can need load management fitted alongside the charger, which changes the quote.",
          "If the installer proposes an upstand unit rather than a wall box, check the current height and position conditions with them before it's fitted, not after.",
          "If the property is listed, or inside the curtilage of one, get the planning and Listed Building Consent applications in before ordering the unit — not run in parallel with the electrician's first visit.",
        ],
      },
      { type: "h2", text: "What it costs, and how long each route takes" },
      {
        type: "p",
        text: "Two different budgets are in play here: the planning route, and the electrical work itself.",
      },
      {
        type: "table",
        caption: "Figures from the GPDO 2015 (as amended) and Waverley's published planning fees; get written confirmation for your own property before ordering a unit.",
        head: ["Situation", "Planning permission", "Other consent", "Typical extra cost and time"],
        rows: [
          ["Standard house, not listed, charger within the curtilage", "Not needed — permitted development", "None", "None — straight to installation"],
          ["House within the curtilage of a listed building (81 in the parish)", "Full householder application needed", "Listed Building Consent needed, in parallel", "£548 planning fee (≈£575 from 8 Dec 2026) plus a separate LBC application, each typically an 8-week-plus wait"],
          ["Flat or converted maisonette", "Not automatically covered — check first", "Freeholder consent likely needed", "A short delay to confirm, rather than a formal application in most cases"],
          ["Property under an Article 4 direction removing this right", "Needed — check with Waverley first", "Depends on the direction", "Varies; always confirm before ordering a unit"],
        ],
      },
      {
        type: "table",
        caption: "A straightforward driveway installation is mostly a one-day job; the planning route is what adds weeks.",
        head: ["Step", "Typical time"],
        rows: [
          ["Installer site visit and load assessment", "Same visit as the quote"],
          ["Standard permitted-development installation", "Usually 1 day on site, once the unit is ordered"],
          ["Householder planning application (listed building)", "Determination target around 8 weeks from a valid application"],
          ["Listed Building Consent application", "Also around 8 weeks — run alongside the planning application, not after it"],
        ],
      },
      {
        type: "quote",
        text: "Every EV charger job starts with the consumer unit, not the car park. Most Cranleigh driveways need no planning application at all, but every one of them needs a proper load assessment on the existing supply before we fit anything — that's the bit that actually holds a job up, far more often than the planning system does. On a listed cottage it's the opposite problem: people assume the driveway rule applies everywhere, and it doesn't.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Confirming the permitted development position before you order a unit, rather than applying for planning permission \"just in case\", saves most Cranleigh homeowners the **£548 householder planning fee** (rising to around £575 from 8 December 2026) and the **eight-week-plus wait** for a decision that was never needed. On a listed property, the saving runs the other way: getting the Listed Building Consent application in before the unit is fitted avoids an enforcement conversation, and the cost of taking a charger back off a historic wall.",
      },
      { type: "h2", text: "Getting the order right" },
      {
        type: "ol",
        items: [
          "Check whether the house is listed, or sits within the curtilage of one, before ordering anything — the [Cranleigh Neighbourhood Plan](/blog/cranleigh-neighbourhood-plan-householders) and Waverley's own list both confirm it.",
          "Get a load assessment of the existing electrical supply at the same time as the installation quote, not after the unit has arrived.",
          "If no permission is needed, confirm the current GPDO height and position conditions for an upstand unit with the installer before it's fitted.",
          "If permission is needed, submit the planning application and the Listed Building Consent application together, not one after the other.",
          "Keep the electrician's Part P certificate with your building paperwork — a buyer's solicitor can ask for it when the house is eventually sold.",
        ],
      },
      {
        type: "p",
        text: "None of this should put anyone off switching to electric — it's a short checklist, not a planning minefield, and most Cranleigh driveways clear it without a single form. It's exactly the kind of question worth raising with [builders in Cranleigh](/areas/cranleigh) alongside the rest of a renovation quote, so the electrician's visit and the planning position get sorted in the same conversation rather than two separate ones.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for an EV charger at my Cranleigh home?",
        answer:
          "In most cases no. Fitting a wall-mounted outlet or an upright charging unit on an ordinary driveway is permitted development under Part 2 of the GPDO 2015, as amended in 2025 and again on 21 October 2026, so no planning application or fee is needed. The main exception is a house that is listed or sits within the curtilage of one.",
      },
      {
        question: "My house is listed — can I still have an EV charger fitted?",
        answer:
          "Yes, but not under permitted development. A listed building's curtilage is excluded from the GPDO right for EV chargers, so you'll need a full householder planning application and a separate Listed Building Consent before the unit is fitted. Waverley's conservation officers will usually want it sited discreetly, with the cabling run to minimise the impact on historic fabric.",
      },
      {
        question: "Does living in the Cranleigh Conservation Area stop me installing an EV charger?",
        answer:
          "Not on its own — the GPDO's listed building exclusion is separate from conservation area status. But a council can remove permitted development rights locally with an Article 4 direction, so it's worth a quick check with Waverley's planning team before assuming the standard rules apply to your road.",
      },
      {
        question: "Can I still get a government grant for a home EV charger in Cranleigh?",
        answer:
          "Probably not, if you're an owner-occupier with your own driveway — that grant, worth up to £350, closed to homeowners with off-street parking back in March 2022. The grant schemes still running under gov.uk's EV chargepoint guidance are mainly for renters, leaseholders and landlords, plus separate workplace and on-street chargepoint schemes.",
      },
      {
        question: "Does an EV charger installation need building regulations approval?",
        answer:
          "The planning question and the building regulations question are separate. A dedicated EV charging circuit is notifiable electrical work under Part P of the Building Regulations, normally self-certified by a registered electrician (NICEIC or NAPIT) following Section 722 of BS 7671, the wiring regulations' code of practice for EV charging installations.",
      },
      {
        question: "What happens if I fit an EV charger without permission when I needed it?",
        answer:
          "On a listed building, installing a charger without the required planning permission and Listed Building Consent is a breach Waverley can take enforcement action over, which can mean removing or altering the installation at your own cost. It's far cheaper to get both applications in before the electrician's visit than to resolve it afterwards.",
      },
    ],
    art: BLOG_ART["ev-chargers-cranleigh-permitted-development"],
  },
  {
    slug: "asbestos-survey-pre-2000-house",
    title: "Asbestos in a pre-2000 house: what a survey finds and when you need one",
    category: "Building control",
    date: "2026-11-13",
    seoTitle: "Asbestos In A Pre-2000 House: When You Need A Survey",
    metaDescription:
      "Garage roofs, textured ceilings and old floor tiles are where asbestos actually turns up in an older house. What survey you need before building work, and what it costs.",
    excerpt:
      "A garage roof, a textured ceiling or the tiles under an old kitchen floor are the places asbestos actually turns up in a pre-2000 house — and a survey booked before the first wall comes down is the difference between a few hundred pounds and a job that stops dead.",
    imageAlt:
      "Illustration of a pre-2000 house cut away to show four common asbestos locations numbered one to four: a textured ceiling coating under the loft, vinyl floor tiles with black adhesive, lagged pipework and a hot water tank in an airing cupboard, and a detached garage with a corrugated cement sheet roof, with a legend explaining each numbered hotspot.",
    related: [
      "garage-conversions-cranleigh-permitted-development",
      "extending-1930s-semi-cranleigh",
      "structural-calculations-building-control",
      "japanese-knotweed-mortgage-rics-survey",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Any house built, or last renovated, before the UK's asbestos ban took full effect in **1999 to 2000** can contain asbestos-containing materials — a garage roof, a textured ceiling, old floor tiles and pipe lagging are where it actually turns up, not somewhere exotic.",
          "There are two different surveys and they answer two different questions. A **management survey** checks what is safe to leave alone in a building that stays in everyday use. A **refurbishment and demolition survey** is the intrusive one needed before any work that opens up the fabric of the building.",
          "The legal duty to manage asbestos under the **Control of Asbestos Regulations 2012** does not apply inside a private home — but the **CDM Regulations 2015** still require the risk to be identified before construction work starts, so in practice the same survey gets commissioned anyway.",
          "A straightforward domestic survey typically runs **£150 – £350**. A full refurbishment and demolition survey ahead of an extension or strip-out usually costs **£300 – £600** or more, depending on size and access — a fraction of what stopping an active job to arrange one costs in lost time.",
          "Finding asbestos does not automatically mean a licensed contractor and weeks of delay. Much of what turns up in a domestic job is lower-risk material a trained, competent contractor can deal with safely once it has actually been identified rather than guessed at.",
        ],
      },
      {
        type: "p",
        text: "The usual way this comes up is halfway through a strip-out. Someone has lifted the old floor tiles to put underfloor heating in, or started pulling down a garage to build a home office, and underneath is a grey or black material nobody asked about. Work stops there and then, everyone stands in the drive while samples go off to a lab, and a two-week programme turns into four.",
      },
      {
        type: "p",
        text: "None of that has to happen. Every one of those materials — the floor tiles, the garage roof, the textured ceiling, the lagging round the old hot water tank — is exactly where a surveyor would expect to find it. A survey booked before the first wall comes down tells you what is actually there, for a few hundred pounds and no lost time at all.",
      },
      { type: "h2", text: "What counts as a \"pre-2000\" house, and why does the date matter?" },
      {
        type: "p",
        text: "Blue asbestos (crocidolite) and brown asbestos (amosite) were banned from import, supply and use in Great Britain in **1985**. White asbestos (chrysotile) — the type used in most ordinary domestic products, including textured coatings, asbestos cement sheeting and floor tiles — was not banned outright until the **Asbestos (Prohibitions) (Amendment) Regulations 1999**, which came into force on **24 November 1999**. Anything built, or fitted out, before that date was legally allowed to contain it, and a great deal of it did.",
      },
      {
        type: "p",
        text: "That is why pre-2000 is the rule of thumb surveyors still work to, rather than a single clean cut-off. A house built in 2001 can still have an unreplaced garage roof, an older outbuilding or a kitchen floor laid before the ban, untouched for another two decades. The test is not the age of the whole house — it is whether the specific material you are about to disturb was ever replaced since.",
      },
      { type: "h2", text: "Where asbestos is actually found in an older house" },
      {
        type: "p",
        text: "It sits in a short, predictable list of places — almost all of them exactly where you would start cutting, drilling or lifting something during a renovation:",
      },
      {
        type: "ul",
        items: [
          "**Garage and outbuilding roofs** — corrugated asbestos cement sheeting, by far the single most common domestic find, because so many were never replaced",
          "**Textured ceiling coatings**, often sold under the brand name Artex, applied mainly before the early 1980s though similar products stayed on sale into the 1990s",
          "**Vinyl or thermoplastic floor tiles**, and the black bitumen adhesive used to stick them down",
          "**Pipe and tank lagging**, typically wrapped around pipework and a hot water cylinder in an airing cupboard",
          "**Asbestos insulating board** — a dense board used as fire-break linings around old fireplaces and storage heaters, in partition walls and in ceiling panels",
          "Soffits, bargeboards, gutters and downpipes made of asbestos cement",
        ],
      },
      {
        type: "p",
        text: "None of that is automatically dangerous sitting where it is. The risk is disturbance — drilling, cutting, sanding or demolishing — which is exactly the point at which a routine renovation and an asbestos exposure become the same job.",
      },
      { type: "h2", text: "What's the difference between a management survey and a refurbishment and demolition survey?" },
      {
        type: "p",
        text: "HSE's own survey guide, **HSG264**, sets out two distinct survey types, and the distinction matters because one is not a substitute for the other. A **management survey** is designed for a building that stays in normal occupation — non-intrusive, locating and recording the condition of materials that might reasonably be disturbed by everyday activity and maintenance, feeding an asbestos register.",
      },
      {
        type: "p",
        text: "A **refurbishment and demolition survey**, or R&D survey, is a different exercise entirely — fully intrusive, covering the specific area affected by the work, and often involving lifting flooring and opening up voids a management survey would never go near. An old management survey or asbestos register is useful background, but it is not a substitute for an R&D survey of the area you are actually about to work on.",
      },
      { type: "h2", text: "Do I, as a homeowner, legally need a survey before building work?" },
      {
        type: "p",
        text: "The answer sits in two places. The duty to manage asbestos under **regulation 4 of the Control of Asbestos Regulations 2012** is aimed at non-domestic premises and the shared parts of multi-occupied buildings — a block of flats' stairwell, say — and it does not apply inside someone's own private home.",
      },
      {
        type: "p",
        text: "That does not mean the obligation disappears. The **CDM Regulations 2015** require foreseeable risks to be identified before construction work starts, domestic projects included — asbestos among the obvious ones for anything built before 2000. A competent contractor will usually ask for a refurbishment survey, or price the job assuming asbestos is present. Commissioning the survey yourself, early, keeps that assumption — and the price built on it — in your control rather than theirs.",
      },
      { type: "h2", text: "What does a survey cost, and what happens if it finds something?" },
      {
        type: "p",
        text: "Cost depends on which survey you need and how much of the house it has to cover.",
      },
      {
        type: "table",
        caption: "Figures from current UK asbestos-surveying trade guides — get two or three quotes stating what is included before booking.",
        head: ["Survey or route", "Typical cost", "What it covers"],
        rows: [
          ["Management survey", "roughly £150 – £300", "Non-intrusive check of a house in normal use, usually a handful of samples"],
          ["Refurbishment and demolition survey", "roughly £300 – £600+", "Intrusive survey of the specific area being extended, stripped out or demolished, before work starts"],
          ["Non-licensable removal (intact asbestos cement in good condition)", "varies by job, often a few hundred pounds", "Removed by a trained, competent contractor following HSE guidance, without needing a licence"],
          ["Licensed removal (damaged boards, sprayed coatings, lagging)", "typically runs into four figures", "Carried out by an HSE-licensed contractor, with air testing before the area is cleared for re-occupation"],
        ],
      },
      {
        type: "p",
        text: "Finding asbestos is not automatically the expensive outcome people assume — what matters is whether the material counts as **licensable work**. An intact asbestos cement garage roof, for instance, can often be removed by a trained, competent contractor without needing an HSE licence. Damaged boards, sprayed coatings or pipe lagging are licensable work, and have to go to an **HSE-licensed contractor**, with air testing to confirm the area is safe before anyone works there again. What should never happen on either route is drilling, cutting or sanding a suspect material \"just to see what it is\" — sampling has to be taken by someone competent and sent to a UKAS-accredited laboratory.",
      },
      { type: "h2", text: "How much time does an asbestos survey actually add to a project?" },
      {
        type: "table",
        caption: "Booking the survey at the design stage adds days; finding asbestos mid-strip-out adds weeks.",
        head: ["Stage", "Typical time", "Note"],
        rows: [
          ["Survey booked at design stage", "3 – 10 days to arrange; sample results in 24 – 72 hours", "Runs alongside the rest of the design work, not after it"],
          ["Asbestos found mid-renovation, unexpectedly", "Work on that area stops immediately", "Samples still need to go to the lab before anyone can touch it again"],
          ["Licensed contractor booked after the fact", "Often two to four weeks' lead time", "Popular contractors are booked up, and this was not in the original programme"],
          ["Air clearance test before re-occupation", "1 – 2 days once the removal is complete", "Required before the area can be worked in or boarded over again"],
        ],
      },
      {
        type: "p",
        text: "The pattern is the same whichever way round it happens: the survey itself barely touches the programme. What costs weeks is finding the material after the job has already started, when a licensed contractor has to be found, booked and brought back a second time to a site that was already open.",
      },
      {
        type: "quote",
        text: "We assume anything built before 2000 has got something in it somewhere until a survey tells us otherwise — a garage roof, old floor tiles, the lagging on a tank in the airing cupboard. It is not being overcautious, it is just cheaper to find out on paper before the first wall is open than to find out with a crowbar in your hand.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Booking a refurbishment and demolition survey at the design stage, rather than waiting until the strip-out is under way, typically costs a few hundred pounds and adds under two weeks to the programme. Finding asbestos mid-job and then booking a licensed removal contractor from scratch regularly adds **two to four weeks** and several thousand pounds to work that was otherwise on schedule.",
      },
      { type: "h2", text: "Getting the order right" },
      {
        type: "ol",
        items: [
          "Get a survey quote at the same time as the builder's quote, not after the contract is signed.",
          "Ask specifically for a **refurbishment and demolition survey** if you are extending, stripping out or demolishing anything — a management survey on its own is not enough once intrusive work is planned.",
          "Never let anyone drill, cut or sand a suspect material \"just to check\" — sampling has to be done by someone competent and analysed by a UKAS-accredited laboratory.",
          "If something is found, get a clear answer on whether it counts as licensable work before assuming the most expensive route is the only one available.",
          "Keep the survey report, and any air clearance certificate, with your building control paperwork — a buyer's solicitor can ask for both when the house is eventually sold.",
        ],
      },
      {
        type: "p",
        text: "None of this is a reason to be nervous about renovating an older home — it is one more thing worth checking at the costing stage, alongside the structural opening and the building control route, rather than after the first wall is already open. It is exactly the kind of question worth putting to [builders in Cranleigh](/areas/cranleigh) before a quote is finalised, not halfway through the job.",
      },
    ],
    faqs: [
      {
        question: "Do I need an asbestos survey before extending my house?",
        answer:
          "If the house was built, or last had work done, before 2000, yes in practice. The legal duty to manage asbestos does not apply inside a private home, but the CDM Regulations 2015 require the risk to be identified before construction work starts, and most contractors will ask for a refurbishment and demolition survey — or price the job assuming asbestos is present — before starting work that disturbs the building's fabric.",
      },
      {
        question: "What's the difference between a management survey and a refurbishment survey?",
        answer:
          "A management survey is a non-intrusive check of a building in normal use, recording the condition of materials that might be disturbed by everyday activity. A refurbishment and demolition survey is fully intrusive and is the one needed before work that opens up walls, floors or ceilings, and can involve lifting flooring or opening voids to see what is inside them.",
      },
      {
        question: "How much does an asbestos survey cost?",
        answer:
          "A straightforward domestic survey typically costs in the region of £150 to £350. A fuller refurbishment and demolition survey ahead of an extension or strip-out usually runs £300 to £600 or more, depending on the size of the property and how much access the surveyor needs. Get the quote alongside the builder's quote, not after.",
      },
      {
        question: "Where is asbestos most commonly found in an older house?",
        answer:
          "The garage or outbuilding roof is the single most common domestic find — corrugated asbestos cement sheeting was fitted on huge numbers of garages and sheds, and relatively few have been replaced. Textured ceiling coatings, vinyl floor tiles with their black adhesive, and lagging on old pipes and hot water tanks are the other places a surveyor checks first.",
      },
      {
        question: "What happens if a survey finds asbestos in my house?",
        answer:
          "It depends on the material and its condition. Lower-risk material in good condition, such as an intact asbestos cement roof, can sometimes be removed safely by a trained, competent contractor without a licence. Higher-risk material — damaged boards, sprayed coatings or pipe lagging — is licensable work and needs an HSE-licensed contractor, with air testing to confirm the area is clear before work resumes.",
      },
      {
        question: "Can I just leave asbestos alone if I'm not disturbing it?",
        answer:
          "Often, yes. Undamaged asbestos-containing material that will not be drilled, cut, sanded or demolished is usually safer recorded and left in place than removed unnecessarily. The risk is disturbance, which is exactly why a survey before construction work, rather than guesswork during it, is what the regulations are built around.",
      },
    ],
    art: BLOG_ART["asbestos-survey-pre-2000-house"],
  },
  {
    slug: "orangeries-glazed-extensions-cranleigh",
    title: "Orangeries in Cranleigh: planning permission, building regulations and what it costs",
    category: "Planning & surveys",
    date: "2026-11-11",
    seoTitle: "Orangery or Conservatory in Cranleigh: Planning & Cost",
    metaDescription:
      "An orangery looks like a bigger conservatory, but opening it into the kitchen changes which rules apply. What Cranleigh homeowners need to check first.",
    excerpt:
      "A glazing brochure's \"conservatory\" and a planning officer's \"orangery\" are not the same thing, and the difference decides whether building regulations apply at all. Here's what actually changes, and what it costs either way.",
    imageAlt:
      "Illustration comparing two glazed garden rooms side by side under a VS divider: on the left a mostly-glass conservatory with a closed door between it and the house and a green tick marked EXEMPT, on the right an orangery with brick dwarf walls and a glazed roof lantern, with the dividing wall shown removed and marked in red. Below, a ruler shows the 3m attached / 4m detached permitted development depth limit next to a badge reading LISTED — PD limits don't apply",
    related: [
      "overheating-glazed-extension-part-o",
      "cranleigh-conservation-area-consent",
      "garden-rooms-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A conservatory under **30 square metres**, thermally separated from the house by a door or wall that stays in place, can be **exempt from most Building Regulations** — but an orangery with brick dwarf walls opened straight into the kitchen usually is not, whatever the brochure calls it.",
          "Most single-storey rear orangeries in Cranleigh go ahead as **permitted development** under Class A: up to **3 metres** attached or **4 metres** detached without neighbour consultation, rising to **6 metres** or **8 metres** under the larger home extension scheme — except inside the **Cranleigh Conservation Area**, where that larger scheme does not apply.",
          "**Approved Document O**, the overheating regulation, only covers new homes built since **15 June 2022** — it does not reach an extension, orangery or conservatory added to an existing Cranleigh house, however much glazing goes into it.",
          "Any extension to one of the parish's **81 listed buildings** needs **listed building consent** regardless of size or permitted development rights, and building without it is a criminal offence.",
          "Settling whether you're building an exempt conservatory or a fully-regulated orangery before the drawings are finished avoids a stalled building control application and an unplanned structural engineer's fee later.",
        ],
      },
      {
        type: "p",
        text: "The brochure called it a conservatory. By the time the drawings came back from the glazing company, it had brick dwarf walls up to worktop height, a flat roof with a glazed lantern in the middle, and the kitchen opened straight through into it with the old wall gone. Nobody had used the word orangery once, and nobody had mentioned that removing that wall meant the room no longer qualified for the one thing the salesperson's confidence rested on: that conservatories don't need building regulations.",
      },
      {
        type: "p",
        text: "That conversation comes up more in Cranleigh than in most places, because a design that reads as straightforward on a 1980s semi somewhere else runs into the settlement boundary, a conservation area designated back in 1973, or one of the parish's 81 listed buildings here. The planning question and the building regulations question are two separate tests, and getting one right doesn't answer the other — which is exactly how a straightforward garden room ends up with a stalled application, an unplanned engineer's fee, or both.",
      },
      { type: "h2", text: "Do I need planning permission for an orangery in Cranleigh?" },
      {
        type: "p",
        text: "Most of the time, no — not as a separate application. A single-storey orangery or conservatory added to the rear of a Cranleigh house usually falls under permitted development rights, Schedule 2, Part 1, Class A of the General Permitted Development Order 2015: up to **3 metres** beyond the rear wall on an attached house, or **4 metres** detached, without needing to notify the neighbours. Go further — up to **6 metres** or **8 metres** — and the larger home extension neighbour consultation scheme can cover it instead of a full application, for a **£249** fee, rising to **£310** from 8 December 2026.",
      },
      {
        type: "p",
        text: "Two things switch that off. The larger neighbour consultation scheme does not apply on Article 2(3) land, which includes the **Cranleigh Conservation Area** — inside it, you're capped at the standard 3m/4m limits regardless of fee. A side extension, rather than a rear one, needs full planning permission whatever the size, in or out of the conservation area. And overall height matters: a single-storey addition can't exceed the height of the existing roof, and eaves within 2 metres of a boundary are capped at **3 metres** — a detail that catches a tall orangery lantern roof more often than a low conservatory.",
      },
      { type: "h2", text: "Orangery, conservatory or extension — why the label decides which building regulations apply" },
      {
        type: "p",
        text: "Planning permission and building regulations are separate tests, and the second one often turns on wording rather than size. A conservatory can be exempt from most of the Building Regulations altogether, provided it stays under **30 square metres** of internal floor area, sits at ground level, and is thermally separated from the rest of the house — meaning the external-quality wall, door or windows between the two stay in place, and any heating in the new room is independent of the house's own system, or there isn't any. Meet those three conditions and the conservatory itself doesn't need a building regulations application at all.",
      },
      {
        type: "p",
        text: "An orangery usually fails at least one of them by design. Brick dwarf walls and a solid, insulated lantern roof are closer to a proper extension than a glass box, and the whole point for most households is to open the new room straight into the kitchen — which means taking down the separating wall. The moment that happens, the exemption ends: the new structural opening needs calculations and building control sign-off, the room has to meet the Part L insulation standard like any other extension, and if the new glazing comes to more than **25%** of the room's floor area — which a lantern roof and a run of bi-fold doors usually do — a SAP or area-weighted U-value calculation is needed as well. We've set out what that 25% threshold means for the glass itself in [overheating in a glazed extension](/blog/overheating-glazed-extension-part-o).",
      },
      {
        type: "quote",
        text: "Nine times out of ten, when someone tells me they're having \"a conservatory\" built, what's actually going up is an orangery with the kitchen wall coming down. There's nothing wrong with that — it's usually the better room — but the moment that wall goes, you're not in the exempt category any more, and the building control application needs to reflect what you're actually building, not what the brochure called it.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Will my new room overheat in summer — doesn't Part O cover that?" },
      {
        type: "p",
        text: "Not for an extension, no. Approved Document O — the building regulation covering overheating — has applied to new residential buildings in England since **15 June 2022**, but gov.uk's own guidance is explicit that it does not reach an extension, orangery or conservatory added to a house that already exists, however much glazing goes into it. That's a genuine gap, not something you can rely on by accident: nobody in the planning or building control process is checking whether a heavily-glazed orangery will be usable by the second July. We've covered what to ask for instead — shading, an openable vent, solar-control glass — in [overheating in a glazed extension](/blog/overheating-glazed-extension-part-o), and it's worth raising at the same point the glazing gets ordered, not after the first warm week finds the problem for you.",
      },
      { type: "h2", text: "What does the Cranleigh Conservation Area or a listed cottage add?" },
      {
        type: "p",
        text: "Most of Cranleigh's housing stock sits outside the conservation area, where the rules above apply in full. Where a house is inside it — the High Street was designated in **October 1973** and extended in **July 1985** and **July 2016** — a rear orangery within the standard 3m/4m limits still goes ahead as permitted development, but anything visible from outside the plot gets more scrutiny over materials: render, roof tiles and window styles are expected to match the street, not just the building regulations minimum.",
      },
      {
        type: "p",
        text: "A listed building is a different test entirely. The parish has **81** nationally listed buildings under the Cranleigh Neighbourhood Plan, and no permitted development right applies to any of them — every extension to a listed house, orangery included, needs **listed building consent** on top of planning permission, whatever the size, and building without it is a criminal offence, not just a planning breach. There's no application fee for listed building consent itself, but the statutory decision period is the same **8 weeks** as a full planning application, and it has to be granted before anything structural starts. The same care applies, in a lighter form, to the **174** Buildings of Local Merit Waverley also weighs — not a statutory designation, but a material consideration a case officer will look at. We've covered both lists in [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent).",
      },
      { type: "h2", text: "What does an orangery cost in Cranleigh?" },
      {
        type: "p",
        text: "Cost depends almost entirely on which of the two rooms above you're actually building, which is one more reason to settle the label early. Our own single-storey extension rate, set out in full in the [house extension cost guide](/guides/house-extension-costs-surrey), is the figure that applies once the dwarf walls, insulated roof and structural opening make it a proper orangery rather than an exempt conservatory kit.",
      },
      {
        type: "table",
        caption: "Indicative figures only — get a fixed quote against your own design and glazing specification.",
        head: ["Route", "Typical cost", "What drives the price"],
        rows: [
          ["Conservatory kept under 30m², thermally separate", "Roughly £15,000 - £30,000 supplied and fitted, by national glazing trade guides", "Frame material and roof type — it isn't built to our own extension standard, because it doesn't need to be"],
          ["Orangery built to full Building Regulations, opened into the house", "**£2,700 - £3,100 per m²**, our standard single-storey rate, often towards the top of that band", "Brick dwarf walls, a structural lantern roof, insulation and the new opening into the kitchen all add to a standard single-storey extension"],
          ["Solar-control glazing upgrade", "Roughly **£40 - £90 per m²** of glazing, over standard units", "Keeps the room usable in summer, since Part O won't require it for you"],
          ["Structural engineer's calculations for the new opening", "**£1,500 - £3,000**", "Needed wherever a load-bearing wall is removed to join the room to the house"],
        ],
      },
      { type: "h2", text: "How long does it take to get an orangery built in Cranleigh?" },
      {
        type: "table",
        head: ["Stage", "Typical timescale", "Note"],
        rows: [
          ["Design and glazing specification", "2 - 4 weeks", "Where the conservatory-or-orangery decision above actually gets made"],
          ["Permitted development vs full planning", "No extra time within Class A limits; up to **8 weeks** for a full application", "Confirm the route before ordering frames"],
          ["Listed building consent, if needed", "**8 weeks** (statutory)", "Required for any extension to a listed building, regardless of size or permitted development rights"],
          ["Build", "8 - 14 weeks depending on structure and services", "An orangery's dwarf walls and lantern roof take longer than a straightforward conservatory kit"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Confirming the permitted development limits and the conservation area position before anything is drawn up avoids losing the **£548** householder planning fee — rising to roughly **£575** from 8 December 2026 — to a refused application, and the statutory **eight-week** decision period you would then have to run a second time once the design is corrected.",
      },
      {
        type: "p",
        text: "None of this is complicated once the room is correctly labelled at the drawing stage — a conservatory kept genuinely separate, or an orangery designed and costed as the proper extension it is. Getting that settled before the planning application goes in, rather than after a case officer or a building control surveyor asks the obvious question, is exactly the kind of conversation worth having with [builders in Cranleigh](/areas/cranleigh) before the glazing order is placed.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for an orangery in Cranleigh?",
        answer:
          "Usually not as a separate application. A single-storey rear orangery or conservatory within 3 metres (attached) or 4 metres (detached) of the original rear wall is normally permitted development. Going up to 6 or 8 metres needs the larger home extension neighbour consultation scheme instead of full planning, except inside the Cranleigh Conservation Area, where that larger scheme does not apply and the standard 3m/4m limits are capped.",
      },
      {
        question: "What's the difference between a conservatory and an orangery for building regulations?",
        answer:
          "A conservatory can be exempt from most Building Regulations if it stays under 30 square metres, sits at ground level, and remains thermally separated from the house by a wall, door or windows that stay in place, with independent or no heating. An orangery, with brick dwarf walls and usually opened straight into the kitchen, loses that exemption and needs full building control sign-off, including structural calculations for the new opening.",
      },
      {
        question: "Does the Part O overheating regulation apply to my new orangery?",
        answer:
          "No. Approved Document O has applied to new residential buildings since 15 June 2022, but it does not extend to an extension, orangery or conservatory added to an existing house, whatever the amount of glazing. See our post on overheating in a glazed extension for what to specify instead.",
      },
      {
        question: "Do I need listed building consent for an orangery on a listed Cranleigh cottage?",
        answer:
          "Yes. Every extension to one of the parish's 81 listed buildings needs listed building consent on top of planning permission, regardless of size, and there is no permitted development right that gets around it. Building without consent is a criminal offence.",
      },
      {
        question: "How much does an orangery cost in Cranleigh?",
        answer:
          "A genuinely exempt conservatory under 30 square metres typically runs from roughly £15,000 to £30,000 supplied and fitted. An orangery built to full Building Regulations is usually priced at our standard single-storey extension rate of £2,700 to £3,100 per square metre, often towards the top of that band because of the brick dwarf walls, structural roof lantern and insulation involved.",
      },
      {
        question: "How long does it take to get an orangery built in Cranleigh?",
        answer:
          "Design and specification typically take 2 to 4 weeks. Within permitted development limits there's no extra time; a full planning application has a statutory target of up to 8 weeks, the same as listed building consent where that's needed. The build itself usually runs 8 to 14 weeks depending on structure and services.",
      },
    ],
    art: BLOG_ART["orangeries-glazed-extensions-cranleigh"],
  },
  {
    slug: "fences-gates-boundary-walls-cranleigh",
    title: "Fences, gates and boundary walls in Cranleigh: what needs permission and what doesn't",
    category: "Planning & surveys",
    date: "2026-11-09",
    seoTitle: "Fences And Garden Walls In Cranleigh: The Height Rules",
    metaDescription:
      "How high a fence, gate or garden wall can be in Cranleigh without planning permission, what the conservation area and listed buildings add, and who pays for a boundary wall.",
    excerpt:
      "A fence or garden wall looks like the one job that never needs paperwork — until it's a few inches over the height limit, or built on the boundary without a word to the neighbour.",
    imageAlt:
      "Illustration comparing a low roadside fence capped at 1 metre with a taller garden wall capped at 2 metres, and below them a wall straddling a dashed boundary line labelled Line of Junction Notice, one month, between two gardens.",
    related: [
      "party-wall-notice-timing",
      "cranleigh-conservation-area-consent",
      "garage-conversions-cranleigh-permitted-development",
      "cranleigh-driveways-permeable-paving-dropped-kerbs",
      "rights-of-light-overlooking-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Most fences, gates and garden walls in Cranleigh are **permitted development** — no planning application needed — up to **2 metres** high, or **1 metre** next to a road used by vehicles, under **Class A, Part 2 of the GPDO 2015**.",
          "That height limit applies just as much to **rebuilding or raising an existing wall** as to putting up a new one, and it's measured from **ground level** — a raised bed or a change in levels either side of the boundary can tip you over the limit without the wall getting any taller.",
          "Inside the **Cranleigh Conservation Area**, or within the curtilage of one of the parish's **81 listed buildings**, the normal rule doesn't help: pulling down a wall, fence or gate over those same 1m/2m thresholds needs its own consent, and a listed curtilage wall can need **Listed Building Consent** regardless of height.",
          "A wall built **astride the boundary line** — not a timber fence, which the law treats differently — is a **party fence wall** under the **Party Wall etc. Act 1996**, and needs a **Line of Junction notice** served at least **one month** before work starts.",
          "The saving: serve that notice yourself, in writing, a month ahead, and it costs nothing. Skip it, and a neighbour who disputes the wall can force a **party wall surveyor** onto the job — from **£1,000** — to settle something a stamp would have avoided.",
        ],
      },
      {
        type: "p",
        text: "Ask most people in Cranleigh which jobs need planning permission and a fence is the last thing on the list — it's the weekend job, the one nobody thinks to check. Most of the time that instinct is right. But three versions of the same phone call come in every year: the new wall a few inches over the height the council will let through without an application, the smart iron railings that needed listed building consent because the cottage behind them is listed, and the fence that's gone up exactly on the line between two gardens, with the neighbour now refusing to let anyone finish 'their' side of it.",
      },
      {
        type: "p",
        text: "None of those three problems are really about the fence. They're about which of three different sets of rules applies — ordinary planning permission, the conservation area, and the law between neighbours — and nobody checking before the first post goes in. Get the right one looked at first and a fence, gate or garden wall in Cranleigh is a weekend's work and a modest bill. Get it wrong and you're either applying for retrospective permission, taking a wall back down, or explaining across the kitchen table why you didn't mention it.",
      },
      { type: "h2", text: "Do I need planning permission for a fence, gate or wall in Cranleigh?" },
      {
        type: "p",
        text: "Mostly, no. Fences, gates, walls and other means of enclosure are covered by **Class A, Part 2 of the GPDO 2015**, and Planning Portal's own guidance sets out the result plainly: up to **2 metres** high anywhere on the plot, or **1 metre** where the boundary fronts a highway used by vehicles, no application is needed. Height is measured from **ground level immediately next to the structure**, so a wall on a raised bed, or beside a driveway dug out below the original garden level, can look modest and still count as taller than it is.",
      },
      {
        type: "p",
        text: "The same limit applies to **altering, improving or rebuilding** an existing fence or wall, not only a brand-new one. Adding another course of brick to a crumbling garden wall is treated exactly the same as starting from scratch — the finished height is what matters, not how much of it is new.",
      },
      { type: "h2", text: "Does it matter if the boundary runs along a road or a footpath?" },
      {
        type: "p",
        text: "This is the one genuinely grey area. The legislation's own wording restricts the 1m limit to a boundary fronting 'a highway used by vehicular traffic'. Planning Portal's public guidance, which Waverley and most councils point enquirers towards, applies the same 1m limit next to a footpath too, on the basis that a footpath is still legally a highway even though cars don't use it — the two readings don't quite agree. Worth a five-minute call to Waverley before building to 2m next to anything a pedestrian might use, rather than finding out afterwards which interpretation the duty planning officer prefers.",
      },
      {
        type: "p",
        text: "The same spot matters for a different reason near where a driveway crosses the pavement. A [new or altered vehicle crossing](/blog/cranleigh-driveways-permeable-paving-dropped-kerbs) needs a clear sightline for a car reversing out, and a tall new wall or gate pillar in the wrong place can create a visibility problem that has nothing to do with the GPDO height limit — Surrey County Council, as the highway authority, is a separate check from Waverley on planning.",
      },
      { type: "h2", text: "Does a listed building or the Cranleigh Conservation Area change the answer?" },
      {
        type: "p",
        text: "For routine fencing, generally not — but **demolition** is treated differently from erection. Inside the Cranleigh Conservation Area, pulling down a wall, fence or gate over **1 metre fronting a highway** or **2 metres elsewhere** needs consent in its own right, under the direction that governs demolition in conservation areas. Those are the same thresholds as the general planning rule, so a wall that was fine to put up without an application can still need consent to take down if you later replace it with something lower. [Building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) covers the wider picture.",
      },
      {
        type: "p",
        text: "Listed buildings are stricter again. Permitted development for fences and walls doesn't apply inside the curtilage of a listed building, and a wall that pre-dates the house and sits within its curtilage can be treated as part of the listed building in its own right — meaning any alteration, however modest, can need **Listed Building Consent**. With roughly **81** listed buildings in the parish, plus another **174** on the [Buildings of Local Merit list](/blog/cranleigh-buildings-of-local-merit) that Waverley still weighs without statutory protection, check both lists before touching an old garden wall, not just the obvious timber-framed cottage.",
      },
      { type: "h2", text: "Whose wall is it, and who pays? The Party Wall Act and boundary walls" },
      {
        type: "p",
        text: "Most people assume the Party Wall etc. Act 1996 is only about extensions and lofts — a notice that lands because next door is digging a trench near your foundations. It also covers the fence itself, where what's going up is a wall rather than timber panels. A wall that isn't part of a building and stands astride the line between two gardens is a **party fence wall** in the Act's own terms, and building one — or rebuilding an existing one on the line — needs a **Line of Junction notice** served at least **one month** before work starts, covered in more detail in [the notice periods that set your start date](/blog/party-wall-notice-timing).",
      },
      {
        type: "p",
        text: "Timber fences aren't covered the same way — a standard panel fence on posts isn't a party structure under the Act, so most garden fencing never touches this at all; it only applies once masonry is involved. Build astride the boundary without the neighbour's written agreement and the wall has to go wholly on your own land instead; agree it, and the cost is normally shared in proportion to use. The notice itself costs nothing but a letter and a month's wait — it's failing to serve it that causes the argument.",
      },
      { type: "h2", text: "What about a hedge instead of a fence?" },
      {
        type: "p",
        text: "A hedge isn't covered by the GPDO height limits at all — those apply to a 'fence, wall or other means of enclosure', and a planted hedge is none of those. What stops a hedge growing indefinitely is **Part 8 of the Anti-social Behaviour Act 2003**, the 'high hedges' procedure, which lets Waverley step in only once direct contact with the neighbour has genuinely failed. A formal complaint currently costs **£645**, non-refundable even if no action is needed, and the most a remedial notice can ever require is cutting back to **2 metres** — not removing the hedge. It's a genuine last resort, and a slower, costlier route to roughly the height limit a fence gives for free.",
      },
      { type: "h2", text: "What does a fence, gate or wall cost in Cranleigh?" },
      {
        type: "table",
        caption: "National trade-guide ranges — get a site-specific quote for your boundary and ground conditions.",
        head: ["Job", "Typical cost", "Notes"],
        rows: [
          ["Timber panel fence, fitted", "£90 – £150 per linear metre", "Materials, labour and basic post-holes; concrete posts and gravel boards add more"],
          ["Single-skin brick garden wall, ~1m high", "£120 – £220 per linear metre", "Includes foundations, brick and coping; double-skin roughly doubles it"],
          ["New or altered vehicular gate", "£600 – £2,500+", "Timber five-bar gate at the low end; wrought iron or electric opening at the top"],
          ["Retrospective householder planning application, if one turns out to be needed", "£548, rising to ~£575 from 8 Dec 2026", "No guarantee of consent — avoided entirely by checking height first"],
          ["Party wall surveyor, on dissent", "from £1,000", "Only arises if a boundary wall dispute isn't resolved by agreement"],
        ],
      },
      { type: "h2", text: "How long does it take, and when should I sort the paperwork?" },
      {
        type: "table",
        caption: "A guide only — a conservation area or listed building check, or a dissenting neighbour, is what adds real time.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Checking height, highway position and listed/conservation status with Waverley", "A few days", "Getting quotes"],
          ["Line of Junction notice, if building a wall astride the boundary", "1 month minimum; neighbour has 14 days to respond", "Design and material ordering — the step almost everyone forgets"],
          ["Listed Building Consent or conservation area consent, if needed", "8 weeks (statutory)", "Nothing touching the existing wall until it's granted"],
          ["Build — fence, gate or wall", "A few days – 2 weeks", "—"],
        ],
      },
      {
        type: "quote",
        text: "A fence is usually the quickest job we do all year — it's also one of the few where the paperwork decides how long it takes, not the build. Check the height against the road, check whether the wall's going on the line, and the actual building part looks after itself.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A Line of Junction notice costs nothing but a letter and a month's wait, served before the first post goes in. Skip it on a wall built astride the boundary and a neighbour who disputes it can force a **party wall surveyor** onto the job — from **£1,000** — to agree something the notice would have settled for free. The same logic applies to height: build to **2m**, or **1m** near a road, and the council needs nothing from you; go higher without checking and a retrospective householder planning application currently costs **£548**, rising to around **£575** from 8 December 2026, with no guarantee it's granted.",
      },
      {
        type: "p",
        text: "A fence, gate or garden wall only stays the quick, cheap job it looks like on paper if the height, the boundary line and the neighbour are all squared away before the first post goes in — exactly the kind of five-minute question worth putting to [builders in Cranleigh](/areas/cranleigh) alongside the quote, not after the wall's already up.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a garden fence in Cranleigh?",
        answer:
          "Usually not. Fences, gates and walls up to 2 metres high — or 1 metre next to a road used by vehicles — are permitted development under Class A, Part 2 of the GPDO 2015, measured from ground level. The same limit applies to rebuilding or raising an existing one, not just a new structure.",
      },
      {
        question: "How high can a boundary wall be without planning permission?",
        answer:
          "2 metres anywhere on the plot, or 1 metre where it fronts a highway used by vehicles. Planning Portal's own guidance treats a footpath the same as a road for this purpose, though the legislation's wording is narrower — worth checking with Waverley if your boundary runs along a footpath rather than a road.",
      },
      {
        question: "Does the Party Wall Act apply to a garden fence?",
        answer:
          "Not to a timber panel fence — that isn't a party structure under the Act. It applies once a wall is involved: a masonry wall built astride the boundary line is a party fence wall, and needs a Line of Junction notice served at least a month before work starts.",
      },
      {
        question: "What if my neighbour won't agree to a wall on the boundary line?",
        answer:
          "Without written agreement, the wall has to go wholly on your own land instead of astride the line. If the neighbour disputes an existing wall or the notice itself, a party wall surveyor is appointed to resolve it, typically from £1,000.",
      },
      {
        question: "Can Waverley make my neighbour cut down a hedge?",
        answer:
          "Only as a last resort, under Part 8 of the Anti-social Behaviour Act 2003, and only once direct contact has failed. A formal complaint costs £645, non-refundable, and a remedial notice can never require cutting below 2 metres or removing the hedge entirely.",
      },
      {
        question: "Does a wall in the Cranleigh Conservation Area need extra permission?",
        answer:
          "Taking down a wall, fence or gate over 1 metre fronting a highway or 2 metres elsewhere needs its own consent inside the conservation area, even where putting one up wouldn't. A wall within a listed building's curtilage can need Listed Building Consent for any alteration, regardless of height.",
      },
    ],
    art: BLOG_ART["fences-gates-boundary-walls-cranleigh"],
  },
  {
    slug: "fire-doors-escape-routes-loft-conversion",
    title: "Fire doors and escape routes in a loft conversion: what Building Regulations actually require",
    category: "Building control",
    date: "2026-11-06",
    seoTitle: "Fire Doors And Escape Routes In A Loft Conversion Explained",
    metaDescription:
      "A loft conversion can make your house a legal three-storey building overnight — what that means for fire doors, escape routes, smoke alarms and cost.",
    excerpt:
      "Add a habitable room in the loft and Building Regulations can treat your house as if it's grown a third storey overnight, with a protected staircase and fire doors to match. Here's what changes, and what it costs to get right first time.",
    imageAlt:
      "Illustration of a house cross-section with three stacked floors — ground, first and a new loft room under the roof — joined by an amber-highlighted protected staircase, FD30 fire door badges at the loft and first-floor landings, a dashed line marking the 4.5 metre height above which escape windows alone aren't enough, and interlinked smoke alarm icons on the ceiling of each floor.",
    related: [
      "loft-conversions-cranleigh-roof-types",
      "building-control-completion-certificate",
      "structural-calculations-building-control",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Add a habitable room in the loft and, in fire-safety terms, Building Regulations generally treat the house as gaining a **third storey** — triggering a stricter escape strategy than the two ordinary bedroom floors below it ever needed, under **Approved Document B, Volume 1: Dwellings**.",
          "Once a floor sits more than **4.5 metres** above ground level, an escape window on its own stops being treated as an adequate means of escape — jumping from that height isn't considered survivable self-rescue, so the staircase itself has to become the escape route instead.",
          "That means turning the stairs into a **protected stairway**: fire-resisting, self-closing doors — commonly specified as **FD30**, though some building control bodies accept **FD20** — on every room that opens onto it, on every floor it passes, not just the new loft room.",
          "You'll also need **mains-wired, interlinked smoke alarms** on every storey including the loft, to the **Grade D1, System LD2** arrangement described in the code of practice **BS 5839-6** — a code of practice, not a statutory requirement in its own right, but the standard building control will expect to see met.",
          "The saving: specify the fire doors and alarm layout on the loft conversion drawings before the staircase position and door openings are fixed on site. Get it signed off at design stage and it costs little more than the doors would anyway; raise it after building control's first inspection and you're commonly paying for a delay as well as the doors.",
        ],
      },
      {
        type: "p",
        text: "The loft conversion quote nearly always talks about head height, roof type and where the new stair will land — and almost never mentions the words \"fire door\". That's usually fine, right up until building control's first site visit, when the conversation changes completely: the two ordinary bedrooms underneath the new loft room turn out to be part of a fire safety strategy nobody priced in, and the doors on them need replacing before the job can be signed off.",
      },
      {
        type: "p",
        text: "It isn't a loophole and it isn't optional. The moment a habitable room goes into the loft, most two-storey houses stop being treated, for fire-safety purposes, as the two-storey house they were built as. That single change pulls in a stricter part of **Approved Document B** than an ordinary bedroom extension ever needs — and it's the part of a loft conversion quote homeowners most often find out about too late, because the staircase and the bedroom doors downstairs look like they have nothing to do with the room going in upstairs.",
      },
      { type: "h2", text: "Why does adding a loft room create a 'third storey'?" },
      {
        type: "p",
        text: "Approved Document B measures a house by the height of its topmost floor above ground level, not by how many floors a homeowner would count walking round it. An ordinary two-storey house with bedrooms on the first floor usually has its highest floor comfortably under **4.5 metres**. Put a habitable room into the loft above that, and the new floor is very often above 4.5 metres — which, in fire-safety terms, makes the house a three-storey building, whatever the estate agent's listing would call it.",
      },
      {
        type: "p",
        text: "That 4.5 metre line isn't a rule of thumb we're applying loosely — it's the actual trigger Approved Document B uses to decide which escape strategy applies, and it's the reason two loft conversions on what look like near-identical houses can need completely different fire doors. A loft conversion above a bungalow, where the new room often sits below 4.5 metres, can sometimes rely on escape windows alone. One above an already [two-storey house](/blog/loft-conversions-cranleigh-roof-types) almost never can, because the new floor is simply too high for anyone to self-rescue through a window.",
      },
      { type: "h2", text: "What is a 'protected stairway', and why does it reach doors I'm not touching?" },
      {
        type: "p",
        text: "A **protected stairway** is a staircase enclosed in fire-resisting construction for its whole height, so it stays usable as an escape route for long enough to get everyone out while a fire elsewhere in the house is still developing. Every door opening onto it — bedroom, bathroom, study, the lot — has to be upgraded to a fire-resisting, self-closing door, because an ordinary door left open, or without a self-closer, breaks the protection the whole strategy depends on.",
      },
      {
        type: "p",
        text: "This is the detail that catches people out, because it isn't limited to the new loft room. The protected stairway runs the full height of the house, so a first-floor bedroom door that nobody's touched, in a room that isn't part of the loft conversion at all, is just as much part of the fire strategy as the door into the new loft bedroom. We've had **building control** flag doors on jobs where the only work upstairs was the loft — the stair below it still had to be brought up to the same standard.",
      },
      { type: "h2", text: "Can I keep my escape windows instead of fitting fire doors?" },
      {
        type: "p",
        text: "Only where the floor stays below that 4.5 metre line. Approved Document B's figures for an escape window are specific — a clear openable area of at least **0.33m²**, at least **450mm** wide and 450mm high, with the bottom of the opening no higher than about **1100mm** above the floor — and they're there so that someone really could get out and be caught safely by a ladder or a person below. Above 4.5 metres, none of that applies any more, because the escape isn't considered survivable.",
      },
      {
        type: "p",
        text: "A roof window above that height can still have a role — some strategies use a rescue window as a way for the fire service to reach someone, or for extra ventilation — but it's a supplement to the protected stairway, not a replacement for it. If a loft conversion quote relies on an escape window as the main fire strategy for a room above 4.5 metres, that's worth raising with building control before anything is ordered, not after.",
      },
      {
        type: "quote",
        text: "Nobody rings us up excited about a fire door. But the loft conversions that run smoothly are the ones where we've priced the doors and the smoke alarms into the drawings from day one, not the ones where building control raises it on the first inspection. By then you're not just buying a door — you're buying a door and a delay.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What do fire doors and alarms for a loft conversion actually cost?" },
      {
        type: "p",
        text: "None of this is specialist pricing — it's an ordinary joinery and electrical job, provided it's priced in from the start. The figures below are trade guides, not our own fixed prices, because the exact cost depends on how many existing doors and frames can be reused and how the house is wired already. It's worth checking them alongside our own [pricing guide](/pricing) and the [extension cost guide](/guides/house-extension-costs-surrey), which cover the rest of a typical conversion.",
      },
      {
        type: "table",
        caption: "Trade-guide ranges — get a site-specific quote alongside the rest of the loft conversion.",
        head: ["Item", "Typical cost", "Notes"],
        rows: [
          ["FD30 fire door, existing frame reused, supplied and fitted", "£300 – £650", "Per door; decoration to match existing joinery is extra"],
          ["FD30 fire doorset — door, frame and ironmongery — supplied and fitted", "£600 – £1,300", "Needed where the existing frame isn't fire-rated or won't take a certified door"],
          ["Interlinked, mains-wired smoke alarm, supplied and fitted", "£40 – £90", "Per unit, plus wiring back to the existing circuit"],
          ["Typical total — 2 to 3 upgraded doors plus the alarm layout", "£1,200 – £2,500", "Most loft conversions above a two-storey house fall in this range"],
        ],
      },
      { type: "h2", text: "How does this fit into the build programme?" },
      {
        type: "p",
        text: "The cost barely changes depending on when the fire doors are specified. The timing does. Get it onto the drawings before the staircase and door openings are built, and the doors are ordered with the rest of the joinery and fitted in the same first-fix visit as everything else. Leave it until building control's first inspection flags it, and the same doors now have to be measured, ordered and fitted around work that's already finished.",
      },
      {
        type: "table",
        caption: "A guide only — the gap is mostly about when the fire strategy is decided, not what it costs.",
        head: ["Stage", "Decided at drawing stage", "Raised at first inspection"],
        rows: [
          ["Door specification", "Ordered with the rest of the joinery, 1–2 weeks' lead time inside the main programme", "Reordered mid-build once site-measured — same lead time, now on the critical path"],
          ["Smoke alarm wiring", "Run once, with the rest of the first-fix electrics", "A second visit from the electrician to retrofit cabling"],
          ["Decoration", "Doors and surrounding walls finished once", "Finished walls and ceilings opened up and made good a second time"],
          ["Net effect on programme", "None", "Commonly 1–2 weeks"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Specify the fire doors and the alarm layout on the loft conversion drawings and they cost what any other internal door and smoke alarm would — typically **£1,200–£2,500** fitted across a whole conversion, built into the main programme. Leave it to be picked up at building control's first inspection and you're commonly looking at the same bill plus a **1–2 week** delay while a matching doorset is made and fitted around finished work, plus the cost of reopening decorated walls and ceilings to run the alarm cabling.",
      },
      { type: "h2", text: "What about smoke alarms, and does BS 5839-6 actually require them?" },
      {
        type: "p",
        text: "**BS 5839-6** is a code of practice, not a regulation in its own right — it's the industry's agreed description of what a competent smoke alarm installation looks like, and it's what building control measures a loft conversion against when deciding whether the Building Regulations' functional requirement for fire detection has actually been met. In practice that means mains-wired, interlinked smoke alarms to **Grade D1, System LD2**: a detector on every storey including the loft, in the circulation space outside each bedroom, wired so that one alarm sounding sets off every alarm in the house.",
      },
      {
        type: "p",
        text: "Interlinking matters as much as the alarms themselves. A smoke alarm in the loft that nobody downstairs can hear defeats the point of the upgrade, and it's one of the more common things an electrician has to add after the event if it wasn't planned into the first-fix wiring run with the rest of the loft conversion's electrics — the same first-fix stage covered in [structural calculations and what building control looks for](/blog/structural-calculations-building-control).",
      },
      {
        type: "p",
        text: "None of this is a reason to put off a loft conversion — fire doors and interlinked alarms are a normal, modestly priced part of the job once they're planned for, and most Cranleigh conversions above a two-storey house need exactly the package above. It's worth putting the fire strategy on the table at the same time as the roof type and the staircase design when you're talking to [builders in Cranleigh](/areas/cranleigh) about a loft conversion, so it's priced and programmed in from the start rather than discovered at the first inspection.",
      },
    ],
    faqs: [
      {
        question: "Does every loft conversion need fire doors?",
        answer:
          "Not every one — only where the new room makes the house's highest floor more than 4.5 metres above ground, which most loft conversions above an existing two-storey house do. A loft conversion above a bungalow, where the new floor is often below that height, can sometimes rely on escape windows alone. Ask building control to confirm before ordering anything.",
      },
      {
        question: "What is an FD30 fire door, and do I definitely need FD30 rather than FD20?",
        answer:
          "FD30 means the door is rated to resist fire for 30 minutes; FD20 for 20. Most loft conversions above a two-storey house are specified with FD30 doors on the protected stairway, but some building control bodies accept FD20 on an ordinary house. Check which your council or approved inspector expects before you order doors.",
      },
      {
        question: "Do my existing bedroom doors need replacing for a loft conversion?",
        answer:
          "Only the ones that open onto the protected stairway — but that can include first-floor bedroom and bathroom doors you had no plans to touch, because the stairway has to be protected for its full height, not just at the new loft level.",
      },
      {
        question: "Do I need new smoke alarms for a loft conversion?",
        answer:
          "Yes. Mains-wired, interlinked smoke alarms are expected on every storey including the loft, meeting the Grade D1, System LD2 arrangement described in BS 5839-6, so that an alarm triggered anywhere in the house is heard everywhere.",
      },
      {
        question: "How much do fire doors and smoke alarms for a loft conversion cost?",
        answer:
          "Budget roughly £300–£650 per door where the existing frame can be reused, rising to £600–£1,300 for a full fire-rated doorset, plus £40–£90 per smoke alarm. A typical conversion needing two or three upgraded doors and an alarm upgrade runs about £1,200–£2,500 — get it priced alongside the rest of the conversion rather than separately.",
      },
      {
        question: "Can I avoid fire doors by keeping the loft as storage rather than a bedroom?",
        answer:
          "Often, yes — a loft used purely for storage, with no habitable room, generally doesn't trigger the same escape-route requirements as converting it into a bedroom, office or playroom. But as soon as a habitable room goes in, the fire strategy applies whatever the room is called. Check with building control if you're not sure where the line falls on your project.",
      },
    ],
    art: BLOG_ART["fire-doors-escape-routes-loft-conversion"],
  },
  {
    slug: "garage-conversions-cranleigh-permitted-development",
    title: "Garage conversions in Cranleigh: when permitted development covers it, and when it doesn't",
    category: "Planning & surveys",
    date: "2026-11-04",
    seoTitle: "Garage Conversions In Cranleigh: Planning And Building Regs",
    metaDescription:
      "Converting a Cranleigh garage into a room? What permitted development actually covers, the parking condition that catches people out, and what building control requires.",
    excerpt:
      "Converting a garage looks like the cheapest room you'll ever add — no foundations, no roof. The two things that actually decide whether it's simple are an old parking condition on the planning permission and a Building Regulations application most people forget to make.",
    imageAlt:
      "Illustration of a Cranleigh house split in two: the left half BEFORE showing a closed roller garage door with a question-mark badge reading PARKING CONDITION? CHECK THE PERMISSION, the right half AFTER showing the same opening bricked in with a window, and a floor cutaway inset below showing the existing concrete slab, a new damp-proof membrane, insulation and a raised floor finish.",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "porches-cranleigh-permitted-development",
      "extending-1930s-semi-cranleigh",
      "asbestos-survey-pre-2000-house",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Converting an integral or attached garage into a habitable room is usually **permitted development** in planning terms, provided the work stays internal — plus bricking up the door — and doesn't enlarge the building, per **Planning Portal**'s own guidance.",
          "The check almost everyone skips: look at the **original planning permission** for the house. Plenty of Cranleigh houses, including the [1930s semis](/blog/extending-1930s-semi-cranleigh) that make up so much of the town's housing stock, were granted permission on condition the garage is **permanently retained for parking** — and that condition outlives the decades, whatever the general permitted development rules say.",
          "Removing or varying that condition needs a formal application under **Section 73** of the Town and Country Planning Act 1990 — a **£86** fee for a householder application (from 1 April 2025, indexed from 1 April 2026) and an **8-week** statutory decision period, run before the conversion, not after.",
          "**Building Regulations approval is needed almost every time**, even where planning permission isn't, because turning a garage into a habitable room is treated as a material change of use. Expect a **Building Notice** fee of roughly **£450–£720** depending on the council, covering the floor, insulation and damp-proofing.",
          "The saving: apply for Building Control approval before work starts. Begin without it and most councils charge a **regularisation fee** — commonly around **1.4×** the normal Building Notice charge — on top of having to expose finished floors and walls again for inspection.",
        ],
      },
      {
        type: "p",
        text: "Converting the garage is one of the cheapest ways to add a room in Cranleigh — no foundations to dig, no roof to build, and usually no planning application either. That's exactly why it's also one of the easiest jobs to get wrong: because it looks so simple, people skip the two checks that actually decide whether it is, and only find out afterwards.",
      },
      {
        type: "p",
        text: "We get calls from two different points in that story. One is straightforward: someone wants a playroom, a home gym or an extra bedroom where the car used to go, and the quote gets agreed before anyone has measured the floor levels. The other call comes after the roller door is already bricked up and plastered over, when a mortgage valuer, a buyer's solicitor, or a letter from the council's enforcement team asks for the Building Regulations completion certificate nobody applied for — or points out that the planning permission for the house, granted decades ago, says the garage has to stay a garage.",
      },
      {
        type: "p",
        text: "Neither problem has anything to do with how good the finished room looks, and both are entirely avoidable. Settle the paperwork first and a garage conversion in Cranleigh is a few weeks' straightforward work. Settle it afterwards, and you're arguing with the council about something that's already built.",
      },
      { type: "h2", text: "Do I need planning permission to convert a garage in Cranleigh?" },
      {
        type: "p",
        text: "Mostly, no. Planning Portal's own guidance on garage conversions is clear that planning permission is not usually required, provided the work is internal and doesn't involve enlarging the building. Converting the inside of an integral or attached garage into a habitable room doesn't change its use in planning terms — it's still part of the same dwelling, not a new building or a change from one use class to another — so there's no planning application to make purely because a car has been replaced by a sofa.",
      },
      {
        type: "p",
        text: "Bricking up the garage door opening and fitting a window in its place is normally treated the same way, as long as it doesn't enlarge the building or materially alter its appearance beyond that one opening. That's different from a **conservatory, side extension or dormer**, which does enlarge the building and does need its own check against the usual permitted development limits.",
      },
      { type: "h2", text: "The condition nobody reads: garages 'retained for parking'" },
      {
        type: "p",
        text: "This is the trap a generic garage-conversion guide won't mention, because it has nothing to do with the General Permitted Development Order at all. Plenty of planning permissions — including ones granted decades ago for ordinary Cranleigh semis and estate houses — came with a condition that the garage be permanently retained and used for the parking of vehicles. Councils up and down the country deal with this constantly: committee reports routinely describe householders applying to remove or vary exactly this condition before a garage can be converted, because the condition keeps its legal force long after the house has changed hands several times over.",
      },
      {
        type: "p",
        text: "That condition overrides the general permitted development position. Where one exists, the fix is a formal application under **Section 73** of the Town and Country Planning Act 1990 to vary or remove it — officers typically weigh the parking lost against current parking standards and whatever else the drive or street can accommodate. The current fee for a householder Section 73 application is **£86** (from 1 April 2025, indexed from 1 April 2026), and it carries the same **8-week** statutory decision period as a standard householder application. The only way to know whether your garage carries this condition is to check the original decision notice, which Waverley's online planning register can usually produce even for a permission granted long before the house was bought.",
      },
      { type: "h2", text: "Does the Cranleigh Conservation Area, or a listed building, change anything?" },
      {
        type: "p",
        text: "For an ordinary internal conversion, generally not. We looked for a Waverley **Article 4 direction** removing permitted development rights for garage conversions anywhere in Cranleigh and found none — only two older, unrelated directions covering specific sites (land at Barhatch Lane, made in 1988, and Norley Farm, made in 2005 and since expired), neither touching garages. That's consistent with what [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) covers more broadly: the designation controls demolition, certain boundary walls and tree work, not routine internal conversions. Still worth a quick check with Waverley before you start, since directions can be added.",
      },
      {
        type: "p",
        text: "Listed buildings are a different matter entirely. Permitted development for garage conversions doesn't apply to a listed building at all — any alteration, however modest, can need **Listed Building Consent**, because the test is whether the work affects the building's special interest, not whether a casual look from the street would notice. A garage attached to one of the parish's roughly **81 listed buildings** needs that consent checked before anything is touched, whatever the GPDO says for everyone else.",
      },
      { type: "h2", text: "What does Building Control actually require for a garage conversion?" },
      {
        type: "p",
        text: "This is the step a surprising number of people skip entirely, assuming that because planning permission isn't needed, nothing is. It isn't true: converting a garage into a habitable room is treated as a **material change of use** under the Building Regulations, and that triggers its own approval — a **Building Notice** or Full Plans application to the council's building control team (or an approved inspector) — regardless of the planning position.",
      },
      {
        type: "p",
        text: "The floor is usually where the real work is. A garage slab is rarely insulated or damp-proofed to habitable-room standard, and it typically sits a step below the house's internal floor level at the kerb where the door used to be. Planning Portal's own building control guidance notes that the existing slab can often stay as a base, with a new damp-proof membrane introduced over it — a liquid membrane is the practical option on an existing slab — then insulation to meet **Approved Document L**, then a timber floor on battens or a screed finish on top. The upshot is almost always a higher finished floor level than the old garage floor, not a lower one, so headroom is something to check rather than assume.",
      },
      {
        type: "p",
        text: "Alongside the floor, Building Control will look at wall insulation and damp resistance, ventilation under **Approved Document F**, and any new electrics under **Part P** — particularly relevant if the garage currently houses the consumer unit, the boiler, or an outside tap that needs relocating before the room can be finished. None of this is unusual or expensive on its own; it's the kind of thing worth pricing into the quote from the start rather than discovering mid-build.",
      },
      {
        type: "quote",
        text: "The build itself is usually the easy part — a garage conversion is one of the quickest jobs we do. What costs people time is starting on the floor before checking two things: whether the original planning permission ties the garage to parking, and whether anyone's told Building Control it's happening at all. Both are a phone call, not a delay, if you make it first.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What does a garage conversion cost in Cranleigh?" },
      {
        type: "table",
        caption: "National trade-guide ranges — garage conversion isn't in our own pricing table, so get a site-specific quote.",
        head: ["Option", "Typical cost", "Notes"],
        rows: [
          ["Basic single garage, standard spec", "£6,000 – £10,000", "A typical 15–20m² garage; insulation, new floor, basic finish"],
          ["Integral or attached garage, full habitable spec", "£700 – £1,000 per m²", "Insulation, floor build-up, electrics, plastering and decoration"],
          ["Detached garage conversion", "£1,000 – £1,600 per m²", "More weatherproofing and new services run out from the house"],
          ["Building Control Building Notice fee", "£450 – £720", "Varies by council; pay before work starts, not after"],
          ["Regularisation fee, if work started without approval", "≈ 1.4× the Building Notice fee", "Avoided entirely by applying first"],
        ],
      },
      { type: "h2", text: "How long does it take, and when should I book it?" },
      {
        type: "table",
        caption: "A guide only — a parking condition, if one applies, is the step that adds real time.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Checking the original planning permission and any parking condition with Waverley", "A few days – 2 weeks", "Getting quotes"],
          ["Section 73 application to vary or remove a parking condition, if needed", "8 weeks (statutory)", "Nothing structural — starting work before it's lifted risks an enforcement notice"],
          ["Submitting a Building Notice", "Agreed before work starts; inspections through the build", "Design and material ordering"],
          ["Build — floor, insulation, new wall and window, first fix, finish", "3 – 6 weeks", "—"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Applying for Building Control approval before work starts avoids a **regularisation fee** — commonly around **1.4×** the usual Building Notice charge, so roughly £150–£250 on a typical conversion, on top of the inconvenience of opening up a finished floor for inspection. The bigger saving is checking for a parking condition first: a **£86** Section 73 application run before the build means an **8-week** wait happens on a drawing, not on a room you've already built and been asked to make good.",
      },
      {
        type: "p",
        text: "A garage conversion only stays the quick, cheap job it looks like on paper if the planning permission and the Building Regulations application both get checked before the first brick comes out — and that's exactly the kind of five-minute question worth putting to [builders in Cranleigh](/areas/cranleigh) alongside the quote, not after it.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to convert my garage in Cranleigh?",
        answer:
          "Usually not, provided the work is internal plus bricking up the door, and doesn't enlarge the building. Converting an integral or attached garage into a habitable room is normally permitted development under Planning Portal's own guidance — but check the two exceptions below first.",
      },
      {
        question: "What if the planning permission for my house says the garage must be kept for parking?",
        answer:
          "That condition overrides the general permitted development position. You'll need a Section 73 application to the council to vary or remove it before converting — currently £86 for a householder application, with an 8-week statutory decision period. Check the original decision notice on Waverley's planning register to see if your garage has one.",
      },
      {
        question: "Does a garage conversion need Building Regulations approval?",
        answer:
          "Almost always, yes, even when planning permission isn't needed. Converting a garage into a habitable room is a material change of use under the Building Regulations, requiring a Building Notice or Full Plans application covering the floor, insulation, damp-proofing, ventilation and electrics.",
      },
      {
        question: "What happens to the garage floor when it's converted?",
        answer:
          "The existing concrete slab usually stays as a base, with a new damp-proof membrane added over it, insulation to meet Approved Document L, and a timber or screed floor finish on top. The finished floor level typically ends up higher than the old garage floor, so headroom is worth checking rather than assuming.",
      },
      {
        question: "How much does a garage conversion cost in Cranleigh?",
        answer:
          "A basic single garage conversion typically runs £6,000–£10,000. A full habitable-spec conversion of an integral or attached garage is roughly £700–£1,000 per m², rising to £1,000–£1,600 per m² for a detached garage. Add a Building Control Building Notice fee of around £450–£720, and get a site-specific quote for the exact figure.",
      },
      {
        question: "Does the Cranleigh Conservation Area affect garage conversions?",
        answer:
          "Generally not for an ordinary internal conversion — we found no Waverley Article 4 direction removing permitted development rights for garages anywhere in Cranleigh. It's still worth a quick check with Waverley, and if the house is listed, Listed Building Consent can be needed regardless of the conservation area position.",
      },
    ],
    art: BLOG_ART["garage-conversions-cranleigh-permitted-development"],
  },
  {
    slug: "replacing-windows-cranleigh-conservation-area",
    title: "Replacing windows in a Cranleigh conservation area: what FENSA does and doesn't cover",
    category: "Heritage",
    date: "2026-11-02",
    seoTitle: "Replacing Windows In A Cranleigh Conservation Area",
    metaDescription:
      "Replacing windows in a Cranleigh conservation area? When you need planning permission or listed building consent, what a FENSA certificate actually covers, and what it costs.",
    excerpt:
      "A FENSA certificate proves the glazing meets Building Regulations — it says nothing about planning permission or listed building consent, and that gap is where a straightforward window job in Cranleigh goes wrong.",
    imageAlt:
      "Illustration of a Cranleigh cottage sash window split in two: the left pane labelled ORIGINAL with faint ripple lines, the right pane labelled SLIM DOUBLE GLAZING with the same glazing bars, a question-mark badge reading LISTED? ASK WAVERLEY FIRST above it, an amber tag reading FENSA = BUILDING REGS ONLY beside it, and a comparison box below listing secondary glazing, slim double glazing and standard double glazing.",
    related: [
      "cranleigh-conservation-area-consent",
      "re-roofing-cranleigh-cottage-conservation-area",
      "cranleigh-buildings-of-local-merit",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Replacing windows on an ordinary Cranleigh house is normally **permitted development**, even inside the conservation area — a conservation area designation alone doesn't remove that right. Only a specific **Article 4 direction** does, so ask **Waverley** whether one covers your street before ordering anything.",
          "If the house is one of Cranleigh's **81 listed buildings**, the test changes completely: **Listed Building Consent** can be needed even for double glazing designed to look identical to the original, because the question is whether the work affects the building's special interest, not whether it changes how it looks. Applications carry **no fee** and sit within an **8-week** statutory decision period.",
          "A **FENSA** certificate (or one from Certass, Assure, NAPIT or Certsure/NICEIC) only self-certifies that the glazing meets **Building Regulations Part L** — it has nothing to do with planning permission or listed building consent, and assuming it does is the single most expensive mix-up on this list.",
          "Standard double glazing runs roughly **£350–£900** per window fitted; slim-profile units that fit inside an existing historic frame are closer to **£600–£1,500**; secondary glazing — often the simplest route on a listed building — is typically **£300–£500**.",
          "The real saving: a FENSA (or other competent-person scheme) registered installer avoids the council building control application fee a non-registered install attracts, typically **£150–£250** for a handful of windows.",
        ],
      },
      {
        type: "p",
        text: "The call usually starts with a draught, or a pane that's gone cloudy, or a sash that won't stay up without a book wedged under it. The homeowner gets a few quotes, picks the one that sounds most straightforward, and is told the installer is FENSA registered, so that side of things is sorted. Then somebody — a neighbour, a solicitor doing a search, the installer themselves halfway through measuring up — mentions the house is listed, or sits inside the conservation area, and the straightforward job stops being straightforward.",
      },
      {
        type: "p",
        text: "That's not a surprise to us, but it's clearly a surprise to a lot of people, because it's one of the more common calls we get in Cranleigh: windows ordered, deposit paid, and then a question about listed building consent that should have been asked three months earlier. A FENSA certificate is real and it does something useful — it just isn't the something the homeowner assumed it was.",
      },
      {
        type: "p",
        text: "Settle the planning question before the windows are measured, not after they're made, and replacing windows in Cranleigh is one of the more predictable jobs on the list. Get it the other way round, and you're paying for a set of bespoke units you may not be allowed to fit.",
      },
      { type: "h2", text: "Do I need planning permission to replace windows in a Cranleigh conservation area?" },
      {
        type: "p",
        text: "Most of the time, no — not because conservation areas carry a special exemption for windows, but because the general permitted development rights for replacing windows on an ordinary house aren't automatically switched off by conservation area designation. **Schedule 2, Part 1, Class A** of the General Permitted Development Order covers alterations to a dwellinghouse, and routine window replacement — broadly the same style, material and opening pattern — usually falls within it, inside the conservation area or outside it.",
      },
      {
        type: "p",
        text: "What does remove that right is an **Article 4 direction** made specifically to withdraw it, typically covering a named street or area where the council has decided window replacement needs individual control. Waverley has made Article 4 directions in Cranleigh parish before, for other kinds of work, so the mechanism is established locally even where a current direction doesn't cover windows on a particular street. The only way to be certain for your own address is to ask Waverley's planning team directly before ordering — exactly the same caveat that applies to [re-roofing inside the conservation area](/blog/re-roofing-cranleigh-cottage-conservation-area).",
      },
      { type: "h2", text: "My house is listed — does that change things?" },
      {
        type: "p",
        text: "This is where the test flips entirely. Listed Building Consent isn't judged on whether the finished window looks the same from the pavement — it's whether the work affects the character of the building as a structure of special architectural or historic interest, which can catch changes nobody would notice from outside. Historic England's guidance, *Traditional Windows: Their Care, Repair and Upgrading* (2017), is blunt about the starting point: repair is almost always preferable to replacement, even on a later window, because it keeps original glass and joinery a modern unit can't reproduce.",
      },
      {
        type: "p",
        text: "Cranleigh parish has around **81 nationally listed buildings** — 80 Grade II and one Grade II*, the Church of St Nicolas — mostly 15th- to 17th-century timber-framed cottages, many refronted in brick or stone later on. Carrying out unauthorised works to any of them, including to the windows, is a criminal offence under the Planning (Listed Buildings and Conservation Areas) Act 1990. A Listed Building Consent application carries **no fee** and sits within the same **8-week** statutory decision period as a standard planning application, so the only real cost of asking first is the time it takes.",
      },
      {
        type: "p",
        text: "There's also the list that catches people out who've checked the national register and found nothing: Cranleigh's **174 Buildings of Local Merit**, a non-designated heritage list Waverley still weighs in its decisions even though it carries no national protection. A window on one of those doesn't need Listed Building Consent, but [the rest of what sits on that second list](/blog/cranleigh-buildings-of-local-merit) is worth fifteen minutes of reading before assuming an older, unlisted building is free of scrutiny.",
      },
      { type: "h2", text: "What does a FENSA certificate actually cover?" },
      {
        type: "p",
        text: "FENSA — the Fenestration Self-Assessment Scheme — is one of several competent person schemes authorised by the government to let registered installers self-certify that replacement windows and doors meet **Building Regulations**, instead of the homeowner applying separately to building control. Certass, Assure, NAPIT and Certsure (trading as NICEIC) do the same job under different names; what any of them issues is formally a Building Regulations Compliance Certificate, whichever scheme's name happens to be on it.",
      },
      {
        type: "p",
        text: "That certificate is about **Part L** — thermal performance, safety glazing, means of escape and ventilation — and nothing else. It says nothing about planning permission, Article 4 directions or Listed Building Consent, and a competent-person scheme has no power to grant any of those. Fit a Part L-compliant window on a listed building without consent, and the Building Regulations side of the job can be perfectly in order while the planning side is a criminal offence.",
      },
      {
        type: "quote",
        text: "The FENSA conversation and the listed building conversation are two completely different conversations, and the trouble starts when a homeowner's only had one of them. We'll always ask about the conservation area and the listing before we talk about the glass — it's a five-minute question that saves months, not a formality.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Standard double glazing, slim double glazing or secondary glazing — which one?" },
      {
        type: "p",
        text: "Three different products answer three different problems, and knowing which is being quoted matters as much as the price. **Standard double glazing** is a sealed unit roughly 24–28mm thick, built to meet the current **Approved Document L** standard of a maximum **1.4 W/(m²K)** whole-window U-value — fine for most houses, but thick enough to change the look of a historic frame, and the kind of change a conservation officer notices first.",
      },
      {
        type: "p",
        text: "**Slim double glazing** uses a sealed unit around 10–16mm thick, built to sit inside an existing historic frame without altering the glazing bars or sightlines. It's a genuinely useful middle ground, but Historic England's own guidance is careful not to oversell it: even a slim unit is still physically different from true historic glazing, and fitting one without altering frames or bars can still cause harm if it isn't handled well — it strengthens the case for consent, it doesn't remove the need to ask for it.",
      },
      {
        type: "p",
        text: "**Secondary glazing** — a separate, usually removable pane fitted inside the existing window rather than replacing it — is often the option conservation officers prefer, because the original window and its glass stay completely untouched. Whether it still needs Listed Building Consent varies by council and by how reversible the installation is, so it's worth confirming rather than assuming it's automatically exempt.",
      },
      { type: "h2", text: "What does it cost to replace or upgrade windows in Cranleigh?" },
      {
        type: "table",
        caption: "National trade-guide ranges, supply and fitted — windows aren't in our own pricing table, so get a site-specific quote.",
        head: ["Option", "Typical cost per window", "Notes"],
        rows: [
          ["Standard uPVC double glazing", "£350 – £900", "New frame; Part L-compliant; the biggest visual change on a period house"],
          ["Slim double glazing (into existing frame)", "£600 – £1,500", "Keeps the original sightlines; still a material change Historic England flags"],
          ["Secondary glazing", "£300 – £500", "Often preferred where listed; confirm the consent position with Waverley"],
          ["New timber sash, double-glazed", "£1,200 – £2,500", "Full replacement sash; typical where frames have failed beyond repair"],
          ["Building control fee (non-FENSA install)", "£150 – £250", "Avoided by using a FENSA or other competent-person registered installer"],
        ],
      },
      { type: "h2", text: "How long does it take, and when should I book it?" },
      {
        type: "table",
        caption: "A guide only — actual timescales depend on whether Listed Building Consent is needed.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Checking listed status and any Article 4 direction with Waverley", "A few days – 2 weeks", "Getting quotes"],
          ["Listed Building Consent, if needed", "8 weeks (statutory)", "Nothing — ordering bespoke units before consent risks a wasted deposit"],
          ["Measuring and manufacturing standard or slim units", "4 – 8 weeks", "The consent process, if one is running"],
          ["Installation", "1 – 3 days for a typical house", "—"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Using a FENSA (or other competent-person scheme) registered installer sidesteps the council's building control application fee — typically **£150–£250** for a handful of windows. Checking the listed and conservation position before ordering avoids a far larger cost: a bespoke slim-glazing order placed before anyone applied for the **8-week** consent it turns out to need, which on a weather-sensitive job is often the difference between finishing before winter and living with a boarded-up opening.",
      },
      {
        type: "p",
        text: "Windows are one of the few jobs on a Cranleigh house where the glass is rarely the hard part — it's knowing which permission, if any, sits behind it, and that's exactly the kind of survey-first conversation worth having with [builders in Cranleigh](/areas/cranleigh) before a single unit is measured.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to replace windows in a Cranleigh conservation area?",
        answer:
          "Usually not. Routine window replacement on an ordinary house is normally permitted development, and conservation area designation alone doesn't remove that right. An Article 4 direction covering your specific street is what would change that, so check with Waverley before ordering.",
      },
      {
        question: "My house is listed — can I still fit double glazing?",
        answer:
          "Often, yes, but it usually needs Listed Building Consent first, even if the glazing is designed to look identical to the original. The test is whether the work affects the building's special interest, not whether it changes the view from the street. Applications are free and carry an 8-week statutory decision period.",
      },
      {
        question: "What does a FENSA certificate actually prove?",
        answer:
          "That the replacement windows meet Building Regulations, mainly Part L for thermal performance and safety glazing. It says nothing about planning permission, Article 4 directions or Listed Building Consent — those are separate regimes a FENSA certificate has no bearing on.",
      },
      {
        question: "What's the difference between slim double glazing and secondary glazing?",
        answer:
          "Slim double glazing replaces the glass within the existing frame using a thinner sealed unit, around 10–16mm, to preserve the original sightlines. Secondary glazing adds a separate inner pane without touching the existing window at all, which is why it's often the option conservation officers prefer on a listed building.",
      },
      {
        question: "How much does it cost to replace windows in Cranleigh?",
        answer:
          "Standard double glazing typically runs £350–£900 per window fitted. Slim units that fit into an existing historic frame cost roughly £600–£1,500, and secondary glazing is usually £300–£500. Get a site-specific quote, since condition and access affect the price.",
      },
      {
        question: "How long does Listed Building Consent take for windows?",
        answer:
          "Applications sit within an 8-week statutory decision period and carry no fee. Ordering bespoke glazing before consent is granted risks a wasted deposit if the design has to change, so it's worth checking with Waverley before windows are measured, not after.",
      },
    ],
    art: BLOG_ART["replacing-windows-cranleigh-conservation-area"],
  },
  {
    slug: "scaffolding-licence-pavement-neighbour-access",
    title: "Scaffolding on the pavement: the licence, the cost and the neighbour conversation",
    category: "Planning & surveys",
    date: "2026-10-30",
    seoTitle: "Scaffolding On The Pavement In Surrey: The Licence You Need",
    metaDescription:
      "Scaffolding on the pavement needs a licence from Surrey County Council, not a pavement licence — plus what it costs, and what to agree with the neighbour first.",
    excerpt:
      "A scaffold on the pavement needs its own licence from Surrey County Council, not the \"pavement licence\" most searches turn up — and a scaffold that crosses onto next door's land needs the neighbour's say, not a form at all.",
    imageAlt:
      "Illustration of a house with scaffolding erected over a pavement on the left, covered by a hazard-striped pedestrian tunnel and labelled 'licensed by Surrey County Council' beside a green tick, and a scaffold pole oversailing a dashed boundary fence into a neighbour's garden on the right, marked with an amber warning badge reading 'oversailing next door — ask first'.",
    related: [
      "party-wall-notice-timing",
      "extending-1930s-semi-cranleigh",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Scaffolding standing on a public footway or road is governed by **Section 169 of the Highways Act 1980**, which makes it an offence to put scaffolding, hoarding or building materials on the highway without the highway authority's written licence — and for a Cranleigh project that authority is **Surrey County Council**, not Waverley Borough Council, who only handle planning and building control.",
          "What most people search for as a \"pavement licence\" is something else entirely. The real **Pavement Licence**, under the Business and Planning Act 2020, only covers removable café and restaurant furniture on the pavement — searching that term when you mean scaffolding sends the question to the wrong council department.",
          "Surrey's current fee for a scaffolding or hoarding licence is **£194 for a 28-day period**; a builder's skip on the highway needs its own, separate **£134** licence, on top of a one-off company registration.",
          "A scaffold that stands on, or overhangs, a neighbour's garden or drive needs their agreement first. Oversailing someone's airspace without asking can be trespass, under the scaffolding industry's own guidance, whatever the Party Wall Act does or doesn't cover.",
          "A short conversation and a written access agreement, settled before the scaffold is booked, costs nothing. Finding out it needs moving once it's up can mean a week of delay and the licence fee paid twice.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes two or three days before the scaffold is due up, when someone finally reads the quote properly and spots a line that says \"pavement licence not included.\" Nine times out of ten they've looked it up, landed on a council page about outdoor café seating, and concluded the builder is trying to charge for nothing. The scaffold still needs a licence. It just isn't that one.",
      },
      {
        type: "p",
        text: "It's an easy mix-up, because \"pavement licence\" is a real term — it was all over the news during the pandemic, when it let pubs and cafés put tables outside — and it has nothing to do with scaffolding whatsoever. The permission a Cranleigh extension actually needs for scaffolding on the highway comes from a different Act, is issued by a different council, and has its own fee, and almost nobody mentions it until the scaffolding lorry is already booked.",
      },
      {
        type: "p",
        text: "The other conversation that gets left too late is the one with next door, because a scaffold rarely sits neatly inside your own boundary. If it has to stand on, or lean over, the neighbour's drive or garden to reach the back of the house, no council licence covers that at all — it's a conversation you have to have yourself, and getting it wrong can cost more time than the planning application did.",
      },
      { type: "h2", text: "Do I need a licence to put scaffolding on the pavement outside my house?" },
      {
        type: "p",
        text: "Yes, and the rule is wider than most people expect. Section 169 of the Highways Act 1980 makes it an offence to deposit building materials or equipment, or to erect scaffolding, hoarding or any other structure, on a public highway without the written permission of the highway authority — and in law, \"highway\" includes the pavement and the verge, not just the carriageway cars drive on.",
      },
      {
        type: "p",
        text: "The detail that trips people up locally is which council that actually is. Waverley Borough Council handles planning permission and building control for a Cranleigh project, but it has no say over what happens on the public highway. That's **Surrey County Council**, as the county highway authority, and it's Surrey — not Waverley — who issues the scaffolding licence, sets the fee, and can require unlicensed scaffolding to come down.",
      },
      { type: "h2", text: "Isn't that the same thing as a \"pavement licence\"?" },
      {
        type: "p",
        text: "No, and it's worth being precise about this, because the wrong search term sends an application to the wrong department. The Pavement Licence most people find online comes from the **Business and Planning Act 2020**, made a permanent fixture by the Levelling Up and Regeneration Act 2023. It exists for one purpose: letting a food or drink business put removable furniture — tables, chairs, planters — on the pavement outside its own premises, with fees capped at £500 for a first application and £350 for a renewal. It has nothing to do with scaffolding, hoarding, skips or building materials of any kind.",
      },
      {
        type: "p",
        text: "What a homeowner actually needs for scaffolding on the highway is usually called a scaffolding licence, a hoarding licence, or a highway licence, depending on the council — all three names describe the same Section 169 permission. If a search turns up anything about outdoor seating or hospitality, it's the wrong licence; the right one sits on a council's roads and highways pages, not its licensing pages for businesses.",
      },
      {
        type: "table",
        caption: "Two genuinely different schemes that happen to share a nickname — check you're applying for the right one.",
        head: ["Scheme", "What it covers", "Who grants it in Cranleigh", "Typical fee"],
        rows: [
          ["Scaffolding / hoarding licence (Highways Act 1980, s.169)", "Scaffolding, hoarding, skips and building materials on the highway", "Surrey County Council, the highway authority", "£194 per 28 days (scaffolding); £134 per 28 days (skip)"],
          ["Pavement Licence (Business and Planning Act 2020)", "Removable tables, chairs and planters outside a food or drink business", "Waverley Borough Council, the licensing authority", "Capped at £500 (new) / £350 (renewal)"],
        ],
      },
      { type: "h2", text: "What does a scaffolding licence cost in Surrey, and how long does it take?" },
      {
        type: "p",
        text: "The figures below come from Surrey County Council's own published highway fees and charges schedule, which covers scaffolding, hoarding and skips on any road it is the highway authority for — including every street in Cranleigh.",
      },
      {
        type: "table",
        caption: "Surrey County Council's published highway fees — confirm the current figure before applying, since fees are reviewed annually.",
        head: ["Licence", "Fee", "Period covered", "What it's for"],
        rows: [
          ["Scaffolding or hoarding licence", "£194", "28 days, renewable", "Any scaffold, hoarding or structure placed on the public highway"],
          ["Skip licence", "£134", "Up to 28 days", "A builder's skip placed on the highway rather than entirely on your own drive"],
          ["Skip company registration", "Roughly £100, one-off", "N/A", "Required once, before a registered skip firm can apply for individual skip licences"],
        ],
      },
      {
        type: "p",
        text: "Surrey doesn't publish a fixed guaranteed turnaround, so the safest working rule — the one most scaffolding contractors build into their own programme — is to apply at least two weeks before the scaffold is due up, and treat anything shorter as a risk to the start date rather than a formality.",
      },
      { type: "h2", text: "What if the scaffolding has to stand on, or lean over, next door's garden?" },
      {
        type: "p",
        text: "The Surrey licence only covers the public highway. It says nothing at all about private land, so if the scaffold needs a foot plate on the neighbour's drive, or a tube reaching over their fence to get at a gable end, that is a private matter between neighbours, not something any council permission settles for you.",
      },
      {
        type: "p",
        text: "The scaffolding industry's own guidance is direct about this. NASC's CG27:25 guidance on third-party walls, issued September 2025, confirms that ownership of a property generally includes the airspace above it, and that putting up scaffolding which oversails a neighbour's airspace without asking — even where nothing physically touches their ground — can amount to trespass. Its advice is to agree a written licence or access agreement with the neighbour before the scaffold goes up, covering where it stands, how long it stays, and what happens if the job overruns.",
      },
      {
        type: "p",
        text: "The Access to Neighbouring Land Act 1992 sometimes gets raised as a fallback, but it is narrower than people assume. It only lets an owner apply to the county court for an order to carry out **\"basic preservation works\"** — repair and maintenance, broadly — and the court can still refuse if access would unreasonably disturb the neighbour's own use of their land. A new extension is an improvement, not a preservation job, so for most of the scaffolding that actually needs crossing a boundary in Cranleigh, this Act is not the answer.",
      },
      {
        type: "p",
        text: "Where the building work itself is notifiable under the Party Wall etc. Act 1996 — cutting into a shared wall, or excavating close to a neighbour's foundations — that Act does give a right to enter the neighbouring land to carry out the notified work, on its own notice period; [we've covered that timetable in full elsewhere](/blog/party-wall-notice-timing). But that right runs with the notifiable work itself, not with wherever a scaffold happens to be most convenient to stand, so a separate, direct conversation about where the scaffold sits is still worth having even on a job that is also serving party wall notices.",
      },
      { type: "h2", text: "Can a neighbour simply refuse?" },
      {
        type: "p",
        text: "In most cases, yes, and there is often no legal lever to make them say yes instead. Once it's established that the Access to Neighbouring Land Act 1992 doesn't apply to an extension or renovation, there is no separate statutory right forcing a neighbour to allow scaffolding onto their land or into their airspace — it comes down to agreement, or to redesigning the scaffold so it doesn't need one.",
      },
      {
        type: "p",
        text: "The practical fallback is a cantilever, or \"beam\", scaffold — a rig that is built up and anchored entirely within your own boundary, then projects out over the gap to reach the upper storey without any leg, foot plate or tie standing on the neighbour's land. It costs more to hire than a standard independent scaffold tied back in the ordinary way, but it avoids the whole question, and it is almost always cheaper than a stop-work argument halfway through the job.",
      },
      {
        type: "quote",
        text: "Most neighbours say yes to a scaffold standing on their drive for six weeks without a second thought, if you ask before the lorry turns up and put it in writing. The ones who say no have almost always had scaffolding dumped on them before with no warning, no agreement and no end date. **A cantilever scaffold costs more to hire than a standard one, but it's a lot cheaper than a redesign halfway through the job because somebody never had that conversation.**",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Settling where the scaffold will actually stand — on your own land, on the highway with Surrey's **£194** licence, or on the neighbour's with their written consent — before it's booked avoids the two most common ways this costs real money. Unlicensed scaffolding found on the highway can mean paying the **£194** fee a second time while the job stands idle for the best part of a **week** sorting it out. A neighbour's late refusal can mean re-hiring as a cantilever rig partway through a job, which typically adds several hundred pounds to the scaffolding bill alone, money a five-minute conversation beforehand avoids entirely.",
      },
      { type: "h2", text: "What actually happens if scaffolding goes up on the highway without a licence?" },
      {
        type: "p",
        text: "It's a criminal offence under Section 169, not just a paperwork gap. Surrey County Council, as the highway authority, can require unlicensed scaffolding, hoarding or materials to be removed, and the person responsible for putting them there can be prosecuted. In practice, the more common consequence on a residential job is simpler and still expensive: a site visit, a stop notice, and a scaffold that has to be taken down and re-erected once the licence is actually in place — a week lost for the sake of a form that costs less than a day's scaffolding hire.",
      },
      {
        type: "p",
        text: "None of this is a reason to put off a build that needs scaffolding — most Cranleigh projects get a Surrey licence and a straightforward yes from the neighbour inside a fortnight, once someone actually asks at the right moment, rather than after the lorry has already turned up. It's worth raising with [builders in Cranleigh](/areas/cranleigh) at the same time as the scaffolding quote, so the highway licence, the neighbour's consent and the start date all land in the same week.",
      },
    ],
    faqs: [
      {
        question: "Do I need a licence to put scaffolding on the pavement outside my house?",
        answer:
          "Yes. Section 169 of the Highways Act 1980 makes it an offence to erect scaffolding, hoarding or building materials on a public highway, which includes the pavement, without the highway authority's written licence. In Cranleigh that authority is Surrey County Council, and the current fee is £194 for a 28-day period.",
      },
      {
        question: "Is a scaffolding licence the same as a pavement licence?",
        answer:
          "No. The Pavement Licence most searches turn up comes from the Business and Planning Act 2020 and only covers removable furniture outside a food or drink business, with fees capped at £500 for a new application. Scaffolding on the highway is a different permission entirely — a scaffolding, hoarding or highway licence under Section 169 of the Highways Act 1980, granted by Surrey County Council rather than Waverley Borough Council.",
      },
      {
        question: "How much does a scaffolding licence cost in Surrey?",
        answer:
          "Surrey County Council's published fee is £194 for a 28-day scaffolding or hoarding licence. A builder's skip placed on the highway needs its own separate £134 licence, and a skip company must also pay a one-off registration of roughly £100 before it can apply.",
      },
      {
        question: "Can my neighbour refuse to let scaffolding stand on or overhang their garden?",
        answer:
          "Generally yes. The Access to Neighbouring Land Act 1992 only covers basic preservation and repair works, not an extension or renovation, so it rarely gives a legal right to insist on access. Oversailing a neighbour's airspace without their agreement can itself amount to trespass, so a written access agreement, or a cantilever scaffold that avoids their land entirely, is the usual route if they say no.",
      },
      {
        question: "Does the Party Wall Act cover access for scaffolding?",
        answer:
          "Only indirectly. The Party Wall etc. Act 1996 gives a right to enter neighbouring land to carry out work that is itself notifiable under the Act — cutting into a shared wall, or excavating close to a neighbour's foundations — on its own notice period. It doesn't automatically cover a scaffold standing on next door's land for the whole job, so that still needs its own agreement even where party wall notices have been served.",
      },
      {
        question: "What happens if scaffolding goes up on the highway without a licence?",
        answer:
          "It's an offence under Section 169 of the Highways Act 1980. Surrey County Council can require it to be removed, and in practice a residential job is more likely to get a stop notice and have to take the scaffold down and re-erect it once a licence is granted — usually costing around a week, for a fee that is less than a day's scaffolding hire.",
      },
    ],
    art: BLOG_ART["scaffolding-licence-pavement-neighbour-access"],
  },
  {
    slug: "balconies-roof-terraces-cranleigh-permitted-development",
    title: "Balconies, Juliet balconies and roof terraces on a Cranleigh extension: the permitted development trap",
    category: "Planning & surveys",
    date: "2026-10-28",
    seoTitle: "Balcony Or Roof Terrace In Cranleigh: The Planning Rules",
    metaDescription:
      "A balcony or roof terrace on a Cranleigh extension almost always needs full planning permission — even when the extension below it didn't.",
    excerpt:
      "An extension can go up as permitted development with no application at all — but add a balcony, Juliet balcony or roof terrace to it, and a completely separate rule applies, with no size exemption and an expensive way to find that out too late.",
    imageAlt:
      "Illustration of a Cranleigh house's rear elevation with two first-floor glazed doors above a single-storey flat-roofed extension: the left door has a Juliet balcony — a railing flush to the wall with a green tick labelled 'Juliet — no platform, no permission' — and the right door has a glass-balustraded deck projecting out over the flat roof, a dashed line marking the 0.3 metre raised-platform threshold and an amber warning badge labelled 'balcony or terrace — planning permission needed'.",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "cranleigh-conservation-area-consent",
      "porches-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Under **Class A** of the Town and Country Planning (General Permitted Development) (England) Order 2015, **\"the construction or provision of a veranda, balcony or raised platform\"** is specifically excluded from permitted development — there's no size threshold that brings it back in, so a single balcony the width of one window needs the same full application as an eight-metre terrace.",
          "A **raised platform** is anything over **0.3 metres** (roughly a foot) above the ground immediately below it. A true **Juliet balcony** — a rail or glazed balustrade across a door opening with no floor to step out onto — has no platform at all, so it generally sits outside the rule entirely.",
          "The classic trap: a single-storey rear extension with a **flat roof** can go up as permitted development, but deciding afterwards to use that roof as a **terrace** is separate development in its own right, and needs its own full planning permission whatever the extension below it needed.",
          "**Overlooking** a neighbour's garden or windows is the most common reason a balcony or terrace runs into trouble with Waverley Borough Council — a design with privacy screening built in from the start goes through with far less back-and-forth than one that arrives as an afterthought.",
          "Submitting a screened design from the outset costs one **£548** planning fee and an **eight-week** wait. Building first and being asked to regularise it risks a second fee, a possible refusal, and a written representations appeal running to a median of around **12 weeks** on top.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes after the glass has been measured. A single-storey rear extension has gone up in Cranleigh exactly as planned — permitted development, no application, no drama — and now there's a flat roof outside the bedroom above it, just asking to become a terrace. A frameless glass balustrade gets quoted, a door gets ordered to open onto it, and then someone mentions the word \"planning\" and the whole thing stops.",
      },
      {
        type: "p",
        text: "It catches people because the extension below and the balcony above look like one project, and under the rules they are not. One sits inside Class A of the General Permitted Development Order and usually needs no application at all. The other is specifically carved out of that same right, whatever size it is, and needs full planning permission from Waverley Borough Council before a single baluster goes up.",
      },
      {
        type: "p",
        text: "This is about where that line actually falls — a true Juliet balcony on one side of it, a roof terrace or a stepped-out balcony on the other — and what getting it right costs in money and weeks, rather than finding out from an enforcement letter after the glass is already fitted.",
      },
      { type: "h2", text: "Why does a balcony always need planning permission, whatever the size?" },
      {
        type: "p",
        text: "Permitted development for a house extension comes from Class A of the Town and Country Planning (General Permitted Development) (England) Order 2015. It's what lets most single-storey rear extensions, and many two-storey ones, go up without an application — but the Order itself specifically excludes \"the construction or provision of a veranda, balcony or raised platform\" from that right. There's no size threshold that brings a balcony back inside permitted development, the way there is for a porch or a garden room: a small wrought-iron balcony the width of one window needs exactly the same full application as a wide roof terrace.",
      },
      {
        type: "p",
        text: "The Order also defines what counts as a **raised platform**: anything over **0.3 metres** — roughly a foot — above the ground immediately below it, measured from the highest point of that ground. Decking, a step-out platform, a terrace built up on the flat roof of an extension — all of it is caught the moment it rises above that height, whether or not it has a rail around it.",
      },
      { type: "h2", text: "So what's actually different about a Juliet balcony?" },
      {
        type: "p",
        text: "A Juliet balcony is a safety rail or glazed balustrade fixed across a door opening, with no floor projecting beyond the wall to step out onto — you open the doors, you get the view and the air, you don't go anywhere. Because there's no platform, it falls outside the Class A exclusion and is generally treated, in Planning Portal's own guidance, as part of the window or door opening rather than a balcony in its own right — usually no planning permission needed for the rail itself.",
      },
      {
        type: "p",
        text: "The trap is how easily that tips over. A Juliet balcony with even a shallow run of decking in front of it — enough to stand on, rather than just lean over — stops being a Juliet balcony and becomes a raised platform, caught by exactly the same rule as a full-width terrace. There's no halfway category: the test is whether there's a floor to stand on outside the building line, not how wide it is.",
      },
      { type: "h2", text: "The flat-roof trap: when the extension below is permitted development and the terrace above isn't" },
      {
        type: "p",
        text: "This is the one that catches most Cranleigh extensions, because it's two different pieces of development stacked on the same structure. A single-storey rear extension with a flat roof can tick every box in Class A — height, depth, materials — and go up with no application at all. Deciding afterwards to use that flat roof as a terrace for the room above is a second, separate piece of development, assessed entirely on its own merits, and it needs planning permission regardless of how uncontroversial the extension below it was.",
      },
      {
        type: "p",
        text: "It isn't just a paperwork formality, either. Once there's an application on the table, Waverley will look at the terrace as a new, elevated outdoor space in its own right — what it overlooks, how it's screened, and whether a boundary wall or trellis needs adding as a condition of approval. None of that gets asked, or answered, by the extension's own permitted development rights.",
      },
      { type: "h2", text: "Will a balcony or terrace be refused because of overlooking?" },
      {
        type: "p",
        text: "Overlooking a neighbour's garden or windows is the single most common reason a balcony or roof terrace application runs into trouble, in Cranleigh or anywhere else. An elevated platform sees over fences and hedges that would otherwise block a ground-floor view entirely, so it's judged on the loss of privacy it causes, not just its size or position. A design that builds in privacy screening from the start — an angled or obscure-glazed side panel, or a raised balustrade that limits the sightline rather than a full glass balustrade — goes through with far less back-and-forth than one that arrives as an afterthought and gets a screening condition bolted on at decision stage.",
      },
      { type: "h2", text: "What about a balcony in the Cranleigh Conservation Area, or on a listed cottage?" },
      {
        type: "p",
        text: "Cranleigh's conservation area covers the High Street, designated in October 1973 and extended twice since, and a balcony or terrace visible from the street or a public viewpoint gets an extra layer of design scrutiny there on top of the ordinary overlooking test — a contemporary glass balustrade bolted to a timber-framed or brick cottage front is a much harder design conversation than the same thing at the back of a 1930s semi well away from the conservation area boundary.",
      },
      {
        type: "p",
        text: "On one of the parish's roughly 81 listed buildings, it's a different regime again. Listed Building Consent is required for anything affecting a listed building's character, inside or outside the conservation area, and a balcony fixed to a listed elevation needs that consent in addition to, not instead of, planning permission for the structure itself — altering a listed building without it is a criminal offence, not just a planning breach.",
      },
      { type: "h2", text: "What does doing it properly cost, and how long does it take?" },
      {
        type: "table",
        caption: "Guide figures for England from 1 April 2026 — confirm the current fee and timescale with Waverley Borough Council before applying.",
        head: ["Route", "Typical cost", "What it settles"],
        rows: [
          ["Full householder planning permission (balcony, terrace or raised platform)", "£548, rising to roughly £575 from 8 December 2026", "The only route for any balcony, veranda or raised platform over 0.3m — no size exemption applies"],
          ["Listed Building Consent (listed property only)", "No fee", "Required alongside planning permission for any balcony fixed to a listed building's elevation"],
          ["Standard decision timescale", "Up to 8 weeks from a valid application", "Waverley's statutory target for a householder decision"],
          ["Appeal against refusal (written representations)", "No fee, but a median of around 12 weeks to a decision (Dec 2025 Planning Inspectorate figures)", "Only worth pursuing where the scheme can genuinely address the original reason for refusal"],
        ],
      },
      {
        type: "p",
        text: "Those figures make the order of operations fairly obvious: a privacy-screened design submitted as a full application from the outset costs the same £548 fee as a bare glass balustrade that gets refused and has to be redesigned and resubmitted — the difference is doing it once.",
      },
      {
        type: "quote",
        text: "I've fitted plenty of glass balustrades onto flat roofs in Cranleigh that went through planning without a murmur, because the screening was on the drawing from day one. The ones that cause grief are always the same shape: the extension's finished, the client's fallen in love with the idea of standing out there with a coffee, and nobody's asked Waverley yet. **A balcony is the cheapest thing on the job to design properly, and the most expensive thing to argue about after it's built.**",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Submitting a balcony or terrace as part of the original extension application, with privacy screening designed in, costs one **£548** planning fee and roughly an **eight-week** wait. Building it first and being asked by Waverley to regularise it afterwards risks a second decision cycle, a possible refusal, and — if it comes to that — a written representations appeal running to a median of around **12 weeks** on top, with no guarantee of a different answer at the end of it.",
      },
      {
        type: "p",
        text: "None of this is a reason to leave a flat roof unused — most Cranleigh roof terraces go through without objection once the overlooking question is answered on the drawing rather than at the enforcement stage. It's worth raising at the same time as the extension design with [builders in Cranleigh](/areas/cranleigh), so the terrace is costed, screened and applied for alongside the room below it, not added as an afterthought once the scaffolding's already down.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a Juliet balcony in Cranleigh?",
        answer:
          "Not usually. A Juliet balcony is a safety rail or glazed balustrade across a door opening with no floor to step out onto, and because there's no platform it falls outside the General Permitted Development Order's balcony exclusion. The moment any decking or platform is added in front of it — enough to stand on rather than just lean against — it becomes a raised platform and needs full planning permission like any other balcony.",
      },
      {
        question: "Can I turn the flat roof of my extension into a terrace without planning permission?",
        answer:
          "No. Even where the extension itself was built entirely as permitted development, using its flat roof as a terrace is separate development and is specifically excluded from permitted development rights under Class A of the GPDO. It needs its own full planning application to Waverley Borough Council, whatever the extension below it needed.",
      },
      {
        question: "What counts as a raised platform under permitted development rules?",
        answer:
          "Any platform, deck or terrace higher than 0.3 metres — roughly a foot — above the ground immediately below it, measured from the highest point of that ground. Anything at or under that height generally isn't caught by the exclusion; anything above it needs planning permission regardless of size, position, or whether it has a balustrade around it.",
      },
      {
        question: "Will a balcony be refused because it overlooks my neighbour's garden?",
        answer:
          "It can be. Loss of privacy from an elevated viewpoint is the most common reason a balcony or terrace application runs into objections, because it sees over boundaries that would otherwise block a ground-floor view. Designing in privacy screening — an angled or obscure-glazed side panel, or a balustrade that limits the sightline — from the start of the application usually avoids a refusal or a screening condition added later.",
      },
      {
        question: "Does a balcony on a listed Cranleigh cottage need separate consent?",
        answer:
          "Yes. Listed Building Consent is required for any work affecting the character of one of the parish's roughly 81 listed buildings, inside or outside the conservation area, and it's needed in addition to planning permission for the balcony itself. Carrying out the work without it is a criminal offence, not simply a planning breach.",
      },
      {
        question: "How much does planning permission for a balcony or terrace cost, and how long does it take?",
        answer:
          "The standard householder planning fee applies — £548, rising to roughly £575 from 8 December 2026 — with a statutory target of up to eight weeks for a decision. There's no separate, cheaper route for a balcony specifically, because the GPDO gives it no size-based exemption at all.",
      },
    ],
    art: BLOG_ART["balconies-roof-terraces-cranleigh-permitted-development"],
  },
  {
    slug: "home-office-outbuilding-business-use-cranleigh",
    title: "Home offices and outbuildings for business use: when a Cranleigh garden room needs a change of use",
    category: "Planning & surveys",
    date: "2026-10-26",
    seoTitle: "Garden Office For Business Use: Do You Need Permission?",
    metaDescription:
      "A garden office or outbuilding is usually permitted development — but running a client-facing business from one can need its own planning permission. Here's the test.",
    excerpt:
      "A garden room built as permitted development is only lawful for a use that stays ancillary to the house — and a real business, with clients, staff or vans calling, can be a separate planning question entirely, whatever the building's own paperwork says.",
    imageAlt:
      "Illustration of two identical garden cabins side by side in a back garden: the left one showing a desk and laptop through the window with a green tick and the caption 'working from home — ancillary, no application', the right one showing a reception counter, a waiting client and a delivery van beside it with an amber question-mark badge and the caption 'clients, staff or vans — check first', separated by a dashed vertical divider",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "annexes-multigenerational-living-cranleigh",
      "cranleigh-conservation-area-consent",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A garden office, workshop or converted garage built as permitted development under **Class E** is only lawful for a use that stays **incidental to the house as a home**. Running a genuine business from one can tip it into a **material change of use** that needs its own planning permission, whatever the building's size.",
          "There's no fixed headcount or client number that decides it. Planning Portal's own test asks whether the home stops being used mainly as a private residence, whether the business brings a marked rise in traffic or callers, whether the activity is unusual for a residential street, and whether it disturbs neighbours — any one \"yes\" and permission is probably needed.",
          "A business using only a small part of the home, taking no visiting clients, employing nobody else on site and needing no unusual alterations usually stays under council tax alone. Cross those lines and the **Valuation Office Agency** can rate part of the property separately for **business rates**, on top of the council tax on the rest.",
          "A lawful garden office doesn't pre-approve whatever happens inside it. The building can be entirely lawful under Class E while the use carried on inside it becomes unlawful later, purely because of how it's actually run.",
          "A **Certificate of Lawfulness of Proposed Use**, at roughly **£305**, settles the question in writing before the first paying client walks up the garden path — a fraction of the full application fee, and far cheaper than finding out from an enforcement visit after the bookings have started.",
        ],
      },
      {
        type: "p",
        text: "The call comes from someone who's already fitted out the garden room beautifully. Insulated, powered, a proper floor — a driving instructor's paperwork desk, a dog groomer's table and bath, a hairdresser's second chair. The building itself went up as permitted development months ago, no application needed, no problem. What nobody checked is whether turning it into somewhere clients actually come is a different question from the one the garden room answered.",
      },
      {
        type: "p",
        text: "It is, and it catches people because the two questions look identical from the garden. One is \"can I put this building here\" — governed by Class E of the General Permitted Development Order, which most garden offices clear comfortably on size and position alone; [we've covered those limits in full elsewhere](/blog/garden-rooms-cranleigh-permitted-development). The other is \"can I run this business from it\" — a question about use, not structure, and the planning system draws a real line between a freelancer quietly answering email from a garden shed and a business that brings clients, vans or extra traffic to an otherwise ordinary Cranleigh street.",
      },
      {
        type: "p",
        text: "Both questions matter, and they're answered by completely different parts of the rules. This is about the second one — when working from a garden room, home office or converted garage crosses from \"nobody needs to know\" into \"the council needs to know\", what that then costs in planning fees, and the separate, easily missed point that it can also change what you pay to the council every year.",
      },
      { type: "h2", text: "Is it a planning problem to work from my own garden office in Cranleigh?" },
      {
        type: "p",
        text: "Not on its own, and this is worth saying plainly because people often assume the opposite. Working from home — sitting at a laptop, taking calls, doing the books — has never needed planning permission, in a spare bedroom or a garden office alike. Government guidance on home-based business is explicit that the planning system doesn't treat ordinary homeworking as development at all.",
      },
      {
        type: "p",
        text: "Where it gets more specific is **Class E** of the Town and Country Planning (General Permitted Development) Order 2015, the right that lets most garden rooms, sheds and converted garages go up without an application in the first place. That right is conditional: it covers a building \"required for a purpose **incidental to the enjoyment of the dwellinghouse** as such\" — home office work that stays ancillary to living in the house, in the same bracket as a home gym or a hobby room. It was never meant to authorise a separate commercial premises in a garden.",
      },
      { type: "h2", text: "What actually turns a home business into a material change of use?" },
      {
        type: "p",
        text: "There's no single number — no fixed count of clients, vans or hours — that the planning system uses to decide this. Planning Portal's own guidance on working from home sets out the test as four questions, and a \"yes\" to any one of them means permission is probably needed:",
      },
      {
        type: "ul",
        items: [
          "Will the home stop being used **mainly as a private residence**?",
          "Will the business cause a **marked rise in traffic**, or people calling at the house?",
          "Will it involve activities that are **unusual for an ordinary residential street**?",
          "Will it disturb neighbours through **noise, smells or unreasonable hours**?",
        ],
      },
      {
        type: "p",
        text: "Deciding whether any of those apply is, in Planning Portal's own words, \"a question of fact and degree\" for the local planning authority — which is why a garden office doing bookkeeping for one client is obviously fine, a salon booking clients every twenty minutes obviously is not, and most real Cranleigh businesses sit somewhere less obvious in between.",
      },
      { type: "h2", text: "Does a lawful garden room cover whatever business I run from it?" },
      {
        type: "p",
        text: "No, and this is the detail that trips people up. Permission for the building and lawfulness of the use inside it are two separate things. Planning Portal is direct about it: even where a garden office is entirely lawful, the activity carried on inside it can still become a material change of use later, if what's actually happening there changes the residential character of the property. A building that went up quietly under Class E two years ago for general home-office use doesn't carry a blanket permission for a driving school, a therapy practice with a waiting room, or a trade business with a van calling three times a day — the use is judged on its own facts, not inherited from the building's history.",
      },
      {
        type: "p",
        text: "That's why a conversation at the point the business starts, not after it's grown, is worth having. We've built garden offices for consultants and bookkeepers with no planning question at all — and separately fitted out a workshop where the client numbers being planned meant checking with Waverley first, because the use, not the building, was the issue.",
      },
      {
        type: "table",
        caption: "Roughly where the line tends to sit, based on Planning Portal's four-question test — always check your own case with Waverley Borough Council.",
        head: ["Use of the garden room", "Likely a planning issue?", "Why"],
        rows: [
          ["Occasional desk work, calls, admin for a single remote job", "Unlikely", "No visitors, no traffic change, residential character unchanged"],
          ["Online or phone-based consultancy, no visiting clients", "Unlikely", "Stays ancillary to the home under Class E"],
          ["Hairdresser, beautician or driving instructor seeing clients by appointment", "Possible, depends on volume", "Marked rise in callers is the test, not the trade itself"],
          ["Dog grooming, personal training or a trade workshop with daily client visits or deliveries", "Likely", "Traffic, noise and unusual activity for a residential street"],
          ["Any business employing staff who work from the garden room", "Likely", "Home is no longer used mainly as a private residence"],
        ],
      },
      { type: "h2", text: "What does this mean for council tax and business rates?" },
      {
        type: "p",
        text: "This is the part almost nobody checks until a rates bill arrives, and it's a separate system from planning — run by the **Valuation Office Agency**, not the planning department. The VOA applies much the same \"small and ancillary\" idea to money rather than use: the government doesn't normally expect a home-based business to pay business rates at all if it uses only a **small part of the home**, doesn't sell to **visiting members of the public**, doesn't **employ anyone else at the property**, and hasn't needed **alterations unusual for an ordinary home**.",
      },
      {
        type: "p",
        text: "Cross those lines — a garden room re-plumbed as a hair salon, say, with its own client entrance — and the VOA can split the property into a \"composite hereditament\": business rates on the part used for the business, council tax on the rest, in addition to each other rather than instead of one another. **Small Business Rate Relief** can reduce or remove the rates bill once registered, but that's a separate application made once a rateable part has been identified — it doesn't avoid the assessment itself. The overlap with the planning test is useful: the same things that push a use over the material-change-of-use line — visiting clients, staff on site, purpose-built alterations — are almost exactly what pushes it into a rateable business use too.",
      },
      { type: "h2", text: "What does sorting this out cost, and when should you do it?" },
      {
        type: "table",
        caption: "Guide figures for England from 1 April 2026 — confirm the current fee with Waverley Borough Council before applying, since fees are reviewed annually.",
        head: ["Route", "Typical cost", "What it settles"],
        rows: [
          ["Certificate of Lawfulness (proposed use)", "£305", "Half the standard change-of-use fee — confirms a planned business use is lawful before you start"],
          ["Certificate of Lawfulness (existing use)", "£610", "Confirms a use already underway is lawful, if it's been continuous and unchallenged for the relevant period"],
          ["Full planning permission, change of use (no building works)", "£610", "Needed where the use is a genuine material change and isn't already lawful"],
          ["Full householder planning permission (if building work is also needed)", "£548, rising to roughly £575 from 8 December 2026", "Covers alterations to the building itself, separate from the use question"],
        ],
      },
      {
        type: "p",
        text: "Book the certificate before the business does, not after. A Certificate of Lawfulness of Proposed Use is a fixed, modest cost that settles the question in writing from Waverley Borough Council, and it's the only route that gives a definitive answer rather than a best guess from a website.",
      },
      {
        type: "quote",
        text: "The garden offices we build for someone working alone — a consultant, an architect, a bookkeeper — are never a planning conversation beyond the building itself. The ones where I'll stop and say \"check this with the council before you book your first client\" are the trade businesses: grooming, driving instruction, treatments, anything with people or vans turning up on a schedule. **It's not about the trade being a problem. It's that nobody wants to find out the answer from a neighbour's complaint rather than a £305 certificate.**",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A Certificate of Lawfulness of Proposed Use, at roughly **£305**, settles the planning question in writing before a single client books in. Left unchecked and challenged later — a neighbour's complaint, a council enforcement visit — the same answer can cost a retrospective application at the full **£610** fee, an unannounced business rates assessment, and **months** of uncertainty over whether trading can continue while it's decided. The certificate is the cheaper problem by a wide margin, and the only one you get to choose the timing of.",
      },
      {
        type: "p",
        text: "None of this is a reason to avoid working from a garden room in Cranleigh — most home businesses never come close to the lines above, and the ones that do can usually be squared with a conversation before the fit-out rather than an argument after it. It's worth raising with [builders in Cranleigh](/areas/cranleigh) alongside the build itself, so the planning answer and the finished room arrive together, not six months apart.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to work from my garden office in Cranleigh?",
        answer:
          "Not for ordinary homeworking — answering email, taking calls, doing admin — which has never needed permission regardless of where in the house or garden it happens. It becomes a planning question only if the business changes the character of the house as a private residence: a marked rise in visitors or traffic, activities unusual for a residential street, or disturbance to neighbours. If none of those apply, no application is needed.",
      },
      {
        question: "Can I run a business from a garden room I built as permitted development?",
        answer:
          "The building being permitted development under Class E doesn't automatically cover whatever use you put it to. Class E only authorises a use incidental to enjoying the house as a home, and a genuine business — especially one with visiting clients, staff or deliveries — can be a separate material change of use that needs its own planning permission, whatever the garden room's planning history.",
      },
      {
        question: "Will working from my garden office affect my council tax or business rates?",
        answer:
          "Only if the business goes beyond a small, ancillary use. The Valuation Office Agency doesn't normally expect business rates where the business uses a small part of the home, takes no visiting clients, employs nobody on site, and needed no unusual alterations. Cross those lines and the VOA can assess part of the property for business rates separately from the council tax on the rest.",
      },
      {
        question: "What is a Certificate of Lawfulness and when should I get one?",
        answer:
          "It's a formal, written decision from the council confirming whether a use is, or would be, lawful without planning permission. A Certificate of Lawfulness of Proposed Use, for around half the standard change-of-use fee, settles the question before you start trading from the property — far cheaper and faster than resolving it after a complaint or an enforcement visit.",
      },
      {
        question: "How many clients can I see from home before I need planning permission?",
        answer:
          "There's no fixed number. The test is whether the use causes a marked rise in traffic or callers, changes the residential character of the home, or disturbs neighbours — assessed as a question of fact and degree by the local planning authority, not against a headcount. A single weekly client is unlikely to matter; appointments scheduled every twenty minutes, every day, usually will.",
      },
      {
        question: "Does converting a garage into a workshop for my trade change anything?",
        answer:
          "It can, on two fronts. Removing the garage's residential function and fitting it out specifically for trade use can itself need permission if it's a significant alteration, and running a visiting-client or van-based business from it brings in the same material-change-of-use test as a garden room. Check both before ordering the fit-out.",
      },
    ],
    art: BLOG_ART["home-office-outbuilding-business-use-cranleigh"],
  },
  {
    slug: "sap-calculations-when-you-need-one",
    title: "What an SAP assessment is, and when your project actually needs one",
    category: "Insulation & energy",
    date: "2026-10-23",
    seoTitle: "What Is an SAP Assessment, and When Do You Need One?",
    metaDescription:
      "SAP calculations prove Part L compliance for new dwellings, annexes and some extensions. What one covers, who does it, what it costs, and what changed in 2026.",
    excerpt:
      "A SAP calculation isn't the EPC you got when you bought the house — it's the mandatory energy model behind every new dwelling, and the thing that lets an over-glazed extension still pass Part L. Here's how to tell which category your project falls into before you order a window.",
    imageAlt:
      "Illustration of a brick extension with a glazed rear wall: the first two panels outlined with a dashed amber box labelled 'within 25% cap', the last three panels marked with a red cross and 'over the cap', a dashed arrow pointing down to a clipboard labelled 'SAP CALC' with a green checkmark, and beside it a vertical EPC rating bar in colour bands from green at the top to red at the bottom with a pointer marking band C",
    related: [
      "epc-rating-what-it-actually-measures",
      "part-l-extension-insulation",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A SAP calculation — the **Standard Assessment Procedure** — is the government's method for proving a dwelling meets **Part L** of the Building Regulations. For a **new dwelling** it's mandatory with no size exemption; for most **extensions** it isn't needed at all.",
          "The ordinary route through Part L for an extension just means meeting fixed U-values and keeping glazing to roughly **25% of the new floor area**. SAP only becomes necessary when you want more glass than that, or when the project adds a genuinely new dwelling.",
          "A garden room, converted barn or annexe with its own kitchen, bathroom and bedroom is usually treated by building control as a **new dwelling in its own right** — full SAP and its own Energy Performance Certificate, not just the extension rules.",
          "SAP is not the EPC you were handed when you bought the house. That used **RdSAP**, a simplified, survey-based calculation built for existing homes, and it can't substitute for the full assessment a new dwelling or an over-glazed extension needs.",
          "Since **24 March 2026**, SAP 10.3 under the Future Homes Standard is the current methodology for new dwellings in England — though a transition period lets some projects already in the system build to the previous standard a while longer.",
        ],
      },
      {
        type: "p",
        text: "The call usually isn't about regulations at all — it's about glazing. Someone has fallen for a wall of bifold doors across the back of a new kitchen, the order's gone in, and a few weeks later building control sends back a query the joiner can't answer: where's the SAP calculation?",
      },
      {
        type: "p",
        text: "A SAP calculation isn't a form or a tick-box. It's a proper piece of software modelling — run by an accredited assessor, using government-approved software — that predicts a whole dwelling's energy use and carbon emissions, fabric element by fabric element. Most extensions never need one. Every new dwelling needs one from the first drawing. The trouble is almost nobody works out which side of that line their own project sits on until it's already inconvenient to find out.",
      },
      {
        type: "p",
        text: "This is about settling that question before any windows, doors or kitchen units get ordered against a floor plan that might still have to change — and about what altered on 24 March 2026, which makes it worth checking again even for a project that was planned a year ago.",
      },
      { type: "h2", text: "What is a SAP calculation, and who carries one out?" },
      {
        type: "p",
        text: "SAP stands for the Standard Assessment Procedure. It's the UK government's methodology — developed by the Building Research Establishment and approved by the department responsible for building regulations — for calculating and comparing the energy and environmental performance of a dwelling. For a new dwelling, it's the vehicle that demonstrates compliance with Part L; building control won't sign off the completion certificate without it.",
      },
      {
        type: "p",
        text: "The calculation itself is carried out by an accredited SAP assessor, working from the final drawings and specification in software approved for the current SAP version. For a finished new dwelling, an **On Construction Domestic Energy Assessor (OCDEA)** produces the matching Energy Performance Certificate from that same model and lodges it on the national register — and under the Building Regulations, that certificate has to be in place before the completion certificate is issued, not applied for afterwards as an afterthought.",
      },
      { type: "h2", text: "Do I need a SAP calculation for my extension?" },
      {
        type: "p",
        text: "Usually not. The standard route through Part L for a domestic extension is the elemental one: fixed maximum U-values for the new walls, roof and floor, and glazing — windows, doors and rooflights together — capped at roughly **25% of the extension's new floor area**, plus whatever existing openings are being closed up. Meet those figures and there's no calculation to do; [we've covered those U-values and the glazing cap in full elsewhere](/blog/part-l-extension-insulation).",
      },
      {
        type: "ul",
        items: [
          "You want more glazing than the 25% cap allows — a big bifold set or a roof lantern, say — and plan to compensate with better insulation and glazing elsewhere.",
          "The project creates a genuinely new, self-contained dwelling rather than extending the existing one.",
          "A material change of use brings a building into residential use for the first time — a shop, barn or outbuilding becoming living accommodation.",
          "Your local authority has attached a specific planning condition requiring one, which happens occasionally on larger or more sensitive schemes.",
        ],
      },
      {
        type: "p",
        text: "The first of those is the one that catches people out, because it's entirely their own choice that triggers it. Ask for more glass than the elemental route allows, and the whole extension has to be modelled against a notional, compliant equivalent — improve the fabric enough elsewhere and the glazing goes back in.",
      },
      { type: "h2", text: "What about a conversion, an annexe or a change of use?" },
      {
        type: "p",
        text: "The test that matters here isn't how the building reads on the ground, or whether the council treats it as ancillary to the main house for planning purposes — see [annexes and multigenerational living](/blog/annexes-multigenerational-living-cranleigh) for that side of it. It's whether the finished space has its own kitchen, bathroom and sleeping accommodation independent of the main house. Tick those boxes and building control is very likely to treat it as a new dwelling for energy purposes, whatever the planning permission calls it — which means full SAP and its own EPC, not the extension rules.",
      },
      {
        type: "p",
        text: "The same logic applies to converting a barn, outbuilding or commercial unit into a house: a material change of use into residential accommodation is assessed under the same new-dwelling standard, via SAP, rather than the lighter elemental route that applies to extending a house that's already a dwelling.",
      },
      { type: "h2", text: "Why can't I just use the EPC I already have?" },
      {
        type: "p",
        text: "Because it's a different calculation, built for a different job. The Energy Performance Certificate that came with the house when you bought it was produced using **RdSAP** — Reduced Data SAP — a simplified, survey-based version designed for assessing existing homes quickly from what an assessor can see and measure on a single visit, filling the gaps with standard assumptions about age and construction type. It's a perfectly good tool for comparing one existing home against another. It was never designed to model a new dwelling or a bespoke glazing trade-off from architect's drawings, and building control won't accept it as one.",
      },
      { type: "h2", text: "What changed on 24 March 2026 — the Future Homes Standard and SAP 10.3" },
      {
        type: "p",
        text: "The government published the Future Homes Standard and approved **SAP 10.3** as the current methodology for new dwellings in England in a Notice of Approval dated 24 March 2026, tightening the fabric and low-carbon heating standards a SAP calculation now has to demonstrate. There's a transition period: a scheme with a building notice, initial notice or full plans already lodged can still be built to the previous standard, provided the application was made in time and work starts before the relevant deadline — worth confirming directly with your building control body or SAP assessor rather than assuming either way.",
      },
      {
        type: "p",
        text: "A further successor, the **Home Energy Model**, is intended to eventually replace SAP altogether, but its introduction has been delayed and a dual-running period is expected before it becomes mandatory. For now, SAP — not the Home Energy Model — is what a new dwelling in England is assessed against.",
      },
      { type: "h2", text: "What does a SAP calculation cost, and when should I book one?" },
      {
        type: "table",
        caption: "When a SAP calculation is actually needed.",
        head: ["Project", "SAP calculation needed?", "Why"],
        rows: [
          ["Extension within the 25% glazing cap and standard U-values", "No", "Elemental route under Approved Document L covers it"],
          ["Extension over the glazing cap, or using a fabric trade-off", "Yes", "Whole-extension calculation against a notional equivalent"],
          ["New dwelling — self-build, infill plot, new-build development", "Yes, always", "Mandatory for Part L and the on-construction EPC"],
          ["Annexe or conversion with its own kitchen, bathroom and bedroom", "Usually, yes", "Treated as a new dwelling for energy purposes"],
          ["Existing home being sold or let, no building work", "No — RdSAP instead", "A different, simplified calculation for existing stock"],
        ],
      },
      {
        type: "table",
        caption: "Typical UK assessor fees, 2026 — a guide; always get a fixed quote, since pricing varies by assessor and project size.",
        head: ["Project", "Typical guide cost", "When to book"],
        rows: [
          ["Over-glazed extension / fabric trade-off calculation", "£150 - £300 + VAT", "At design stage, before windows and doors are ordered"],
          ["Single new dwelling (design-stage + as-built SAP)", "£200 - £400 + VAT", "Design-stage SAP before building control submission; as-built SAP before completion"],
          ["On Construction EPC and lodgement, per dwelling", "£35 - £50 + VAT", "Once the as-built SAP is finalised, before the completion certificate is issued"],
          ["Multi-unit scheme, per additional identical plot", "From £30 - £80 + VAT each", "Same stage as the lead plot"],
        ],
      },
      {
        type: "p",
        text: "Book the assessor once the floor plan and glazing are fixed on paper, not once the frames are on order. A trade-off calculation can tell you, on the drawing, exactly how much extra to spend on insulation or better glass to keep the bifolds you wanted — which is a design conversation, not a site problem.",
      },
      {
        type: "quote",
        text: "Nine times out of ten the SAP conversation should happen before the window quote, not after it. I've had clients order a full glazed rear wall, get their building control query, and then have to find thousands of pounds of extra insulation and better glass to make the numbers work after the frames were already being made. **Ask the question at the drawing stage and it costs a few hundred pounds. Ask it after the order's placed and it costs a redesign.**",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What happens if you leave it too late?" },
      {
        type: "p",
        text: "Leaving the SAP question until building control raises it rarely just costs the assessor's fee. By then the glazing may already be ordered to a size and specification that no longer matches the recalculated floor plan, and building control won't issue a completion certificate until the figures balance — which can mean reopening finished plasterwork to add insulation, swapping specified glass for a better-performing unit, or losing weeks waiting on a revised calculation and a second inspection.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A trade-off calculation done at design stage, before glazing is ordered, is usually a few hundred pounds. Leaving it until building control queries the as-built drawings typically means re-ordering glazing or adding insulation after first fix — often several thousand pounds of rework and **four to six weeks** of delay waiting on a revised calculation and a second building control visit.",
      },
      {
        type: "p",
        text: "None of this is complicated once somebody tells you which box your project falls into — it just has to happen before the order goes in, not after. It's exactly the kind of question worth putting to [builders in Cranleigh](/areas/cranleigh) at the drawing stage, alongside the rest of the Part L sums, rather than finding out from a building control query once the glass is already being cut.",
      },
    ],
    faqs: [
      {
        question: "What is a SAP calculation?",
        answer:
          "SAP stands for the Standard Assessment Procedure — the UK government's methodology for calculating a dwelling's energy use and carbon emissions, carried out by an accredited assessor using approved software. It's mandatory for every new dwelling and is also used to show that an extension with more glazing than the standard route allows still meets Part L overall.",
      },
      {
        question: "Do I need a SAP calculation for a single-storey extension?",
        answer:
          "Only if you want more glazing than roughly 25% of the new floor area, or you're using the whole-extension trade-off route for another reason. Stay within the standard U-values and the glazing cap and no SAP calculation is needed.",
      },
      {
        question: "Is a SAP calculation the same as an EPC?",
        answer:
          "Related, but not the same thing. A SAP calculation is the underlying energy model; the Energy Performance Certificate is one of its outputs. For a new dwelling, an On Construction Domestic Energy Assessor produces the EPC from the final as-built SAP model. The EPC you get when buying an existing home instead uses RdSAP, a simplified survey-based calculation that can't substitute for full SAP.",
      },
      {
        question: "Do I need a SAP calculation for a granny annexe or garden room?",
        answer:
          "If it has its own kitchen, bathroom and sleeping space independent of the main house, building control is likely to treat it as a new dwelling for energy purposes, which brings in full SAP and its own EPC — regardless of how the planning permission describes its use.",
      },
      {
        question: "What does a SAP calculation cost?",
        answer:
          "As a guide for 2026, an over-glazed extension or trade-off calculation typically runs £150-£300 plus VAT; a single new dwelling £200-£400 plus VAT for design-stage and as-built SAP combined, plus £35-£50 for the EPC and its lodgement. Get a fixed quote from an accredited assessor for your own project.",
      },
      {
        question: "What's changing with the Future Homes Standard?",
        answer:
          "SAP 10.3, approved alongside the Future Homes Standard from 24 March 2026, is now the current methodology for new dwellings in England, with tighter fabric and low-carbon heating requirements. A transition period lets some schemes already in the system build to the previous standard; check your own position with your building control body or SAP assessor.",
      },
    ],
    art: BLOG_ART["sap-calculations-when-you-need-one"],
  },
  {
    slug: "porches-cranleigh-permitted-development",
    title: "Porches in Cranleigh: the one extension that almost never needs planning permission",
    category: "Planning & surveys",
    date: "2026-10-21",
    seoTitle: "Porches In Cranleigh: Do You Need Planning Permission?",
    metaDescription:
      "Planning a porch in Cranleigh? Most stay under permitted development limits — even inside the conservation area. Here's exactly where that right stops.",
    excerpt:
      "A porch is the one addition in Cranleigh that usually sidesteps the conservation area restrictions that catch almost everything else — provided it stays inside three tight limits on size, height and position.",
    imageAlt:
      "Illustration of a Cranleigh brick cottage with a small gabled porch over the front door, a dashed amber outline marking its footprint under 3 square metres, a dashed height line to 3 metres, a dashed marker showing the 2-metre distance to the highway boundary, a dark badge reading 'conservation area — porch unaffected', and a larger bay-style porch crossed out in red and labelled 'over 3 square metres equals a full application'",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "cranleigh-conservation-area-consent",
      "re-roofing-cranleigh-cottage-conservation-area",
      "balconies-roof-terraces-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A porch on a Cranleigh house is usually **permitted development** under **Class D** of the General Permitted Development Order — no application, no fee, no waiting — provided the ground floor area stays under **3m²**, the structure doesn't rise above **3m**, and no part sits within **2m** of a boundary fronting the highway.",
          "Unlike almost everything else covered on this blog, Class D isn't cut back on **designated land**. A compliant porch on a house inside the **Cranleigh Conservation Area** needs no extra permission for that reason alone — which isn't true of a side extension, a roof alteration or a garden outbuilding.",
          "A **listed building** is the real exception. Class D carries no explicit listed-building bar, but altering the main elevation of one of the parish's roughly **81 listed buildings** is still development affecting its character, and **Listed Building Consent** is a separate regime a planning exemption can't override.",
          "Most porches also skip full **Building Regulations** approval, under a separate exemption with a more generous **30m²** ceiling — but only if the original front door stays in place, the glazing meets **Approved Document K**'s safety rules, and any new electrics are signed off under **Part P**.",
          "Go even slightly over any one of the three planning limits and there's no partial exemption for a porch — it's a full application, the **£548** fee, and a decision window of up to **eight weeks**.",
        ],
      },
      {
        type: "p",
        text: "Every hallway conversation about a porch starts the same way: someone wants somewhere to leave muddy boots and wet coats before they hit the good carpet, not a planning case study. Then they look up the rules, see \"permitted development\", relax, and never check the three numbers that actually decide whether that's true for their design.",
      },
      {
        type: "p",
        text: "It usually doesn't go wrong. A porch is one of the few jobs where the generous answer is also the correct one — most front-door porches in Cranleigh really are permitted development, with no application, no fee and no wait. But \"usually\" still means a design that's 10% too deep, or a bay-fronted porch that creeps past the highway line on a corner plot, drops straight out of that exemption and into the full application it was meant to avoid.",
      },
      {
        type: "p",
        text: "The part that genuinely surprises people is that the Cranleigh Conservation Area doesn't touch this particular right. We've written before about how the designation narrows what you can do with a roof, a side extension or a garden outbuilding — a porch is the rare case where it doesn't, and that's worth knowing before a design gets scaled back for a restriction that was never actually there.",
      },
      { type: "h2", text: "Do I need planning permission for a porch in Cranleigh?" },
      {
        type: "p",
        text: "In most cases, no. Planning Portal's own guidance sets out **Class D — Porches**, Part 1 of Schedule 2 to the Town and Country Planning (General Permitted Development) (England) Order 2015 (as amended), which covers adding a porch to any external door of a house, not just the front door. Stay inside the limits below and it's permitted development: no application, no decision to wait for, no fee.",
      },
      {
        type: "p",
        text: "Three conditions have to be met together, not any one of them:",
      },
      {
        type: "ul",
        items: [
          "The ground floor area, measured externally, must not exceed **3 square metres**.",
          "No part of the structure can be more than **3 metres** above ground level.",
          "No part can sit within **2 metres** of any boundary that fronts a highway — relevant on a corner plot, or anywhere the front garden is shallow.",
        ],
      },
      {
        type: "p",
        text: "Class D doesn't apply to flats or maisonettes, to a house created through a change-of-use permitted development right, or to a new dwelling built under the newer Part 20 rights — in those cases a porch needs an application regardless of size.",
      },
      { type: "h2", text: "How big is 3 square metres, really?" },
      {
        type: "p",
        text: "Measured externally, 3m² is a genuinely tight footprint — roughly a 1.5m by 2m box, barely more than a single-leaf door with a canopy over it. It's easy to design past it without meaning to: a gabled roof pulled forward for weather protection, a bay-fronted porch glazed on three sides, or simply a wider doorway on an older cottage can each add the extra few hundred millimetres that push a design over the line.",
      },
      {
        type: "p",
        text: "The height limit is measured the same way as for a house extension — from the highest part of the finished ground level next to the structure. On a sloping Cranleigh plot, where the ground in front of a cottage often falls away from the door, that can bite earlier than a flat-plot design would suggest.",
      },
      {
        type: "quote",
        text: "The one that catches people out is the bay-fronted porch — it photographs beautifully and it's almost always over 3 square metres once you measure it properly. We'll tell a client that at the first site visit, not after the brick order's gone in. A straight-sided porch in the same spot, same materials, comes in under the limit and goes up in a fraction of the time.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Does the Cranleigh Conservation Area change the answer?" },
      {
        type: "p",
        text: "This is the detail that makes a porch unusual among the jobs on this blog. Most permitted development rights are cut back on what the Order calls \"Article 2(3) land\" — conservation areas among them. A side extension under Class A loses permitted development status for cladding and some dimensions on designated land; roof alterations under Class C face tighter limits there too; a garden outbuilding under Class E can't go down the side of the house at all — see [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) for the fuller picture. Class D carries no such restriction. A porch that meets the 3m² / 3m / 2m test is permitted development whether or not the house sits inside the **Cranleigh Conservation Area**, which has run along the High Street since its original October 1973 designation and was extended in July 1985 and July 2016.",
      },
      {
        type: "p",
        text: "We checked this specifically against the national register of current Article 4 directions — the mechanism a council uses to withdraw a permitted development right locally — and found none covering porches anywhere in the parish. The two Article 4 directions that do exist here are older and site-specific, covering a single property on Barhatch Lane and a since-expired direction at Norley Farm; neither touches porches, and neither applies to an ordinary village house. That doesn't mean \"anything goes\" at the front of a conservation-area cottage — a poorly matched render colour or an unsympathetic door will still draw comment from Waverley's conservation officer on anything that does need an application — but the porch exemption itself stands.",
      },
      { type: "h2", text: "What about a listed building?" },
      {
        type: "p",
        text: "Here the position is genuinely different, and it's worth getting right because Cranleigh parish has around **81 nationally listed buildings**. Class D's own wording doesn't carry the explicit listed-building exclusion that applies to outbuildings under Class E — but that's close to beside the point. Listed Building Consent is a separate legal regime from planning permission, required for any works, inside or out, that affect a listed building's special architectural or historic character. A permitted development right under the planning rules has never been a defence against that requirement. Fixing a porch to the front elevation of a listed cottage, however small, is squarely that kind of work, and it needs a conversation with Waverley's conservation team before anything is ordered, not an assumption that Class D covers it.",
      },
      {
        type: "p",
        text: "The **174 [Buildings of Local Merit](/blog/cranleigh-buildings-of-local-merit)** — the parish's second, non-designated heritage list — don't carry that statutory requirement, but Waverley will still weigh a porch's design as a material consideration if an application does end up needed for another reason.",
      },
      { type: "h2", text: "Does a porch need Building Regulations approval?" },
      {
        type: "p",
        text: "Planning permission and Building Regulations are two separate questions, and a porch commonly avoids both — but not through the same exemption, and not automatically. A porch built at ground level is normally exempt from Building Regulations approval under a separate exemption with a much more generous **30m²** ceiling, provided three things hold: the existing front door between the house and the new porch stays in place, any glazing in the porch meets the safety-glazing requirements in **Approved Document K**, and any new fixed electrical work is notified and signed off under **Part P**.",
      },
      {
        type: "p",
        text: "That gap between the two thresholds — 3m² to stay planning-exempt, 30m² to stay Building Regulations-exempt — is why a bigger porch can still make sense as a straightforward build: it needs a planning application, but it won't necessarily need full Building Regulations sign-off on top, provided the door, glazing and electrics conditions are met.",
      },
      { type: "h2", text: "What does a Cranleigh porch cost, and when does the size change that?" },
      {
        type: "table",
        caption: "How the Cranleigh Conservation Area treats different front-of-house projects.",
        head: ["Project", "Needs an application inside the conservation area?", "Why"],
        rows: [
          ["Porch within 3m² / 3m / 2m (Class D)", "Usually not", "No Article 2(3) restriction on this class"],
          ["Side extension (Class A)", "Often, for cladding or render changes", "Materials condition applies on designated land"],
          ["Roof alteration (Class C)", "Often", "Tighter limits apply on designated land"],
          ["Garden outbuilding beside the house (Class E)", "Yes", "Permitted development withdrawn for a side position on designated land"],
          ["Porch on a listed building", "Treat as yes — Listed Building Consent", "A separate regime from planning permitted development"],
        ],
      },
      {
        type: "table",
        caption: "National guide figures, 2026. Get a fixed quote once the design and materials are set — these are a starting point for budgeting, not a substitute for a site visit.",
        head: ["Porch type", "Typical guide cost", "Notes"],
        rows: [
          ["uPVC or lean-to canopy porch", "£2,000 – £4,500", "Simplest route to staying under the 3m² limit"],
          ["Brick-built porch with a pitched roof", "£4,500 – £9,000", "Most straightforward match to a Cranleigh cottage frontage"],
          ["Oak-framed porch", "£8,000 – £20,000+", "Popular on period frontages — check it still clears the 3m²/3m limits before committing to a bespoke frame"],
          ["Full householder planning application (porch over any limit)", "£548", "From 1 April 2026; rising to roughly £575 from 8 December 2026"],
          ["Certificate of Lawful Development (Proposed), if there's genuine doubt", "£274", "Half the householder fee — settles compliance in writing before you build"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A porch that stays inside the 3m² / 3m / 2m limits skips the **£548** householder planning fee entirely, and the statutory decision period of up to **eight weeks** that comes with it — there's no partial exemption to fall back on if a design runs over. The usual saving isn't a discount on the fee; it's not needing one at all, and getting the boots-and-coats space built before the next wet season rather than after it.",
      },
      {
        type: "p",
        text: "A porch is a small job on paper, which is exactly why it's worth getting the measuring right before any bricks are ordered — the difference between a weekend job and an eight-week planning process can be a few hundred millimetres on a bay window. It's the kind of detail that's second nature to [builders in Cranleigh](/areas/cranleigh) working Waverley's conservation rules street by street, rather than a generic national guide written for nowhere in particular.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a porch in Cranleigh?",
        answer:
          "Usually not, if the ground floor area measured externally is under 3 square metres, no part is more than 3 metres above ground level, and no part is within 2 metres of a boundary fronting the highway. Go over any one limit and a full application is needed, whatever the other two measurements come to.",
      },
      {
        question: "Does being inside the Cranleigh Conservation Area stop me building a porch without permission?",
        answer:
          "No. Unlike side extensions, roof alterations and garden outbuildings, Class D porches aren't restricted on designated land, and no Article 4 direction currently covers porches anywhere in the parish.",
      },
      {
        question: "Can I add a porch to a listed building in Cranleigh without permission?",
        answer:
          "Treat it as needing Listed Building Consent. The planning exemption doesn't override the separate requirement for consent to alter a listed building's character, and that applies even to a small porch on the main elevation.",
      },
      {
        question: "Does a porch need Building Regulations approval?",
        answer:
          "Usually not, up to a much larger 30 square metres, provided the original front door stays in place, any glazing meets Approved Document K's safety-glazing rules, and new electrics are signed off under Part P. That's a separate, more generous limit than the 3 square metre planning threshold.",
      },
      {
        question: "What does a porch cost in Cranleigh?",
        answer:
          "A simple uPVC or lean-to porch typically runs £2,000–£4,500; a brick-built porch with a pitched roof £4,500–£9,000; an oak-framed porch from around £8,000 upward. Get a fixed quote once the design and materials are confirmed.",
      },
      {
        question: "What happens if my porch design is slightly over the limits?",
        answer:
          "There's no partial exemption — it needs a full householder planning application, currently £548, with a statutory decision period of up to eight weeks. Checking the measurements at design stage avoids that entirely.",
      },
    ],
    art: BLOG_ART["porches-cranleigh-permitted-development"],
  },
  {
    slug: "swimming-pools-hot-tubs-cranleigh-garden",
    title: "Swimming pools and hot tubs in a Cranleigh garden: planning, drainage and Weald clay",
    category: "Planning & surveys",
    date: "2026-10-19",
    seoTitle: "Pools & Hot Tubs In Cranleigh: Planning And Drainage Rules",
    metaDescription:
      "Planning a pool or hot tub in a Cranleigh garden? What permitted development actually covers, where the water has to go, and what Weald clay means for the dig.",
    excerpt:
      "A pool or hot tub in a Cranleigh garden usually isn't planning permission at all — but what's built around it, where the water goes, and what's under the lawn can all change that answer fast.",
    imageAlt:
      "Illustration of a cross-section through a Cranleigh back garden showing a concrete swimming pool shell sunk into fissured brown Weald clay with a drainage pipe running off to a foul sewer manhole, a wood-panelled hot tub with steam rising beside it, an inset diagram of a pool house capped at 2.5 metres to the eaves and 4 metres to the ridge, and a dashed amber line marking the distance to a neighbouring house's foundations",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "building-on-weald-clay-cranleigh-footings",
      "party-wall-notice-timing",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A straightforward outdoor pool in a Cranleigh back garden usually doesn't need planning permission at all — Planning Portal treats it as incidental to enjoying the house, in the same bracket as a patio or a pond.",
          "A pool house, an enclosure, or decking built around a hot tub can still need permission, because they're judged as an **outbuilding** under the same **Class E** permitted development rules as a garden room: single storey, eaves to **2.5m**, overall height to **4m**, and counted into the **50%** garden-coverage cap alongside every shed and garage already there.",
          "The **Cranleigh Conservation Area** and the parish's listed buildings change the position further — designated land narrows permitted development, and a listed building's curtilage has no Class E rights at all.",
          "The water has to go somewhere lawful: your water undertaker needs **10 working days'** notice before a pool is connected to the mains, and backwash or a full drain-down needs an approved disposal route — a septic tank isn't one.",
          "Cranleigh's **Weald clay** moves under a pool shell the same way it does under a basement, so the excavation — not the tiling — is what actually decides the budget and the programme.",
        ],
      },
      {
        type: "p",
        text: "Every summer we get the same phone call, usually the week after the first proper heatwave: can we put a pool in before next year. Nobody asks about planning permission first — they ask about the liner colour, heating it into October, or whether a hot tub would do the job for less digging. The planning question tends to arrive after the digger's already booked.",
      },
      {
        type: "p",
        text: "That's the wrong order, not because the rules are complicated, but because most of a pool project's real risk sits in three questions nobody asks at the kitchen table: where does the water go when the filter backwashes, what does the clay under the lawn do to a hole that size, and does the pump house or hot tub decking quietly tip the garden over a limit a shed alone would never touch.",
      },
      {
        type: "p",
        text: "None of that makes a pool a bad idea here. Most aren't development in the planning sense at all, and the rest usually get a straightforward answer from Waverley — provided the three questions are asked before the hole is dug, not while it's open.",
      },
      { type: "h2", text: "Do I need planning permission for a swimming pool in Cranleigh?" },
      {
        type: "p",
        text: "In most cases, no. Planning Portal treats an outdoor swimming pool as incidental to enjoying the house, in the same category as a pond or a patio — something that sits in the garden rather than a building added to it. Building regulations don't normally apply either, provided it's outdoors and unenclosed.",
      },
      {
        type: "p",
        text: "That general rule has real exceptions worth checking first: a listed house, designated land, a National Park or Green Belt. For most plots inside Cranleigh's settlement boundary, though, the pool itself is rarely what needs an application.",
      },
      { type: "h2", text: "What if I build a pool house, or put in a hot tub?" },
      {
        type: "p",
        text: "This is where the position changes, because a pool house or enclosure is judged as an outbuilding, not as a pool. The right that covers it is **Class E — buildings etc incidental to the enjoyment of a dwellinghouse**, Schedule 2, Part 1 of the Town and Country Planning (General Permitted Development) Order 2015 (as amended) — the same right that covers garden rooms, garages and sheds, with the same limits whichever you're building.",
      },
      {
        type: "p",
        text: "We've set out the full detail in [our guide to garden room permitted development](/blog/garden-rooms-cranleigh-permitted-development); the headline numbers for a pool house or enclosure are:",
      },
      {
        type: "ul",
        items: [
          "**Single storey**, eaves no higher than **2.5 metres**.",
          "Overall height capped at **4 metres** (dual-pitched roof) or **3 metres** (any other shape) — just **2.5 metres** within 2 metres of a boundary.",
          "Can't sit forward of the house's principal elevation, usually the wall facing the road.",
          "Counts into a **50% cap** on total outbuilding coverage of the garden, alongside any shed or garage already there.",
        ],
      },
      {
        type: "p",
        text: "Stay inside all four and the pool house is permitted development, the same as a garden room. Push past any one — most often the height, or the 50% cap once an existing shed is counted in — and it needs a full application.",
      },
      {
        type: "p",
        text: "A hot tub is treated differently again. A free-standing, portable one normally doesn't need planning permission — Planning Portal treats it as movable equipment, closer to garden furniture than an outbuilding. That changes once it stops being portable: sinking it in, a permanent base, or a raised deck or cabin around it pushes it toward the same Class E tests a pool house faces, because then it's the structure around the tub being assessed, not the tub.",
      },
      {
        type: "p",
        text: "The electrics aren't optional either way. A hot tub's pump and heater draw enough current that the installation needs to meet **Part P** of the Building Regulations — a registered competent person, not an extension lead through a window.",
      },
      { type: "h2", text: "Does the Cranleigh Conservation Area, or a listed building, change the position?" },
      {
        type: "p",
        text: "Being inside the **Cranleigh Conservation Area** doesn't stop a pool going into an ordinary back garden; conservation area consent is mainly about demolishing a building over 115 cubic metres, [covered in full here](/blog/cranleigh-conservation-area-consent). It does narrow permitted development for anything built around the pool: on designated land, which covers every conservation area, an outbuilding beside the house loses its Class E rights, so a pool house anywhere but behind the house is worth a call to Waverley first.",
      },
      {
        type: "p",
        text: "Listed buildings are a harder line. Cranleigh parish has around **81 nationally listed buildings**, and inside any one's curtilage, Class E doesn't apply at all — a pool house or enclosure needs **Listed Building Consent** regardless of size, since the test is the effect on the setting, not the outbuilding limits. The open pool itself is an easier conversation, but still worth having first.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Where there's genuine doubt whether a pool house or hot tub deck fits the Class E limits, a Lawful Development Certificate settles it in writing for roughly half a householder planning fee — about **£274** from 1 April 2026. Cheap insurance against an enforcement notice landing after the structure's built and paid for.",
      },
      { type: "h2", text: "Where does the water actually go, and why does that catch people out?" },
      {
        type: "p",
        text: "This is the part almost nobody asks before the pool is full, and it has a genuine legal dimension. Water Regs UK classes a pool as a fluid category 5 contamination risk, and requires the water undertaker to be notified at least **10 working days** before a pool is installed or altered, under the Water Supply (Water Fittings) Regulations 1999.",
      },
      {
        type: "p",
        text: "Getting the water out again is the bigger issue. NetRegs guidance says disposing of pool water into a sewer, watercourse or the ground needs proper authorisation: backwash should go to a public foul sewer with the water company's agreement, or a soakaway only where there's no sewer and no run-off risk. A full drain-down needs holding in a vented tank for several days, to let the chlorine disperse — a septic tank is never the answer, since the volume and chemicals damage its treatment process. Agree all of it before the pool is built, not once the backwash has nowhere to go.",
      },
      {
        type: "quote",
        text: "The question I ask first on a pool enquiry isn't the size or the finish, it's where the water's going and what's under the lawn where the digger's going to sit. Get those two answered on paper and the rest of the job is straightforward. Find out about either one with the hole half dug, and it stops being straightforward.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What does Cranleigh's Weald clay mean for a pool excavation?" },
      {
        type: "p",
        text: "We've written before about [what Weald clay does to a standard extension's footings](/blog/building-on-weald-clay-cranleigh-footings), and a pool asks the same ground the same questions a basement does: a hole several metres across and often two metres or more deep, left open for weeks. The clay is stiff, fissured and shrink-swell, so the sides need engineered support rather than an assumption the hole will stay put, and dewatering it can dry the surrounding ground faster than the rest of the garden — ground that dries and later rewets can heave.",
      },
      {
        type: "p",
        text: "A pool shell is also rigid, sitting in ground that moves seasonally — exactly the combination that cracks a liner or concrete shell if the movement is uneven. The British Geological Survey's GeoSure dataset is the standard way to check how exposed a plot is before the design is committed, worth a structural engineer's input at that stage, not once cracking has appeared.",
      },
      { type: "h2", text: "Do I need to tell the neighbours before I dig?" },
      {
        type: "p",
        text: "Often, yes, for the same reason it matters on a basement dig. We've set out [the full party wall notice timetable here](/blog/party-wall-notice-timing); the rule that bites on a pool is the adjacent excavation notice under section 6 of the **Party Wall etc. Act 1996** — within **3 metres** of a neighbour's building below their foundations, or **6 metres** on a 45-degree line from theirs, needs **one month's** written notice before work starts. A pool of any size near a side boundary will usually fall inside one of those distances.",
      },
      { type: "h2", text: "What does a pool or hot tub cost, and how long does the project take?" },
      {
        type: "p",
        text: "There's no honest per-square-metre rate for a pool the way there is for a single-storey extension at **£2,700 – £3,100 per m²** — see our [full cost guide](/guides/house-extension-costs-surrey) — because excavation volume, plant access and the ground itself vary by site far more than a build above ground does. What a table can do is show the rough order of each option.",
      },
      {
        type: "table",
        caption: "Indicative only, based on current UK retailer and installer figures — a pool especially needs a site survey before any number means anything.",
        head: ["Option", "Typical cost", "What drives it"],
        rows: [
          ["Portable hot tub, delivered and plumbed in", "From about **£3,000 – £13,000**", "Tub size, outdoor power point, a base"],
          ["In-ground pool, installed", "Typically **£30,000 – £60,000+**", "Size, digger access, finish, heating, ground"],
          ["Pool house or enclosure, as an outbuilding", "Priced from survey", "Structure, services, the tightest Class E limit"],
        ],
      },
      {
        type: "table",
        caption: "A guide only — durations depend on size, ground conditions and whether a Lawful Development Certificate is needed.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Design, quotes and a ground check", "2 – 4 weeks", "Water undertaker notification"],
          ["Water undertaker notification", "**10 working days** minimum", "Design and planning check"],
          ["Lawful Development Certificate, if there's doubt", "Up to **8 weeks**", "Excavation shouldn't start without it"],
          ["Party wall notice, if digging within 3–6m of a boundary", "**1 month** minimum", "Design and planning check"],
          ["Excavation, structure and services", "4 – 8 weeks, depending on size and ground", "—"],
        ],
      },
      {
        type: "p",
        text: "A pool or a hot tub is one of the few garden projects where the paperwork can be finished before the concrete arrives — the planning question, the water company, and the clay underneath all have definite answers if asked in the right order. That's exactly the kind of survey-first conversation worth having with [builders in Cranleigh](/areas/cranleigh) before a single turf is lifted.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a swimming pool in Cranleigh?",
        answer:
          "Usually not for a straightforward outdoor pool sitting in the garden, which Planning Portal treats as incidental to enjoying the house. A pool house, enclosure, or anything that pushes the total outbuilding footprint over half the garden can need permission, and the position changes inside the Cranleigh Conservation Area or a listed building's garden.",
      },
      {
        question: "Does a hot tub need planning permission in Cranleigh?",
        answer:
          "A portable, freestanding hot tub normally doesn't. Sinking it into the ground, building a permanent deck around it, or enclosing it in a cabin can bring it back under the same Class E outbuilding rules that apply to a pool house or garden room.",
      },
      {
        question: "Can I build a pool or pool house if my Cranleigh house is listed?",
        answer:
          "An open pool in the garden is the less contentious part. Any pool house, cabin or enclosure within the curtilage of a listed building needs Listed Building Consent regardless of size, because Class E permitted development doesn't apply there at all — worth checking with Waverley's conservation officer before committing to a design.",
      },
      {
        question: "Where does swimming pool water go, and do I need permission to get rid of it?",
        answer:
          "Backwash and full drain-downs need an approved disposal route — usually the foul sewer with your water company's agreement, or in limited cases a soakaway — and never a septic tank. You also need to notify your water undertaker at least 10 working days before a pool is connected to or altered on the mains supply, under the Water Supply (Water Fittings) Regulations 1999.",
      },
      {
        question: "Does Cranleigh's clay affect digging a pool?",
        answer:
          "Yes. The Weald clay under most of the parish is fissured and shrink-swell — the same ground that affects basements and standard foundations — so the sides of a pool excavation need engineering rather than an assumption the hole will stay put, and a rigid pool shell can crack if the ground around it moves unevenly.",
      },
      {
        question: "How much does a pool or hot tub cost in Cranleigh?",
        answer:
          "There's no fixed per-square-metre rate the way there is for an extension. A portable hot tub typically runs from about £3,000 to £13,000 installed, while an in-ground liner pool is typically £30,000–£60,000 or more, driven mainly by size, plant access and the ground conditions on site.",
      },
    ],
    art: BLOG_ART["swimming-pools-hot-tubs-cranleigh-garden"],
  },
  {
    slug: "overheating-glazed-extension-part-o",
    title: "Overheating in a glazed extension: why Part O doesn't apply, and what to do instead",
    category: "Building control",
    date: "2026-10-16",
    seoTitle: "Overheating in a Glazed Extension: Does Part O Apply?",
    metaDescription:
      "Part O building regulations only cover new homes, not an existing house's glazed extension or orangery. Here's what actually stops the room overheating.",
    excerpt:
      "Homeowners often assume building control checks a new glazed extension for overheating the same way it checks a new-build home. It doesn't — which means the shading, ventilation and glass that keep the room usable in July are entirely down to what you ask for.",
    imageAlt:
      "Illustration comparing two lean-to glazed extension roofs side by side under the same sun: on the left, unshaded fixed glass with a thermometer reading around 32 degrees Celsius; on the right, the same roof with an external louvre blocking the sun, an open vent, solar-control glass and a thermometer reading around 24 degrees Celsius, with a stamped badge reading PART O, NEW HOMES ONLY and a struck-through line over it",
    related: [
      "orangeries-glazed-extensions-cranleigh",
      "garden-rooms-cranleigh-permitted-development",
      "part-l-extension-insulation",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "**Approved Document O (overheating)**, in force since **15 June 2022**, applies only to **new residential buildings** — an extension, orangery or conservatory added to an existing house falls outside it entirely, whatever the glazing.",
          "That's not a loophole, it's a genuine gap: nobody in the building control process is checking whether your new garden room will be usable in July. The design decisions that stop it overheating are yours to ask for, not the council's to enforce.",
          "**Part L still applies** to the glazing itself — if new windows and doors in an extension exceed **25%** of its floor area, a SAP or area-weighted U-value calculation is needed, which is where glass specification gets decided anyway.",
          "The practical fix borrows Part O's own new-build rules as a voluntary benchmark: limit roof glazing, fit at least one openable vent for cross-ventilation, and specify solar-control glass with a low g-value rather than standard clear double glazing.",
          "Specifying that at design stage adds a modest amount to the glazing package. Retrofitting external shading once a room proves unusable in summer costs several times more, and you lose the use of the room while it's arranged.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes in around the second July after the extension's finished. The kitchen-diner looked beautiful on the drawings — big lean-to glass roof, bi-fold doors onto the garden, exactly what was asked for — and by half past two on a sunny afternoon it's unusable. Blinds down, doors open, a fan going, and someone asking why the building inspector didn't pick this up when the roof went on.",
      },
      {
        type: "p",
        text: "The honest answer is that there was nothing for the inspector to pick up. Overheating only became a building regulation in England in June 2022, as **Approved Document O**, and it was written to catch new houses — not a glass box bolted onto one that already exists. Most homeowners reasonably assume that if building control signs off the structure, someone has also checked it won't roast them in summer. For a new-build, that's true. For an extension, it isn't — and that gap is where the expensive mistakes happen.",
      },
      {
        type: "p",
        text: "None of that means a glazed extension has to overheat. It means the things that stop it — shading, ventilation, the glass itself — are a decision nobody will make for you unless you ask at the drawing stage, while it still costs a sensible amount.",
      },
      { type: "h2", text: "Does Part O (overheating) apply to my extension or conservatory?" },
      {
        type: "p",
        text: "No, not under the current English regulations. Approved Document O was introduced by the Building Regulations etc. (Amendment) (England) Regulations 2021 and took effect on **15 June 2022**. Gov.uk's own published guidance is explicit: the overheating requirement applies to **new residential buildings** — new dwellings and other new buildings used for residential purposes. An extension, orangery or conservatory added to a house that already exists isn't a new residential building, and the guidance states plainly that it falls outside Part O's scope. A conservatory built as part of a brand new house is covered, because the whole dwelling is new; the same room added onto a house that's stood for sixty years isn't.",
      },
      {
        type: "p",
        text: "Worth being precise here, because it's the kind of thing a competitor gets wrong: Part O is a building regulation, properly made under statute, not a British Standard. It genuinely does not reach an extension in England as things stand — a live industry debate about extending it is a proposal, not the current rule.",
      },
      { type: "h2", text: "So what actually controls the glazing on an extension?" },
      {
        type: "p",
        text: "Part L — conservation of fuel and power — does apply, and it's where the glazing decision genuinely gets made, even though its target is energy efficiency rather than comfort. The long-standing rule most local authority building control teams apply is that where new glazing in an extension (windows, doors, rooflights) exceeds **25%** of the extension's floor area, a SAP calculation or an area-weighted U-value calculation is needed to demonstrate the whole extension still meets the energy standard, rather than simply ticking off a table of standard U-values room by room.",
      },
      {
        type: "p",
        text: "A large lean-to glass roof on a kitchen extension will usually push well past that 25% figure on its own, before the bi-fold doors are even counted — which means the SAP assessment that's already required for the energy sign-off is the natural point to also settle the glass's g-value and the shading strategy, rather than treating them as a separate conversation that happens, or doesn't, after the quote's been accepted.",
      },
      { type: "h2", text: "Why does a glazed extension overheat when the rest of the house doesn't?" },
      {
        type: "p",
        text: "Roof glazing is the part that catches people out, because a UK summer sun hits a sloped or flat rooflight far more directly than a vertical window. A south-facing wall of glass sheds a lot of the sun's energy at a shallow angle; a roof lantern above a kitchen island sits almost perpendicular to the midsummer sun for hours, which is why the room that was pleasant in April is the one nobody wants to sit in by June.",
      },
      {
        type: "p",
        text: "This is exactly the risk Approved Document O was written to manage in new homes, and its own method is a useful voluntary benchmark even where it isn't compulsory. Part O's simplified method splits England into **moderate-risk** and **high-risk** overheating areas (broadly, parts of inner London are high-risk; everywhere else, including Cranleigh and the rest of Surrey, is moderate), then sets a maximum glazing area per elevation, a minimum openable area for ventilation, and shading for anything facing roughly north-east through south to north-west. None of it is law for an extension. All of it is a sound checklist to hand your designer anyway.",
      },
      {
        type: "quote",
        text: "People assume that if the council signs off the roof, someone's checked it won't be an oven in summer. On an extension, nobody's checking that box at all — not the planners, not building control. If you don't ask for shading, a vent you can actually open, and decent glass at the drawing stage, nobody downstream is going to put it in for you, and by the time it's obvious, the roof's already on.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What actually stops a glazed extension overheating?" },
      {
        type: "p",
        text: "Four things, roughly in order of what makes the biggest difference for the least disruption to the design:",
      },
      {
        type: "ul",
        items: [
          "**Limit roof glazing, and shade what's left** — a smaller rooflight with an external brise soleil, overhang, or motorised external blind does more than a larger one with no shading at all. Fixed internal blinds help less than people expect, because the heat is already inside the glass by the time it reaches them.",
          "**Specify solar-control glass, not standard clear double glazing** — look for a g-value (the proportion of solar energy that passes through) around **0.4** or lower on the most exposed panes, paired with a light transmittance high enough that the room doesn't feel dim. A good glazing supplier will quote this without being asked twice.",
          "**Fit at least one genuinely openable rooflight or high-level vent** — for cross-ventilation to work, the opening needs a second route for air to escape, ideally on the opposite side of the room from the bi-fold doors, not just the doors themselves.",
          "**Think about the floor and finishes, not just the glass** — a dense floor (stone, tile, poured resin) absorbs heat through the day and releases it slowly overnight, which softens the peak far more than people expect from a floor finish decision.",
        ],
      },
      {
        type: "p",
        text: "CIBSE TM59 — the Chartered Institution of Building Services Engineers' dynamic thermal modelling method — is the more rigorous route some architects and Part O assessors use to check all of this properly rather than relying on rules of thumb. It's not a requirement on an extension, but asking your designer whether they've run anything equivalent to it is a fair question, and a useful one if the room is large, heavily glazed, or faces south-west.",
      },
      { type: "h2", text: "What does getting this right cost, against getting it wrong?" },
      {
        type: "table",
        caption: "Indicative figures only — get a fixed quote against your own glazing specification and room size.",
        head: ["Approach", "Typical extra cost", "What you get"],
        rows: [
          ["Standard clear double glazing, no shading, fixed rooflight", "£0 (the baseline most quotes default to)", "The room that overheats by the second summer"],
          ["Solar-control glass (low g-value) specified at design stage", "Roughly £40 - £90 per m² of glazing, over standard glass", "A meaningfully cooler room, decided before the frames are ordered"],
          ["One openable rooflight or vent added at design stage", "Roughly £250 - £600 per unit, over a fixed equivalent", "Cross-ventilation, and a way to purge heat in the evening"],
          ["External shading (brise soleil, motorised blind) retrofitted after the fact", "Roughly £1,500 - £3,500, plus scaffolding or access", "The fix you needed from the start, bought back at a premium, with the room out of use while it's fitted"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Specifying solar-control glass and one openable vent before the glazing order goes in typically adds a few hundred pounds to the glazing package on a typical kitchen or garden room extension. Retrofitting external shading once the room's proved unusable in summer routinely runs to **£1,500-£3,500**, on top of losing the room for the best part of a summer while it's arranged. The saving isn't the regulation — there isn't one here — it's asking the question before the roof goes on rather than after the first heatwave.",
      },
      { type: "h2", text: "When should I raise this, and with whom?" },
      {
        type: "p",
        text: "At the same point the glazing gets specified, which for most extensions is well before building control is involved. If a SAP calculation is already needed because the glazing exceeds the 25% threshold, that assessor's report is the natural place to settle the g-value and the shading strategy alongside the energy figures, rather than treating comfort as an afterthought. If the job's too small to need a SAP calculation, raise it directly with whoever's speccing the windows — a solar-control unit is a line on the same order, not a separate job.",
      },
      {
        type: "p",
        text: "Raise it, too, before [Part L's insulation standard](/blog/part-l-extension-insulation) is settled for the rest of the extension — glazing percentage, U-values and overheating risk are one design conversation, not three. The same goes for the [trickle vents and background ventilation](/blog/trickle-vents-approved-document-f) the room needs regardless of how good the glazing is. A heavily-glazed [garden room](/blog/garden-rooms-cranleigh-permitted-development) at the end of the garden runs into the same roof-glazing risk, attached to the house or not.",
      },
      {
        type: "p",
        text: "None of this is complicated once it's on the table at the right time — it just has to be on the table, because nobody with a clipboard is going to put it there for you. It's exactly the kind of design-stage conversation worth having with [builders in Cranleigh](/areas/cranleigh) before the glazing order goes in, not after the first warm week finds the problem for you.",
      },
    ],
    faqs: [
      {
        question: "Does Approved Document Part O apply to my extension?",
        answer:
          "No. Part O (overheating) applies only to new residential buildings under the current English building regulations, which came into force on 15 June 2022. An extension, orangery or conservatory added to an existing house falls outside it, whatever the amount of glazing.",
      },
      {
        question: "What building regulations do apply to a glazed extension's windows and roof glazing?",
        answer:
          "Part L, covering energy efficiency. If new glazing in an extension exceeds 25% of its floor area, a SAP calculation or area-weighted U-value calculation is needed to show the whole extension still meets the energy standard, and that's the point at which glass specification and shading are usually decided.",
      },
      {
        question: "How do I stop my new garden room or orangery overheating in summer?",
        answer:
          "Limit the area of roof glazing, add external shading rather than relying on internal blinds, specify solar-control glass with a low g-value (around 0.4 or lower on exposed panes), and fit at least one genuinely openable vent for cross-ventilation. A dense floor finish helps further by absorbing and releasing heat slowly.",
      },
      {
        question: "What is CIBSE TM59 and do I need it for my extension?",
        answer:
          "TM59 is the Chartered Institution of Building Services Engineers' dynamic thermal modelling method for assessing overheating risk in homes. It isn't a requirement for an extension, but some architects and Part O assessors use it voluntarily as a more rigorous check than rules of thumb, which is worth asking about on a large or heavily glazed room.",
      },
      {
        question: "Will building control check my extension for overheating at all?",
        answer:
          "No, not under the current regulations. Building control checks structure, fire safety, energy performance under Part L and other standard matters, but overheating risk isn't one of the checks it carries out on an extension to an existing house, which is exactly why it has to be raised with your designer directly.",
      },
    ],
    art: BLOG_ART["overheating-glazed-extension-part-o"],
  },
  {
    slug: "re-roofing-cranleigh-cottage-conservation-area",
    title: "Re-roofing a Cranleigh cottage: matching materials inside the conservation area",
    category: "Heritage",
    date: "2026-10-14",
    seoTitle: "Re-Roofing a Cranleigh Cottage: Matching Materials Guide",
    metaDescription:
      "Re-roofing a cottage in Cranleigh? When you need planning permission or listed building consent, which material actually matches, and what it costs.",
    excerpt:
      "A re-roof looks like the simplest job on the list until someone mentions the conservation area, or that the house is listed, and the question changes from how much to am I even allowed to use that tile.",
    imageAlt:
      "Illustration of a Cranleigh cottage roof split in two: weathered original clay tiles on the left labelled ORIGINAL, freshly matched replacement tiles on the right labelled MATCHED REPLACEMENT with scaffolding against them and a question-mark badge reading LISTED? ASK WAVERLEY FIRST, plus an inset cross-section of the roof build-up showing tile, batten, BS 5534 underlay, Part L insulation and rafter layers",
    related: [
      "render-cranleigh-conservation-area",
      "cranleigh-conservation-area-consent",
      "cranleigh-buildings-of-local-merit",
      "loft-conversions-cranleigh-roof-types",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Re-covering a roof with the same material, in the same way, usually isn't \"development\" at all under **section 55** of the Town and Country Planning Act 1990 — so no planning permission is needed, inside the conservation area or outside it, provided the finished roof doesn't look materially different.",
          "Change the material — concrete tile where there was clay, say — and that usually does count as development, assessed under the **GPDO's Class C** rules for roof alterations.",
          "If the house is one of Cranleigh's **81 listed buildings**, the test is different: **Listed Building Consent** can be needed even for a like-for-like repair, because the question is whether the work affects the building's special interest, not whether it changes how it looks. Applications carry **no fee** and sit within an **8-week** statutory decision period.",
          "Clay plain tile matches most Cranleigh cottages. Genuine **Horsham stone** — the Wealden sandstone slab found on some older local roofs — is now effectively unobtainable new, so a matching repair usually means salvage or reclaimed stone.",
          "Replacing a significant part of a roof covering can trigger a **Part L** insulation upgrade as well as a material decision — worth settling both before the scaffold goes up, not after.",
        ],
      },
      {
        type: "p",
        text: "The call usually starts the same way: a storm's taken a run of tiles off, or thirty years of moss and frost have finally caught up with a roof that was due attention anyway, and the homeowner wants to know how fast we can get scaffolding up. Then they mention the house is in the conservation area, or that it's listed, and the question changes from \"how much\" to \"am I even allowed to use the tile I was planning on.\"",
      },
      {
        type: "p",
        text: "It's a fair question, and the honest answer is that most re-roofing jobs in Cranleigh don't need permission of any kind — provided the new roof matches the old one closely enough that nobody passing on the pavement would notice. The problems start when a quote comes back cheaper for a material that doesn't match, or when nobody checks whether the house is listed before the scaffold is booked.",
      },
      {
        type: "p",
        text: "Get the material and the paperwork settled before the first tile comes off, and a re-roof is one of the more straightforward jobs a Cranleigh cottage goes through. Get it the other way round, and you're paying for scaffolding twice.",
      },
      { type: "h2", text: "Do I need planning permission to re-roof my house in Cranleigh?" },
      {
        type: "p",
        text: "Most of the time, no — not because of a special exemption for roofing, but because a genuine like-for-like repair doesn't meet the legal definition of \"development\" in the first place. **Section 55(2)(a)** of the Town and Country Planning Act 1990 excludes maintenance, improvement or alteration works that don't materially affect a building's external appearance. The leading case, *Burroughs Day v Bristol City Council*, confirms the test looks only at the building itself, and whether an ordinary observer would notice a change.",
      },
      {
        type: "p",
        text: "Swap concrete interlocking tile for clay plain tile, or change the colour, and that's a different conversation: a material change like that probably does materially affect appearance, which makes it development. The question then becomes whether permitted development rights under the General Permitted Development Order cover it. **Class C** of Schedule 2, Part 1 allows \"other alterations to the roof of a dwellinghouse,\" including re-roofing in a different material, provided the work doesn't project more than **0.15m** beyond the original roof plane and doesn't rise above the highest point of the existing roof. Chimneys, flues and solar equipment are excluded entirely and need their own route regardless.",
      },
      {
        type: "p",
        text: "None of that is automatically switched off simply by being inside the **Cranleigh Conservation Area** — the general permitted development rights for roof alterations on an ordinary house aren't removed across the whole area the way they are for some other kinds of work. What changes is that if a planning application is needed for any reason, the council's Cranleigh Conservation Area Appraisal becomes a material consideration in deciding it. The one thing worth checking directly with **Waverley** before committing to a material is whether an Article 4 direction has been made covering your specific property or street, since that can remove permitted development rights locally.",
      },
      { type: "h2", text: "My cottage is listed — does a like-for-like repair still need consent?" },
      {
        type: "p",
        text: "This is where the test flips. Listed Building Consent isn't judged against the \"does it look different\" test used for ordinary planning permission — it's whether the work affects the character of the building as a structure of special architectural or historic interest, inside or out, visible or not. That can catch work that wouldn't register as development anywhere else: reusing historic tiles isn't automatically fine just because the finished roof looks the same, and introducing a modern breather membrane under traditional tiling is itself a change to historic fabric a conservation officer may want to see controlled.",
      },
      {
        type: "p",
        text: "Cranleigh parish has around **81 nationally listed buildings** — 80 Grade II and one Grade II*, the Church of St Nicolas — predominantly 15th- to 17th-century timber-framed cottages, many refronted in brick or stone during the 18th and 19th centuries. Carrying out unauthorised works to any of them is a criminal offence under the Planning (Listed Buildings and Conservation Areas) Act 1990, whatever the intention behind the work. A Listed Building Consent application carries **no fee** and sits within the same **8-week** statutory decision period as a standard planning application, so the only real cost of checking first is the time it takes to ask.",
      },
      {
        type: "p",
        text: "There's also the separate list that catches people out: Cranleigh's **174 Buildings of Local Merit**, a non-designated heritage list Waverley still weighs in its decisions even though it carries no national protection. A roof on one of those doesn't need Listed Building Consent, but if any part of the works needs planning permission for another reason, expect the council to look more closely at how well the replacement matches — [the full picture of what sits on that second list is here](/blog/cranleigh-buildings-of-local-merit).",
      },
      { type: "h2", text: "What roofing material actually matches a Cranleigh roof?" },
      {
        type: "p",
        text: "Clay plain tile is the material that matches the largest share of Cranleigh's older housing stock — small, flat, overlapping tiles, usually in a weathered red-brown that a modern concrete interlocking tile rarely reproduces convincingly, however close the colour chart looks in the showroom.",
      },
      {
        type: "p",
        text: "A smaller number of older roofs in this part of Surrey carry **Horsham stone** — a flaggy Wealden sandstone quarried historically just over the Sussex border and laid in graduated courses, large at the eaves and shrinking towards the ridge. It's a beautiful, genuinely local material, and it's also the one where \"like-for-like\" runs into a real supply problem: the Society for the Protection of Ancient Buildings reports the traditional quarries are exhausted, with no geologically identical replacement available, which is why most Horsham stone repairs now rely on salvaging existing stone, or sourcing reclaimed slabs, rather than buying new.",
      },
      {
        type: "p",
        text: "Concrete tile is cheaper and far easier to source, and on a house with no designation and no conservation sensitivity it's a reasonable like-for-like choice if that's already what's on the roof. Introduce it onto a roof that was previously clay or stone, though, and you're almost certainly making a change that needs sign-off — and on a listed building, or inside the conservation area where it needs permission for another reason, it's the kind of change a conservation officer is unlikely to welcome.",
      },
      {
        type: "quote",
        text: "The thing that actually slows a re-roof down in this village is never the tiling itself — it's finding out halfway through that the house is listed, or that the material someone's priced doesn't match, and having to stop and go back to the council. Settle the material and the paperwork in the same conversation as the quote, and the job on the roof is usually the easy part.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What does BS 5534 mean for a Cranleigh re-roof?" },
      {
        type: "p",
        text: "**BS 5534:2014+A2:2018** is the UK code of practice for slating and tiling pitched roofs — a code of practice, not a regulation, in the same way BS 5385 governs tiling rather than being statute. The 2018 amendment extended its scope to cover normal re-roofing and repair work, not just new build, and tightened requirements around mechanical fixing, underlay, and ridge and verge detailing.",
      },
      {
        type: "p",
        text: "It's worth knowing what the standard itself says about older buildings, because it's more candid than most trade literature: it states plainly that its recommendations may not suit roofs built with traditional or reclaimed materials, and advises consulting the local planning authority or a conservation body before applying it to a historic roof without modification. That's exactly the situation on a timber-framed Cranleigh cottage with irregular rafters and hand-made tiles — a competent roofer treats BS 5534 as the starting point for a modern roof, and the reference point to depart from carefully on an old one, not a rulebook to apply unmodified.",
      },
      { type: "h2", text: "Do I have to upgrade the insulation while the roof is off?" },
      {
        type: "p",
        text: "Often, yes, and it's worth settling before the first tile comes off rather than discovering it once the roof is half-stripped. Planning Portal guidance is clear that where more than **25%** of a ceiling below a cold loft space, or a roof, is being replaced, building regulations would normally apply and the insulation would normally need upgrading as part of the works — this sits alongside, not instead of, any planning or listed building question.",
      },
      {
        type: "p",
        text: "We've written before about [the U-values a new extension roof has to hit under Part L](/blog/part-l-extension-insulation) — **0.15 W/(m²K)**, the tightest figure on that table. A re-roof on the existing house isn't held to quite the same new-build standard, but building control will still expect the insulation improved as far as is technically, functionally and economically feasible, and the honest way to find out what that means on your house is to ask before the scaffolding goes up, not after the old insulation is already in a skip. Doing it with the tiles off is almost always cheaper than coming back to do it later.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A free pre-application conversation with Waverley's conservation officer, before committing to a material or submitting a Listed Building Consent application, routinely avoids running the **8-week** statutory decision period twice — once on an application refused for the wrong material, and again on the resubmission. On a job booked against a weather window, that's often the difference between finishing before the clocks go back and carrying a tarpaulin through a wet winter.",
      },
      { type: "h2", text: "What does a re-roof cost in Cranleigh?" },
      {
        type: "table",
        caption: "National trade-guide ranges, supply and fit — roofing isn't in our own pricing table, so get a site-specific quote. Scaffolding is priced separately.",
        head: ["Material", "Typical cost", "Notes"],
        rows: [
          ["Concrete interlocking tile", "£75 – £170 per m²", "Cheapest and most available; rarely matches a period roof"],
          ["Clay plain tile", "£110 – £185 per m²", "The closest match for most Cranleigh cottages"],
          ["Natural slate", "£140 – £320 per m²", "Welsh slate at the top end; a close match for some roofs"],
          ["Horsham stone (salvaged/reclaimed)", "Priced from survey", "New stone is not generally available; see the BS 5534 note on traditional materials"],
          ["Scaffolding", "£800 – £2,000", "Priced separately; depends on property size and hire duration"],
        ],
      },
      { type: "h2", text: "How long does a re-roof take, and when should I book it?" },
      {
        type: "table",
        caption: "A guide only — actual timescales depend on whether listed building consent or planning permission is needed.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Pre-application chat with Waverley's conservation officer", "1 – 2 weeks", "Getting quotes, ordering scaffolding"],
          ["Listed Building Consent or planning decision, if needed", "8 weeks (statutory)", "Nothing — work can't start until it's granted"],
          ["Scaffolding erected", "1 – 2 days", "—"],
          ["Re-roofing a typical cottage", "1 – 3 weeks", "Depends on roof size, access and material"],
        ],
      },
      {
        type: "p",
        text: "A re-roof is one of the few jobs where the material decision matters as much as the labour, and it's exactly the kind of survey-first conversation worth having with [builders in Cranleigh](/areas/cranleigh) before a single tile comes off.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to replace my roof tiles in Cranleigh?",
        answer:
          "Not if the replacement genuinely matches the existing roof in material and appearance, because that doesn't meet the legal definition of development. Changing the material, such as fitting concrete tile where there was clay, usually does count as development and needs checking against permitted development rules or a planning application.",
      },
      {
        question: "Does being in the Cranleigh Conservation Area mean I need permission to re-roof?",
        answer:
          "Not automatically. The general permitted development rights for roof alterations on an ordinary house aren't switched off across the whole conservation area the way they are for some other works. Check with Waverley whether an Article 4 direction applies to your specific property, since that can remove those rights locally.",
      },
      {
        question: "My house is listed — do I need consent for a like-for-like roof repair?",
        answer:
          "Often yes. Listed Building Consent is judged on whether the work affects the building's special interest, not whether it changes how the roof looks, so even a like-for-like repair can need consent. Applications are free and carry an 8-week statutory decision period, so check with Waverley's conservation team before work starts.",
      },
      {
        question: "What roofing material matches a traditional Cranleigh cottage?",
        answer:
          "Clay plain tile matches the largest share of the village's older housing stock. A smaller number of roofs carry Horsham stone, a traditional Wealden sandstone slab that's now effectively unobtainable new, so matching repairs usually rely on salvaged or reclaimed stone.",
      },
      {
        question: "Do I have to upgrade my insulation when I replace my roof?",
        answer:
          "Often, yes. Where more than 25% of a roof or the ceiling below a cold loft is being replaced, building regulations normally expect the insulation to be upgraded as far as is technically and economically feasible. Settle this with building control before the roof comes off.",
      },
      {
        question: "How long does a re-roof take in Cranleigh?",
        answer:
          "A straightforward re-roof with no consent needed typically takes one to three weeks once scaffolding is up. Add roughly eight weeks if Listed Building Consent or planning permission is required first, since work can't start before it's granted.",
      },
    ],
    art: BLOG_ART["re-roofing-cranleigh-cottage-conservation-area"],
  },
  {
    slug: "basements-cellars-cranleigh-weald-clay",
    title: "Basements and cellars in Cranleigh: what the Weald clay means for digging down",
    category: "Foundations",
    date: "2026-10-12",
    seoTitle: "Digging a Basement in Cranleigh: Planning and Cost Guide",
    metaDescription:
      "Thinking about a basement in Cranleigh? What planning permission, Weald clay, BS 8102 waterproofing and your neighbours' party wall rights mean for the job.",
    excerpt:
      "A basement looks like free space under a house that's already there, but Cranleigh's clay, the neighbours next door and the waterproofing grade you choose decide whether that's true, and what it costs to find out.",
    imageAlt:
      "Illustration of a cross-section under a Cranleigh house showing a concrete basement box tanked in blue waterproofing within fissured brown Weald clay, a wavy groundwater line running through the soil, and a dashed amber line marking the distance to a neighbouring house's shallower footing with a party wall notice icon",
    related: [
      "building-on-weald-clay-cranleigh-footings",
      "party-wall-notice-timing",
      "cranleigh-conservation-area-consent",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Converting an existing cellar into living space usually needs no planning permission; excavating a brand new basement that enlarges the floor area or adds a light well usually does — check with **Waverley** before you dig, per Planning Portal guidance.",
          "Cranleigh sits on **Weald clay** — stiff, fissured and shrink-swell — so temporary works, dewatering and the sequence of excavation have to be engineered for the ground, not just the finished room.",
          "**BS 8102** (a code of practice, not a regulation) sets three grades of waterproofing. Any basement you intend to live, work or sleep in needs **Grade 3**, which tolerates no water penetration at all.",
          "Excavating within **3 metres** of a neighbour's foundations — or **6 metres** on a 45° angle — triggers a **Party Wall etc. Act 1996** notice with a statutory **one-month** period, which catches almost every basement dig on a village plot.",
          "A structural engineer runs **£1,500–£3,000** and a party wall surveyor **from £1,000** if a neighbour dissents. Both are close to a certainty on a basement job, not optional extras to be found later.",
        ],
      },
      {
        type: "p",
        text: "Every few months someone rings asking whether digging down under the kitchen is cheaper than building out. It usually isn't — not because a basement is a bad idea, but because almost nobody starts that conversation with the three things that actually set the price: the clay underneath, the neighbours next door, and how dry the finished room needs to be.",
      },
      {
        type: "p",
        text: "A basement is also the one kind of extension where getting the sequence wrong is genuinely expensive. Dig before the waterproofing is specified, serve the party wall notice after the contract is signed instead of before, or discover the water table sits higher than the trial hole suggested once the digger is already in the hole, and the budget everyone agreed to stops meaning anything.",
      },
      {
        type: "p",
        text: "None of that makes a basement a bad idea. In a village of cottages and bungalows with no spare storey to extend into, going down is sometimes the only way to add a room without touching the garden or the roofline. It just needs the right questions asked in the right order, before the contract rather than during it.",
      },
      { type: "h2", text: "Do I need planning permission to dig a basement in Cranleigh?" },
      {
        type: "p",
        text: "Planning Portal's own guidance draws a clear line between the two things people lump together as \"doing the basement\". Converting an existing cellar into a bedroom, playroom or gym — where the floor area doesn't grow and nothing about the house's external appearance changes — is, in most cases, unlikely to need planning permission at all.",
      },
      {
        type: "p",
        text: "Excavating a genuinely new basement is a different test. Where the works create a new unit of accommodation, enlarge the floor area, or alter the external appearance of the house — a light well, a sunken terrace, a raised surround at ground level to get daylight in — permission is likely to be needed. Waverley's own supplementary guidance can add site-specific limits on top, so the honest first step on every basement enquiry here is a call to the council before a single drawing is paid for, not an assumption either way.",
      },
      { type: "h2", text: "What does Cranleigh's Weald clay mean for digging this deep?" },
      {
        type: "p",
        text: "We've written before about [what Weald clay does to a standard extension's footings](/blog/building-on-weald-clay-cranleigh-footings) — the same stiff, fissured, shrink-swell ground that sits under most of the parish. A basement asks more of that clay than any footing does, because instead of a trench a metre deep you're opening a hole several metres across and often two to three metres deep, and leaving it open for weeks while the structure goes in.",
      },
      {
        type: "p",
        text: "That matters in two ways a straightforward extension doesn't usually hit. First, the sides of the excavation need temporary support — sheet piling, trench boxes or a battered slope — sized for clay that can swell and push back once it's relieved of the weight above it, not just ground that will politely stay where it's put. Second, de-watering the hole while you work can dry the clay around it faster than the rest of the garden, and clay that dries and then rewets later can heave. Both are routine for an engineer who knows the ground; both are expensive surprises for someone who assumed a basement dig behaves like a deep trench.",
      },
      { type: "h2", text: "What is BS 8102, and why does the waterproofing grade matter?" },
      {
        type: "p",
        text: "**BS 8102:2022** is the industry code of practice for keeping water out of structures below ground — a code of practice, not a regulation, in the same way BS 5385 governs tiling rather than being statute. It sets three grades of dryness, matched to how the space is used.",
      },
      {
        type: "ul",
        items: [
          "**Grade 1** tolerates some seepage and damp patches, fine for a plant room, store or unheated garage nobody minds being slightly damp.",
          "**Grade 2** allows damp from air moisture but no actual water ingress — workshops and some utility spaces.",
          "**Grade 3** tolerates no water penetration and no persistent damp at all. This is the grade for anywhere you intend to live, work, sleep or store anything that moisture would ruin.",
        ],
      },
      {
        type: "p",
        text: "Building control checks the basement's moisture resistance against **Approved Document C**, and specifying to BS 8102 Grade 3 from the design stage — usually a combination of a tanked (Type A) membrane, a waterproof concrete structure (Type B) and a drained cavity (Type C) rather than relying on any one on its own — is the standard way of demonstrating that, not an optional upgrade. Retrofitting a sump and pump into a damp basement after the fact almost always costs more than specifying the right grade before the concrete is poured.",
      },
      { type: "h2", text: "Do I need to tell my neighbours before I start digging?" },
      {
        type: "p",
        text: "Almost certainly, and this is the step a basement enquiry catches out more than any other kind of extension. We've set out [the full party wall notice timetable here](/blog/party-wall-notice-timing), but the rule that bites hardest on a basement dig is the **adjacent excavation notice** under section 6 of the Party Wall etc. Act 1996: excavating within **3 metres** of a neighbour's building to a depth below their foundations, or within **6 metres** where a 45° line from the bottom of their foundations would meet your excavation, requires **one month's** notice before you can start.",
      },
      {
        type: "p",
        text: "On most Cranleigh plots, a basement dig of any real size will fall inside one of those two distances on at least one boundary. Silence from a neighbour for 14 days counts as dissent, which means surveyors on both sides before you can start — so this is not a letter to leave until the structural drawings are finished.",
      },
      {
        type: "quote",
        text: "On every basement I've priced in Cranleigh, the clay and the neighbour's foundations are the first two things I look at — before the drawings, before the budget. Get those two right on paper and the rest of the job behaves itself. Get them wrong and you find out in the hole, which is the most expensive place to find anything out.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What if the house is listed, or inside the Cranleigh Conservation Area?" },
      {
        type: "p",
        text: "Cranleigh parish has around **81 nationally listed buildings** and a further **174 Buildings of Local Merit** that Waverley weighs even though they carry no national designation. If the house is listed, excavating beneath it — even entirely below current ground level, invisible from the street — generally needs **Listed Building Consent** under the Planning (Listed Buildings and Conservation Areas) Act 1990, because the test is whether the work affects the building's character as a structure of special interest, not whether anyone can see it afterwards.",
      },
      {
        type: "p",
        text: "Sitting inside the **Cranleigh Conservation Area** on its own doesn't trigger a separate consent for digging down — conservation area consent is mainly about demolishing a building over 115 cubic metres, or removing a boundary wall. It does mean Waverley will look harder at anything visible above ground that comes with the basement: a light well, a sunken courtyard, changed ground levels against the street. [We've covered what else needs consent inside the conservation area here](/blog/cranleigh-conservation-area-consent).",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Serving the section 6 excavation notice the day you appoint your structural engineer — rather than waiting until the waterproofing design and any planning application are finished — lets the statutory one-month notice period run alongside design work instead of after it. On a typical basement job that is roughly **four weeks** back in the programme, and it costs nothing but a First-Class stamp.",
      },
      { type: "h2", text: "What does a basement cost compared with building outwards or up?" },
      {
        type: "p",
        text: "There's no honest per-square-metre rate for a basement the way there is for an extension above ground, because the cost depends on depth, groundwater, access for plant, and how much underpinning the existing house needs — all things a site-specific survey decides, not a table. What a table can do is show why it costs more than the alternatives, square metre for square metre.",
      },
      {
        type: "table",
        caption: "Indicative only — a basement needs a site-specific survey before any figure means anything; the other rows match our pricing page.",
        head: ["Option", "Typical cost", "What drives it"],
        rows: [
          ["Single-storey extension", "**£2,700 – £3,100 per m²**", "Groundworks, brick and block, roof, standard fit-out"],
          ["Loft conversion", "**£2,000 – £2,800 per m²**", "Existing roof structure, dormers if needed, stair access"],
          ["Basement or cellar conversion", "Priced from survey, routinely above extension rates", "Excavation volume, underpinning, BS 8102 waterproofing, dewatering, temporary works"],
        ],
      },
      {
        type: "p",
        text: "What that extra cost buys is space that doesn't touch the garden, the roofline, or — inside the conservation area — the street-facing appearance Waverley cares about most. For a tight village plot where there's nowhere left to build outwards, that trade-off is often the point, not a drawback.",
      },
      { type: "h2", text: "How long does a basement project actually take?" },
      {
        type: "p",
        text: "The programme has more moving parts than an extension, and most of them can run alongside each other if they're started early rather than queued up one after another.",
      },
      {
        type: "table",
        caption: "A guide only — actual durations depend on depth, ground conditions and whether planning permission or listed building consent is needed.",
        head: ["Stage", "Typical duration", "Can run alongside"],
        rows: [
          ["Structural engineer's design", "2 – 4 weeks", "Party wall notice, planning application"],
          ["Waterproofing (BS 8102) design", "2 – 3 weeks", "Structural design"],
          ["Party wall notice period", "**1 month** (statutory minimum)", "Design and planning"],
          ["Householder planning decision, if needed", "8 – 10 weeks", "Party wall notice period"],
          ["Excavation and structure", "4 – 10 weeks, depending on size", "—"],
        ],
      },
      {
        type: "p",
        text: "A basement is one of the few projects where the question worth asking before the drawings even start is \"what's under the ground\", not \"what do I want on top of it\" — exactly the kind of survey-first conversation worth having with [builders in Cranleigh](/areas/cranleigh) before anything is excavated or priced.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a basement in Cranleigh?",
        answer:
          "Converting an existing cellar usually doesn't, provided the floor area doesn't grow and the house's external appearance doesn't change. Excavating a new basement that enlarges the floor area, adds a light well, or creates a separate unit of accommodation is more likely to need permission. Check with Waverley before committing to drawings either way.",
      },
      {
        question: "What is BS 8102 and does my basement need to meet it?",
        answer:
          "BS 8102:2022 is the UK code of practice for waterproofing structures below ground. It's not a legal requirement in itself, but any basement you intend to live, work or sleep in needs to be built to its highest standard, Grade 3, which tolerates no water penetration at all — and building control will expect to see that demonstrated against Approved Document C.",
      },
      {
        question: "Will digging a basement affect my neighbour's house?",
        answer:
          "It can, which is why the Party Wall etc. Act 1996 exists. Excavating within 3 metres of a neighbour's foundations to a depth below theirs, or within 6 metres at a 45° angle, requires a month's written notice before you start — almost unavoidable on a typical Cranleigh plot.",
      },
      {
        question: "How much does a basement cost compared to an extension?",
        answer:
          "There's no standard per-square-metre rate the way there is for an above-ground extension, because excavation volume, groundwater, underpinning and waterproofing all vary by site. As a rule of thumb it costs noticeably more than a single-storey extension at £2,700–£3,100 per m², and needs a site-specific survey before any figure is reliable.",
      },
      {
        question: "Can I dig a basement under a listed building in Cranleigh?",
        answer:
          "Often yes, but you'll need Listed Building Consent as well as any planning permission, because the test is whether the work affects the building's character as a structure of special interest — not whether it will be visible once it's finished. With around 81 listed buildings in the parish, this comes up more often here than in most places.",
      },
      {
        question: "Does being in the Cranleigh Conservation Area stop me digging a basement?",
        answer:
          "Not on its own — conservation area consent mainly covers demolishing a building over 115 cubic metres or removing a boundary wall, not excavating downwards. Waverley will, however, look closely at anything visible at ground level that comes with it, such as a light well or changed ground levels facing the street.",
      },
    ],
    art: BLOG_ART["basements-cellars-cranleigh-weald-clay"],
  },
  {
    slug: "underfloor-heating-screed-depth-response-time",
    title: "Underfloor heating: screed depth, response time and floor build-up",
    category: "Heating & services",
    date: "2026-10-09",
    seoTitle: "Underfloor Heating: Screed Depth, Drying and Cost",
    metaDescription:
      "How deep underfloor heating screed needs to be, why liquid screed dries faster than sand and cement, what sits beneath it, and what it costs.",
    excerpt:
      "Underfloor heating lives or dies on decisions made before the screed goes down: how deep it needs to be, which type dries fast enough to keep the programme moving, and what's built in underneath it. Get the floor wrong and no thermostat fixes it.",
    imageAlt:
      "Illustration comparing two underfloor heating floor cutaways side by side: a deep sand and cement screed on the left labelled approximately 85 millimetres cover with a slow-drying clock icon reading around 100 days, and a shallower liquid screed on the right labelled approximately 50 millimetres cover with a fast-drying clock icon reading around 1 week, both sitting on matching insulation boards and a damp-proof membrane above soil, with a red bracket marking the step where the two finished floor levels don't line up",
    related: [
      "part-l-extension-insulation",
      "kitchen-extensions-cranleigh-layout-budget",
      "wet-rooms-cranleigh-cottage",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A traditional sand-and-cement screed over underfloor heating pipework typically needs **65-75mm minimum cover**, for a finished depth around **80-100mm**; a modern liquid (flowing) screed does the same job at roughly **40-55mm** total.",
          "That difference in depth is also a difference in time: BS 8204-1's own drying rule works out at around **100 days** to dry a 75mm sand-and-cement screed, against about **a week** for a liquid screed laid with a fast-drying additive at a similar depth.",
          "None of it works without the floor build-up underneath: insulation sized to meet Approved Document L's **0.18 W/(m²K)** limit for a new extension floor, a damp-proof membrane, and compressible edge strips so the screed can expand without cracking.",
          "Underfloor heating responds slowly by design — a thick screed keeps giving out heat for hours after the thermostat is satisfied — so it needs weather-compensating controls, not a radiator-style on/off thermostat.",
          "Budget roughly **£90-£150 per m²** for a wet system laid into a new extension slab, rising to **£120-£190 per m²** to retrofit into an existing floor, mostly because of the work in lifting floors and re-levelling thresholds.",
        ],
      },
      {
        type: "p",
        text: "The call is almost always the same shape. Wet underfloor heating has gone into a new kitchen extension, the floor's down, the heating's on — and three days later the room still feels lukewarm, or the old dining room next door now has a step up into the new one, or a hairline crack has opened along the island where the screed meets the doorway. None of that is the heating failing. It's nearly always the floor underneath it being the wrong depth, the wrong screed, or missing a layer that should have gone in before the pipes did.",
      },
      {
        type: "p",
        text: "Underfloor heating gets sold as a single product — a box of pipe, a manifold, a thermostat — and in one sense it is. But it only performs as well as the screed it's buried in, and that screed is a design decision made before the pipes go down, not a finishing trade turning up afterwards. Get the depth, the type and the insulation beneath it right, and the room heats evenly. Get it wrong, and no thermostat fixes a floor that's either too thick to heat quickly or too thin to spread the heat at all.",
      },
      {
        type: "p",
        text: "It's also where a build programme quietly loses weeks, because drying time isn't optional and it isn't something a site team can plan around by starting the next trade early.",
      },
      { type: "h2", text: "How deep does the screed need to be over underfloor heating pipes?" },
      {
        type: "p",
        text: "There's no single number, because it depends which screed is going down, but the trade works to a fairly consistent range. For a traditional sand-and-cement screed, floated over the insulation and pipework as it is for underfloor heating, most specifications call for a minimum of **65mm** measured from the top of the pipe, with **75-100mm** the more comfortable design depth once the usual tolerance for an uneven subfloor is allowed for.",
      },
      {
        type: "p",
        text: "Modern liquid (flowing) screeds change that arithmetic. Because they self-level and pack tightly around the pipe with far fewer air voids than a hand-trowelled mix, manufacturers' data sheets often allow a cover of only **20-35mm**, for a total screed depth of **40-55mm** — roughly half what a sand-and-cement floor needs. On a tight extension where every centimetre of height matters, or where a new floor has to meet an existing one without a step, that difference decides whether the job is straightforward or means lifting the existing floor too.",
      },
      {
        type: "table",
        caption: "Screed depth over underfloor heating pipework, by type — a guide; always confirm against your screed supplier's data sheet for the pipe size and loading on your job.",
        head: ["Screed type", "Typical cover over pipe", "Typical total depth", "Best suited to"],
        rows: [
          ["Sand-and-cement (traditional)", "25-35mm", "75-100mm", "Larger areas, lower material cost, forgiving of an uneven base"],
          ["Liquid / flowing (calcium sulphate or polymer-modified)", "20-35mm", "40-55mm", "Tight floor-to-ceiling heights, matching an existing floor level, faster response"],
          ["Fibre-reinforced or pre-packed proprietary mix", "20-30mm", "40-50mm", "Smaller domestic rooms and retrofit work"],
        ],
      },
      { type: "h2", text: "Liquid screed or sand-and-cement — what's the real difference?" },
      {
        type: "p",
        text: "Beyond depth, the two behave differently once they're down. A sand-and-cement screed is mixed and barrowed in by hand, which makes it forgiving of an imperfect base but means how evenly it conducts heat depends on how well it was compacted around the pipe. A liquid screed is pumped in as a self-levelling slurry that flows around every loop of pipe without anyone needing to tamp it down, which is why manufacturers can specify a thinner cover with confidence — there's simply less trapped air for the heat to push through.",
      },
      {
        type: "p",
        text: "That evenness is also why a liquid screed responds faster, which matters more than it sounds. A less dense, air-filled sand-and-cement screed holds the heat inside itself longer before it reaches the floor surface; a liquid screed transfers it more consistently and, being thinner for the same job, has less mass to heat up in the first place.",
      },
      {
        type: "quote",
        text: "Most of the underfloor heating problems I get called out to aren't the pipework at all — they're a screed that was never designed for it. Someone's levelled the floor with whatever was cheapest on the day and wondered why the kitchen takes three hours to warm up and the hallway next to it never does properly. **You design the screed around the heating, not the other way round.**",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Why does underfloor heating take so long to warm up — or cool down?" },
      {
        type: "p",
        text: "This catches almost everyone out the first winter. A radiator heats the air around it directly and you feel the difference in minutes. Underfloor heating has to warm a slab of screed first, right through its thickness, before the surface feels it. A sand-and-cement screed at 90mm or so can take two to four hours to come up to temperature from cold, and just as long to cool back down, which is why a room on a short, radiator-style on/off cycle either never quite warms up or badly overshoots.",
      },
      {
        type: "p",
        text: "The fix isn't a hotter flow temperature — it's controlling the system for what it actually is: a slow-reacting heat store, not an instant one. Weather-compensating controls, which adjust the flow temperature gradually as the outside temperature changes rather than switching the loop on and off, suit a screed floor far better than a room thermostat copied across from a radiator system. A thinner liquid screed narrows the lag, but there's always more thermal mass between the pipe and your foot than there is with a radiator on the wall.",
      },
      { type: "h2", text: "What goes underneath the screed — and why Part L makes it non-negotiable?" },
      {
        type: "p",
        text: "The screed is only the top of a four-layer build-up, and skipping a layer to save floor height is the shortcut that goes wrong most often. Below the pipe sits a rigid insulation board, sized to meet the floor's target U-value — [Part L sets a limiting value of](/blog/part-l-extension-insulation) **0.18 W/(m²K)** for a new or replacement ground floor in an extension, which on a typical rigid board works out at around 100-120mm. Thin that layer out and the heating spends as much energy warming the ground beneath the house as it does the room above it.",
      },
      {
        type: "p",
        text: "Below the insulation, a damp-proof membrane keeps ground moisture out of the build-up — lapped up the walls and taped at every joint, because a torn membrane under a wet screed is a problem nobody finds until the floor finish starts lifting years later. And around every edge, a strip of compressible insulation separates the screed from the walls, so the floor can expand as it heats without cracking against something rigid. That expansion gap is exactly what's missing when a crack appears along a threshold between an old floor and a new underfloor-heated one.",
      },
      { type: "h2", text: "How long before I can walk on it, lay the floor, or switch the heating on?" },
      {
        type: "p",
        text: "This is where a programme slips, because drying time is governed by physics, not by how much the next trade wants to get started. **BS 8204-1** — a code of practice, not a regulation, but the one the trade designs against — sets out roughly one day of drying per millimetre of screed up to 50mm, and a slower rate above that. In practice, a 75mm sand-and-cement screed with no additive can take around 100 days — roughly 14 weeks — to dry enough, under good conditions, to accept a floor covering and have the heating commissioned.",
      },
      {
        type: "p",
        text: "Most screed suppliers now offer a fast-drying additive for exactly this reason. Added at the mixing stage, it can bring a 75-100mm screed to the point of accepting flooring and a first, carefully ramped-up heating cycle in as little as six to seven days, provided the site stays within the manufacturer's temperature and humidity range. Liquid screeds follow similar logic: thinner to start with and drying at roughly a millimetre a day, a 50mm liquid screed is often ready in five to eight weeks rather than the fourteen a sand-and-cement floor would need. Either way, the only way to confirm it's actually dry enough — rather than guess from the calendar — is a hygrometer reading.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Specifying a fast-drying screed additive, or a liquid screed, in place of a standard sand-and-cement mix can cut roughly **12-13 weeks** off the time between the screed going down and the floor covering and heating being signed off — twelve weeks your flooring contractor, your kitchen fitter and your family aren't waiting on a drying slab.",
      },
      { type: "h2", text: "What does underfloor heating actually cost to add to an extension?" },
      {
        type: "p",
        text: "Underfloor heating isn't priced separately in most builders' headline rates, because how much it adds depends on whether it's going into a new slab or retrofitted over an existing floor. As a national guide, budget **£90-£150 per m²** for a wet system into a new extension slab, labour included, rising to **£120-£190 per m²** where it's fitted into an existing room, because the floor usually has to come up and levels re-checked against every doorway.",
      },
      {
        type: "table",
        caption: "Typical UK installed cost for a wet underfloor heating system, including the screed — a national guide; get a fixed quote for your own floor and finish.",
        head: ["Scenario", "Typical cost per m²", "What usually drives it"],
        rows: [
          ["New extension slab", "£90 - £150", "Pipework, manifold, a basic screed and standard thermostats"],
          ["Retrofit into an existing room", "£120 - £190", "Lifting the existing floor, re-levelling thresholds, keeping levels consistent into adjoining rooms"],
        ],
      },
      {
        type: "p",
        text: "A single-storey extension itself runs **£2,700-£3,100 per m²** before any of this — see [what a Cranleigh extension costs](/guides/house-extension-costs-surrey), and [kitchen extensions in Cranleigh](/blog/kitchen-extensions-cranleigh-layout-budget) for how a kitchen floor's layout affects it — so underfloor heating is a small line against the whole job. It's still one to decide at design stage, because the floor build-up it needs changes door-threshold heights, not just the finish on top.",
      },
      {
        type: "p",
        text: "Whichever screed ends up in the specification, it's the kind of detail that's far cheaper to get right on the drawing board than to dig up once the floor's down — exactly why that conversation is worth having with [builders in Cranleigh](/areas/cranleigh) at design stage, before the extension is already under way rather than after.",
      },
    ],
    faqs: [
      {
        question: "Can I put underfloor heating under any floor covering?",
        answer:
          "Most coverings work, but each has its own resistance to heat flow and maximum surface temperature: tile and stone perform best, engineered wood needs a product rated for underfloor heating and a lower flow temperature, and a thick carpet with a dense underlay can insulate the heat before it reaches the room. Check the covering's own tog rating against your system's output before specifying it.",
      },
      {
        question: "Does a liquid screed cost more than a traditional sand-and-cement screed?",
        answer:
          "Per square metre, usually yes — a liquid screed typically costs more to supply and pump than a hand-laid sand-and-cement mix. The saving is in time rather than material: a thinner, faster-drying floor can let other trades start weeks earlier, which is often worth more than the extra screed cost on a programme with a fixed completion date.",
      },
      {
        question: "How soon can I turn the heating on after the screed goes down?",
        answer:
          "Only once the screed's own guidance or a hygrometer reading confirms it's dry enough. Turning the heating on early to speed things up is one of the most common causes of cracking, because it dries the top surface faster than the body of the screed beneath it.",
      },
      {
        question: "Why does my underfloor heating feel warm in one room and cold in the next?",
        answer:
          "Almost always a difference in screed depth, insulation, or how evenly the pipe loops are spaced between the two rooms — a room with a deeper or less insulated floor beneath it will lag behind one with a thinner, better-insulated build-up on the same manifold.",
      },
      {
        question: "Can I retrofit underfloor heating into an existing room without lifting the whole floor?",
        answer:
          "Low-profile retrofit systems exist that sit in a thin levelling compound rather than a full screed, avoiding most of the build-up described above, but they still need enough depth for decent cover over the pipe and usually mean taking the existing floor finish up first. Ask your installer to confirm the finished floor height against every adjoining doorway before you commit.",
      },
      {
        question: "Does underfloor heating need more insulation than a normal floor?",
        answer:
          "Yes — because the heat source sits inside the floor itself, any heat lost downward into the ground is energy you're paying for and never feel. That's why Approved Document L's insulation standard for a new floor matters more, not less, once underfloor heating is part of the design.",
      },
    ],
    art: BLOG_ART["underfloor-heating-screed-depth-response-time"],
  },
  {
    slug: "bungalow-extensions-cranleigh",
    title: "Extending a bungalow in Cranleigh: what's different from a two-storey house",
    category: "Extensions",
    date: "2026-10-07",
    seoTitle: "Extending a Bungalow in Cranleigh: What's Different",
    metaDescription:
      "Bungalow extensions in Cranleigh work differently from a house extension — what permitted development allows, what it costs, and when you need an engineer first.",
    excerpt:
      "A bungalow has no spare storey to extend into, so the planning routes and the structural risks are different from a two-storey house — from a genuine right to add a whole extra floor, to foundations that were never built to carry one.",
    imageAlt:
      "Illustration of a Cranleigh bungalow showing three ways to add space: a dashed amber ghost storey built on top of the existing roof labelled Class AA, a single-storey side extension capped by a dashed ridge-height line, and a foundation cutaway below ground showing the shallow original footing under a downward load arrow",
    related: [
      "loft-conversions-cranleigh-roof-types",
      "building-on-weald-clay-cranleigh-footings",
      "extension-value-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A bungalow has no first floor to extend into — every extra room comes from the ground floor footprint, the roof void, or, for one storey only, a genuine right to build a new floor on top under **Class AA** of the GPDO 2015.",
          "A single-storey rear or side extension under **Class A** permitted development is capped at the height of the existing roof — on a bungalow that ceiling is far lower than it would be against a two-storey house next door.",
          "Adding a whole new storey under Class AA needs **prior approval**, not just a quick check: it costs **£249** (rising to **£310** from 8 December 2026), only applies to houses built between **1 July 1948 and 28 October 2018**, and is switched off entirely inside Cranleigh's conservation area.",
          "Most bungalow footings were only ever sized to carry one storey's weight. Before any design goes further than a sketch, get a structural engineer to check whether the existing foundations will take an extra floor, or whether underpinning is needed.",
          "A single-storey extension runs **£2,700–£3,100 per m²** and a loft conversion **£2,000–£2,800 per m²** — the cheapest option on paper is not always the one your particular roof or foundations can actually deliver.",
        ],
      },
      {
        type: "p",
        text: "The call usually starts the same way. A growing family, parents moving closer, or wanting one more decent-sized room — in a bungalow that was never built with the idea of going up. Almost always, the homeowner has already seen what the two-storey house down the road did: knocked through, built over the garage, added a whole floor — and wants to know why their bungalow can't do the same.",
      },
      {
        type: "p",
        text: "The honest answer is that a bungalow isn't a house with the top floor missing. It was designed, and its foundations were built, on the understanding that the roof was the top of the building. Every route to more space — sideways, into the roof, or upwards — runs into a different limit here than it would on a conventional two-storey house, and getting the order of those decisions wrong is the most common way a bungalow project ends up costing more, or taking longer, than the same-sized job next door.",
      },
      {
        type: "p",
        text: "None of that makes a bungalow the harder starting point — a full, unused roof void is usually sitting there from day one. It just means the questions need asking in a different order.",
      },
      { type: "h2", text: "Can I add a whole extra storey to a bungalow?" },
      {
        type: "p",
        text: "Since 2020, **Class AA** of the GPDO 2015 has allowed a genuinely new right: building extra storeys straight on top of an existing house without a full planning application. A house that already has two or more storeys can gain up to two more. A bungalow — a single-storey dwellinghouse — can gain **one**.",
      },
      {
        type: "p",
        text: "It comes with real conditions, not a blank cheque. The dwellinghouse has to have been built between **1 July 1948 and 28 October 2018**. The new storey's floor-to-ceiling height is capped at whichever is lower: **3 metres**, or the floor-to-ceiling height of the storey below. And it still needs **prior approval** from Waverley — assessing external appearance and the impact on neighbours' light and privacy — rather than being free of council involvement altogether.",
      },
      {
        type: "p",
        text: "One condition rules it out completely: Class AA does not apply on **Article 2(3) land**, which includes conservation areas. A bungalow inside the Cranleigh Conservation Area loses this right outright; one just outside it keeps it, subject to everything above.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Checking whether Class AA applies — and applying for prior approval instead of a full householder planning application for the same new storey — saves the difference between the **£548** householder planning fee and the **£249** Class AA fee: a straight **£299**, without the wider planning-policy tests a full application has to pass.",
      },
      { type: "h2", text: "What if I only want a single-storey rear or side extension?" },
      {
        type: "p",
        text: "This is the more familiar route — building outward rather than up. **Class A** permitted development covers it, with limits that apply to any house: up to **3 metres** deep on an attached property or **4 metres** detached without neighbour consultation, rising to **6 metres** and **8 metres** under the larger home extension scheme, with a neighbour consultation step and its own prior approval fee.",
      },
      {
        type: "p",
        text: "The condition that catches bungalow owners out is the height limit. Class A caps the enlarged part at the height of the **highest part of the existing roof** — and a bungalow's roof sits a great deal lower than a two-storey house's. A vaulted ceiling, a row of roof lights, a flat-roofed garden room with a sitting-out space on top: all of it has less height to work with here than the same idea would have against a taller host building. Sketch the extension's roofline against the bungalow's actual ridge height before falling in love with a design, not after.",
      },
      { type: "h2", text: "Can I extend out and up at the same time — build a proper two-storey wing?" },
      {
        type: "p",
        text: "Class A also permits extensions of more than one storey, but with a condition that bites hard on many bungalow plots: the extension must not reach beyond the original rear wall by more than **3 metres**, and no part of it can come within **7 metres** of any boundary opposite that rear wall. A generous plot can manage that easily; a tighter one rules the route out and pushes the project into a full planning application instead — a different timescale and fee, not a disaster.",
      },
      {
        type: "p",
        text: "Roof pitch has to match the existing house as far as practicable, and eaves and ridge height can't exceed what's already there — the same ceiling, in effect, as the single-storey route above, just applied to two floors of new wall rather than one.",
      },
      {
        type: "table",
        caption: "Ways to add space to a Cranleigh bungalow, compared — figures are a guide; always confirm with Waverley.",
        head: ["Route", "What it allows", "Key limit", "Permission needed"],
        rows: [
          [
            "Class A — single storey",
            "Ground-floor rear or side extension",
            "Height capped at the existing roof's highest point; 3m/4m depth (6m/8m with neighbour consultation)",
            "None, if within limits",
          ],
          [
            "Class A — more than one storey",
            "A new two-storey wing",
            "Max 3m beyond the original rear wall; must not come within 7m of the boundary opposite it",
            "None, if within limits",
          ],
          [
            "Class AA — additional storey",
            "One whole new storey on top (bungalows)",
            "Built 1948–2018; new storey capped at 3m floor-to-ceiling; not on Article 2(3) land",
            "Prior approval, £249 (→£310 from 8 Dec 2026)",
          ],
          [
            "Full planning permission",
            "Anything beyond the limits above",
            "Assessed case by case against Waverley's policies",
            "£548 (→~£575 from 8 Dec 2026)",
          ],
        ],
      },
      { type: "h2", text: "Will the existing foundations actually take the extra weight?" },
      {
        type: "p",
        text: "A two-storey house extension rarely has to ask this question. Adding a ground-floor extension usually means pouring new foundations next to the existing ones, sized for the new structure's own weight — the original house's foundations keep doing exactly the job they always did. Adding a storey to a bungalow is different: the **original** walls and the **original** footings are being asked to carry a floor and a roof they were never designed for.",
      },
      {
        type: "p",
        text: "The Planning Portal's own guidance on extending upwards is explicit: the adequacy of existing foundations to carry the extra load has to be checked, and it may be necessary to increase their capacity by underpinning. Any load-bearing wall carrying new floor joists needs a continuous path down to a foundation — including an internal wall with an opening knocked through it, where a beam now needs checking against a load it was never calculated for.",
      },
      {
        type: "quote",
        text: "People see the two-storey house down the road and assume their bungalow can do the same job for the same money. The first thing I ask for is a trial hole dug at the original footing — half the time a 1960s or 70s strip foundation is barely a foot deep, built for a roof, not a roof plus a whole extra floor on top of it. Find that out before the architect's drawn anything, not after the roof's already off.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Go up, go sideways, or go into the roof?" },
      {
        type: "p",
        text: "Three genuinely different projects, and the right one depends on what's under the roof tiles and in the ground, not on which looks cheapest on a spreadsheet. A **loft conversion** — covered in more detail in [loft conversions in Cranleigh](/blog/loft-conversions-cranleigh-roof-types) — keeps the garden and the walls below untouched, but depends on head height and whether the roof is traditional cut timbers or a later trussed structure full of webs. A **side or rear extension** eats into the garden but leaves the existing structure's loading as it was. A **new storey** keeps the footprint intact but commits to the heaviest structural intervention of the three, and the narrowest set of conditions.",
      },
      {
        type: "p",
        text: "Bungalow plots around Cranleigh often have more garden to spare than a Victorian terrace in the village centre, which is one reason the \"expensive-looking\" sideways option is sometimes the path of least resistance in practice — no foundation uncertainty, no Article 2(3) exclusion to worry about, just a straightforward ground-floor build.",
      },
      { type: "h2", text: "Does Cranleigh's conservation area change any of this?" },
      {
        type: "p",
        text: "Most of Cranleigh's bungalow streets sit well outside the High Street conservation area — designated in 1973 and extended in 1985 and 2016 — so the routes above generally apply in full. The exception is absolute, not a matter of degree: Class AA is switched off entirely on Article 2(3) land, conservation areas included. We've covered the practical side of that boundary in [Cranleigh's settlement boundary](/blog/cranleigh-settlement-boundary) and [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) — worth checking which side of the line a bungalow sits on before a new-storey design reaches a prior approval application.",
      },
      { type: "h2", text: "What does a bungalow extension cost, and how long does it take?" },
      {
        type: "p",
        text: "Material and labour rates are the same whatever shape the house is; what changes is which figure below actually applies, and whether a structural survey needs adding to the programme before a design is finalised.",
      },
      {
        type: "table",
        caption: "Typical cost by route for a Cranleigh bungalow — figures are a guide; get a site-specific quote.",
        head: ["Project", "Typical cost", "Note"],
        rows: [
          ["Single-storey rear/side extension", "£2,700 – £3,100 per m²", "Ground floor only, on new foundations alongside the existing ones"],
          ["Loft conversion", "£2,000 – £2,800 per m²", "Subject to head height and roof type"],
          ["Structural engineer's assessment", "£1,500 – £3,000", "Needed before any Class AA or two-storey design is finalised"],
          ["Additional storey (Class AA)", "Site-specific — ask for a fixed quote", "Priced on the scope found once the foundations and walls are surveyed"],
        ],
      },
      {
        type: "p",
        text: "Whichever route makes sense, settle two things before committing to a design: what the roof and the boundary allow, and what the foundations can carry. Both are quick to check and expensive to discover halfway through a build. If it would help to talk a particular bungalow through with [builders in Cranleigh](/areas/cranleigh) who deal with Waverley's permitted development routes and the borough's older housing stock regularly, that's worth doing at the sketch stage, not after the drawings are finished.",
      },
    ],
    faqs: [
      {
        question: "Can I add an extra storey to a bungalow without planning permission?",
        answer:
          "Not without any council involvement, but Class AA of the GPDO 2015 lets many bungalows add one new storey through a faster prior approval process rather than a full planning application. It only applies to houses built between 1 July 1948 and 28 October 2018, caps the new storey's floor-to-ceiling height at 3 metres, and doesn't apply at all inside a conservation area.",
      },
      {
        question: "Why is my bungalow extension capped at a lower height than my neighbour's two-storey extension?",
        answer:
          "Class A permitted development caps a single-storey extension at the height of the highest part of the existing roof. A bungalow's roof sits much lower than a two-storey house's ridge, so there's less height available for a vaulted ceiling or a flat roof with rooflights than the same design would have against a taller host building.",
      },
      {
        question: "Do I need a structural engineer to extend a bungalow?",
        answer:
          "For anything that adds load to the existing walls and foundations — a new storey, or a two-storey wing — yes. A straightforward single-storey ground-floor extension usually gets its own new foundations and doesn't touch the bungalow's existing loading, but check that assumption with an engineer before committing to a design; it typically costs £1,500–£3,000.",
      },
      {
        question: "Is it cheaper to convert the loft or build a single-storey extension on a bungalow?",
        answer:
          "Loft conversions typically run £2,000–£2,800 per m² against £2,700–£3,100 per m² for a ground-floor extension, but the comparison only holds if the roof is actually convertible — a traditional cut roof with enough head height, not a later trussed structure full of structural webs.",
      },
      {
        question: "Can I build a two-storey extension on my bungalow instead of adding a storey on top?",
        answer:
          "Yes, under Class A permitted development, provided it doesn't extend more than 3 metres beyond the original rear wall and stays at least 7 metres from any boundary opposite that wall. Many bungalow plots in Cranleigh have the garden depth for this; on a tighter plot it needs a full planning application instead.",
      },
      {
        question: "Does being inside the Cranleigh conservation area stop me adding a storey to my bungalow?",
        answer:
          "Yes, completely. Class AA does not apply on Article 2(3) land, which includes conservation areas, with no case-by-case exception. Most bungalow streets in Cranleigh sit outside the High Street conservation area, but it's worth confirming which side of the boundary a particular property is on before relying on this route.",
      },
    ],
    art: BLOG_ART["bungalow-extensions-cranleigh"],
  },
  {
    slug: "cranleigh-driveways-permeable-paving-dropped-kerbs",
    title: "Cranleigh driveways: permeable paving, dropped kerbs and when permission is needed",
    category: "Planning & surveys",
    date: "2026-10-05",
    seoTitle: "Driveway Planning Permission in Cranleigh: What You Need",
    metaDescription:
      "Paving a Cranleigh front garden or fitting a dropped kerb? When Waverley planning permission applies, when Surrey County Council is involved, and what it costs.",
    excerpt:
      "Most driveways in Cranleigh need no planning application at all — but that depends on the surface being porous, and a dropped kerb is a separate permission from a different council entirely.",
    imageAlt:
      "Illustration contrasting a solid tarmac driveway sheeting rainwater across a dropped kerb into the road, with a permeable block-paved driveway on the same house letting water soak down through a gravel sub-base into the clay ground beneath",
    related: [
      "building-on-weald-clay-cranleigh-footings",
      "cranleigh-conservation-area-consent",
      "garden-rooms-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Paving a Cranleigh front garden is usually **permitted development** and needs no planning application — but only if the surface is **porous**, or the run-off is directed to a permeable area, once the paved area between the house and the road **exceeds 5m²**.",
          "A new dropped kerb is a **separate permission from a different council**: Waverley Borough Council handles planning, but **Surrey County Council**, as the highway authority, approves and builds the actual crossing — driving over an uncut kerb without that consent is an offence under **section 184 of the Highways Act 1980**.",
          "Surrey County Council's current Stage 1 application fee is **£383** (non-refundable), before any construction cost — the crossing works themselves typically run from around **£1,800**, more on a wider verge or a sloped frontage.",
          "Cranleigh sits on the **Weald clay of the Low Weald** — ground that barely drains on its own — so a solid, impermeable driveway here causes visible problems faster than the same surface on free-draining soil.",
          "Choosing a permeable material from the outset avoids the planning application on most plots altogether: no **£548** fee, no up-to-8-week wait, and no risk of an enforcement letter arriving after the tarmac's already down.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes after the digger's already booked. A homeowner has decided the gravel at the front needs to become a proper driveway — tarmac, block paving, somewhere two cars can sit without churning up mud in November — and only then does the question of permission come up, usually because a neighbour mentioned it, or the contractor's asked for a decision on materials before they'll quote.",
      },
      {
        type: "p",
        text: "Most of the time, no planning application is needed at all. But that \"most of the time\" has a condition attached that catches people out precisely because it's easy to miss: it depends on what the surface is made of, not just how big it is. And it sits alongside a completely separate rule, run by a completely separate council, for anything that actually crosses the kerb.",
      },
      {
        type: "p",
        text: "Both of those matter more in Cranleigh than in most villages — partly because of what's written in the rules, and partly because of what's underneath the ground here.",
      },
      { type: "h2", text: "Do I need planning permission to pave my front garden in Cranleigh?" },
      {
        type: "p",
        text: "Hard surfacing within the curtilage of a house — a driveway, a patio, a path — is covered by its own permitted development right, under **Schedule 2, Part 1, Class F** of the Town and Country Planning (General Permitted Development) (England) Order 2015. For most of a plot, that's the end of the question: no application needed.",
      },
      {
        type: "p",
        text: "One condition sits underneath it, and it only bites on the bit of garden between the house's **principal elevation and the highway** — the front garden, in other words, not the side or back. Where the hard surface in that area exceeds **5m²**, Class F is only permitted development if either the surface itself is made of **porous materials**, or **provision is made to direct run-off water** from it to a permeable or porous area elsewhere in the garden. Miss both, and what would otherwise be permitted development needs a full householder planning application instead.",
      },
      { type: "h2", text: "What counts as permeable, and is gravel enough on its own?" },
      {
        type: "p",
        text: "Permeable block paving, resin-bound surfacing laid on a free-draining sub-base, and grasscrete all satisfy the porous-material route in their own right, as does loose gravel — though gravel needs proper edging and a sound sub-base to stay porous in practice rather than compacting into something closer to a solid slab after a few winters of car tyres.",
      },
      {
        type: "p",
        text: "The second route is just as valid and often overlooked: a standard, non-porous surface is still permitted development if its run-off is piped or graded into a border, a soakaway or another permeable area of the garden, rather than being left to find its own way to the road. The Planning Portal's own guidance on permeable surfacing of front gardens sets out both routes side by side — useful reading before, not after, a quote's accepted.",
      },
      { type: "h2", text: "Dropped kerbs: a different permission, from a different council" },
      {
        type: "p",
        text: "Surrey operates as a two-tier authority area: Waverley Borough Council is the local planning authority, but the kerb and the footway in front of a Cranleigh house belong to **Surrey County Council**, as the highway authority. The paving rule above is a Waverley planning question. Cutting the kerb to drive over it is an entirely separate Surrey highways question, and getting the first one right changes nothing about needing the second.",
      },
      {
        type: "p",
        text: "Driving a vehicle across an uncut kerb or verge without the highway authority's consent is an offence under **section 184 of the Highways Act 1980**, whatever the planning position on the driveway behind it. It's the single most common gap in this process — a homeowner checks the Class F rule, gets the paving right, and only discovers the kerb itself needed its own separate sign-off once a car's already been driving over the edge of it for a month.",
      },
      {
        type: "quote",
        text: "The wall's the bit people forget, not the kerb. They've checked the paving rules, they've booked Surrey for the dropped kerb, and then halfway through widening the opening somebody points out the front wall they're taking down is over a metre high and fronts a conservation area road. That one needs its own consent, and it's quicker to ask before the bricks come down than after.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What a dropped kerb costs, and how long it takes" },
      {
        type: "p",
        text: "Surrey County Council runs the process in two stages: a Stage 1 application, assessing whether the crossing is feasible and safe at that specific spot, followed by a Stage 2 application once a design and a contractor are agreed. The Stage 1 fee is non-refundable and doesn't guarantee approval — only an assessment of the site.",
      },
      {
        type: "table",
        caption: "Typical cost and timing for a Surrey County Council dropped kerb — site-specific factors move both.",
        head: ["Stage", "Typical cost", "Typical timing"],
        rows: [
          ["Stage 1 application (feasibility)", "£383, non-refundable", "A few weeks for a decision"],
          ["Stage 2 construction, standard verge", "From around £1,800", "Booked once Stage 1 is approved"],
          ["Lane rental, on a busier road", "Up to £1,500 per day", "Added where works affect traffic flow"],
          ["Re-mark fee, if the layout changes", "£116, non-refundable", "Only if requested after payment"],
        ],
      },
      {
        type: "p",
        text: "Only an approved contractor can carry out the actual crossing works on the public highway — not the builder doing the driveway itself, even where the same firm manages the whole job for the client. Allow for both stages before committing to a start date for the wider project, since a driveway finished early with no legal way to drive onto it yet is a common, avoidable delay.",
      },
      { type: "h2", text: "Driveways inside the Cranleigh conservation area" },
      {
        type: "p",
        text: "The Class F paving rule and the Surrey dropped-kerb process both apply inside Cranleigh's conservation area in exactly the same way as outside it — there's no blanket restriction on driveway materials simply for sitting on the High Street. What does change, as we've covered in more detail in [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent), is anything involving the **boundary wall**: demolishing or altering a wall over **1m high fronting a highway** inside the conservation area needs consent in its own right, and widening a driveway opening is one of the most common ways that gets triggered without anyone intending it to.",
      },
      {
        type: "p",
        text: "On the Weald clay that sits under most of the parish, there's a practical reason to prefer a permeable surface quite separate from the planning rule. Clay drains slowly and unevenly at the best of times — it's the same ground behind the **shrink-swell** risk we've covered when [building on the Weald clay around Cranleigh](/blog/building-on-weald-clay-cranleigh-footings) — so a sheet of impermeable paving tends to shed its water fastest exactly where nobody wants it: across the pavement, into a neighbour's garden, or pooling against the house's own damp-proof course rather than soaking away where it falls.",
      },
      { type: "h2", text: "What a new driveway costs, by material" },
      {
        type: "p",
        text: "Material cost varies more than most homeowners expect, and the cheapest option on paper isn't always the one that avoids a planning application. A site-specific quote is the only way to know the figure for a particular driveway, but the ranges below are a reasonable guide to budget against.",
      },
      {
        type: "table",
        caption: "Typical fully-laid driveway cost by material — figures are a guide; get a site-specific quote.",
        head: ["Material", "Typical cost per m²", "Inherently permeable?"],
        rows: [
          ["Standard block paving", "£70 – £120", "No — needs the run-off route instead"],
          ["Permeable block paving", "£80 – £130", "Yes, laid on the correct sub-base"],
          ["Resin-bound, on a free-draining base", "£70 – £120", "Yes, laid on the correct sub-base"],
          ["Tarmac", "£40 – £70", "No — needs the run-off route instead"],
          ["Gravel, properly edged", "£35 – £60", "Yes, if the sub-base stays free-draining"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Staying inside the Class F exemption by choosing a permeable material, instead of applying for planning permission for a non-porous one, avoids the **£548** householder planning fee outright and sidesteps the up-to-8-week decision period that comes with it — the difference between a driveway finished before half-term and one still waiting on a decision notice.",
      },
      {
        type: "p",
        text: "Whichever material ends up on the ground, the two questions worth answering before a digger arrives are the same ones throughout this post: is the surface porous, or is its run-off genuinely directed somewhere permeable, and has the dropped kerb itself been agreed with Surrey separately from anything Waverley has to say about the paving. Get those two right from the outset and the rest of the job is just a driveway. If it would help to talk it through with [builders in Cranleigh](/areas/cranleigh) who deal with Surrey's crossing process and Waverley's conservation area rules on the same road on a regular basis, that's a conversation worth having before the quote, not after it.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to pave over my front garden in Cranleigh?",
        answer:
          "Usually not. Hard surfacing within the curtilage of a house is permitted development under Schedule 2, Part 1, Class F of the GPDO 2015. The only condition applies to the front garden, between the house's principal elevation and the highway: once the paved area there exceeds 5m², the surface has to be porous, or its run-off has to be directed to a permeable area, or a full planning application is needed instead.",
      },
      {
        question: "Do I need planning permission for a dropped kerb?",
        answer:
          "A dropped kerb isn't a planning permission matter at all — it's a highway consent from Surrey County Council, separate from anything Waverley Borough Council deals with on the driveway itself. Driving over an uncut kerb without that consent is an offence under section 184 of the Highways Act 1980, whatever the planning position on the paving behind it.",
      },
      {
        question: "How much does a dropped kerb cost from Surrey County Council?",
        answer:
          "Surrey County Council's Stage 1 application fee is currently £383, non-refundable, covering the feasibility assessment only. Stage 2 construction typically starts from around £1,800 on a standard verge, rising on a wider or sloped frontage, or where lane rental applies on a busier road.",
      },
      {
        question: "Can I use gravel for my driveway instead of block paving to avoid planning permission?",
        answer:
          "Yes, provided it's genuinely porous in practice — properly edged, on a free-draining sub-base that won't compact into a solid surface over time. Loose gravel without edging, or laid straight onto compacted ground, is the kind of detail that can tip a driveway back into needing a planning application after the fact.",
      },
      {
        question: "Does a driveway in the Cranleigh conservation area need extra permission?",
        answer:
          "Not for the surface itself — the same Class F rule and Surrey dropped-kerb process apply inside the conservation area as outside it. The trap is the boundary wall: demolishing or altering a wall over 1m high fronting a highway inside the conservation area needs its own consent, and widening a driveway opening is a common way that requirement gets triggered.",
      },
      {
        question: "How long does it take to get a dropped kerb approved and built?",
        answer:
          "Allow a few weeks for Surrey County Council's Stage 1 feasibility decision, then further time to agree a Stage 2 design and book an approved contractor for the construction itself. It's worth starting the dropped-kerb process early in a project, since the driveway surface can be finished well before there's a legal way to drive onto it.",
      },
    ],
    art: BLOG_ART["cranleigh-driveways-permeable-paving-dropped-kerbs"],
  },
  {
    slug: "steel-beam-padstones",
    title: "Why a steel beam needs a padstone",
    category: "Building control",
    date: "2026-10-02",
    seoTitle: "What Is a Padstone? Why a Steel Beam Needs One",
    metaDescription:
      "A padstone spreads a steel beam's load across the wall below so the blockwork doesn't crush. What NHBC requires, what it costs, and what skipping it costs.",
    excerpt:
      "A padstone is the small concrete pad an engineer specifies under almost every steel beam — skip it, or guess the size, and it's one of the quickest ways to crack a wall you've only just finished plastering.",
    imageAlt:
      "Illustration contrasting a steel beam bearing directly on blockwork, cracking and crushing the wall beneath it, with the same beam bearing safely on a padstone that spreads its load across a wider area of the wall",
    related: [
      "structural-calculations-building-control",
      "building-control-completion-certificate",
      "removing-internal-wall-cranleigh-cottage",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A **padstone** is a small concrete pad built into a wall under the end of a steel beam, there purely to spread the beam's point load over enough masonry that the wall doesn't crush.",
          "Ordinary medium-dense blockwork is rated around **7N/mm²**, and the lightweight block often used for an inner leaf as little as **3.6N/mm²** — nowhere near enough to take a beam's full reaction load concentrated into one small bearing without something to spread it first.",
          "**NHBC Standards Chapter 6.5.5** sets the practical minimum bearing lengths: **100mm** of beam onto a padstone in general use, rising to **200mm** where the steel is acting as a lintel in line with the wall.",
          "A padstone itself typically costs **£20–£45** from a builders' merchant, and sizing it is already part of the structural engineer's calculation you're paying for on any beam job — it should never be a guess.",
          "Skip it, or use a stock size that \"looks about right\", and the usual result is a crack appearing under the beam weeks after the plaster's dry — one of the more expensive ways to find out it was missing.",
        ],
      },
      {
        type: "p",
        text: "The call tends to come six or eight weeks after the steel went in, once the decorating's finished and everyone's stopped thinking about the building work. A hairline crack has opened up in the plaster directly under a new beam, running in a dog-leg down from one corner. It wasn't there at practical completion. It wasn't there a fortnight later, either — it took its time.",
      },
      {
        type: "p",
        text: "Nine times out of ten, the beam itself hasn't moved and hasn't failed. What's given way is the few inches of blockwork directly underneath it — the bit nobody sees once the plaster's gone on, and the bit that's easiest to skip when a job gets priced on what the beam costs rather than on what it's actually sitting on.",
      },
      {
        type: "p",
        text: "That few inches of wall needs its own piece of kit under the beam end: a padstone. It's cheap, it's small, and it's sized by calculation, not by eye — which is exactly the detail that goes missing when a steel beam goes in without a structural engineer involved from the start.",
      },
      { type: "h2", text: "What is a padstone, and what does it actually do?" },
      {
        type: "p",
        text: "A padstone is a solid pad — usually a precast concrete block, though dense masonry or an in-situ concrete pad does the same job — built into the wall exactly under the point where a steel beam bears down. A beam doesn't spread its load evenly along a wall the way a floor does; it concentrates its entire reaction at each end, onto whatever few hundred millimetres of wall happens to be sitting underneath it. A padstone's whole purpose is to take that concentrated load and spread it, by roughly a 45-degree angle down through the pad, across enough masonry that the stress reaching the wall per square millimetre stays within what the wall can actually carry.",
      },
      {
        type: "p",
        text: "The design method sits in **BS EN 1996** — Eurocode 6, the current UK standard for masonry design, which replaced the older **BS 5628** (a code of practice, not a piece of statute law) when BS 5628 was formally withdrawn on **31 March 2010**. An engineer works out the beam's reaction load, checks it against the wall's permissible bearing stress, and sizes the padstone's area so the figures work — which is also why \"a padstone the same size as last time\" isn't actually an answer to how big one needs to be on this job.",
      },
      { type: "h2", text: "What happens if the beam doesn't get one" },
      {
        type: "p",
        text: "Ordinary medium-dense concrete block is commonly rated around **7N/mm²**; the lightweight aerated block often used for an inner leaf, because it's cheaper and better insulated, can be rated as low as **3.6N/mm²**. Spread evenly across a whole wall carrying a floor's load, that's plenty. Concentrated into the footprint of a 150mm steel flange at the end of a beam, it generally isn't — the load per square millimetre directly under the beam end can comfortably exceed what that blockwork is rated to take.",
      },
      {
        type: "p",
        text: "The usual result is exactly what it sounds like: the blockwork crushes, very slightly, directly under the bearing. On the surface it shows up as a stepped or diagonal crack radiating from the corner of the bearing, sometimes with a barely visible dip in the beam itself as it settles into the masonry below. It's rarely dramatic and rarely dangerous in the short term — but it's a genuine defect, it tends to get worse rather than better, and it's expensive to put right properly once the wall's finished and decorated.",
      },
      { type: "h2", text: "How big does a padstone actually need to be?" },
      {
        type: "p",
        text: "There's no single stock size that's correct everywhere, because the answer depends on the beam's reaction load, the strength of the blockwork underneath it, and how far in from the wall's end the bearing sits. **NHBC Standards Chapter 6.5.5** sets out the practical minimums that sit alongside the engineer's own calculation:",
      },
      {
        type: "ul",
        items: [
          "A minimum of **100mm** of beam bearing onto the padstone, in general use",
          "Rising to a minimum padstone length of **200mm** where the steel is acting as a lintel in line with the wall it supports",
          "The web of the beam centred over the wall, where it's acting as a lintel",
          "A slip membrane, or a double layer of DPC, between a lintel beam and the top of its padstone",
          "Padstone depth matched to the coursing of the surrounding masonry, so it sits flush rather than proud or recessed",
        ],
      },
      { type: "h2", text: "Does every steel beam need one?" },
      {
        type: "p",
        text: "Not always. A beam can sometimes bear directly onto an existing concrete lintel, a steel column, or a section of wall an engineer has checked and found strong enough without extra help. But that's a calculation made for the specific wall in question, not an assumption carried over from a different job on a wall that happened to look the same. Where the wall is solid brick rather than a modern cavity-block inner leaf — as in many older cottages — the same principle applies: brick is often able to take more load than a lightweight block, but soft, underfired brick laid in a lime mortar can also be weaker than it looks, and the only way to know which applies is to have the wall assessed rather than guessed at.",
      },
      { type: "h2", text: "What it actually costs to get right — and to put right" },
      {
        type: "p",
        text: "The padstone itself is one of the cheapest items on a steel beam job. Getting it wrong, or leaving it out, is not.",
      },
      {
        type: "table",
        caption: "Getting it right the first time, against putting it right afterwards.",
        head: ["", "Typical cost", "Note"],
        rows: [
          ["Precast concrete padstone (pair)", "£40 – £90", "Sized by the structural engineer as part of the beam calculation"],
          ["Structural engineer's calculation", "£1,500 – £3,000", "Covers the beam and its padstones — the figure already quoted on /pricing for this work"],
          ["Crack-stitching repair after the event", "£350 – £3,000+", "Depends on the number and size of cracks; usually needs a separate assessment first"],
          ["Structural engineer's assessment report (if missed)", "£300 – £700", "To confirm the cause and specify the repair before any stitching starts"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A pair of padstones costs under £100 and is already covered by the structural engineer's fee on any job involving a steel beam. Skip it, or guess the size, and a cracked wall typically needs a **£300–£700** engineer's report, followed by **£350–£3,000+** of crack-stitching repair — plus a week or two with the wall opened back up while it's done properly, on top of the cost of the beam itself.",
      },
      { type: "h2", text: "What a building control inspector actually checks on site" },
      {
        type: "p",
        text: "A building control inspector isn't there to redesign the beam — that's the engineer's job, done before the steel is ordered. What they check on site, against the structural calculation already submitted, is that what's been built matches what was approved: the beam's size and position, the padstone's size and bearing length, and that it's sitting level and properly bedded before anything gets built up or boarded over. It's exactly the inspection we cover in more detail in [structural calculations and what a building control officer looks for](/blog/structural-calculations-building-control). Cover the beam before that inspection happens, and the usual outcome is the same: the plasterboard comes back off.",
      },
      {
        type: "quote",
        text: "I've been called out to more cracked kitchen walls than failed beams over the years. The beam's almost never done anything wrong — it's the few inches of blockwork underneath it that never got given a fair chance.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Is it ever worth making the padstone bigger \"to be safe\"?" },
      {
        type: "p",
        text: "Not really, and for a reason that isn't obvious until someone explains it: where the inner leaf of a cavity wall contributes to the house's insulation, swapping in an oversized block of dense concrete can create a cold bridge — a path for heat to escape and condensation to form, right where the wall's just been finished. NHBC's own guidance on padstones flags exactly this: a padstone's thermal properties should match the surrounding masonry as closely as possible, or the detail should avoid creating a cold spot altogether. The right answer is the size the calculation gives, not a bigger one \"just in case\" — oversizing creates its own problem rather than removing one.",
      },
      {
        type: "p",
        text: "Whether it's a single beam over a kitchen opening or the steel holding up a full rear extension, the padstone underneath it is one of the cheapest and most easily checked details on the whole job — which is exactly why [builders in Cranleigh](/areas/cranleigh) who work with a structural engineer as standard have it confirmed on the drawing before the first block goes back up, rather than discovered as a crack six weeks later.",
      },
    ],
    faqs: [
      {
        question: "What is a padstone and why does a steel beam need one?",
        answer:
          "A padstone is a small concrete, or dense masonry, pad built into a wall directly under the end of a steel beam. It spreads the beam's concentrated load across enough of the wall that the blockwork underneath doesn't crush — something ordinary blockwork, rated as low as 3.6N/mm² for a lightweight inner leaf, generally can't do on its own under a beam's full reaction load.",
      },
      {
        question: "What size should a padstone be?",
        answer:
          "There's no single correct stock size — it's calculated from the beam's reaction load and the strength of the wall beneath it. NHBC Standards Chapter 6.5.5 sets the practical minimums alongside that calculation: at least 100mm of beam bearing onto the padstone generally, rising to 200mm where the steel is acting as a lintel in line with the wall.",
      },
      {
        question: "Can a steel beam bear directly onto blockwork without a padstone?",
        answer:
          "Sometimes, where an engineer has checked the specific wall and found it strong enough on its own — an existing concrete lintel or a solid pier, for example. It should always be a calculation for that particular wall, not an assumption carried over from a different job, because two walls that look the same can be built from very different strength blockwork.",
      },
      {
        question: "What does it cost to fix a wall that's cracked because the beam has no padstone?",
        answer:
          "Expect a structural engineer's assessment report first, typically £300–£700, followed by crack-stitching repair from around £350 for a single crack up to £3,000 or more for a larger or multi-crack job — against a pair of padstones that would have cost under £100 if specified before the beam went in.",
      },
      {
        question: "Will building control reject a steel beam that doesn't have a padstone?",
        answer:
          "If the structural calculation specifies one and it isn't there, yes — the site inspection checks what's been built against what was approved, and a missing or wrongly sized padstone is one of the things it's specifically looking for before the beam gets covered over.",
      },
      {
        question: "Do older houses with solid brick walls need padstones too?",
        answer:
          "Often yes, though the calculation looks slightly different to a blockwork wall. Brick can sometimes take more load than a modern lightweight block, but older brick laid in a lime mortar can also be weaker than it looks, so the only reliable answer is to have the specific wall assessed rather than assume either way.",
      },
    ],
    art: BLOG_ART["steel-beam-padstones"],
  },
  {
    slug: "solar-panels-cranleigh-planning-permission",
    title: "Solar panels on a Cranleigh roof: when planning permission applies and when it doesn't",
    category: "Planning & surveys",
    date: "2026-09-30",
    seoTitle: "Solar Panels Planning Permission: The Cranleigh Rules",
    metaDescription:
      "Do you need planning permission for solar panels in Cranleigh? The roof, garden and conservation-area rules, what changed in August 2026, and what it costs.",
    excerpt:
      "Most roof-mounted solar in Cranleigh is permitted development and needs no application — but a wall facing the High Street, a listed building, or a ground-mounted array in the garden each follow a different rule, and a change in August 2026 moved several of them.",
    imageAlt:
      "Illustration of a Cranleigh house with solar panels fitted on the roof slope below the ridge line, and a garden divided by a dashed line marking 5 metres from the boundary — a crossed-out solar panel inside that zone, and a ground-mounted array on a frame just outside it reaching the 4-metre height limit",
    related: [
      "cranleigh-conservation-area-consent",
      "garden-rooms-cranleigh-permitted-development",
      "cranleigh-buildings-of-local-merit",
      "ev-chargers-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Roof-mounted solar on most Cranleigh houses is **permitted development** — no planning application needed — as long as panels don't protrude more than 200mm from the roof slope and stay below the ridge.",
          "A **GPDO amendment in force from 27 August 2026** rewrote the rules for stand-alone and plug-in solar: the old one-ground-array-per-garden cap is gone, and plug-in \"balcony\" solar is legal for the first time, both subject to conditions.",
          "Inside Cranleigh's conservation area, one rule catches people out: panels **can't go on a wall or roof slope that fronts a highway** — a real issue on some of the High Street's older frontages.",
          "On any of the parish's **81 listed buildings**, or within their curtilage, permitted development for solar **doesn't apply at all** — full planning and listed building consent are both needed, whatever the panel size.",
          "**0% VAT** on a qualifying solar and battery installation ends on **31 March 2027**, reverting to 5% after — real money on a typical system, and a date worth planning around rather than discovering after the quote.",
        ],
      },
      {
        type: "p",
        text: "The question usually arrives with a printout of a neighbour's energy bill and a half-formed worry underneath it: is this even allowed, without a planning application first? Nobody wants the scaffold going straight back up because the array faces the wrong street.",
      },
      {
        type: "p",
        text: "Most of the time, no application is needed — solar has its own permitted development rights, separate from an extension or a garden room. But \"most of the time\" isn't \"always\", and the exceptions cluster exactly where Cranleigh has more of them than most villages: a conservation area through the centre of the village, and more listed buildings than most towns twice its size.",
      },
      {
        type: "p",
        text: "On top of that, the government rewrote a chunk of the rules on 27 August 2026 — a month before this was written. Here's where the line sits now, for a roof, a garden, and the new plug-in kits turning up in DIY sheds.",
      },
      { type: "h2", text: "Do I need planning permission for solar panels on my Cranleigh roof?" },
      {
        type: "p",
        text: "Solar photovoltaic and solar thermal panels on a house are covered by their own permitted development right, under **Part 14, Class A** of the General Permitted Development Order — separate from the rules for an extension or an outbuilding. On a pitched roof, permission isn't needed provided panels don't project more than **200mm** beyond the roof slope, and nothing sits higher than the roof's highest point, excluding the chimney. On a flat roof, the equipment can rise up to **600mm** above it.",
      },
      {
        type: "p",
        text: "Two general conditions sit underneath those numbers: the panels have to be sited to minimise their effect on the building and the area, and be removed once no longer needed. Neither is usually a problem for a straightforward, rear-facing array.",
      },
      {
        type: "table",
        caption: "Two different permitted development classes, two different limits — current rules, from 27 August 2026.",
        head: ["", "Roof-mounted (Class A)", "Stand-alone / ground-mounted (Class B)"],
        rows: [
          ["Height / protrusion", "200mm off a pitched roof slope; 400mm off a wall, balcony or roof enclosure away from a highway; 600mm above a flat roof", "Up to 4m high — 2m if in a conservation area and nearer the highway than the house"],
          ["Footprint", "No set area limit; governed by the roof itself", "9m², or 3m × 3m"],
          ["Position", "Not above the ridge; not on a wall fronting a highway in a conservation area", "At least 5m from every boundary"],
          ["Number allowed", "No set limit", "More than one, since the old one-only cap was removed in August 2026"],
          ["Listed buildings", "Never permitted development", "Never permitted development"],
        ],
      },
      { type: "h2", text: "What changed under the rules from 27 August 2026" },
      {
        type: "p",
        text: "The Town and Country Planning (General Permitted Development) (England) (Amendment) Order 2026 came into force on **27 August 2026**, rewriting Part 14 in three ways that matter here. First, \"plug-in\" solar — a small panel connecting through a normal socket rather than wired into the consumer unit — is now legal permitted development for the first time, capped at roughly 2,000 watts and one unit per property. Second, the maximum projection for equipment on a wall, balcony or roof enclosure rose from 200mm to **400mm**, though 200mm still applies next to a highway and on a pitched roof. Third, the old limit of one stand-alone ground-mounted installation per garden was removed.",
      },
      {
        type: "p",
        text: "A **12-month transitional period**, to 27 August 2027, lets an installation be judged against either the old rules or the new ones — useful if a job was already planned under the old limits, but also exactly the kind of overlap that produces confused advice online. Worth checking the date on anything you read about this, including this post.",
      },
      {
        type: "p",
        text: "One plug-in restriction is worth flagging on its own: it cannot be fixed to a wooden fence, gate, wall, timber-clad surface, or wooden balcony — a fire-safety condition, not an aesthetic one. A metal balcony rail is fine; the fence most Cranleigh gardens actually have is specifically excluded.",
      },
      { type: "h2", text: "Solar panels in the Cranleigh conservation area, and on a listed building" },
      {
        type: "p",
        text: "Cranleigh's conservation area, covering the High Street, was designated in **October 1973** and extended in **July 1985** and **July 2016**, so plenty of its frontages are older buildings with a genuine street-facing elevation. Inside any conservation area, Class A carries one extra condition: panels **must not be installed on a wall or roof slope that fronts a highway**. It doesn't ban solar on that house outright — a rear slope not facing the road is usually still permitted development — but the visible front elevation needs a full planning application, as we covered more generally in our post on [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent).",
      },
      {
        type: "p",
        text: "On any of the parish's **81 nationally listed buildings** — predominantly Grade II, with the Church of St Nicolas the single Grade II* — the position is stricter again: permitted development for solar doesn't apply at all, whatever the size, position or roof slope. Full planning permission and listed building consent are both needed, though an invisible rear slope is usually a realistic option where a street-facing one isn't. The parish's separate list of **174 Buildings of Local Merit** — non-designated assets Waverley still weighs, covered [in more detail elsewhere](/blog/cranleigh-buildings-of-local-merit) — carries no such trigger; those keep their normal Class A rights.",
      },
      {
        type: "quote",
        text: "Nine times out of ten the planning question on a solar job isn't complicated — it's roof orientation. If the array sits on a slope nobody can see from the road, most of these restrictions simply don't come into it. The trap is finding that out after the scaffold's up, not before.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Ground-mounted and plug-in solar in the garden" },
      {
        type: "p",
        text: "A stand-alone array in the garden — not fixed to any building — falls under **Class B**, with its own limits: a footprint of no more than **9m²**, or 3m by 3m; a maximum height of **4m**, dropping to 2m in a conservation area if the array sits nearer the highway than the house does (which also needs prior approval before work starts); and a minimum **5m from every boundary**. Since August 2026 removed the old one-installation cap, more than one small array is now possible in the same garden, provided each separately meets those limits.",
      },
      {
        type: "p",
        text: "It's worth being realistic about what one delivers: 9m² is closer to a supplement for a shed than a replacement for a full roof system, which needs several times that area to make a real dent in a house's own consumption. Most Cranleigh gardens end up treating a ground array as a top-up, not a substitute — similar in spirit to the size limits we've covered for [garden rooms in Cranleigh](/blog/garden-rooms-cranleigh-permitted-development).",
      },
      {
        type: "p",
        text: "Plug-in solar sits in its own small category: a kit connecting through a standard plug and socket rather than hard-wired, capped at roughly 2,000 watts, one per property, excluded from wooden fences, gates, cladding and balconies. Like every route here, it's still excluded entirely on a listed building or within its curtilage.",
      },
      { type: "h2", text: "What building control, the DNO and MCS still need to see" },
      {
        type: "p",
        text: "Permitted development is a planning answer, not a building regulations one, and isn't a substitute for the electrical or structural side of the job. A grid-connected system needs notifying to the local network operator — under **G98** for a small installation up to about 3.68kW per phase, or **G99** above that — and **MCS certification** is what makes a household eligible for Smart Export Guarantee payments; a competent installer handles all three as a matter of course.",
      },
      {
        type: "p",
        text: "On an older Cranleigh property — a Victorian cottage or a 1930s semi — it's worth having the rafters checked for the extra load first, the same structural question behind our post on [what a building control officer looks for](/blog/structural-calculations-building-control). Where a project sits close to any limit above, a **Certificate of Lawful Development (Proposed)** from Waverley — roughly **£274**, half the standard householder fee — confirms it's lawful before work starts, rather than relying on a judgement call after the event.",
      },
      { type: "h2", text: "What it costs, and the VAT deadline already ticking" },
      {
        type: "p",
        text: "A typical fully-fitted roof system for a house this size runs to a few thousand pounds either side of a system with battery storage added, and every figure below assumes a site-specific quote confirms the exact number for a particular roof.",
      },
      {
        type: "table",
        caption: "Typical fully-fitted cost for a house roof system — a site-specific quote is the only way to know yours, but this is the range to budget against.",
        head: ["System", "Typical installed cost", "Note"],
        rows: [
          ["3.5–4kW roof array, no battery", "£6,500 – £8,500", "Panels, inverter, mounting and labour, fully fitted"],
          ["4kW roof array with battery storage", "£10,000 – £14,000", "Battery storage on its own typically adds £2,500 – £6,000"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A qualifying solar and battery installation currently carries **0% VAT**, a relief that runs until **31 March 2027** before reverting to the standard reduced rate of 5%. On an £8,000 system, that's roughly **£400** — the difference between having the work completed before the deadline and after it, on exactly the same job.",
      },
      {
        type: "p",
        text: "Whichever route a Cranleigh solar project takes — a roof array, a small ground-mounted top-up, or one of the new plug-in kits — the planning question comes down to two things worth checking before a single panel is ordered: which way the relevant roof slope or wall faces, and whether the property is listed or sits inside the conservation area. Get those two answers first and the rest of the rules above tend to fall into place on their own. If it would help to have that conversation with someone who's filed a lawful development certificate for a Cranleigh roof before, that's the kind of question [builders in Cranleigh](/areas/cranleigh) who work across the village's older housing stock field on a regular basis.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for solar panels on my house in Cranleigh?",
        answer:
          "Usually not. Roof-mounted solar has its own permitted development right under Part 14, Class A of the GPDO, provided panels project no more than 200mm from the roof slope and don't sit higher than the ridge. The main exceptions are a wall facing the High Street inside Cranleigh's conservation area, and any listed building, where full planning permission is needed regardless of size.",
      },
      {
        question: "Can I fit solar panels on a listed building in Cranleigh?",
        answer:
          "Not under permitted development — it doesn't apply to a listed building or to a building within its curtilage at all, whatever the panel size or roof slope chosen. Full planning permission and listed building consent are both needed, though a rear roof slope invisible from any public viewpoint is usually a realistic option where a street-facing one isn't.",
      },
      {
        question: "What changed for solar panels under planning rules in August 2026?",
        answer:
          "A GPDO amendment in force from 27 August 2026 legalised plug-in \"socket\" solar for the first time, raised the maximum projection for wall, balcony or roof-enclosure-mounted equipment from 200mm to 400mm away from a highway, and removed the old limit of one stand-alone ground-mounted installation per garden. A 12-month transitional period, to 27 August 2027, lets an installation be judged against either the old rules or the new ones.",
      },
      {
        question: "Can I install a plug-in solar panel on my balcony or garden fence?",
        answer:
          "On a balcony rail or another non-timber surface, generally yes, as one of the new permitted development rights from August 2026, capped at around 2,000 watts and one unit per property. Not on a wooden fence, gate, timber-clad wall or wooden balcony — that's specifically excluded on fire-safety grounds, whatever the property.",
      },
      {
        question: "How many ground-mounted solar panels can I have in my garden now?",
        answer:
          "More than one, since the August 2026 amendment removed the previous one-installation limit. Each stand-alone array still has to separately meet the Class B limits — no more than 9m² or 3m by 3m, a maximum height of 4m (2m in a conservation area if it's nearer the highway than the house), and at least 5m from every boundary.",
      },
      {
        question: "How much does a solar panel installation cost, and is there still 0% VAT?",
        answer:
          "A typical 3.5–4kW roof system without a battery runs to roughly £6,500–£8,500 fully fitted; adding battery storage generally brings a 4kW system to £10,000–£14,000. Qualifying installations currently carry 0% VAT, but that relief ends on 31 March 2027 and reverts to the standard reduced rate of 5% after that date.",
      },
    ],
    art: BLOG_ART["solar-panels-cranleigh-planning-permission"],
  },
  {
    slug: "annexes-multigenerational-living-cranleigh",
    title: "Annexes and multigenerational living in Cranleigh: the planning position",
    category: "Planning & surveys",
    date: "2026-09-28",
    seoTitle: "Granny Annexe Planning Permission: The Cranleigh Rules",
    metaDescription:
      "Planning a granny annexe or garage conversion in Cranleigh? What needs full planning permission, the council tax and CIL rules, and what it costs to build.",
    excerpt:
      "A granny annexe with its own kitchen, bathroom and bed is legally a separate home, not a shed with plumbing — and that one distinction decides whether you need full planning permission, a council tax bill, and thousands in CIL.",
    imageAlt:
      "Illustration of a Cranleigh garden at dusk with the main house linked by a lit path to a smaller annexe, a signpost forking toward a green 'incidental' tool shed and an amber 'full planning' sign, and a cutaway over the annexe showing bed, tap and bath icons stamped 'full planning'",
    related: [
      "garden-rooms-cranleigh-permitted-development",
      "extending-1930s-semi-cranleigh",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A granny annexe with its own kitchen, bathroom and bedroom is legally a separate home, not an outbuilding — and that means it **always needs full planning permission**, whatever its size and whether it's attached or detached.",
          "Permitted development under **Class E** of the GPDO only covers space genuinely **incidental** to the main house — a garden store, a home gym, a garage. The moment a building can function as somewhere to actually live, that right stops applying.",
          "Build the annexe as an **attached extension** instead and the size limits change, under Class A and Waverley's Residential Extensions SPD — but the same \"no separate dwelling\" condition still applies underneath.",
          "An annexe occupied by a relative can qualify for a **50% council tax discount**, or a full exemption if that relative is a **dependant** — over 65, disabled, or severely mentally impaired.",
          "A new annexe can be **exempt from the Community Infrastructure Levy** — tens of thousands of pounds on a typical Cranleigh plot — but only if the right forms go in **before** work starts, not after.",
        ],
      },
      {
        type: "p",
        text: "The call usually starts the same way. A parent's needs have changed, or a grown-up child needs somewhere of their own while they save, and the family has settled on an annexe over the garage or a garden building at the end of the plot rather than moving house. Nobody on that call is thinking about planning law yet — they're thinking about who does the school run and whether there's room for a kettle.",
      },
      {
        type: "p",
        text: "Then somebody remembers a friend whose annexe got flagged by the council two years after it was finished, or reads online that a garden building under a certain size never needs permission, and the whole thing stalls. Both reactions come from the same confusion: an annexe someone actually lives in is treated completely differently, in planning law, from a shed with a sofa in it — and the difference isn't size. It's whether it functions as a separate home.",
      },
      {
        type: "p",
        text: "Get that distinction wrong and it costs more than a redrawn plan. An annexe built without the permission it needed can end up the subject of enforcement action; one built without a Community Infrastructure Levy exemption claimed at the right moment can add thousands of pounds to the bill after the fact, with no way to claim it back. Here's how the planning position actually works for a Cranleigh annexe, and what to check before anyone is booked to start.",
      },
      { type: "h2", text: "Is a granny annexe permitted development, or do I need planning permission?" },
      {
        type: "p",
        text: "Part 1, Class E of the General Permitted Development Order lets you put up a detached outbuilding — a garage, a garden store, a home gym, a summer house — without planning permission, subject to size and position limits (single storey, up to 4m high under a dual-pitched roof or 3m otherwise, and not covering more than half the garden). We've covered those limits in detail for a garden office or studio in our post on [garden rooms in Cranleigh](/blog/garden-rooms-cranleigh-permitted-development).",
      },
      {
        type: "p",
        text: "The word doing the work in Class E is \"incidental\". National planning guidance is explicit that primary living accommodation — a kitchen, a bathroom and a bedroom in combination — is not an incidental use of a garden building, however small it is or how far it sits from the house. A structure capable of functioning as somewhere to actually live, independent of the main house, falls outside Class E entirely and needs full planning permission, whatever its size and whether it's attached or detached.",
      },
      { type: "h2", text: "Building the annexe as an extension instead" },
      {
        type: "p",
        text: "Plenty of Cranleigh families solve this by building over or beside the garage, physically joined to the house, rather than putting up a separate garden building — common on the borough's 1930s semis and post-war bungalows, the kind of house we've covered in our post on [extending a 1930s semi in Cranleigh](/blog/extending-1930s-semi-cranleigh). An attached annexe is assessed as a house extension, under Class A of the GPDO and against Waverley's Residential Extensions SPD, rather than as an outbuilding — different size limits again, generally more generous than Class E's.",
      },
      {
        type: "p",
        text: "The same restriction still applies underneath, though. The GPDO explicitly withdraws permitted development rights where the result would be a separate, self-contained dwelling, whatever class of the Order the work is done under. An annexe with its own external door but no internal connection to the house, that could be locked off and lived in without ever setting foot in the main dwelling, reads to a planning officer as a second house wearing an extension's paperwork.",
      },
      { type: "h2", text: "What a planning officer actually checks" },
      {
        type: "p",
        text: "In practice, three things decide it: whether there's an internal door connecting the annexe to the main house that isn't locked or built over; whether the kitchen is a full kitchen or just a kettle and a sink; and whether the annexe has its own address-worthy access, separate from the main house's drive and front door. None of these has a single statutory test attached to it — they're the questions an officer, and later an enforcement team if a complaint's made, actually asks when deciding whether what's been built matches what was approved.",
      },
      {
        type: "quote",
        text: "The question I ask before we draw anything isn't how big the annexe needs to be, it's whether anyone will ever hold a key to it without going through the main house first. Answer that honestly at the start and the planning route usually answers itself.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Council tax on a family annexe" },
      {
        type: "p",
        text: "An annexe used by a relative doesn't automatically double your council tax bill. Since **1 April 2014**, an annexe occupied by a relative of the person living in the main house — a definition covering parents, grandparents, children, siblings and in-laws — qualifies for a **50% discount** on its own council tax band. If that relative is a **dependant** — over 65, substantially or permanently disabled, or severely mentally impaired — the annexe can be **exempt** from council tax altogether while they live there as their main home.",
      },
      {
        type: "p",
        text: "Neither is automatic. Both have to be applied for through Waverley's council tax team once the annexe is occupied, with the relationship and, where relevant, the dependant's circumstances confirmed. An annexe left empty because a planning condition stops it being let or sold separately from the house can also qualify for its own exemption on those grounds.",
      },
      { type: "h2", text: "The one form that can save thousands: the CIL annexe exemption" },
      {
        type: "p",
        text: "A new annexe counts as new floorspace, which normally makes it liable for the **Community Infrastructure Levy** — a charge Waverley applies at **£452 per square metre** on small residential schemes, its rate since 1 March 2019, index-linked annually, so the current figure runs higher. On a modest 50m² annexe, that's upwards of **£22,600** before this year's indexation is even applied.",
      },
      {
        type: "p",
        text: "There's a specific exemption for exactly this case — a self-build annexe within the curtilage of the home you already own and occupy as your main residence — under the Community Infrastructure Levy Regulations 2010, as amended. The catch is timing: the exemption has to be claimed on the correct national forms (Form 2, assuming liability, and the Self-Build Annex Exemption claim) and approved **before** work starts on site, not after. Break ground before the paperwork clears and the exemption is gone, permanently, whatever the reason for the annexe.",
      },
      {
        type: "p",
        text: "It also carries a **three-year clawback**. Sell the annexe separately, let it out, or otherwise breach the exemption's conditions within three years of the compliance certificate, and the full CIL bill becomes payable, with 14 days to notify the council once it happens.",
      },
      { type: "h2", text: "What it costs to build, and what building regulations expect" },
      {
        type: "p",
        text: "An attached annexe built as an extension prices like any other single-storey addition — our extension rate of **£2,700–£3,100 per m²** is the right comparison. A genuinely detached annexe, built as its own small dwelling with its own services, is closer to our **new-build rate of around £2,700 per m²**, and closer still to our **heritage rate of £3,400–£4,200 per m²** if it sits within the curtilage of a listed building or Cranleigh's conservation area.",
      },
      {
        type: "table",
        caption: "Route decides the planning fee as well as the build cost — figures current from 1 April 2026.",
        head: ["Route", "Typical build cost", "Planning fee"],
        rows: [
          ["Attached annexe (extension)", "£2,700 – £3,100 per m²", "£548 householder fee, or none if permitted development applies"],
          ["Detached annexe, self-contained", "≈£2,700 per m² (new-build rate)", "£610 per dwelling, full application"],
          ["Incidental outbuilding, no living facilities", "Priced as a garden building", "None — permitted development"],
        ],
      },
      {
        type: "p",
        text: "Because a self-contained annexe is legally its own dwelling, it's built to the same Building Regulations as a new house, not the lighter standard for an outbuilding: independent means of escape under **Part B**, sound insulation where it shares a wall or floor with the main house under **Part E**, and the national accessible-and-adaptable baseline for a new dwelling under **Part M**, Category 1. It also needs its own building control sign-off at the end — see our post on [what a building control completion certificate is actually for](/blog/building-control-completion-certificate) — because building control signs a new dwelling off separately from the house it sits beside.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Claiming the CIL annexe exemption before work starts — Form 2 plus the Self-Build Annex Exemption claim, approved before the first digger arrives — avoids a bill that on a 50m² annexe at Waverley's small-sites rate runs to roughly **£22,600 before indexation**. Miss that window and there is no appeal that gets it back.",
      },
      {
        type: "p",
        text: "Whichever route your family's annexe takes — a garden building, a wing over the garage, or a full new dwelling at the end of the garden — the planning position comes down to one honest answer about who holds the key and whether anyone could live there without the main house. Get that answer right before the drawings are paid for, and check the council tax and CIL paperwork the same afternoon you check the planning route, not months later. If you'd rather have that conversation with someone who's filed the annexe exemption forms before, that's exactly the kind of job [builders in Cranleigh](/areas/cranleigh) who work across the borough's gardens and driveways do most weeks of the year.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a granny annexe in Cranleigh?",
        answer:
          "If it will have its own kitchen, bathroom and bedroom and could function as separate living accommodation, yes — regardless of size, and whether it's attached to the house or freestanding in the garden. Permitted development under Class E of the GPDO only covers outbuildings used for purposes genuinely incidental to the main house, such as storage or a home gym, not somewhere someone actually lives.",
      },
      {
        question: "Can I convert my garage into a self-contained annexe without planning permission?",
        answer:
          "Not if it will be self-contained — a garage conversion that adds a kitchen and bathroom to create independent living space needs full planning permission, the same as a new-build annexe would. A garage converted into a playroom, gym or home office with no cooking or sleeping facilities can often be done under permitted development, subject to the usual limits.",
      },
      {
        question: "Will I have to pay council tax on a granny annexe?",
        answer:
          "Usually, yes, but often at a reduced rate. An annexe occupied by a relative of the household in the main house qualifies for a 50% council tax discount from Waverley, and can be fully exempt if that relative is a dependant — over 65, substantially or permanently disabled, or severely mentally impaired. Neither discount is automatic; both have to be applied for.",
      },
      {
        question: "Do I have to pay the Community Infrastructure Levy on a new annexe?",
        answer:
          "Not if you claim the self-build annexe exemption before work starts. A new annexe is otherwise liable for CIL as new residential floorspace — at Waverley's small-sites rate of £452 per square metre, that adds up quickly — but an exemption is available for an annexe within the curtilage of the home you own and occupy, provided the correct forms are approved before the first day on site.",
      },
      {
        question: "Can I sell or let my annexe separately from the main house later?",
        answer:
          "Not usually, without a fresh planning application. Most annexe permissions carry a condition tying its occupation to the main house, and separately letting or selling it can also trigger repayment of a Community Infrastructure Levy exemption claimed when it was built, if that's within the three-year clawback period.",
      },
      {
        question: "What building regulations apply to a granny annexe?",
        answer:
          "The same as any new dwelling, because that's legally what a self-contained annexe is: independent means of escape under Part B, sound insulation where it adjoins the main house under Part E, and the national accessible-and-adaptable baseline under Part M. It needs its own building control sign-off and completion certificate, separate from the house it sits beside.",
      },
    ],
    art: BLOG_ART["annexes-multigenerational-living-cranleigh"],
  },
  {
    slug: "damp-rising-penetrating-condensation",
    title: "Damp: rising, penetrating and condensation are three different problems",
    category: "Damp & moisture",
    date: "2026-09-25",
    seoTitle: "Rising Damp Or Condensation? How To Tell Them Apart",
    metaDescription:
      "Rising damp, penetrating damp and condensation are three different problems. How to tell them apart, what building regs require, and what treatment costs.",
    excerpt:
      "Most \"rising damp\" diagnosed off a single meter reading isn't rising damp at all. Here's how the three real causes of a damp wall differ — and why treating the wrong one costs money twice.",
    imageAlt:
      "Illustration of a house wall in cross-section divided into three zones: ground moisture rising by capillary action to a tide mark on the left, water tracking down from an overflowing gutter through a crack in the middle, and condensation droplets and mould forming on a cold window on the right",
    related: [
      "tiles-are-not-waterproof",
      "trickle-vents-approved-document-f",
      "cavity-wall-insulation-damp",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "**Rising damp**, **penetrating damp** and **condensation** are three different problems with three different fixes — a moisture-meter reading alone does not tell you which one you have.",
          "**BRE Digest 245** and a joint **2022 statement from RICS, Historic England and the Property Care Association** both warn that rising damp is routinely over-diagnosed — often when the real cause is condensation or salt-contaminated plaster.",
          "**Approved Document C** sets what a new damp-proof course has to do. **BS 6576**, used to diagnose and treat rising damp in an existing wall, is a **code of practice, not a regulation**.",
          "Condensation is a **ventilation problem**, not a waterproofing one. **Approved Document F**'s bathroom extract rates — 15 litres per second intermittent, or 8 litres per second continuous — are a legal requirement.",
          "Treating the wrong problem is the expensive mistake, and in an older, solid-walled house, cement render and gypsum plaster often trap the very moisture they were meant to cure.",
        ],
      },
      {
        type: "p",
        text: "The phone call usually starts with a survey, not a symptom. A mortgage valuation or a lender's condition report comes back flagging \"rising damp\" on the ground floor, a figure gets pencilled in for a chemical damp-proof course, and by the time it reaches us that number is already fixed in someone's head as fact.",
      },
      {
        type: "p",
        text: "More often than we'd like, it isn't rising damp at all. It's a blocked gutter that's overflowed down the same patch of wall for two winters, or a bathroom with no working extract fan showing on the wallpaper next door. Both get \"cured\" the same way surprisingly often — inject the wall, replaster, invoice — and both come straight back within a season, because nobody treated the actual cause.",
      },
      {
        type: "p",
        text: "Rising damp, penetrating damp and condensation are three separate mechanisms with three different fixes, and mixing them up is the single most expensive mistake in a damp job. Here's how they're told apart, and what it costs to get the diagnosis right first.",
      },
      { type: "h2", text: "What's actually different between rising damp, penetrating damp and condensation?" },
      {
        type: "p",
        text: "Each has a distinct mechanism, and each leaves different clues if you know where to look.",
      },
      {
        type: "ul",
        items: [
          "**Rising damp** — ground moisture drawn up a wall by capillary action, past a damp-proof course that has failed, been bridged, or was never fitted. It stays low, within about a metre of the floor, and often leaves a ragged \"tide mark\" from dissolved ground salts.",
          "**Penetrating damp** — water getting through the fabric from outside: cracked render, a slipped tile, a blocked gutter, failed flashing, or mortar bridging a cavity. It can appear at any height, tracks with the weather, and usually leads back to one findable defect.",
          "**Condensation** — water vapour from cooking, showering and drying laundry meeting a surface cold enough to turn it back to liquid. It shows up on cold walls, in poorly ventilated corners and behind furniture, and gets worse in winter, not better.",
        ],
      },
      {
        type: "table",
        caption: "Three different problems — the fix follows the cause, not the other way round.",
        head: ["Type", "Where it shows", "Real cause", "What fixes it"],
        rows: [
          ["Rising damp", "Lower ~1m of a wall, tide-mark staining", "Failed, bridged or missing damp-proof course", "New DPC — after the cause is confirmed, not assumed"],
          ["Penetrating damp", "Any height; tracks a specific defect", "Cracked render, blocked gutter, failed flashing, bridged cavity", "Fix the fabric defect — the wall dries out on its own"],
          ["Condensation", "Cold walls, corners, behind furniture; worse in winter", "Moist indoor air meeting a cold surface with nowhere to go", "Ventilation and heating, not a waterproofing product"],
        ],
      },
      { type: "h2", text: "Why 'rising damp' gets diagnosed more often than it actually occurs" },
      {
        type: "p",
        text: "Most high-street damp surveys are done with a hand-held electrical moisture meter — a \"protimeter\" — pressed against the plaster, and it's often the whole basis for a five-figure quote. The trouble is these meters measure electrical conductance, not moisture content, and conductance is skewed by exactly what an older wall is full of: hygroscopic salts, metal fixings, and surface condensation. A wall that's damp for a completely different reason can still read like textbook rising damp.",
      },
      {
        type: "p",
        text: "The Building Research Establishment's own reference, **BRE Digest 245** (Rising damp in walls: diagnosis and treatment), sets out a proper diagnosis: drilled masonry samples, taken at different heights, analysed for both moisture content and hygroscopicity — not one reading through wallpaper. In September 2022, **RICS, Historic England and the Property Care Association**, with the SPAB and the other UK heritage bodies, published a joint statement on moisture in traditional buildings warning specifically against reflexive rising-damp diagnoses in older, solid-walled houses, where the real cause is very often condensation or salt-contaminated plaster instead.",
      },
      {
        type: "quote",
        text: "I've lost count of \"rising damp\" reports where the meter reading was taken two feet from a shower that's vented into the room for ten years. If a surveyor can't tell me what a salts test showed, I don't trust the diagnosis — and I don't sign off a chemical DPC before gutters, cavities and the bathroom fan are ruled out.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What building regulations actually require" },
      {
        type: "p",
        text: "A **new** damp-proof course is a Building Regulations matter: **Approved Document C** requires it to sit at least 150mm above finished ground level, continuous with any floor damp-proof membrane, so moisture has no path around it. In a cavity wall, the cavity itself has to carry on below the DPC — or a cavity tray with weep holes has to catch anything that gets in — because a bridged cavity is one of the commonest ways an otherwise correct wall lets damp through anyway.",
      },
      {
        type: "p",
        text: "Treating an **existing** wall is different, and covered by **BS 6576** — worth being precise about, because it is a **code of practice**, not a statutory regulation. It sets out how a chemical damp-proof course should be diagnosed and installed, but nobody is legally required to follow it, and a contractor who skips the diagnosis step it describes hasn't broken a law, just good practice.",
      },
      { type: "h2", text: "Penetrating damp: the fabric problems that let water in" },
      {
        type: "p",
        text: "Because penetrating damp comes from a specific defect, the fix is finding that defect, not treating the wall. The usual suspects, in roughly the order we find them:",
      },
      {
        type: "ul",
        items: [
          "A blocked or damaged gutter or downpipe, overflowing down the same patch of wall every time it rains.",
          "Cracked, missing or badly pointed render or brickwork letting water track inward.",
          "Slipped roof tiles, or flashing that's failed around a chimney or a roof-to-wall junction.",
          "A bridged cavity — mortar debris (\"snots\") left on wall ties, giving water a bridge across a cavity meant to stop it.",
          "Ground levels built up over time — a raised flower bed or a new patio laid above the damp-proof course, bridging it from outside.",
        ],
      },
      {
        type: "p",
        text: "None of these need a chemical injection — just a roofer, bricklayer or groundworker to fix the actual defect, after which the wall dries out on its own. Treating the symptom while the gutter still overflows is money spent twice.",
      },
      { type: "h2", text: "Condensation, ventilation and mould" },
      {
        type: "p",
        text: "Condensation isn't a fabric problem — it's a ventilation and heating one. Warm, moist air holds more water vapour than cold air, and when it meets a surface cold enough, some of it turns back into liquid on the spot: a poorly insulated wall, a north-facing corner, behind a wardrobe, inside a room with no working extract fan.",
      },
      {
        type: "p",
        text: "This is the gap **Approved Document F** exists to close. A bathroom needs mechanical extract ventilation at **15 litres per second** intermittently, or **8 litres per second** continuously — a legal requirement, not a recommendation. Fit a fan that vents into the loft instead of outside, and condensation is close to guaranteed.",
      },
      {
        type: "p",
        text: "Left unchecked, condensation shows up as black or dark green mould — **Cladosporium** is the species most often identified in UK homes, followed by **Penicillium** and **Aspergillus**. Damp and mould is one of the hazards assessed under the **Housing Health and Safety Rating System** (Housing Act 2004) and can be scored serious enough to require action — the basis for **Awaab's Law**, in force for social landlords since **27 October 2025**, requiring significant hazards to be investigated within 10 working days and made safe within 5. That duty covers social housing, not owner-occupiers — but it shows how seriously mould is now taken, not a redecorating problem to paper over.",
      },
      { type: "h2", text: "What diagnosis and treatment actually cost" },
      {
        type: "p",
        text: "None of this is on our own price list — a damp job is priced against what's actually wrong — but these national trade-guide ranges are a reasonable starting point before you get a fixed quote.",
      },
      {
        type: "table",
        caption: "National trade-guide ranges — get a fixed quote once the actual cause is confirmed.",
        head: ["Item", "Typical UK range"],
        rows: [
          ["Damp and timber survey", "£200 – £800, depending on the size of the property"],
          ["Chemical DPC injection (whole house)", "£1,000 – £3,000+VAT, or roughly £40–£120 per linear metre"],
          ["Breathable lime re-plastering", "£45 – £140 per m² (higher for specialist heritage work)"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A wrongly diagnosed rising damp problem costs the **£1,000–£3,000 of the chemical DPC itself**, on top of whatever the real cause — a blocked gutter, a bathroom fan never fitted — still needs spending on afterwards. Get the £200–£800 survey right first and insist on seeing what it tested; that avoids paying for a treatment that never had a problem to solve.",
      },
      { type: "h2", text: "Older and traditional buildings: a different set of rules" },
      {
        type: "p",
        text: "A lot of the housing stock we work on — timber-framed, brick or stone cottages built before cavity walls existed — was designed to let moisture move through the wall and evaporate, not to keep it out entirely. Modern cement render and gypsum plaster are both far less permeable than the lime they usually replace, and on a solid wall they trap moisture inside rather than letting it breathe out — precisely the problem people then call us to treat.",
      },
      {
        type: "p",
        text: "The 2022 joint statement from RICS, Historic England and the Property Care Association makes the same point directly: judge a traditional solid-walled building by a modern cavity wall's standards, and you'll reach for the wrong fix nearly every time. On a cottage like the one in our piece on [rewiring and replumbing a Victorian cottage](/blog/cranleigh-victorian-cottage-rewire-replumb), lime plaster and a breathable paint are usually the right call over a chemical DPC and a cement skim — worth raising before work starts, not after.",
      },
      {
        type: "p",
        text: "Whichever of the three you're dealing with, the sequence that saves money is the same: find the cause before reaching for a treatment. It's the same principle behind [why tiles alone don't waterproof a shower](/blog/tiles-are-not-waterproof) and [why a sealed, insulated extension still needs trickle vents](/blog/trickle-vents-approved-document-f) — skipping the diagnosis to get straight to a fix is how a damp problem gets treated twice. If you'd rather have someone look at the wall first, that's the kind of call [builders in Cranleigh](/areas/cranleigh) who've seen the ground, the gutters and the bathrooms here for years are for.",
      },
    ],
    faqs: [
      {
        question: "What's the difference between rising damp and penetrating damp?",
        answer:
          "Rising damp is ground moisture drawn up through a wall by capillary action, past a damp-proof course that's failed or missing — it stays low, generally within a metre of the floor. Penetrating damp is water getting in from outside through a specific fabric defect, such as a blocked gutter or cracked render, and can appear at any height, following the path of that defect.",
      },
      {
        question: "How can I tell if my damp problem is condensation rather than rising or penetrating damp?",
        answer:
          "Condensation is seasonal — worse in winter, when warm indoor air is more likely to meet a cold surface — and shows up on cold external walls, in poorly ventilated corners, and behind furniture pushed against an outside wall, rather than low down or following a specific defect. If it clears up in a warm, well-ventilated summer and comes back every winter in the same spots, that's condensation, not rising or penetrating damp.",
      },
      {
        question: "Is rising damp over-diagnosed?",
        answer:
          "The evidence suggests it often is. The Building Research Establishment's Digest 245 and a 2022 joint statement from RICS, Historic England and the Property Care Association both warn that hand-held electrical moisture meters — the standard tool for a quick damp survey — measure electrical conductance, not moisture content, and can give a false rising-damp reading where the real cause is condensation or salt-contaminated plaster.",
      },
      {
        question: "Am I legally required to have a damp-proof course?",
        answer:
          "A new damp-proof course in new work is a Building Regulations requirement under Approved Document C. Treating an existing wall's rising damp is different — the relevant standard, BS 6576, is a code of practice rather than a legal regulation, so there's no statutory obligation to follow a particular method, though it's a sensible one to insist on.",
      },
      {
        question: "How much does damp treatment cost?",
        answer:
          "As a national guide: a damp and timber survey typically runs £200–£800 depending on the property's size, a whole-house chemical DPC injection is roughly £1,000–£3,000 plus VAT, and breathable lime re-plastering runs about £45–£140 per m². Get a fixed quote once the actual cause has been confirmed, since these ranges vary a great deal by property and cause.",
      },
      {
        question: "Can I use lime plaster instead of cement to fix damp in an old house?",
        answer:
          "In many older, solid-walled buildings, yes — and it's often the better choice. Cement render and gypsum plaster are much less permeable than lime-based materials, and on a solid wall that was designed to let moisture evaporate through it, they can trap moisture rather than curing it. This is one of the points the 2022 RICS, Historic England and Property Care Association joint statement makes directly.",
      },
    ],
    art: BLOG_ART["damp-rising-penetrating-condensation"],
  },
  {
    slug: "barn-conversions-cranleigh-planning-route",
    title: "Barn conversions around Cranleigh: the planning route",
    category: "Planning & surveys",
    date: "2026-09-23",
    seoTitle: "Barn Conversions in Cranleigh: The Class Q Planning Route",
    metaDescription:
      "Converting a barn near Cranleigh? What Class Q permitted development allows since the 2024 rule change, when you need full planning, and what it costs.",
    excerpt:
      "Four walls and a roof don't make a barn most of the way to being a house. Whether it can become one without full planning permission comes down to Class Q rules that changed substantially in 2024 — and most Cranleigh farmland qualifies, if you check the right things first.",
    imageAlt:
      "Illustration of a traditional weatherboarded barn in a Cranleigh field at golden hour, with an open hay-loft hatch showing a roosting bat, and a signpost forking toward a tick-marked Class Q route leading to the barn and a crossed-out Full Planning route leading to a distant village skyline representing the conservation area",
    related: [
      "cranleigh-settlement-boundary",
      "bat-surveys-timing-cranleigh",
      "structural-calculations-building-control",
      "cranleigh-conservation-area-consent",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Most working barns around Cranleigh can become a home without full planning permission, using **Class Q** permitted development — but the rules changed substantially on **21 May 2024**, and the old \"465 square metres\" figure quoted in a lot of guides is now out of date.",
          "Current Class Q limits, per agricultural unit: **up to 10 dwellings**, **1,000m² of total floorspace**, **150m² per dwelling** — plus, new since 2024, a single-storey rear extension of up to 4m.",
          "Class Q permits a **conversion**, not a rebuild. A barn needing its walls or roof substantially reconstructed falls outside the right — a 2016 High Court case, Hibbitt v Secretary of State, is what planning officers cite when refusing one.",
          "Class Q does not apply on **Article 2(3) land** — conservation areas, National Parks and the Surrey Hills National Landscape among them — or to **listed buildings**. Most Cranleigh farmland sits outside the village's conservation area, but check, don't assume.",
          "Get the structural survey and the designation check done before you commission drawings. A prior approval refused because the barn doesn't qualify costs the fee, the 56-day wait, and starts the clock again under full planning.",
        ],
      },
      {
        type: "p",
        text: "Somebody rings us most months about a barn — already theirs, standing behind a farmhouse bought years ago and never used, or a field and a barn coming up for sale near Cranleigh with the sums being done before an offer's even accepted. Both calls start the same way: the barn already has four walls and a roof, so surely it's most of the way to being a house.",
      },
      {
        type: "p",
        text: "It's an understandable assumption, and usually a wrong one, in the way that costs people money. Whether a barn can become a home without a full planning application depends on a permitted development right called **Class Q**, on whether the land sits where that right doesn't apply, and on whether the building is sound enough to convert rather than rebuild. None of that shows up on the estate agent's particulars, and it decides your budget and timeline before a single brick moves.",
      },
      { type: "h2", text: "Class Q or full planning permission: which route applies?" },
      {
        type: "p",
        text: "There are two ways an agricultural building becomes a home. **Class Q**, part of the General Permitted Development Order, lets you convert a qualifying agricultural building to residential use without a full planning application, subject to **prior approval** on a defined list of issues rather than a wide-open assessment. Failing that, a standard **full planning application** applies whenever the building, the site or the scale of what you want falls outside what Class Q allows. Class Q is the quicker, cheaper route where it applies, and most working farmland around Cranleigh qualifies in principle — the rest of this post is about the conditions that decide it either way.",
      },
      { type: "h2", text: "What the 2024 rule change actually allows now" },
      {
        type: "p",
        text: "Class Q was substantially rewritten by **SI 2024/579**, in force from **21 May 2024**. Anything written about barn conversions before that date — plenty of guides still sitting online included — quotes figures now wrong for an application submitted today.",
      },
      {
        type: "table",
        caption: "Class Q limits, per agricultural unit — GPDO 2015, as amended by SI 2024/579.",
        head: ["Limit", "Before 21 May 2024", "From 21 May 2024"],
        rows: [
          ["Maximum new dwellings", "5", "10"],
          ["Maximum total floorspace converted", "465m²", "1,000m²"],
          ["Maximum floorspace per dwelling", "Up to 465m² (fewer, larger units)", "150m²"],
          ["Rear extension as part of conversion", "Not permitted", "Single-storey, up to 4m"],
        ],
      },
      {
        type: "p",
        text: "Two other changes matter as much as the numbers. The old test — that the building must itself have been used **solely for agriculture** — has gone, replaced by whether it formed part of an **established agricultural unit** on **24 July 2023** (or for 10 years since, if it joined later). And a **former** agricultural building, sold off separately from the working farm years ago, can now qualify too, provided it hasn't had any non-agricultural use since — a genuine gap the old rules left plenty of Cranleigh barns falling through.",
      },
      { type: "h2", text: "The catch: conversion, not rebuild" },
      {
        type: "p",
        text: "Class Q lets you convert a building. It does not let you demolish one and build a new house that looks like it — a distinction that sounds obvious until you're standing in a barn with a sagging ridge line and an engineer telling you the roof needs to come off.",
      },
      {
        type: "p",
        text: "The case planning officers point to is **Hibbitt v Secretary of State for Communities and Local Government [2016] EWHC 2853 (Admin)**, which found that works amounting to a rebuild — rather than genuine conversion of a structurally capable building — fall outside Class Q entirely, whatever the drawings call it. Class Q does allow the building operations reasonably necessary to convert a barn — new windows and doors, new services, some partial works — but the shell has to already be capable of doing the job.",
      },
      {
        type: "quote",
        text: "The first thing I look at with a barn isn't the layout, it's the roof structure and the walls. If the trusses are sound and the walls are standing plumb, Class Q usually has room to work with. If I'm looking at temporary props holding the roof up, that's not a conversion anymore, whatever the estate agent called it — and that changes the whole planning route, not just the build cost.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "p",
        text: "This is also what the Class Q **prior approval** conditions are really testing. The council has 56 days to assess transport and highway impacts, noise, contamination, flood risk, siting and practicality, design and external appearance, and natural light to habitable rooms. That siting-and-practicality test is where a barn needing rebuilding, rather than converting, gets refused.",
      },
      { type: "h2", text: "Where Class Q doesn't apply near Cranleigh" },
      {
        type: "p",
        text: "Class Q does not apply to **listed buildings**, or on what the legislation calls **Article 2(3) land** — conservation areas, National Parks, National Landscapes (the redesignated Areas of Outstanding Natural Beauty) and a handful of similar designations. Convert a barn in any of those without a full application and you haven't used a permitted development right — you've built without permission.",
      },
      {
        type: "p",
        text: "Locally, that mostly means the **Cranleigh Conservation Area** — designated 1973, extended 1985 and 2016 — which covers the High Street and village centre, not the farmland around it. Most parish barns sit outside it, so Class Q applies in principle to most of them. The **Surrey Hills National Landscape** is the other one to check: its boundary currently runs east of the Cranleigh–Shamley Green–Wonersh road, short of the village, but Natural England has had it under review, so confirm with Waverley before you assume rather than after.",
      },
      { type: "h2", text: "What it costs and how long it takes" },
      {
        type: "table",
        caption: "Fees current for applications made before 8 December 2026, when most planning fees rise again.",
        head: ["Route", "Application fee", "Typical determination"],
        rows: [
          ["Class Q — no building operations", "£249 (£310 from 8 Dec 2026)", "56 days"],
          ["Class Q — with building operations", "£536 (£667 from 8 Dec 2026)", "56 days"],
          ["Full planning application", "£610 per dwelling (from 1 Apr 2026)", "8 weeks (typical minor application)"],
        ],
      },
      {
        type: "p",
        text: "The build cost is the bigger number, and it isn't on our standard rate card because a barn conversion isn't quite like anything else we price — a complete, insulated, serviced dwelling built inside a shell never meant to keep anyone warm, with new drainage, electrics and water run from scratch. Our **new-build rate of around £2,700 per m²**, the same figure on our [pricing page](/pricing), is the closer comparison than an extension rate; where the barn is of traditional or listed construction, our **heritage rate of £3,400–£4,200 per m²** is the more realistic guide once repair and matching materials are priced in. Get a site-specific quote once the survey is done — structure condition moves this more than anything else.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "A Class Q application refused because the barn sits in the conservation area, is listed, or needs rebuilding rather than converting doesn't just cost the fee back — it costs the 56 days the council held it, plus whatever you'd already spent on drawings and a survey aimed at the wrong route. Checking the barn's designation status and getting a structural opinion first typically avoids **two to three months** of restarting from scratch under full planning.",
      },
      { type: "h2", text: "If Class Q doesn't fit: the full planning route" },
      {
        type: "p",
        text: "If your barn is listed, sits on Article 2(3) land, needs rebuilding, or you want more than the 150m²-per-dwelling cap allows, the route is a full application rather than prior approval — not a dead end, just a different test.",
      },
      {
        type: "p",
        text: "Following the NPPF's restructure into named, numbered policies in August 2026, the relevant provision is **Policy HO11** — what earlier versions numbered paragraph 84, before that 79 and 55 — supporting reuse of a redundant or disused building in the countryside where it enhances its immediate setting, including long-term reuse of an underused listed building. Locally, **Waverley's Local Plan Part 2, Policy DM15** sets the general test for rural development — avoiding isolation from services, respecting the countryside's character, protecting the best agricultural land — assessed alongside HO11.",
      },
      {
        type: "ul",
        items: [
          "A **heritage or design and access statement**, especially for a traditional or listed barn — where the case for reuse under Policy HO11 is actually made.",
          "A **structural survey** showing what's kept and repaired, not replaced — the evidence a rebuild objection would otherwise succeed on.",
          "A **bat survey**, timed to the season. Barns are prime roosting sites, and getting the timing wrong is a common way a conversion loses months, not weeks — see [bat surveys: why timing can cost you a year](/blog/bat-surveys-timing-cranleigh).",
          "A **drainage strategy**. Cranleigh sits on Weald Clay, a barn's remote setting rarely guarantees a mains connection, and foul and surface water need deciding at design stage — see [building on the Weald Clay around Cranleigh](/blog/building-on-weald-clay-cranleigh-footings).",
        ],
      },
      {
        type: "p",
        text: "Whichever route ends up applying, the questions worth answering before you buy the barn — or pay an architect to draw it — come down to the same handful: whether it was part of an established agricultural unit on 24 July 2023 (or for 10 years since); whether it's listed or sits on Article 2(3) land; whether the structure is sound enough to convert in an engineer's opinion; and which route your engineer and architect expect to run with, in writing, before either is paid for anything beyond that first survey.",
      },
      {
        type: "p",
        text: "A barn is one of the more rewarding conversions we take on — the scale and timber structure give a kind of room a new-build extension can't, and Cranleigh's farmland has no shortage of candidates. Whether that becomes a straightforward Class Q conversion or a drawn-out full application is almost entirely settled before the first survey is booked, which is why it's worth a structural and planning opinion from [builders in Cranleigh](/areas/cranleigh) who do this route regularly, rather than treating a barn like any other renovation.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission to convert a barn near Cranleigh?",
        answer:
          "Not necessarily a full planning application — most working barns can be converted using Class Q permitted development rights, subject to a prior approval application rather than a full one. You will need full planning permission instead if the barn is listed, sits in the Cranleigh Conservation Area or on other protected land, needs substantial rebuilding rather than conversion, or exceeds the Class Q size caps.",
      },
      {
        question: "What is Class Q permitted development?",
        answer:
          "Class Q is a national permitted development right that lets a qualifying agricultural building change to residential use without a full planning application. Since it was amended on 21 May 2024, it allows up to 10 dwellings and 1,000m² of converted floorspace per agricultural unit, capped at 150m² per dwelling, subject to prior approval from the council on issues including highways, noise, flood risk, siting, design and natural light.",
      },
      {
        question: "Can I convert a barn under Class Q if it's in a conservation area?",
        answer:
          "No. Class Q does not apply on what the legislation calls Article 2(3) land, which includes conservation areas, National Parks and National Landscapes (the former Areas of Outstanding Natural Beauty). In Cranleigh that mainly means the conservation area around the High Street and village centre; most farmland further out sits outside it, but the boundary should be checked against the specific site.",
      },
      {
        question: "How long does a Class Q prior approval application take?",
        answer:
          "The council has 56 days to determine a valid Class Q prior approval application, compared with around 8 weeks for a typical full planning application for a minor development. If the council misses the 56-day deadline on a proposal that genuinely qualifies as permitted development, consent is deemed to have been granted.",
      },
      {
        question: "What happens if my barn isn't structurally sound enough to convert?",
        answer:
          "Class Q only permits conversion of an existing, structurally capable building, not a rebuild. Following the High Court's decision in Hibbitt v Secretary of State [2016], works amounting to substantial reconstruction fall outside the right entirely, and the application would need to proceed as a full planning application instead, assessed on its own merits rather than as permitted development.",
      },
      {
        question: "Does a barn conversion need a bat survey?",
        answer:
          "Very often, yes. Barns are one of the most common bat roosting sites, and an ecologist normally needs to assess the building before works can proceed, with some surveys only possible in the warmer months. Getting this timed into the programme early is one of the most effective ways to avoid losing a season, as covered in our post on bat survey timing.",
      },
    ],
    art: BLOG_ART["barn-conversions-cranleigh-planning-route"],
  },
  {
    slug: "building-on-weald-clay-cranleigh-footings",
    title: "Building on the Weald Clay around Cranleigh: what it means for your footings",
    category: "Foundations",
    date: "2026-09-21",
    seoTitle: "Building on Weald Clay in Cranleigh: Footings Explained",
    metaDescription:
      "Cranleigh sits on shrinkable Weald Clay. What that means for foundation depth, drainage and the joint between old and new footings — and what changes the price.",
    excerpt:
      "The clay under Cranleigh decides more than your foundation depth — it decides whether a soakaway will work, how your new footings meet the old ones, and how many wet days the digger loses.",
    imageAlt:
      "Illustration of a garden cutaway on Weald Clay showing cracked dry clay under a sunny sky on one side and swollen, wet clay under a rain cloud on the other, meeting beneath a house drawn with a stepped foundation joining a shallow old footing to a deeper new one",
    related: [
      "underpinning-subsidence-weald-clay-cranleigh",
      "drainage-soakaways-weald-clay-cranleigh",
      "cranleigh-driveways-permeable-paving-dropped-kerbs",
      "trees-and-foundation-depth-cranleigh",
      "structural-calculations-building-control",
      "extending-1930s-semi-cranleigh",
      "septic-tanks-private-drainage-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cranleigh sits on the **Weald Clay Formation**, classed by the British Geological Survey among the more reactive shrink–swell soils in England — the same shrinkability band as London Clay and Gault Clay.",
          "That matters even with no tree in sight. Dry summers and wet winters move shrinkable clay on their own, which is why **Approved Document A** requires a foundation designed to resist ground movement, not just carry the building's weight.",
          "Extending an older house means joining new, deeper footings to old, shallower ones. Done badly, that joint is where the cracks appear — NHBC guidance calls for a **stepped foundation** or an engineered movement joint, not a straight abutment.",
          "Clay is also why a standard soakaway often fails here. **BRE Digest 365**'s percolation test routinely rules them out on heavy clay, so surface water drainage needs deciding at design stage, not after the first flood.",
          "None of this is expensive to get right when it's investigated before the contract is signed. It gets expensive once it's discovered with the digger already on site.",
        ],
      },
      {
        type: "p",
        text: "Ask ten homeowners in Cranleigh what worried them most about their extension, and foundations rarely make the list — until the digger hits something the drawing didn't allow for, and a two-week groundworks job becomes a six-week one. Weald Clay is usually the reason.",
      },
      {
        type: "p",
        text: "It isn't only about trees, either. Our piece on [the tree in your garden setting your foundation depth](/blog/trees-and-foundation-depth-cranleigh) covers what a mature oak does to a design. This one is about everything else the same clay does — to a garden with no trees near it at all, to the joint where a new extension meets an old cottage, and to the rainwater that has to go somewhere once the roof is on.",
      },
      {
        type: "p",
        text: "None of it is exotic. It is well documented, and if you ask the right questions before you sign, it is entirely priceable rather than something that turns up as a surprise on an invoice.",
      },
      { type: "h2", text: "What Weald Clay does to a garden, with or without a tree in it" },
      {
        type: "p",
        text: "Cranleigh sits largely on the **Weald Clay Formation**, part of the Low Weald. It is a stiff, fissured clay, and the British Geological Survey's shrink–swell mapping places it among the more reactive clays in England — the same broad band as London Clay, Gault Clay and Lias Clay, the formations most associated with subsidence claims nationally.",
      },
      {
        type: "p",
        text: "Shrinkable clay moves on a seasonal cycle whether or not a tree is involved. It loses moisture and shrinks in a dry summer, and takes moisture back up and swells over a wet winter. **NHBC Standards Chapter 4.1** classifies clay by its volume change potential — low, medium or high, judged from its plasticity — and **Chapter 4.2** builds the tree-specific depth guidance on top of that baseline. Weald Clay's baseline is already toward the high end before a single root is added to the picture.",
      },
      {
        type: "p",
        text: "The general-purpose reference for building on shrinkable clay away from trees is **BRE Digest 240 (Low-rise buildings on shrinkable clay soils)**. Read alongside Building Regulations **Approved Document A**, which simply requires a foundation to remain stable and not be impaired by ground movement, the practical answer for most sites here is a minimum foundation depth of around **0.9m** — deeper if a site investigation shows the clay is more reactive than average, and deeper again if a tree adds to it.",
      },
      { type: "h2", text: "Choosing the foundation type: trench fill, raft, or piled and beam" },
      {
        type: "p",
        text: "Depth is one variable. The type of foundation is the other, and on Weald Clay it is not always trench fill dug a bit deeper.",
      },
      {
        type: "table",
        caption: "Indicative only — NHBC Chapters 4.3 and 4.4. Your engineer chooses the type from a site investigation, not from a table.",
        head: ["Foundation type", "Typically used when", "Relative cost"],
        rows: [
          ["Trench fill", "Depth up to roughly 1.2–1.5m, reasonable access for a digger and concrete wagon", "Baseline"],
          ["Deep trench fill", "Depth up to roughly 2.5m — more concrete and spoil, trench support needed for safety", "Meaningfully more than baseline"],
          ["Raft foundation", "Variable or soft ground where a single stiff slab spreads the load evenly", "Similar to deep trench fill, but less excavation"],
          ["Piled and beam", "Beyond about 2.5m, restricted access, or where the ground varies across the footprint", "The most expensive option, plus a specialist piling rig"],
        ],
      },
      {
        type: "p",
        text: "NHBC's own foundation guidance — Chapters 4.3 and 4.4, and its more recent **NF93** paper on foundation solutions — treats raft and piled options as ordinary tools for difficult ground, not last resorts. The point of a proper site investigation is choosing the right one before pricing the job, not partway through it.",
      },
      { type: "h2", text: "The joint nobody thinks about: where new footings meet old" },
      {
        type: "p",
        text: "Most Cranleigh extensions are not built on a clear site. They are built onto a Victorian cottage or a 1930s semi that already has its own foundations, often shallower than anything a modern engineer would specify today.",
      },
      {
        type: "p",
        text: "Left to itself, a new, deeper foundation and an old, shallower one move at different rates on shrinkable clay — more in a dry summer, less in a wet winter — and the mismatch shows up as a crack exactly where the new brickwork meets the old. The standard answer is a **stepped foundation**, typically in 300–500mm steps down to the new depth, or a structural movement joint specified by an engineer where a straight step is not practical.",
      },
      {
        type: "quote",
        text: "The join between old and new footings is where I look first on any extension survey here. Two good foundations, badly joined, still crack. It costs almost nothing to detail that step properly at design stage, and a great deal to underpin a crack that opens two winters after everyone's moved back in.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "p",
        text: "This is also a building control matter, not just good practice — the inspector checking your foundations before they're covered will want to see how the junction has been detailed, and a structural engineer's input here is the same £1,500–£3,000 already covered on our [pricing page](/pricing) for steelwork and foundation design generally, not a separate fee.",
      },
      { type: "h2", text: "Why a soakaway probably won't work on Weald Clay, and what does" },
      {
        type: "p",
        text: "Foundations get the attention; drainage gets forgotten, and clay affects both. A soakaway — a buried chamber that lets rainwater percolate away into the surrounding ground — is the cheapest way to deal with roof and surface water, and it is the first thing a lot of homeowners assume will handle the new extension's guttering.",
      },
      {
        type: "p",
        text: "On heavy clay it usually will not. **BRE Digest 365**, the standard reference for soakaway design, requires a percolation test on site before one is specified, and clay routinely fails it — the guidance treats a soil infiltration rate below roughly 1 × 10⁻⁶ metres per second, typical of heavy clay, as unworkable regardless of how large the soakaway is dug.",
      },
      {
        type: "ul",
        items: [
          "**Test before you design**, not after — a percolation test costs a fraction of a redesigned drainage run and tells you immediately whether a soakaway is viable at all.",
          "**Attenuation, not disposal**, is the usual fallback on clay: a tank that stores water and releases it slowly into the surface water sewer, a ditch, or a watercourse at a controlled rate, rather than trying to lose it into the ground.",
          "**Permeable paving with a storage layer** can do the same job for a driveway or patio, where the ground itself will not accept the water directly.",
          "**Waverley's planning conditions** commonly ask for a drainage strategy on anything beyond a small extension, so this needs deciding at design stage, before an application is submitted — not treated as a groundworks afterthought.",
        ],
      },
      { type: "h2", text: "What clay does to programme and price" },
      {
        type: "p",
        text: "Cost overruns on a Weald Clay job rarely come from one dramatic mistake. They come from several ordinary things stacking up, none of which show on a drawing.",
      },
      {
        type: "table",
        caption: "Typical extras on a Weald Clay groundworks package — actual figures depend on depth, access and the site investigation.",
        head: ["What clay adds", "Why"],
        rows: [
          ["More spoil to cart away", "A deeper or wider trench on clay produces significantly more muck-away than the same footprint on firm sand or chalk"],
          ["Trench support", "Clay trenches below about 1.2m need shoring or battering for safe working, which firmer ground may not"],
          ["Lost working days in wet weather", "Wet clay becomes unworkable and unsafe to stand plant on; a dry-ground job simply does not lose these days"],
          ["A structural engineer's foundation design", "£1,500–£3,000 — not optional on variable clay, and cheaper booked before the quote than added as a variation"],
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "The single biggest cost jump on a Weald Clay job is switching foundation type mid-groundworks — trench fill to piled, say, because the trial hole findings did not match the assumption in the quote. Confirming the foundation type and assumed depth in writing before the contract is signed, from a proper site investigation rather than a guess, typically avoids **one to two weeks** remobilising different plant and a specialist contractor once the digger is already on site.",
      },
      { type: "h2", text: "What to ask your builder before you sign" },
      {
        type: "ol",
        items: [
          "**Ask what foundation depth and type the quote assumes**, in writing. This is the one question that makes two quotes for the same drawing genuinely comparable.",
          "**Ask whether a trial hole or site investigation is included**, and if not, get one done before you sign — a few hundred pounds against a project running into tens of thousands.",
          "**Ask how a variation would be priced** if the ground turns out to need a deeper or different foundation than assumed.",
          "**Ask how the junction with the existing house will be detailed** — a stepped foundation or a movement joint should be shown on the drawings, not left for site to sort out.",
          "**Ask what the drainage strategy is**, and whether it depends on a soakaway that has actually been tested rather than assumed.",
        ],
      },
      {
        type: "p",
        text: "Weald Clay is not bad ground. It is ordinary, well-understood ground that happens to move more than most, and it has been built on successfully in Cranleigh for centuries — the timber-framed cottages on the High Street are proof of that. What it is not forgiving of is a foundation, a joint or a drainage run designed on the assumption that it behaves like anywhere else. Getting the site investigation and the engineer's input right at the start is the difference between a quote that holds and one that grows once the trench is open, and it is exactly the kind of local knowledge that is worth using [builders in Cranleigh](/areas/cranleigh) for rather than a firm working from a generic national spec.",
      },
    ],
    faqs: [
      {
        question: "Do I need a soil survey to build an extension in Cranleigh?",
        answer:
          "It is strongly recommended rather than legally required for most domestic extensions, but on Weald Clay it is the best-value investigation you can commission. A trial hole and, where warranted, a soil investigation with plasticity testing gives your structural engineer the evidence to specify the right foundation depth and type, instead of a quote based on assumption.",
      },
      {
        question: "Can I use a soakaway for my extension on Weald Clay?",
        answer:
          "Sometimes, but it needs testing first, not assuming. BRE Digest 365 requires an on-site percolation test before a soakaway is specified, and heavy clay commonly fails it. If your site fails the test, the usual alternative is an attenuation tank that stores rainwater and releases it slowly into a sewer, ditch or watercourse.",
      },
      {
        question: "Why does my new extension need a different foundation depth to my existing house?",
        answer:
          "Older foundations, especially on a Victorian or 1930s house, are often shallower than current guidance requires on shrinkable clay. A new foundation built to today's depth will move at a different rate to the old one, so the junction between them needs a stepped foundation or an engineered movement joint to stop that difference showing as a crack.",
      },
      {
        question: "What is the cheapest foundation type on clay?",
        answer:
          "Trench fill, where the depth and ground conditions allow it — typically up to around 1.2–1.5m with reasonable access. Beyond that, or where the ground is inconsistent across the footprint, a raft or piled-and-beam foundation is often more cost-effective than continuing to deepen a trench, even though the unit cost looks higher on paper.",
      },
      {
        question: "Does clay ground slow down an extension?",
        answer:
          "It can, mainly through trench support requirements below about 1.2m, more spoil to remove than on firmer ground, and lost working days in wet weather when clay becomes unsafe to work or stand plant on. None of this is dramatic on its own, but it is why a groundworks programme on clay needs more contingency than the same job on chalk or sand.",
      },
      {
        question: "Is Weald Clay bad for building on?",
        answer:
          "No — it is ordinary, well-understood ground that Cranleigh's older buildings have stood on for centuries. It simply needs designing for: the right foundation depth and type from a proper site investigation, a detailed junction where new footings meet old ones, and a drainage strategy that does not assume a soakaway will work without testing it first.",
      },
    ],
    art: BLOG_ART["building-on-weald-clay-cranleigh-footings"],
  },
  {
    slug: "retention-snagging-practical-completion",
    title: "Retention, snagging and practical completion: what they actually mean for your build",
    category: "Contracts & payment",
    date: "2026-09-18",
    seoTitle: "Retention, Snagging & Practical Completion Explained",
    metaDescription:
      "Retention, snagging and practical completion decide when your builder gets paid in full and when you can chase them back. How they work, and what's changing.",
    excerpt:
      "Retention, snagging and practical completion aren't legal jargon — they decide whether a sticking door gets fixed for free or turns into an argument over an invoice you've already paid in full.",
    imageAlt:
      "Illustration of a nearly finished house with one scaffold pole already down, connected by a dashed line to an amber strongbox labelled 5% representing retention held back, and a snagging checklist with a tick mark waiting to be signed off before the strongbox opens",
    related: [
      "building-control-completion-certificate",
      "structural-calculations-building-control",
      "kitchen-extensions-cranleigh-layout-budget",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "**Practical completion** isn't defined in law — it's whatever your contract says it is, usually meaning the work is finished enough to use safely, bar minor snags. It starts several clocks at once: half your retention, the defects period, and your right to move back in.",
          "**Retention** is money withheld from what you pay your builder — typically **5%**, often reduced to **2.5%** at practical completion, with the rest released once the defects period ends, usually **6–12 months** later.",
          "A **building control completion certificate** and **practical completion** are two different things — see [what a completion certificate is actually for](/blog/building-control-completion-certificate) — and mixing them up is how people pay the final invoice before the snags are even listed.",
          "Extending your own home makes you a **'residential occupier'** under the **Housing Grants, Construction and Regeneration Act 1996** — so the statutory protections that cover commercial contracts don't automatically cover yours, unless your written contract puts them there itself.",
          "The government has proposed **banning retention outright**, following its Late Payment consultation response published **24 March 2026**. It isn't law yet, but it's worth knowing before you sign a contract that assumes retention always works the way it does today.",
        ],
      },
      {
        type: "p",
        text: "It's rarely the big things that end in an argument. It's a dripping tap discovered on a Friday evening, a door that catches on the frame, a patch of paint the wrong side of matt and gloss — small, and entirely normal on a finishing building job. What turns normal into an argument is a builder who's already been paid in full, a homeowner who assumed the final invoice meant the job was finished, and neither side having agreed in writing what 'finished' was supposed to mean.",
      },
      {
        type: "p",
        text: "That gap is what retention, snagging and practical completion exist to close. None of them are exotic — they're three ordinary pieces of a building contract that, used properly, keep a small percentage of your money as leverage until the small stuff is done, instead of trusting a verbal promise made on the day the skip leaves the drive.",
      },
      {
        type: "p",
        text: "Almost nobody explains any of this to a homeowner before they sign, because most domestic work — a kitchen, a loft, a rear extension — happens on a short quote letter, not a full contract with a surveyor running the payment schedule. That doesn't mean these ideas don't apply to you. It means you have to put them in writing yourself.",
      },
      { type: "h2", text: "What does 'practical completion' actually mean?" },
      {
        type: "p",
        text: "For a phrase used on almost every building contract in the country, practical completion has no statutory definition. It comes from case law and standard forms like those published by the Joint Contracts Tribunal (JCT), and the closest the courts have come to a working test is that the works are complete for practical purposes, with no defect serious enough to stop you using the building for its intended purpose. A genuinely trivial defect — a scuff, a missing screw cap — doesn't hold it up, even though it still needs fixing.",
      },
      {
        type: "p",
        text: "What matters for you is what it triggers: it usually starts the defects (rectification) period running, it's the point half your retention becomes due, it shifts responsibility for insuring the building to you, and it's normally when beneficial use of the space becomes yours. None of that should happen informally, on the day it 'feels' finished — it should happen against a written list, on an agreed date, confirmed in an email both sides can point back to.",
      },
      {
        type: "p",
        text: "Practical completion also isn't the same thing as a building control completion certificate, even though people conflate the two constantly. Practical completion is a milestone in your contract with your builder; a completion certificate is issued separately once building control confirms the work meets the Building Regulations — see [what a completion certificate is actually for](/blog/building-control-completion-certificate). You can reach one weeks before the other, in either order.",
      },
      { type: "h2", text: "What is retention, and how much should be held back?" },
      {
        type: "p",
        text: "Retention is an agreed percentage of what you owe your builder that you don't pay over as the job goes — held back, in writing, until specific conditions are met. On the JCT forms used across the industry, including the **JCT Building Contract for a Homeowner/Occupier**, written specifically for domestic clients, **5%** is standard, sometimes reduced to **3%** on larger or lower-risk jobs. It isn't usually paid out in one go: the common pattern halves it, with 2.5% back at practical completion and the rest held until the defects period ends.",
      },
      {
        type: "table",
        head: ["Stage", "Typical retention", "What releases it"],
        rows: [
          ["During the works", "5% of each stage payment", "Held back from every interim payment as the job proceeds"],
          ["At practical completion", "Reduced to 2.5%", "The other half released once practical completion is agreed in writing"],
          ["End of the defects period", "Remaining 2.5% released in full", "Usually 6–12 months after practical completion, once any snags are confirmed fixed"],
        ],
        caption: "The standard JCT pattern. Put the actual percentages and dates in your own contract — 'reasonable' isn't a figure either side can plan around.",
      },
      { type: "h2", text: "When do you actually get your retention back?" },
      {
        type: "p",
        text: "The trigger for the final release isn't simply a date passing. Most contracts release it on written confirmation that outstanding defects have been made good — the JCT calls this a **Notice of Completion of Making Good Defects** — not automatically once twelve months have ticked over. Without that in writing, 'the end of the defects period' can quietly become 'whenever somebody remembers to chase it'.",
      },
      {
        type: "ul",
        items: [
          "**Agree the length of the defects period before you sign** — commonly 6 to 12 months; put a number in the contract rather than leaving it as 'a reasonable period'.",
          "**Confirm defects are fixed in writing**, ideally with photos, before releasing the final sum — a text saying 'looks fine' isn't the same as a signed list.",
          "**Don't assume a new-build warranty covers this.** NHBC Buildmark runs the builder's own cover for the first two years, then structural insurance to year ten — but it doesn't apply to a standard extension or renovation, so retention is usually your only real leverage here.",
        ],
      },
      { type: "h2", text: "What is a snagging list, and what actually belongs on it?" },
      {
        type: "p",
        text: "A snagging list is the inspection you and your builder do together at practical completion, walking the finished job and noting everything that isn't quite right — things that don't stop you using the space, but that a careful buyer wouldn't accept as finished. A job with no snags at all is rarer than a job with a short, tidy list that gets ticked off within a couple of weeks.",
      },
      {
        type: "ul",
        items: [
          "**Genuinely a snag:** a sticking door, a paint touch-up, a socket faceplate off level, a kitchen drawer that needs adjusting.",
          "**Not a snag — a defect:** a leak, a moving crack, a floor that isn't level — anything affecting how the building performs, not just how it looks, and possibly whether practical completion should be certified at all.",
          "**Get it in writing, dated, and agreed by both sides.** A verbal list is a list that gets shorter every time it's remembered.",
        ],
      },
      { type: "h2", text: "Does the law protect you the way it protects a commercial client?" },
      {
        type: "p",
        text: "Less than most homeowners assume. Part II of the **Housing Grants, Construction and Regeneration Act 1996** — the Construction Act — gives commercial construction contracts a statutory right to staged payments and to refer a dispute to adjudication, a fast, relatively cheap route to a binding decision. Section 106 excludes a contract with a **'residential occupier'**: broadly, someone having work done on the home they live in, or intend to live in.",
      },
      {
        type: "p",
        text: "That exclusion protects homeowners from a commercial-style adjudication process over a modest domestic job — but it also means those statutory protections don't apply to you automatically. The fix is straightforward: write retention, a defects period and a dispute route into your own contract. A recognised domestic form such as the JCT Homeowner Contract already has these built in.",
      },
      { type: "h2", text: "What's changing: the government's plan to end retention" },
      {
        type: "p",
        text: "On **24 March 2026** the government published its response to the 2025 Late Payment consultation, in which the large majority of respondents backed reforming how retention works. Rather than a lighter-touch fix, the government's stated preference is to **ban the deduction and withholding of retention payments** altogether, alongside wider reforms including maximum 60-day payment terms and statutory interest on late payment. The **Small Business Protections (Late Payments) Bill**, announced in the King's Speech on **13 May 2026**, is the vehicle intended to carry this through.",
      },
      {
        type: "p",
        text: "None of this is law yet. For now, retention remains a normal, useful tool on a domestic job — but it's worth asking your builder how they'd structure payment if retention were removed, because a straightforward answer tells you a lot about how comfortable they are with the current system.",
      },
      { type: "h2", text: "How to handle retention and snagging without it turning into a dispute" },
      {
        type: "ol",
        items: [
          "**Put a number and a written trigger in the contract before you sign** — the percentage retained, when it drops to half, and what releases the rest.",
          "**Agree what 'practical completion' means for your specific job**, in writing, rather than relying on the general legal test.",
          "**Do the snagging walk-round together**, room by room, with a written list and photos, on the day you'd otherwise hand over the balance.",
          "**Set a real date for the final release**, tied to defects being fixed and confirmed, not to a vague sense that 'enough time has passed'.",
          "**Keep retention as a genuine holdback**, not cash paid over informally — if the money has already left your account, it isn't retention any more.",
        ],
      },
      {
        type: "quote",
        text: "The clients who never have a retention argument are the ones who ask about it before the contract's signed, not after the last coat of paint's gone on. Agree the number, agree the date, walk the snag list together — it's the difference between a builder popping back to fix a sticking door and a stand-off over an invoice neither of us remembers agreeing to.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "On a typical **£48,000** single-storey extension, a 5% retention is **£2,400** — roughly what a modest snagging list costs to put right if it's ever left to the homeowner. Get that figure and a release date written into the contract before you sign, and it stays real leverage until the job is finished, not a promise that quietly evaporates once the builder's van is gone for good.",
      },
      {
        type: "p",
        text: "If your contract doesn't currently say anything about retention, a defects period or what happens at practical completion, that's worth fixing before you sign, whatever size the job. It's a standing part of how [builders in Cranleigh](/areas/cranleigh) structure a contract before a spade goes in the ground — see our [pricing guide](/pricing) for what a typical job costs before that conversation.",
      },
    ],
    faqs: [
      {
        question: "What percentage retention should I withhold from my builder?",
        answer:
          "5% is the industry standard, reflected in JCT contracts including the JCT Homeowner Contract, often reducing to 2.5% once practical completion is reached and the remaining 2.5% held until the defects period ends. There's no legal minimum or maximum for a domestic job — the figure has to be agreed and written into your contract.",
      },
      {
        question: "When should I release the final retention payment?",
        answer:
          "Once any defects found during the snagging walk-round have actually been fixed and confirmed in writing — not simply once a set number of months has passed. Agree the length of the defects period (commonly 6–12 months) in the contract, but link the final payment to the work being done, not the calendar alone.",
      },
      {
        question: "What's the difference between practical completion and a building control completion certificate?",
        answer:
          "Practical completion is a milestone in your contract with your builder, triggering retention release and the defects period. A completion certificate is issued separately by building control once inspections confirm the work meets the Building Regulations. They can happen weeks apart, and having one doesn't mean you automatically have the other.",
      },
      {
        question: "Does the Construction Act protect me if I'm extending my own home?",
        answer:
          "Not automatically. Section 106 of the Housing Grants, Construction and Regeneration Act 1996 excludes contracts with a 'residential occupier' from the Act's statutory payment and adjudication protections. You can still get equivalent protection — it just has to be written into your own contract rather than assumed from the law.",
      },
      {
        question: "Is retention going to be banned in the UK?",
        answer:
          "The government has proposed banning retention in construction contracts, set out in its response to the Late Payment consultation published on 24 March 2026, with the Small Business Protections (Late Payments) Bill announced to carry the reform forward. It isn't law yet, so retention remains a normal part of a domestic building contract for now — but it's worth asking how your builder would structure payment without it.",
      },
      {
        question: "What should go on a snagging list, and what shouldn't?",
        answer:
          "Minor finishing issues belong on a snagging list — a sticking door, a paint touch-up, a wonky socket faceplate. Anything affecting how the building actually performs, such as a leak, a moving crack or an unlevel floor, is a defect rather than a snag, and needs addressing properly rather than just noted for later.",
      },
    ],
    art: BLOG_ART["retention-snagging-practical-completion"],
  },
  {
    slug: "garden-rooms-cranleigh-permitted-development",
    title: "Garden rooms in Cranleigh: permitted development limits, and where they stop",
    category: "Planning & surveys",
    date: "2026-09-16",
    seoTitle: "Garden Rooms In Cranleigh: Permitted Development Limits",
    metaDescription:
      "Most Cranleigh garden rooms don't need planning permission — but height, coverage and conservation area rules can remove that right. Here's where it stops.",
    excerpt:
      "A garden room in Cranleigh is usually permitted development — until it isn't. Here's exactly where the height, coverage and conservation area limits sit, and what pushes a straightforward build into a full planning application.",
    imageAlt:
      "Illustration of a Cranleigh back garden with a garden room reaching a 4-metre height limit beyond a dashed line marking 2 metres from the boundary, a smaller shed capped at 2.5 metres inside that zone, a red crossed-out raised deck in front of the garden room, and an inset diagram showing a hatched no-permitted-development strip down the side of a house in a conservation area",
    related: [
      "cranleigh-conservation-area-consent",
      "cranleigh-buildings-of-local-merit",
      "trees-and-foundation-depth-cranleigh",
      "party-wall-notice-timing",
      "annexes-multigenerational-living-cranleigh",
      "overheating-glazed-extension-part-o",
      "swimming-pools-hot-tubs-cranleigh-garden",
      "porches-cranleigh-permitted-development",
      "home-office-outbuilding-business-use-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A single-storey garden room in Cranleigh usually falls under **permitted development** and needs no planning application, provided it stays within the height, position and coverage limits set out in **Part 1, Class E** of the Town and Country Planning (General Permitted Development) Order 2015.",
          "Height is capped at **2.5m** for anything within 2m of a boundary, rising to **4m** with a dual-pitched roof (**3m** for any other roof shape) further back — eaves height is capped at 2.5m wherever it sits.",
          "Together with every other outbuilding and extension already in the garden, a new garden room can cover **no more than half** the plot around the original house — and that limit is cumulative, not per building.",
          "Inside the **Cranleigh Conservation Area**, permitted development is withdrawn for any outbuilding placed between the side wall of the house and the boundary — a rule a Cranleigh-wide guide would miss, and a nationally listed house loses these rights altogether.",
          "A raised deck, veranda or balcony over **0.3m** high removes permitted development from the whole structure, not just the platform, and sleeping accommodation triggers full **Building Regulations** regardless of the room's size.",
        ],
      },
      {
        type: "p",
        text: "The call usually comes after the garden room is already up. Someone has ordered a smart insulated cabin for the end of the garden, had it built over a long weekend, and only then discovered — from a neighbour, or a letter from the council's enforcement team — that it sits too close to the boundary, or that the raised deck out front took the whole structure outside permitted development. Taking it down, or applying for retrospective permission with a council now primed to look closely, costs far more than checking the rules would have.",
      },
      {
        type: "p",
        text: "Most garden rooms in Cranleigh genuinely don't need planning permission — the rights that cover them are generous, and for a garden office, gym or studio behind an ordinary house they usually do the job alone. But \"usually\" is doing a lot of work in that sentence, and the exceptions are specific enough that working from a garden-room company's brochure rather than the actual rules can produce something that isn't permitted at all.",
      },
      {
        type: "p",
        text: "That matters more here than in most towns, because Cranleigh has a genuinely local trap built into it: a conservation area rule that removes permitted development for an outbuilding at the side of the house, which a guide written for the whole country will not mention, because most gardens aren't in one.",
      },
      { type: "h2", text: "How tall can a garden room be without planning permission?" },
      {
        type: "p",
        text: "The rules sit in **Part 1, Class E** of the Town and Country Planning (General Permitted Development) Order 2015 — the schedule covering buildings and enclosures within a house's curtilage. For height, the position relative to the boundary decides it:",
      },
      {
        type: "ul",
        items: [
          "**Within 2m of any boundary** of the garden: maximum overall height **2.5m**, whatever the roof shape.",
          "**More than 2m from a boundary, dual-pitched roof**: maximum overall height **4m**.",
          "**More than 2m from a boundary, any other roof** — flat or mono-pitch, which is what most modern garden rooms actually have: maximum overall height **3m**.",
          "**Eaves height**: capped at **2.5m** wherever the building sits, regardless of the overall height allowed there.",
        ],
      },
      {
        type: "p",
        text: "Single storey is a condition in its own right, too. A garden room with a mezzanine sleeping platform or usable roof space isn't single storey, whatever the eaves height, and loses permitted development on that basis alone.",
      },
      { type: "h2", text: "The rule that catches Cranleigh's Conservation Area" },
      {
        type: "p",
        text: "This is the one a generic garden room guide won't tell you, and it's squarely a Cranleigh issue. On what the Order calls **\"Article 2(3) land\"** — a conservation area, among other designations — permitted development for a garden room is withdrawn if any part of it would sit between a side wall of the house and the boundary of the garden. It has to go behind the house, not down the side, once the house is inside one.",
      },
      {
        type: "p",
        text: "Cranleigh's designated conservation area centres on the **High Street**, first designated in **October 1973** and extended in **July 1985** and **July 2016**. A house here with a return frontage or a side garden that would otherwise be the obvious spot for a garden office needs to check this before ordering anything — see [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) for what else the designation covers. Outside the conservation area boundary, this particular restriction doesn't apply, and the standard Class E limits above are what govern the build.",
      },
      {
        type: "p",
        text: "Listed buildings lose these rights altogether: permitted development for outbuildings doesn't apply within the curtilage of a listed building at all, so a garden room next to one of the parish's roughly **81 listed buildings** needs a full planning application whatever its size or position. Being on the parish's other list — the **174 [Buildings of Local Merit](/blog/cranleigh-buildings-of-local-merit)** — doesn't remove permitted development the same way; it's a material consideration Waverley weighs on an application, not a statutory trigger for needing one.",
      },
      { type: "h2", text: "How much of the garden can you build on?" },
      {
        type: "p",
        text: "Class E also limits total coverage, not just the one new building. Every outbuilding and extension added since the house was originally built — sheds, garages, conservatories, an earlier garden room — is added together, and the total can't exceed **50% of the land around the \"original house\"**, meaning the house as it stood when first built, or as it stood on 1 July 1948, whichever is later. A garden room that would tip a plot over that limit needs a planning application even if it meets every height and position rule on its own.",
      },
      {
        type: "p",
        text: "It's worth measuring this properly rather than guessing. We've had a garden room design shrunk by a third at the quote stage once an existing shed, an old lean-to and a previous side extension were all added into the same 50% figure — a five-minute calculation that avoided a wasted planning application.",
      },
      { type: "h2", text: "Decking, verandas, and where permitted development stops completely" },
      {
        type: "p",
        text: "A few features remove permitted development from a garden room outright, rather than just reducing what's allowed:",
      },
      {
        type: "ul",
        items: [
          "**A veranda, balcony, or raised platform over 0.3m high.** A garden room that looks identical from the outside but sits on a deck 400mm off the ground needs full planning permission — the platform, not the building, is what triggers it.",
          "**Position forward of the principal elevation.** Nothing under Class E can go in front of the wall that faces the road, whatever the size.",
          "**Sleeping accommodation.** A garden room used, even occasionally, for someone to sleep in changes both the Building Regulations position (below) and potentially the planning use — a different question from the permitted development limits in this post, and worth raising with a planning consultant before you build to that brief.",
        ],
      },
      {
        type: "p",
        text: "None of these is really a grey area once you know to look for it — the specific list of things that turn \"we built a garden room\" into \"we built an unauthorised structure\", and each one is avoidable by asking before the concrete is poured, not after.",
      },
      { type: "h2", text: "Building Regulations: the approval permitted development doesn't cover" },
      {
        type: "p",
        text: "Permitted development is a planning question. Building Regulations are a separate, safety-focused approval, and a garden room can be permitted development and still need Building Regulations sign-off, or the other way round.",
      },
      {
        type: "ul",
        items: [
          "**Under 15m² floor area, no sleeping accommodation:** generally exempt from Building Regulations, provided it's a detached, single-storey structure.",
          "**15m²–30m², no sleeping accommodation:** also generally exempt, unless it sits **less than 1m from a boundary** and isn't built substantially from non-combustible materials.",
          "**Over 30m², or containing sleeping accommodation at any size:** Building Regulations approval applies.",
          "**Electrics are a separate question regardless of floor area.** Any new circuit run out to a garden building is covered by **Part P**, and — as with wiring inside the house — is notifiable work, either through a registered electrician's competent person scheme or a direct building control notification.",
        ],
      },
      {
        type: "p",
        text: "A base close to a boundary is also where the **Party Wall etc. Act 1996** can quietly become relevant: excavating a new foundation within 3m of a neighbour's building can require notice before you dig, or within 6m if the dig cuts below a line taken at 45 degrees down from their foundations — see [the party wall notice that sets your start date](/blog/party-wall-notice-timing) for the timing. On Cranleigh's Weald Clay, a garden room base near a mature tree is exactly the kind of shallow-foundation decision that deserves the same thinking as a house extension — see [the tree in your garden sets your foundation depth](/blog/trees-and-foundation-depth-cranleigh).",
      },
      { type: "h2", text: "What a garden room costs in Cranleigh" },
      {
        type: "table",
        head: ["Item", "Typical guide cost", "Notes"],
        rows: [
          ["Insulated garden room, 12–15m², basic fit-out", "£18,000 – £28,000", "Foundations, insulation, double glazing and a single electrical circuit"],
          ["Fully finished garden office, powered and heated", "£25,000 – £38,000", "Includes plastering, full electrics, heating and VAT"],
          ["Foundation upgrade near a mature tree or on soft ground", "add roughly £1,500 – £4,000", "Screw piles or a deeper pad on Cranleigh's Weald Clay, confirmed on site"],
          ["Certificate of Lawful Development (Proposed), if needed", "£274", "Half the £548 householder planning fee from 1 April 2026 — see \"the saving\" below"],
        ],
        caption: "National guide figures, 2026. Get a fixed quote once the design, services and foundation type are confirmed — these are a starting point for budgeting, not a substitute for a site visit.",
      },
      {
        type: "quote",
        text: "Nine times out of ten a garden room in Cranleigh is a straightforward job — check the boundary distances, check what else is already in the garden, and get on with it. The one we get called back for is always the same shape: someone added a deck afterwards to level up sloping ground, and it's the deck that needed planning permission all along, not the room sitting on it.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "If there's any doubt — a side-garden position, a sloping plot needing a plinth, a size close to the 50% coverage limit — a **Certificate of Lawful Development (Proposed)** settles it in writing from Waverley Borough Council before you build, for half the standard householder fee: about **£274** from 1 April 2026 against the full **£548**. That's a fixed, modest cost against a retrospective planning application submitted after the room is finished, when refusal means altering or removing a structure you've already paid to build.",
      },
      {
        type: "p",
        text: "If you're planning a garden room on a Cranleigh plot with a slope, a mature tree nearby, or a house inside the conservation area, get the boundary and coverage measurements checked before you commit to a design — a five-minute calculation is considerably cheaper than a retrospective application. It's exactly the sort of detail that's second nature to [builders in Cranleigh](/areas/cranleigh) working Waverley's planning rules on this ground every week, rather than a generic national guide.",
      },
    ],
    faqs: [
      {
        question: "Do I need planning permission for a garden room in Cranleigh?",
        answer:
          "Usually not, provided it stays single storey, within the height limits for its distance from the boundary, doesn't cover more than half the garden together with other outbuildings, and isn't fitted with a raised deck, veranda or balcony. If the house is inside the Cranleigh Conservation Area, an extra rule also rules out putting it down the side of the house rather than behind it.",
      },
      {
        question: "How tall can a garden room be without planning permission?",
        answer:
          "Up to 2.5m if any part is within 2m of a boundary. Further back, up to 4m with a dual-pitched roof or 3m with any other roof shape, including the shallow mono-pitch roof most modern garden rooms use. Eaves height is capped at 2.5m wherever the building sits.",
      },
      {
        question: "Can I put a garden room at the side of my house in Cranleigh?",
        answer:
          "Only if the house is outside the Cranleigh Conservation Area. Inside it, the General Permitted Development Order withdraws permitted development for any outbuilding placed between a side wall of the house and the boundary, so it has to go behind the house instead.",
      },
      {
        question: "Does a garden room need Building Regulations approval?",
        answer:
          "Not usually if it's under 15m² with no sleeping accommodation. Between 15m² and 30m² it's still generally exempt unless it's within 1m of a boundary and not built from substantially non-combustible materials. Above 30m², or with any sleeping accommodation, Building Regulations apply regardless of size, and the electrics are notifiable under Part P either way.",
      },
      {
        question: "What happens if my garden room turns out not to be permitted development?",
        answer:
          "You need a retrospective planning application, decided against the same policies as if you'd applied first, with the difference that the structure is already built and visible — and if it's refused, you may have to alter or remove it. Checking first, or applying for a Certificate of Lawful Development before you build, avoids that risk for a modest fixed fee.",
      },
      {
        question: "Does a raised deck under my garden room affect the planning rules?",
        answer:
          "Yes, significantly. A veranda, balcony or platform raised more than 0.3m above ground level removes permitted development from the whole structure, not just the deck, even if the garden room itself would otherwise comply with every other limit.",
      },
    ],
    art: BLOG_ART["garden-rooms-cranleigh-permitted-development"],
  },
  {
    slug: "cranleigh-victorian-cottage-rewire-replumb",
    title: "Cranleigh's Victorian cottages: what a sympathetic rewire and replumb involves",
    category: "Electrics & plumbing",
    date: "2026-09-14",
    seoTitle: "Rewiring & Replumbing A Victorian Cottage In Cranleigh",
    metaDescription:
      "Old wiring and lead or galvanised pipework are common in Cranleigh's Victorian cottages. What's notifiable, what a sympathetic route costs, and what to avoid.",
    excerpt:
      "Round-pin sockets, a fuse box instead of a consumer unit, and pipework older than the phone line — a Victorian cottage rewire and replumb is rarely optional. Here's what to expect, and how to do it without chasing out the lath and plaster.",
    imageAlt:
      "Illustration of a Victorian brick cottage elevation beside a wall cutaway showing an amber cable routed through a floor void to a socket, and a red crossed-out line marking a chase avoided straight through the solid brick wall, with an old lead pipe stub beside new pipework",
    related: [
      "wet-rooms-cranleigh-cottage",
      "cranleigh-buildings-of-local-merit",
      "bathroom-fitting-cost-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Round-pin sockets, a fuse box instead of a consumer unit, and rubber- or fabric-insulated cable are the three signs a Victorian cottage's wiring predates modern safety standards — get an **EICR** before agreeing any scope of work.",
          "A full or partial rewire, a new circuit, a new consumer unit and new work in a bathroom or shower room are all **notifiable** under **Part P** of the Building Regulations, certified either through a registered electrician's **competent person scheme** or via building control directly.",
          "Lead pipe wasn't banned in new plumbing until **1969**, so a cottage of this age can still have original lead supply pipe; galvanised steel pipe is nearly as old and corrodes from the inside, showing up as discoloured water and falling pressure long before it fails outright.",
          "\"Sympathetic\" means routing cable and pipework through floor and ceiling voids wherever you can, not chasing straight through solid Victorian brick and lath-and-plaster — Historic England's own guidance treats chasing as a last resort, not a starting point.",
          "Most Victorian cottages in Cranleigh are not nationally listed, so the rewire and replumb themselves rarely need consent — the requirement is compliance with **Part P** and the **Water Regulations**, not planning permission.",
        ],
      },
      {
        type: "p",
        text: "The first sign is never the wiring itself. It's the smell of warm plastic behind a socket, or a shower that runs fine until someone flushes a toilet upstairs and the pressure drops to nothing. By the time a cottage owner calls us about rewiring or replumbing, the house has usually been quietly telling them something for a while.",
      },
      {
        type: "p",
        text: "Cranleigh has plenty of Victorian cottages and terraces — solid brick, built in the second half of the 19th century, without the cavity wall a house built even fifty years later would have as standard. Most have been touched since: a socket added here, a section rewired in the 1990s and left to meet the rest of the house somewhere in the middle. That patchwork is normal, and it's exactly what an EICR and a plumbing survey are for — finding out what's actually behind the plaster before anyone prices the job.",
      },
      { type: "h2", text: "The signs a Victorian cottage's wiring or plumbing needs attention" },
      {
        type: "p",
        text: "None of these mean the house is dangerous today. They mean it was wired or plumbed to a standard that has since moved on, and that a professional survey — not a guess — should decide what to do about it.",
      },
      {
        type: "ul",
        items: [
          "**Round-pin sockets**, or a mix of round-pin and modern flat-pin, which usually means a rewire was started at some point and never finished",
          "A **fuse box** with rewireable fuse wire rather than a consumer unit with RCD or RCBO protection, which won't trip fast enough to prevent a shock in the way a modern circuit breaker will",
          "**Rubber- or fabric-insulated cable**, which perishes and cracks with age — often visible in the loft or under a lifted floorboard, long before it causes a fault anyone notices day to day",
          "**Low pressure or discoloured water** at particular taps, a common sign of galvanised steel pipe corroding and narrowing from the inside",
          "**No stopcock or isolation valves** near individual fittings, so a single dripping tap means shutting off the whole house to fix it",
        ],
      },
      {
        type: "p",
        text: "An **Electrical Installation Condition Report (EICR)** is the starting point for the wiring side — a qualified electrician tests the existing circuits and rates any faults found by how urgently they need attention. Electrical Safety First, the industry safety body, recommends an EICR at least every 10 years for an owner-occupied home, sooner for anything older or where the history is unclear. It typically costs in the region of **£120–£300** for a house this size, against a rewire that, done blind, can mean redoing work that didn't need touching.",
      },
      { type: "h2", text: "Is rewiring or replumbing a Victorian cottage notifiable work?" },
      {
        type: "p",
        text: "Yes, for most of what a Victorian cottage typically needs. **Part P of the Building Regulations** covers electrical safety in dwellings in England, and it splits work into notifiable and non-notifiable. A full or partial rewire is notifiable. So is a **new consumer unit**, any **new circuit**, and new electrical work in a bathroom or shower room — the \"special locations\" where the rules are tighter. Kitchens stopped being a special location in 2013, but a new circuit to a kitchen is still notifiable.",
      },
      {
        type: "p",
        text: "Notifiable work is signed off one of two ways: a registered electrician working under a **competent person scheme** — NICEIC and NAPIT are the two most widely used — self-certifies the job and notifies building control on your behalf, or you notify building control directly and pay for their own inspection. Either route should end with an **Electrical Installation Certificate**, not just an invoice. The technical standard the work is judged against is **BS 7671**, the IET Wiring Regulations, currently the 18th Edition — Part P sets the legal requirement to be safe, BS 7671 is how an electrician shows that it is.",
      },
      {
        type: "p",
        text: "Plumbing has its own version of the same split. Any significant change to the pipework in a house has to comply with the **Water Supply (Water Fittings) Regulations 1999**, which can require notifying your water supplier before certain work goes ahead — and fitting an **unvented hot water cylinder** is separately notifiable under **Building Regulations Approved Document G3**, either by an installer holding a G3 qualification or through building control directly. A full replumb touching both usually needs both boxes ticked, not just one.",
      },
      { type: "h2", text: "Working with the cottage's fabric, not against it" },
      {
        type: "p",
        text: "This is where a Victorian cottage differs from a modern house, and where \"sympathetic\" earns its place in the brief rather than being a nice word for expensive. A cavity wall gives a modern electrician somewhere to hide a cable without weakening anything. Solid Victorian brick has no cavity — a chase cut into it removes structural material from the only leaf of wall there is, and it does the same to lime or lath-and-plaster on the inner face, which is far easier to crack than modern plasterboard and far harder to match once it's gone.",
      },
      {
        type: "p",
        text: "Historic England's own guidance on installing new services is blunt about the order of preference: avoid chasing where you can, route cable and pipe through the voids under floors and above ceilings instead, share a single route between several services rather than cutting several separate chases, and use wireless controls for lighting or heating where a hard-wired connection isn't essential. Chasing is the last resort in that list, not the first move.",
      },
      {
        type: "quote",
        text: "You never fully know what's in a Victorian wall until you're in it. We've found candle wax on old cable, and a length of copper pipe soldered straight onto a lead stub that was only ever meant to be temporary forty years ago. The plan has to survive contact with what's actually behind the plaster, not just what the drawing assumed was there — which is exactly why we route through the floor void first and only chase where there genuinely isn't another way.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Routing new cable and pipe runs through the floor and ceiling voids that already exist, rather than chasing straight through solid Victorian brick, is what keeps a rewire from turning into a full replaster. Making good a wall after chasing it typically adds **£800–£2,500** in replastering on top of the electrical work itself — a cost a sympathetic route avoids almost entirely, while leaving the original lath-and-plaster intact instead of losing it.",
      },
      { type: "h2", text: "What it costs" },
      {
        type: "table",
        head: ["Item", "Typical guide cost", "Notes"],
        rows: [
          ["EICR (electrical survey)", "£120 – £300", "Do this before agreeing any scope — you're pricing what's actually there"],
          ["Full rewire, 3-bed cottage", "£4,500 – £8,500", "A Victorian cottage with solid walls and awkward access often sits toward the top of this range"],
          ["Full replumb, 3-bed cottage", "£4,500 – £9,500", "Wide range because it depends how much of the run is lead or galvanised versus already updated"],
          ["Internal lead pipe replacement", "£200 – £600 per run", "External supply pipe under a driveway or path costs more, and separately, to reinstate"],
        ],
        caption: "National guide figures, 2026. Get a fixed quote once a survey has actually seen the house — these are a starting point for budgeting, not a substitute for one.",
      },
      { type: "h2", text: "Do you need permission for any of this in Cranleigh?" },
      {
        type: "p",
        text: "Usually not, and that's a genuine difference from a job like a [wet room in a listed Cranleigh cottage](/blog/wet-rooms-cranleigh-cottage), where cutting into the floor structure itself can trigger listed building consent. The Cranleigh Neighbourhood Plan records **81 nationally listed buildings** in the parish, predominantly the older 15th–17th century timber-framed stock — most of Cranleigh's Victorian cottages and terraces are not on that list, so rewiring and replumbing them is a Part P and Water Regulations matter, not a planning one.",
      },
      {
        type: "p",
        text: "Being on the parish's other list — the **174 [Buildings of Local Merit](/blog/cranleigh-buildings-of-local-merit)** Waverley also tracks — doesn't change that either. It's a material consideration the council weighs when it assesses a planning application, not a statutory designation, so it has no bearing on internal work like a rewire. Where permission can come into it is if something changes on the outside of a house that also sits inside the **Cranleigh Conservation Area** — a new boiler flue, an extractor vent, a satellite dish — because that's an external, visible change, not because of the cable or the pipe behind it. See [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) for what does and doesn't need consent there.",
      },
      { type: "h2", text: "Getting the sequence right" },
      {
        type: "ol",
        items: [
          "**Book an EICR and a plumbing survey** before agreeing any scope of work — you're pricing what's actually behind the plaster, not a guess from the outside.",
          "**Agree cable and pipe routes through the floor and ceiling voids first**, and treat chasing into brick or lath-and-plaster as the fallback, not the default.",
          "**Use a registered electrician on a competent person scheme** so the rewire self-certifies under Part P, rather than needing a separate building control notification and inspection.",
          "**Get first fix — cable, pipe and containment — inspected and signed off before any replastering or redecoration**, so nothing has to be opened up again once the walls are finished.",
          "**Keep the Electrical Installation Certificate, the EICR and any Water Regulations notification together** — a mortgage lender or a buyer's solicitor will ask for them when the house is eventually sold.",
        ],
      },
      {
        type: "p",
        text: "If your cottage still has round-pin sockets, a fuse box, or a stopcock nobody can find, that's worth a proper survey before you plan anything else around it — getting the sequence right is exactly the kind of detail that separates a sympathetic rewire from a re-plastered mess afterwards, and it's the sort of thing worth raising early with [builders in Cranleigh](/areas/cranleigh) who work on this housing stock every month, not once a year.",
      },
    ],
    faqs: [
      {
        question: "Do I need permission to rewire a Victorian cottage in Cranleigh?",
        answer:
          "In most cases, no. Nationally listed buildings need listed building consent for work affecting historic fabric, but most of Cranleigh's Victorian cottages are unlisted, so rewiring and replumbing only need to comply with Part P and the Water Regulations, not planning consent. An externally visible change inside the Cranleigh Conservation Area, such as a new boiler flue, can need consent even though the wiring or pipework itself does not.",
      },
      {
        question: "How much does it cost to rewire a Victorian cottage?",
        answer:
          "National guide figures put a full rewire of a typical three-bedroom house at roughly £4,500–£8,500, with a Victorian cottage often toward the top of that range because of solid walls and more awkward access than a modern house. Get a fixed quote once an electrician has actually surveyed the property.",
      },
      {
        question: "Is a full replumb notifiable work?",
        answer:
          "Not automatically as a whole, but specific parts of it are. An unvented hot water cylinder needs Building Regulations Part G3 sign-off, and significant changes to pipework must comply with the Water Supply (Water Fittings) Regulations 1999, which can mean notifying your water supplier before work starts.",
      },
      {
        question: "How do I know if my cottage still has lead pipes?",
        answer:
          "Lead wasn't banned in new plumbing until 1969, so any house built or last replumbed before then can still have some. It's dull grey, scratches easily to reveal a shiny surface underneath, and gives a dull sound rather than copper's ring when tapped — but the only reliable way to know for certain is to have it checked during a plumbing survey.",
      },
      {
        question: "What is BS 7671, and how is it different from Part P?",
        answer:
          "Part P is the Building Regulation requiring electrical work in a home to be safe. BS 7671, the IET Wiring Regulations, currently the 18th Edition, is the technical standard a registered electrician works to in order to show that it is. Compliance with BS 7671 is what satisfies Part P, not a separate requirement on top of it.",
      },
      {
        question: "Does being on Waverley's Buildings of Local Merit list mean I need consent to rewire?",
        answer:
          "No. The Buildings of Local Merit list is a material planning consideration Waverley weighs when assessing proposals, not a statutory designation like listing. Internal work such as rewiring or replumbing doesn't need consent because a building appears on it.",
      },
    ],
    art: BLOG_ART["cranleigh-victorian-cottage-rewire-replumb"],
  },
  {
    slug: "structural-calculations-building-control",
    title: "Structural calculations: what a building control officer looks for",
    category: "Building control",
    date: "2026-09-11",
    seoTitle: "Structural Calculations | What Building Control Checks",
    metaDescription:
      "Removing a wall or adding a steel beam needs structural calculations building control can check. What they cost, who checks them, and what skipping costs.",
    excerpt:
      "A structural calculation is the only proof, in writing, that a beam or a floor will actually carry what's built on it — and getting it agreed before the steel is ordered is far cheaper than defending it afterwards.",
    imageAlt:
      "Illustration of a structural engineer's calculation sheet showing a beam diagram and load arrows on the left, linked by a dashed arrow to a house wall cutaway on the right showing a steel beam resting on two padstones under a load",
    related: [
      "building-control-completion-certificate",
      "kitchen-extensions-cranleigh-layout-budget",
      "loft-conversions-cranleigh-roof-types",
      "steel-beam-padstones",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Any work that touches a load-bearing wall, a roof structure or the foundations — a knocked-through wall, a loft conversion, a two-storey extension — needs **structural calculations** before building control will sign it off, not after.",
          "Calculations are normally produced by a structural or civil engineer, working to the **Eurocodes** — the British Standards suite for structural design. Budget **£1,500–£3,000**, whatever the size of the opening.",
          "You can apply through **Full Plans** (checked and approved before you start), a **Building Notice** (start almost immediately, reviewed as the job proceeds) or a **Registered Building Control Approver** — the private-sector route since **6 April 2024**, replacing the old \"Approved Inspector\" scheme.",
          "A building control officer does not redesign your beam. They check what's proposed — and later what's built — against the calculation: the span, the load, the bearing, the deflection and the restraint straps.",
          "Start structural work before the calculation is approved and the risk is real: opening up finished plasterboard for an inspection, a redesigned beam, and weeks added to getting a **completion certificate**.",
        ],
      },
      {
        type: "p",
        text: "The phone call we dread is the one after the work is already covered up. Someone has taken out a wall, put a beam in sized by \"what the builder down the road used last time,\" boarded over it, and then rung building control to book the final inspection — only to be told the inspector needs to see the beam and its padstones before anything goes over them, and now has to look at calculations for something that is already hidden behind plasterboard.",
      },
      {
        type: "p",
        text: "Structural calculations are not a formality building control invents to justify a fee. They are the only evidence, in writing, that a beam, a foundation or a roof will carry what is about to be built on it — and getting that evidence agreed before work starts, rather than defended afterwards, is the difference between a routine inspection and a very expensive afternoon with a crowbar.",
      },
      { type: "h2", text: "What actually needs a structural calculation" },
      {
        type: "p",
        text: "**Part A of the Building Regulations 2010 — Structure** — requires a building to be built so the loads it carries are sustained and transmitted safely to the ground, without excessive deflection or ground movement causing damage. **Approved Document A** sets out how a designer shows that. On a typical domestic project, that means anywhere you are:",
      },
      {
        type: "ul",
        items: [
          "**Removing or altering a load-bearing wall** — an opening for a [kitchen extension](/blog/kitchen-extensions-cranleigh-layout-budget), a knocked-through lounge, a doorway wider than a stud partition allows",
          "**Adding a new floor or roof structure** — a loft conversion, a room over a garage, a new dormer",
          "**Extending or altering foundations**, especially near a tree or on sloping or made-up ground",
          "**Fitting a rooflight or lantern** that interrupts the roof structure rather than sitting within it",
          "**Cutting or notching floor joists** for new drainage, a [wet room](/blog/wet-rooms-cranleigh-cottage) or underfloor heating pipework",
        ],
      },
      {
        type: "p",
        text: "What does not usually need a full calculation is like-for-like work — a replacement window in a non-structural opening, a new stud partition carrying no load, or decoration. The test is whether the job changes how load moves through the building. If it does, an engineer has to show, on paper, that it still works once it is finished.",
      },
      { type: "h2", text: "Who produces the calculations, and what they cost" },
      {
        type: "p",
        text: "Calculations are normally produced by a chartered structural or civil engineer, working to the **Eurocodes** — BS EN 1990 to BS EN 1999, the British and European standards suite that replaced the older British Standard codes for structural design. For a single beam or opening that is one drawing and one calculation sheet. For a loft conversion, or a project changing several structural elements at once, it is a fuller package covering everything that changes.",
      },
      {
        type: "table",
        head: ["Job", "Typical structural engineer's fee", "What's covered"],
        rows: [
          ["Single opening or beam (kitchen extension, knocked-through wall)", "£1,500 – £3,000", "Beam size, padstones, lintel over the opening"],
          ["Loft conversion", "£1,500 – £3,000", "New floor joists, roof strengthening, stair opening"],
          ["Full renovation or two-storey extension", "£1,500 – £3,000, sometimes more than one calculation", "Every structural element that changes, plus foundation design"],
        ],
        caption: "One fee for a single opening, whatever the room size — get it agreed before the kitchen or loft is designed around it, not after.",
      },
      { type: "h2", text: "Full Plans, Building Notice, or a Registered Building Control Approver" },
      {
        type: "p",
        text: "There are three routes into building control, and the choice decides when you find out whether the calculation is accepted.",
      },
      {
        type: "table",
        head: ["Route", "When you can start", "What it means for structural work"],
        rows: [
          ["Full Plans (local authority)", "After plans and calculations are checked — 5 weeks statutory target, or 2 months by agreement", "Calculations are reviewed on paper before a spade goes in, so disagreements get resolved before you have committed to a design"],
          ["Building Notice (local authority)", "As little as 2 days after notice is given", "No prior check of plans or calculations — the inspector reviews the structural work as it happens on site, which is late for a beam you have already ordered"],
          ["Registered Building Control Approver (private, since 6 April 2024)", "Similar to Full Plans, agreed directly with the approver", "Replaced the old \"Approved Inspector\" scheme under the Building Safety Act 2022 reforms; same principle of checking the calculation before work starts"],
        ],
        caption: "A Building Notice is the fastest way to start and the slowest way to find out a beam calculation has a problem.",
      },
      {
        type: "p",
        text: "For anything genuinely structural, Full Plans or a Registered Building Control Approver is the safer route — not because a Building Notice is unlawful, but because the calculation gets checked while it is still a drawing, not after the beam is already built into the wall.",
      },
      { type: "h2", text: "What the officer is actually checking the calculation against" },
      {
        type: "p",
        text: "A building control surveyor is not redesigning the structure — re-deriving someone else's calculation from scratch is not the job. What they check is that the calculation is complete, uses a recognised design standard, and that what gets built on site matches what was calculated. For a typical beam or opening that means:",
      },
      {
        type: "ul",
        items: [
          "The **span**, and the load it carries — one storey of roof, or a full two-storey load above",
          "The **size and grade** of the steel or timber, checked against the calculated capacity",
          "What the beam **bears on** — the padstones, and whether the wall below can take the extra point load",
          "**Deflection** — how much the beam is allowed to sag under load without cracking the ceiling or the wall above it",
          "**Lateral restraint** — the straps tying the beam and the surrounding structure together, easy to miss on site and one of the more common reasons for a failed inspection",
        ],
      },
      {
        type: "p",
        text: "This is also why the timing of the inspection matters. Building control needs to see the beam and its bearings before they are covered by plasterboard or insulation. An inspection booked after the ceiling is boarded means either exposing it again or a delay while the inspector reviews photographs instead, which not every building control body will accept in place of seeing it directly.",
      },
      { type: "h2", text: "What happens if you start before the calculation is approved" },
      {
        type: "p",
        text: "On a Building Notice you can, technically, start almost immediately, calculation or not. In practice, starting the structural work before an engineer has sized the beam is how the phone call at the start of this piece happens. If the officer's inspection finds work that does not match an approved calculation — or no calculation at all — every option left is worse than doing it in the right order: opening up finished work for inspection, commissioning a retrospective calculation for something already built and hoping the as-built condition genuinely satisfies it, or, at worst, taking down and rebuilding a beam that was undersized.",
      },
      {
        type: "quote",
        text: "The beam is never the expensive part of the job. Taking a beam out again after the plasterboard is up and the kitchen units are booked in — that is the expensive part. We get the structural engineer's drawing agreed before we order the steel, not after it has been delivered, because reordering a beam costs a fraction of what reordering a finished ceiling does.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Agreeing the structural calculation and having it accepted by building control before the steel is ordered, rather than after work is already covered, typically avoids **£1,000–£2,000** in exposing and redoing finished work, and **two to four weeks** lost to a second inspection and, where the design has to change, a revised calculation.",
      },
      { type: "h2", text: "How long structural calculations realistically add to a programme" },
      {
        type: "table",
        head: ["Stage", "Typical time", "Notes"],
        rows: [
          ["Structural engineer's site visit and calculation", "1 – 2 weeks", "Do this before ordering steel or agreeing a kitchen or loft layout"],
          ["Full Plans or Registered Building Control Approver check", "Up to 5 weeks statutory target, or agreed directly with an RBCA", "Runs alongside other design work if started early enough"],
          ["Building Notice, if used", "Can start within days", "Calculation still needed, but reviewed on site rather than in advance — higher risk of a mismatch found late"],
          ["Site inspections at key stages", "Ongoing through the build", "Foundation, damp-proof course, beam or structure before covering, completion"],
        ],
        caption: "Getting the calculation done early is the one step that shortens every route through building control, not just the slow one.",
      },
      { type: "h2", text: "Getting the order right" },
      {
        type: "ol",
        items: [
          "**Get a structural engineer involved** as soon as you know a wall, a floor or a roof is changing — before the kitchen or loft is designed around it.",
          "**Choose Full Plans or a Registered Building Control Approver** for anything genuinely structural, rather than a Building Notice, so the calculation is checked before you start.",
          "**Order the steel or timber** only once the calculation is accepted, not once it is merely written.",
          "**Book the inspection** before anything covers the beam or its bearings — plasterboard, insulation or a ceiling.",
          "**Keep the calculation and the [completion certificate](/blog/building-control-completion-certificate) together** — a buyer's solicitor will ask for both when the house is sold.",
        ],
      },
      {
        type: "p",
        text: "If you are planning any work that touches a wall, a floor or a roof structure, get the structural engineer involved at the same time as the kitchen or loft designer, not after — it is the one conversation that decides whether the rest of the project runs to the programme you were quoted. It is exactly the kind of thing worth raising early with [builders in Cranleigh](/areas/cranleigh) who deal with building control on every job, not only the awkward ones.",
      },
    ],
    faqs: [
      {
        question: "Do I need structural calculations to remove a wall in my house?",
        answer:
          "Yes, if the wall is load-bearing. Part A of the Building Regulations 2010 requires any change that alters how loads are carried to be shown, in writing, to be safe — usually a beam and padstone calculation from a structural engineer, checked by building control before the work is signed off.",
      },
      {
        question: "How much do structural calculations cost?",
        answer:
          "Typically £1,500–£3,000 for a single opening or beam, whatever the size of the room, covering the engineer's site visit, the calculation and the drawing building control needs. A loft conversion or a project with several structural changes may need more than one calculation within the same range, or a fee toward the top of it.",
      },
      {
        question: "What's the difference between a Building Notice and Full Plans?",
        answer:
          "A Building Notice lets you start work within a couple of days, but building control does not check your plans or calculations in advance — they review the structural work as it happens on site. Full Plans, or a Registered Building Control Approver, checks the calculation before you start, which is the safer route for anything genuinely structural.",
      },
      {
        question: "What is a Registered Building Control Approver?",
        answer:
          "The private-sector alternative to a local authority's building control department, called an \"Approved Inspector\" until the role was replaced under the Building Safety Act 2022. Since 6 April 2024, private building control work in England has been carried out by Registered Building Control Approvers registered with the Building Safety Regulator instead.",
      },
      {
        question: "What happens if I start structural work before building control has approved the calculation?",
        answer:
          "You risk the inspector finding, at a later visit, that what's built does not match an approved design — which can mean opening up finished work such as plasterboard or insulation for inspection, or commissioning a retrospective calculation for something already built. It is far cheaper to get the calculation agreed before the steel is ordered.",
      },
      {
        question: "Does a small steel beam still need a calculation?",
        answer:
          "Yes. Building control does not have a size threshold below which structural work is exempt — any beam replacing a load-bearing wall or carrying a genuine structural load needs a calculation, however short the span.",
      },
    ],
    art: BLOG_ART["structural-calculations-building-control"],
  },
  {
    slug: "wet-rooms-cranleigh-cottage",
    title: "Wet rooms in a Cranleigh cottage: what an older building needs",
    category: "Bathrooms",
    date: "2026-09-09",
    seoTitle: "Wet Room In A Cranleigh Cottage | Floor & Consent Guide",
    metaDescription:
      "A wet room needs a floor that falls to a drain — in a Cranleigh cottage that's old timber, not concrete. What it costs, what needs consent, and timing.",
    excerpt:
      "A wet room needs a floor that falls to a drain, and in a Cranleigh cottage that floor is almost always old timber, not concrete. Here's what has to happen before you choose a single tile.",
    imageAlt:
      "Illustration of a Cranleigh cottage elevation beside a cutaway of its old timber floor, showing joists in cross-section, an amber tanking membrane sloping down to a drain, and tiles laid over the fall",
    related: [
      "bathroom-fitting-cost-cranleigh",
      "tiles-are-not-waterproof",
      "cranleigh-conservation-area-consent",
      "cranleigh-victorian-cottage-rewire-replumb",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A wet room is not a shower with the tray taken out. The **floor** has to form a fall to a drain, and in a Cranleigh cottage that floor is almost always suspended timber, not a concrete slab — check it before anything else is drawn up.",
          "If the cottage is one of Cranleigh's **81 listed buildings**, cutting or notching joists, changing a floor level or moving a wall for the drainage run needs **listed building consent** in its own right, even though the plumbing itself does not.",
          "Waterproofing follows **BS 5385** — a code of practice, not a building regulation — but skipping it is the single biggest reason a wet room in an old cottage fails within two years.",
          "Ventilation is a regulation, not a code of practice: **Approved Document F** requires at least **15 litres per second** of intermittent extract where there's a bath or shower, rising to **4 air changes per hour** if the room has no external wall.",
          "Budget **from £9,000** for the bathroom itself, a **structural engineer's assessment at £1,500–£3,000** for the floor, and — if the house is listed — an **8-week statutory wait** for consent before work can start.",
        ],
      },
      {
        type: "p",
        text: "The conversation usually starts with a photograph — a stone-floored wet room, no step, no tray, water just running away to a slot in the floor — and a question about fitting one into a cottage bathroom that has had the same bath in it since the 1970s. We like the idea as much as the client does. The problem is never the plumbing. It is what is under the floor.",
      },
      {
        type: "p",
        text: "Most bathrooms in and around the Cranleigh conservation area sit on a suspended timber floor — joists spanning between walls, with boards nailed across them — not the solid concrete slab a new-build wet room assumes. Forming a fall to a drain in a floor like that, without weakening it, is a proper piece of design, not a fitting job. And if the cottage is listed, which a good number of the older ones near the High Street are, the floor itself is protected before a single tile is chosen.",
      },
      { type: "h2", text: "Why the floor comes first, not the tiles" },
      {
        type: "p",
        text: "A wet room floor has to do two things a normal bathroom floor does not: fall consistently towards a drain, typically at around 1:60 to 1:80, and stay completely rigid while it does it. Any deflection under a footstep or a filling bath cracks the tanking exactly where it needs to hold, and once that happens the water goes into the floor void, not down the drain.",
      },
      {
        type: "p",
        text: "On a suspended timber floor, that means checking the joists before anything else: their size, their span, their condition, and whether they were ever meant to carry the extra weight of a full bath or a tiled floor build-up in the first place. The Planning Portal's own guidance on kitchen and bathroom floor structures is blunt about this — a timber floor can be overloaded once a bath is filled with water and in use — and strengthening it is a job for a structural engineer or surveyor, not a guess made on site.",
      },
      {
        type: "ul",
        items: [
          "**Firring pieces or counter-battens** fixed across the existing joists, tapering the floor build-up towards the drain — the most common fix, and the one that leaves the joists themselves untouched.",
          "**A new, engineered floor structure** where the existing joists are undersized or badly worn — more work, but sometimes the only honest answer.",
          "**Notching or cutting joists**, only where an engineer has calculated it is safe, and never as the first option — this is the step that most often needs sign-off before building control will accept it.",
        ],
      },
      { type: "h2", text: "Tanking and ventilation: one is trade guidance, one is law" },
      {
        type: "p",
        text: "We've covered proper tanking in detail elsewhere — see [tiles are not waterproof](/blog/tiles-are-not-waterproof) — so here is the short version for a wet room specifically. **BS 5385**, the wall and floor tiling code of practice, sets out that the structure behind and beneath the tiles in a wet room has to be tanked as a continuous membrane, floor and walls together, because there is no shower tray to contain a leak. The whole floor is doing the tray's job.",
      },
      {
        type: "p",
        text: "Ventilation is different: it is a building regulation, not a code of practice. **Approved Document F, Volume 1** requires at least **15 litres per second** of intermittent mechanical extract in a room with a bath or shower, or **8 litres per second** if it runs continuously. Where the wet room has no external wall or window — common in a cottage where the bathroom has been carved out of a middle room — the requirement rises to **4 air changes per hour**. That is not a style choice; it is why cottage wet rooms tucked into windowless corners are the ones that come back to us with mould in the grout eighteen months later.",
      },
      {
        type: "quote",
        text: "Every cottage floor is a slightly different job. The joists are never quite the sizes the old drawings say, one end is often resting on something it shouldn't be, and we lift a board before we agree a number with anyone. Fit a wet room to the floor you assume is there and you find out what is actually there halfway through the job — which is the expensive way to find out.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Do you need listed building consent for a wet room in Cranleigh?" },
      {
        type: "p",
        text: "Cranleigh parish has **81 nationally listed buildings** — 80 Grade II and one Grade II*, the Church of St Nicolas — per the Cranleigh Neighbourhood Plan, plus a further **174 Buildings of Local Merit** that Waverley weighs as non-designated heritage assets even though they carry no statutory protection. If your cottage is on the first list, the distinction matters enormously for a wet room.",
      },
      {
        type: "p",
        text: "Listed building consent covers any work that affects a listed building's character, and that is not limited to the front elevation. Cutting or replacing floor joists, changing a floor level to form a fall, and moving an internal wall for the drainage run can all require consent in their own right — separate from, and in addition to, any building control sign-off for the structural work itself. Carrying it out without consent is a **criminal offence**, and Waverley can require unauthorised work to be reversed.",
      },
      {
        type: "p",
        text: "There is **no application fee** for listed building consent itself, and the statutory target for a decision is the same **8 weeks** as a full planning application. A **Building of Local Merit** does not need listed building consent for internal work like this — the 174-strong list is a material planning consideration, not a statutory designation, so the structural and building control route is the same as for any older house. Where it does matter is if the cottage also sits inside the **Cranleigh Conservation Area**, where anything visible from outside — a new rooflight for the wet room, for instance — is the trigger, not the bathroom itself. See [building inside the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) for what needs consent there.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Submitting a bare listed building consent application and waiting for the case officer to come back with questions is the single most common way this process runs long. Get the structural engineer's floor assessment and method statement done first, and submit it **with** the application rather than after a request for further information — that alone typically avoids a second 8-week determination period stacked on the first, and on a project already booked in with a builder, an unplanned 8 weeks is real money sitting idle, not just a delay.",
      },
      { type: "h2", text: "What a wet room costs in an older Cranleigh cottage" },
      {
        type: "p",
        text: "Start from the same baseline as any full bathroom refit here: **from £9,000** for a complete job — strip-out, plumbing, electrics, tiling, suite and decoration (see [what a bathroom fitting costs in Cranleigh](/blog/bathroom-fitting-cost-cranleigh) for what moves that number generally). A wet room in an older cottage adds to it in three specific, checkable places.",
      },
      {
        type: "table",
        head: ["What's added", "Typical cost", "Why it's needed"],
        rows: [
          ["Structural engineer's floor assessment", "£1,500 – £3,000", "One fee whatever the room size — covers the joist survey and the method statement for building control, and for listed building consent if it applies"],
          ["Floor strengthening or rebuild", "Varies with what's found", "Firring pieces are inexpensive; a full joist rebuild is a different job — get this priced only after the survey, never before it"],
          ["Listed building consent", "No application fee", "But budget the 8-week statutory decision period into your programme, not your invoice"],
        ],
        caption: "Guide figures for Cranleigh, 2026. A full structural quote can only follow the survey, not precede it.",
      },
      { type: "h2", text: "How long it actually takes" },
      {
        type: "p",
        text: "The wet room itself is rarely the slow part of the programme. The paperwork and the floor survey are.",
      },
      {
        type: "table",
        head: ["Stage", "Typical time", "Notes"],
        rows: [
          ["Floor survey and structural engineer's report", "1 – 2 weeks", "Do this before any consent application, not after"],
          ["Listed building consent, if needed", "8 weeks statutory target", "Longer if the application is incomplete or the case officer asks for more information"],
          ["Building control submission and approval", "Can run alongside consent", "The structural method statement usually does double duty for both"],
          ["Strip-out and floor build-up", "1 – 2 weeks", "The stage most affected by what the survey actually finds"],
          ["Tanking, tiling and fit-out", "2 – 3 weeks", "Cannot be rushed — tanking systems need proper curing time between coats"],
        ],
        caption: "A realistic total for a listed cottage is 10–14 weeks from survey to finished room; nearer 5–7 weeks where no consent is needed.",
      },
      {
        type: "p",
        text: "Get the floor looked at before you fall in love with a particular finish, and a wet room in even the oldest Cranleigh cottage is entirely achievable — the joists just decide the order things happen in, not whether they happen at all. If you are weighing a wet room against a simpler refit, or wondering whether your cottage needs consent before a tile is chosen, that is exactly the sort of conversation to have early with [builders in Cranleigh](/areas/cranleigh) who will still be maintaining the tanking in twenty years' time.",
      },
    ],
    faqs: [
      {
        question: "Do I need listed building consent for a wet room in a Cranleigh cottage?",
        answer:
          "Only if the cottage is one of Cranleigh's 81 listed buildings, and then usually yes — cutting or altering floor joists, changing floor levels or moving a wall for drainage all affect the building's character and need consent in their own right, separately from building control. There is no application fee, but budget an 8-week statutory decision period.",
      },
      {
        question: "Can an old suspended timber floor take a wet room?",
        answer:
          "Usually, once it has been assessed. Most Cranleigh cottage floors are suspended timber rather than solid concrete, and the Planning Portal's own guidance is clear that a timber floor can be overloaded by a bath in use — a structural engineer needs to check the joists and specify how the fall to the drain is formed before any floor build-up goes down.",
      },
      {
        question: "What ventilation does a wet room need?",
        answer:
          "Approved Document F requires at least 15 litres per second of intermittent extract where there's a bath or shower, or 8 l/s continuous. A wet room with no external wall needs 4 air changes per hour instead. This is a building regulation, not a preference.",
      },
      {
        question: "Is tanking a building regulation?",
        answer:
          "No — tanking a wet room follows BS 5385, a code of practice, not a statutory building regulation. That does not make it optional: it is the specification the trade and building control both expect, and skipping it is the most common cause of an early wet room failure.",
      },
      {
        question: "How much more does a wet room cost than a standard bathroom refit in Cranleigh?",
        answer:
          "Start from the same £9,000 baseline as any full bathroom refit, then add a structural engineer's assessment at £1,500–£3,000 and whatever floor strengthening the survey finds is needed — which can range from a straightforward set of firring pieces to a more involved rebuild. Get the survey done before you price the floor work, not after.",
      },
    ],
    art: BLOG_ART["wet-rooms-cranleigh-cottage"],
  },
  {
    slug: "kitchen-extensions-cranleigh-layout-budget",
    title: "Kitchen extensions in Cranleigh: layout before budget",
    category: "Kitchens",
    date: "2026-09-07",
    seoTitle: "Kitchen Extensions Cranleigh | Cost & Layout Guide 2026",
    metaDescription:
      "A kitchen extension in Cranleigh costs £3,500–£4,500 per m² fitted, but layout decides the price, not the units. What to plan first, and what can wait.",
    excerpt:
      "A kitchen extension here typically runs £3,500–£4,500 per m² once fitted — but the layout, not the worktop, is what actually sets the price. Here's what to decide before you choose a kitchen range.",
    imageAlt:
      "Illustration of a house cutaway showing an existing kitchen on the left and a new glass-roofed kitchen extension on the right, joined by an amber steel beam resting on two grey padstones, with a dashed drainage pipe running underground to a manhole",
    related: [
      "structural-calculations-building-control",
      "extending-1930s-semi-cranleigh",
      "party-wall-notice-timing",
      "extension-value-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A kitchen extension in Cranleigh typically costs **£3,500–£4,500 per m²** including fit-out — more than a plain single-storey extension at £2,700–£3,100 per m², because a kitchen adds drainage, gas, ventilation and cabinetry on top of the shell.",
          "The number that moves most is not the units or the worktop. It is the **structural opening** — where the steel goes and what it lands on.",
          "Decide the **layout** before you choose a kitchen range. Reversing that order is the most common cause of a mid-project redesign.",
          "A single-storey rear extension can often be built under **permitted development**, but the larger neighbour consultation scheme (up to 6m attached, 8m detached) does not apply inside the Cranleigh Conservation Area.",
          "Budget **8–12 weeks for design and approvals** before a spade goes in, and a further **10–14 weeks to build** a typical single-storey kitchen extension.",
        ],
      },
      {
        type: "p",
        text: "The conversation almost always starts the same way. Someone shows us a photograph of a kitchen — an island, a run of full-height glazing, a particular tap — and asks what it costs. We have to ask a different question first: where is the wall coming out, and what is going to hold the roof up over the gap.",
      },
      {
        type: "p",
        text: "That is not us being difficult. The layout of a kitchen extension decides most of the price before a single unit is chosen, and it is the part people think about last.",
      },
      { type: "h2", text: "What a kitchen extension actually costs in Cranleigh" },
      {
        type: "p",
        text: "A plain single-storey extension here runs **£2,700–£3,100 per m²** — a shell: foundations, walls, roof, windows and a plastered box, per our [pricing page](/pricing) and the [house extension costs guide](/guides/house-extension-costs-surrey). A kitchen extension costs more for the same footprint, because it is never just a shell.",
      },
      {
        type: "table",
        head: ["Item", "Typical rate", "Why it costs more than a plain shell"],
        rows: [
          ["Plain single-storey extension", "£2,700 – £3,100 per m²", "Structure only — no drainage, no kitchen services, no fit-out"],
          ["Kitchen extension incl. fit-out", "£3,500 – £4,500 per m²", "New drainage run, gas or induction supply, extract ventilation, cabinetry and worktop labour"],
          ["Structural engineer's calculations", "£1,500 – £3,000", "One fee whatever the size of the opening — get it early"],
        ],
        caption: "Guide prices for Cranleigh, 2026. A difficult drainage run or an awkward party wall moves this more than room size does.",
      },
      { type: "h2", text: "Why the layout decides the price, not the worktop" },
      {
        type: "p",
        text: "A kitchen extension almost always means opening up a load-bearing wall between the old kitchen and the new space. That opening is held up by a steel beam sitting on padstones built into the surrounding walls. Its size is set by the span, the load above it — one storey or two — and how wide the opening is. A four-metre run of bifold doors needs a heavier beam than a two-and-a-half-metre doorway, and a heavier beam can mean rebuilding a section of wall to take the padstone.",
      },
      {
        type: "p",
        text: "None of that shows in a kitchen brochure. A structural engineer decides it from a drawing, and it should happen **before** anyone chooses a kitchen range — the steel's position decides where units can go, where the ceiling can drop for services, and how wide the opening to the old room can be.",
      },
      {
        type: "quote",
        text: "People ask for the price of the kitchen before they have agreed where the wall is coming out. I understand why — it is the fun part — but the steel goes where the structure needs it, not where the island looks best in a magazine, and if you pick the layout after the steel is calculated you are designing around a beam instead of a room.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Agree the opening, beam position and rooflight with a structural engineer before the kitchen designer finalises anything. Move the beam after the kitchen is designed and you typically face a revised calculation, a second building control submission, **2–3 weeks lost**, and a further **£500–£1,500** in redesign and re-quoting. Getting the order right costs nothing extra — it is the same conversation, earlier.",
      },
      { type: "h2", text: "Side-return, rear extension or wrap-around: which suits your house" },
      {
        type: "p",
        text: "Cranleigh's housing stock is mostly 1930s semis and detached houses with generous plots, plus older cottages nearer the centre — see [extending a 1930s semi in Cranleigh](/blog/extending-1930s-semi-cranleigh) for what those houses hide structurally. That mix decides which layout actually fits.",
      },
      {
        type: "table",
        head: ["Layout", "Suits", "What it does to the job"],
        rows: [
          ["Rear extension", "Detached and semi-detached houses with garden depth to spare", "The simplest structurally — one new wall, one roof, one steel opening"],
          ["Side-return", "Terraces and semis with an unused side passage", "Cheap floor area, but the new roof usually ties into the existing one — a second structural junction"],
          ["Wrap-around", "Larger plots where both are available", "Widest open-plan kitchen-diner, but two structural openings, not one"],
        ],
        caption: "The right layout is decided by the plot and the existing structure, not by which one looks biggest on paper.",
      },
      {
        type: "p",
        text: "A wrap-around gives the most floor area for the money, but it is also the layout most likely to need agreement with a neighbour where it runs along a shared boundary — see [the party wall notice that sets your start date](/blog/party-wall-notice-timing) if that applies to you.",
      },
      { type: "h2", text: "Planning permission or permitted development" },
      {
        type: "p",
        text: "Many single-storey kitchen extensions here can be built under **permitted development**, without a full application, within set limits: broadly up to **3m beyond the rear wall for an attached house** and **4m for a detached house**, with a height limit of around 4m overall. These are the Class A limits in the General Permitted Development Order — the detail is on the [Planning Portal](https://www.planningportal.co.uk).",
      },
      {
        type: "p",
        text: "A **larger home extension neighbour consultation scheme** lets you go further — up to 6m attached or 8m detached — via a lighter prior approval process. The fee is **£249**, rising to **£310 from 8 December 2026**. It does **not apply on Article 2(3) land, which includes conservation areas**. Inside the **Cranleigh Conservation Area** you are capped at the standard 3m/4m limits, and a side extension needs full planning permission regardless of size.",
      },
      {
        type: "p",
        text: "Where full planning is needed, Waverley assesses householder applications against its **Residential Extensions SPD (2010)** and, since 15 July 2024, the **Cranleigh Neighbourhood Plan** — see [what it changed for householders](/blog/cranleigh-neighbourhood-plan-householders). The current fee is **£548**, rising to roughly £575 from 8 December 2026.",
      },
      { type: "h2", text: "Drainage, gas and where the steel really goes" },
      {
        type: "p",
        text: "Two things most often surprise people once a kitchen extension is under way:",
      },
      {
        type: "ul",
        items: [
          "**Moving the sink or dishwasher** usually means new drainage falling to an existing manhole, sometimes under the new floor slab — plan it before the slab is poured, not after.",
          "**Relocating a gas meter** to feed a new hob position needs the gas transporter or a Gas Safe engineer, and can take longer to schedule than the build itself.",
          "**Cooker hood extraction** has to discharge outside — usually through the roof or an external wall, decided by where the hob sits, which is decided by the layout.",
          "**A rooflight or lantern over an island** is the biggest single factor in the size of the roof steel, because it interrupts the roof structure rather than sitting within it.",
        ],
      },
      { type: "h2", text: "How long a kitchen extension actually takes" },
      {
        type: "p",
        text: "The build itself is rarely the slow part. Design and approvals are.",
      },
      {
        type: "table",
        head: ["Stage", "Typical time", "Notes"],
        rows: [
          ["Design, structural calculations, quotation", "3 – 5 weeks", "Do this before ordering a kitchen"],
          ["Prior approval (larger PD scheme)", "Up to 6 weeks", "Neighbour consultation plus the council's decision"],
          ["Full planning application", "8 weeks statutory target, often longer", "Plus 2–3 weeks validation before the clock starts"],
          ["Build: single-storey shell", "10 – 14 weeks", "Weather and ground conditions can move this"],
          ["Kitchen fit-out once watertight", "2 – 3 weeks", "Can overlap the final weeks of the build"],
        ],
        caption: "A realistic total is 5–7 months for a permitted development scheme, longer where full planning is needed.",
      },
      { type: "h2", text: "Getting the order right" },
      {
        type: "ol",
        items: [
          "**Establish the layout and structural opening first** — with a structural engineer, not a kitchen designer.",
          "**Check permitted development against the conservation area boundary** before assuming the larger scheme is available.",
          "**Plan drainage and gas runs on the drawing**, before the slab or floor is down.",
          "**Get quotes itemised by trade** — shell, services and fit-out as three visible numbers, not one.",
          "**Choose the kitchen range last**, once the opening, rooflight and services are fixed — units are the part of this job with the least structural consequence.",
        ],
      },
      {
        type: "p",
        text: "Get the layout and the structure agreed first and the kitchen you actually want almost always fits inside it — argue about the tap last, not first. If you are working out whether your plot suits a rear extension, a side-return or something wider, that is the conversation to have with [builders in Cranleigh](/areas/cranleigh) who will still be doing your gas safety checks in ten years' time.",
      },
    ],
    faqs: [
      {
        question: "How much does a kitchen extension cost in Cranleigh?",
        answer:
          "Including the fit-out, typically £3,500–£4,500 per m², against £2,700–£3,100 per m² for a plain single-storey shell. The difference is drainage, gas or induction supply, extract ventilation and cabinetry.",
      },
      {
        question: "Do I need planning permission for a kitchen extension in Cranleigh?",
        answer:
          "Often not, within permitted development limits — broadly 3m beyond the rear wall (attached) or 4m (detached). A larger extension can use the neighbour consultation scheme (up to 6m/8m) for £249, rising to £310 from 8 December 2026 — but that scheme does not apply inside the Cranleigh Conservation Area, where full planning permission is needed instead.",
      },
      {
        question: "Why does the layout cost more than the units?",
        answer:
          "Because it decides the structural opening — the steel beam's size, what it sits on, and where services can run. That calculation typically costs £1,500–£3,000 and should be agreed before the kitchen is designed, not after.",
      },
      {
        question: "How long does a kitchen extension take from design to finished?",
        answer:
          "Realistically 5–7 months for a permitted development scheme: 3–5 weeks design, up to 6 weeks prior approval where needed, 10–14 weeks to build the shell, with fit-out overlapping the final weeks. Full planning adds several more months.",
      },
      {
        question: "Can I use permitted development for a bigger kitchen extension in Cranleigh?",
        answer:
          "Only outside the conservation area. The larger neighbour consultation scheme allows up to 6m (attached) or 8m (detached), but it does not apply on Article 2(3) land, which includes conservation areas. Inside the Cranleigh Conservation Area you are capped at the standard 3m/4m limits.",
      },
    ],
    art: BLOG_ART["kitchen-extensions-cranleigh-layout-budget"],
  },
  {
    slug: "trickle-vents-approved-document-f",
    title: "Trickle vents, condensation and Approved Document F",
    category: "Building control",
    date: "2026-08-28",
    updated: "2026-09-04",
    seoTitle: "Trickle Vents Explained | Approved Document F Requirements",
    metaDescription:
      "Most replacement windows in England need trickle vents under Approved Document F, in force since 15 June 2022, even where the old frame never had one.",
    excerpt:
      "New windows have to breathe, even when they are shut. Since June 2022 most replacement windows in England need trickle vents fitted — and the homeowners who argue hardest against them are usually the ones who ring back about black mould eighteen months later.",
    imageAlt:
      "Illustration comparing two windows in a wall: the left window sealed with no vent and condensation droplets running down the cold glass, the right window fitted with an amber trickle vent along its top edge letting a fresh air arrow trickle in with no condensation on the glass",
    related: [
      "ventilation-extractor-fans-approved-document-f",
      "part-l-extension-insulation",
      "building-control-completion-certificate",
      "cranleigh-conservation-area-consent",
      "damp-rising-penetrating-condensation",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Since **15 June 2022**, most replacement windows and doors in England must have background ventilation — usually trickle vents — even where the window being replaced never had any.",
          "The rule is in **Approved Document F, Volume 1 (2021 edition)**. It is a building regulation, not a manufacturer's upsell.",
          "Vents cost roughly **£15–£35 per window** as part of a replacement. Retrofitting them into frames already fitted costs several times that, and can void the frame guarantee.",
          "The real cost of skipping them is condensation: black mould, rotting reveals and, in the worst cases, a whole window set replaced twice.",
          "Listed buildings and some conservation-area windows are treated differently — but that is a case to be argued with building control, not an assumption to make on site.",
        ],
      },
      {
        type: "p",
        text: "Every winter we get the same phone call. Someone had their windows replaced two or three years ago, the house has been colder and damper ever since, and there is black mould creeping up the reveals in the back bedroom. They think the windows are faulty. They almost never are. The windows are doing exactly what they were sold to do — sealing the house — and nobody gave the moisture anywhere to go.",
      },
      {
        type: "p",
        text: "This post is about the small plastic strip along the top of a window frame that most people ask us to leave off, why the building regulations now say you generally cannot, and what it costs you if you win that argument.",
      },
      { type: "h2", text: "What the regulation actually says" },
      {
        type: "p",
        text: "Approved Document F Volume 1 (2021 edition) came into force on **15 June 2022**. It sets the standard for ventilation in dwellings, and the part that catches homeowners out is the section on work to existing homes. When you replace a window or an external door, the guidance is that the replacement should not make the building's ventilation worse than it was — and because a modern sealed unit is dramatically more airtight than the frame it replaces, in practice that means fitting controllable background ventilation. Usually a trickle vent.",
      },
      {
        type: "p",
        text: "The point people miss is the second half: this applies **even if the original window had no vent at all**. A 1970s timber casement leaked air around every joint. Its replacement does not. Matching the old window's official ventilation provision — zero — would leave the room far worse ventilated than it was, which is the thing the regulation is written to prevent.",
      },
      {
        type: "callout",
        title: "Who is responsible",
        text: "If a FENSA or CERTASS installer fits your windows, they self-certify the work against the building regulations, and the vents are their responsibility. If a builder or joiner fits them, the work needs a building control application. Either way the liability is with the installer, not with you — which is why an installer who offers to leave the vents off is offering to carry a risk on your behalf that they will not be carrying when you sell the house.",
      },
      { type: "h2", text: "Why condensation, not draughts, is the problem" },
      {
        type: "p",
        text: "A family of four puts somewhere in the region of ten to fifteen litres of water vapour into the air of a house every day: showers, cooking, washing, drying clothes indoors, and simply breathing. That moisture has to leave the building. In a leaky old house it left through the fabric, constantly, whether you wanted it to or not — which is also why those houses were expensive to heat.",
      },
      {
        type: "p",
        text: "Seal the house properly and the moisture stays. It moves around until it finds the coldest surface in the room and condenses on it. That surface is almost always the glass, then the frame, then the plaster at the reveal where the wall is thinnest and coldest. Give it a few months and you have mould. Give it a few years in a timber frame and you have rot in a window you paid five figures for.",
      },
      {
        type: "quote",
        text: "The customers who fight hardest about trickle vents are the ones who tell me the new windows have made the house damp. They have. That is exactly what happens when you seal a house and don't give the air anywhere to go. The vent is not the draught — the mould is what the missing vent looks like.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "p",
        text: "It is worth being clear about the physics, because the objection is always the same: \"I am paying for warm windows and you want to put a hole in them.\" A trickle vent is a controllable slot with a typical equivalent area of a few thousand square millimetres. Closed, it does nothing. Open, it moves a small, steady volume of air across the top of the room, above head height, where you will not feel it. The heat loss through it over a winter is measured in single-digit pounds. The heat loss through a wall you have had to strip back and re-plaster because it went mouldy is not.",
      },
      { type: "h2", text: "What it costs, and what skipping it costs" },
      {
        type: "table",
        head: ["What", "Typical cost", "Notes"],
        rows: [
          ["Trickle vent fitted during window manufacture", "£15 – £35 per window", "Routed into the frame before it is glazed. This is the cheap moment."],
          ["Vent retrofitted into an installed frame", "£70 – £150 per window", "Frame has to be drilled on site; may affect the window guarantee."],
          ["Through-wall background ventilator", "£150 – £300 per room", "The usual alternative where a heritage frame cannot be drilled."],
          ["Re-plastering one mould-damaged reveal", "£300 – £600", "Plus decoration, plus the mould treatment, plus doing it again if the cause is not fixed."],
        ],
        caption: "Guide prices for Surrey, 2026. Fitting during manufacture is between two and ten times cheaper than any of the ways of fixing it afterwards.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Specify vents at the quotation stage and they cost £15–£35 a window. Decide you want them after the frames are in and you are looking at £70–£150 a window, on-site drilling, and a conversation with the manufacturer about whether your guarantee survives. On a ten-window house that is a difference of around **£600–£1,000** for exactly the same end result.",
      },
      { type: "h2", text: "When you genuinely might not need them" },
      {
        type: "p",
        text: "There are real exceptions, and around Cranleigh — where a good proportion of the older housing stock sits inside the conservation area or on the borough's local list — they come up more often than the national average.",
      },
      {
        type: "ul",
        items: [
          "**Listed buildings.** Building regulations work has to be balanced against the special interest of the building. A vent slot routed through an original frame is often unacceptable, and building control and the conservation officer will usually agree an alternative.",
          "**Conservation-area windows** where the frame section is dictated by a planning condition. Same argument, weaker footing — the building is protected as part of a group, not individually.",
          "**Rooms already served by continuous mechanical extract** that meets the Approved Document F flow rates. If the ventilation strategy is doing the job by another route, the vent is not the only answer.",
          "**Whole-house mechanical ventilation with heat recovery (MVHR)**, where the design deliberately keeps the envelope sealed. This is the one case where fitting trickle vents actively makes the house perform worse.",
        ],
      },
      {
        type: "p",
        text: "What these have in common is that they are agreed in advance with building control or a conservation officer and written down. None of them is \"we decided it looked better without\". If you are working on a protected building near the High Street, the [Cranleigh Conservation Area consent rules](/blog/cranleigh-conservation-area-consent) are the other half of the conversation you need to have before anyone orders frames.",
      },
      { type: "h2", text: "How to get this right before you order" },
      {
        type: "ol",
        items: [
          "Ask every window quote you receive to **state the vents on the quotation**. If they are not itemised, they are not priced, and the conversation will happen later at your expense.",
          "Ask **who is certifying the work** — FENSA, CERTASS, or a building control application. Get the number of the scheme in writing.",
          "If the house is listed or in the conservation area, **raise it before you order**, not after. Frames are made to order and a re-make is weeks, not days.",
          "If you are having MVHR installed, or already have it, **say so** — this is the case where the default answer is wrong.",
          "On completion, **keep the certificate**. It is the document a buyer's solicitor asks for, and windows are one of the two or three things they always check.",
        ],
      },
      {
        type: "p",
        text: "We build trickle vents into every window replacement we specify, and we itemise them, because the alternative is a conversation on a scaffold about who is paying to drill a frame that is already fitted. If you want a second opinion on a window quote — or on any quote — that is a conversation we are happy to have; it is part of what [builders in Cranleigh](/areas/cranleigh) should be doing for people in their own town.",
      },
    ],
    faqs: [
      {
        question: "Do I legally have to have trickle vents in replacement windows?",
        answer:
          "In England, Approved Document F Volume 1 (2021 edition), in force since 15 June 2022, means replacement windows generally must not reduce the ventilation of the room. Because modern sealed units are far more airtight than the windows they replace, that normally means fitting background ventilation such as trickle vents — even where the original window had none. Listed buildings and some other cases are treated differently, but that has to be agreed with building control rather than assumed.",
      },
      {
        question: "Will trickle vents make my house cold or draughty?",
        answer:
          "They are controllable and sit above head height, so in normal use you do not feel them. The heat lost through an open trickle vent over a winter is a few pounds. The heat lost through a wall that has had to be stripped and re-plastered after mould damage, and the cost of doing it, is considerably more.",
      },
      {
        question: "Can trickle vents be added after the windows are fitted?",
        answer:
          "Yes, but it costs roughly £70–£150 per window rather than £15–£35, because the frame has to be routed on site rather than in the factory, and it can affect the window guarantee. It is much cheaper to specify them on the original quotation.",
      },
      {
        question: "What about a listed building in Cranleigh?",
        answer:
          "Listed buildings are the clearest exception. Cutting a vent into an original frame is often unacceptable and building control will normally accept an alternative background ventilation strategy. Agree it with the conservation officer and building control before any frames are ordered — not after.",
      },
      {
        question: "Does a window fitter certify this work or do I need building control?",
        answer:
          "A FENSA or CERTASS registered installer self-certifies the work and issues a certificate. A builder or joiner who is not on a competent person scheme needs a building control application instead. Either way, keep the paperwork — it is what a buyer's solicitor will ask for.",
      },
    ],
    art: BLOG_ART["trickle-vents-approved-document-f"],
  },
  {
    slug: "cranleigh-settlement-boundary",
    title: "Cranleigh's settlement boundary: why which side you are on decides everything",
    category: "Planning & surveys",
    date: "2026-08-26",
    updated: "2026-09-04",
    seoTitle: "Cranleigh Settlement Boundary | What It Means For Your Build",
    metaDescription:
      "Inside Cranleigh's settlement boundary you are in a built-up area. A field's width outside it you are in the countryside, and the planning test changes completely.",
    excerpt:
      "Two houses a hundred yards apart in Cranleigh can get completely different answers from Waverley — not because one design is better, but because one is inside the settlement boundary and one is not. Here is how to find out which you are, before you pay an architect.",
    imageAlt:
      "Illustration of a village edge: a dashed amber boundary line runs between a cluster of houses on the left, labelled inside the settlement boundary, and open green fields with a single farmhouse on the right, labelled countryside",
    related: [
      "cranleigh-neighbourhood-plan-householders",
      "trees-and-foundation-depth-cranleigh",
      "extension-value-cranleigh",
      "barn-conversions-cranleigh-planning-route",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Waverley draws a **settlement boundary** around Cranleigh's built-up area. Inside it, development is expected in principle. Outside it, you are in the countryside and the burden of proof reverses.",
          "There are **two settlement boundaries in Cranleigh parish**, not one — the main village and a second, separate one.",
          "Cranleigh's built-up area is **not Green Belt**. Rowly, in the same parish, is washed over by it. Two different constraints, two different tests, often confused.",
          "Being outside a boundary is what makes a site \"rural\" for planning purposes, **whether or not it is Green Belt**.",
          "Check the boundary before you commission drawings. It is free, it takes ten minutes, and it is the single biggest determinant of whether a scheme is worth designing.",
        ],
      },
      {
        type: "p",
        text: "We have watched two clients in the same year commission almost identical schemes — a modest annexe in a large garden — and get opposite answers from Waverley Borough Council. One was approved without much argument. The other was refused and stayed refused. The designs were not the difference. A dashed line on a policies map was.",
      },
      {
        type: "p",
        text: "That line is the settlement boundary, and if you are planning anything more ambitious than a rear extension in Cranleigh, it is the first thing to look up — before the architect, before the tree survey, before you tell anyone in the family about the plan.",
      },
      { type: "h2", text: "What a settlement boundary is" },
      {
        type: "p",
        text: "A settlement boundary is a line on the local plan's policies map that separates the built-up part of a village or town from the countryside around it. Its job is to concentrate development inside the existing settlement and to keep the fields between settlements as fields. Waverley's approach, and its reasoning for where the lines sit, is set out in the council's **Settlement Boundaries Topic Paper (November 2020)**, published as part of the Local Plan Part 2 evidence base.",
      },
      {
        type: "p",
        text: "The practical effect is that the two sides of the line get different questions asked of them:",
      },
      {
        type: "table",
        head: ["", "Inside the boundary", "Outside the boundary"],
        rows: [
          ["The starting position", "Development is acceptable in principle; the argument is about design, scale, amenity and access.", "Development is restricted in principle; you have to demonstrate the proposal is one of the limited types the countryside policies allow."],
          ["What you are arguing about", "Whether the scheme is right.", "Whether the scheme should exist at all."],
          ["Typical outcome for a new dwelling", "Possible, subject to the usual tests.", "Very difficult without a specific justification such as rural worker need, or reuse of an existing building."],
          ["Householder extensions", "Normal householder policies apply.", "Normal householder policies still apply to the existing house, but scale is scrutinised harder and outbuildings are treated more sceptically."],
        ],
        caption: "The line does not change what you want to build. It changes which question the planning officer is asking.",
      },
      { type: "h2", text: "Cranleigh has two boundaries, and it is not Green Belt" },
      {
        type: "p",
        text: "Two things about Cranleigh specifically trip people up, and both of them come straight out of the Topic Paper.",
      },
      {
        type: "p",
        text: "First, **the parish contains two separate settlement boundaries**, not one. The main one wraps the village. There is a second, distinct boundary elsewhere in the parish. People who check \"is Cranleigh's boundary near me\" by looking only at the village edge sometimes get the wrong answer.",
      },
      {
        type: "p",
        text: "Second — and this is the one that causes the most confused phone calls — **Cranleigh's built-up area is not in the Green Belt**. The countryside immediately beyond the boundary is designated as countryside, not Green Belt. But Rowly, in the same parish, *is* washed over by the Green Belt. So within one parish you have built-up area, countryside beyond the boundary, and Green Belt, and all three are governed differently.",
      },
      {
        type: "callout",
        title: "The distinction that matters",
        text: "Being outside a settlement boundary makes your site **rural** for planning purposes regardless of whether it is Green Belt. People hear \"not Green Belt\" and assume the countryside restrictions do not apply. They do. Green Belt adds a further, harder layer on top — it does not replace the boundary test, and the absence of Green Belt does not remove it.",
      },
      {
        type: "quote",
        text: "I have sat at kitchen tables with drawings that were never going to get permission, and the owner had already paid for them. Nobody had spent ten minutes on the policies map first. It is the cheapest ten minutes in the whole project.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "How to check which side you are on, for free" },
      {
        type: "ol",
        items: [
          "Go to **Waverley Borough Council's interactive policies map** and search your address. The settlement boundaries are a mapped layer.",
          "Turn on the **Green Belt** layer as well, and the **conservation area** layer. These are three different constraints and a site can carry none, one or all three.",
          "Note whether your **whole plot** is inside. Long gardens in Cranleigh regularly straddle the line — the house is in, the bottom of the garden is out. That matters enormously for anything you want to build at the end of it.",
          "Check the **Cranleigh Neighbourhood Plan**, made 15 July 2024, which sits alongside the borough policies and adds its own requirements. We cover what it changed for householders in [our post on the Neighbourhood Plan](/blog/cranleigh-neighbourhood-plan-householders).",
          "If the answer is \"outside\", or \"partly\", **book a pre-application enquiry with Waverley before you commission a design**. It is a few hundred pounds and an officer's written view, and it is the difference between a designed scheme and an expensive drawing.",
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A full set of planning drawings and a householder application for a substantial scheme runs into the low thousands once you add the architect, the fee (**£548 for a householder application since 1 April 2026**, rising to about £575 from 8 December 2026) and any supporting surveys. Ten minutes on the policies map, and a pre-app if there is any doubt, is what stops you spending it on something the policy was never going to allow.",
      },
      { type: "h2", text: "What you can still do outside the boundary" },
      {
        type: "p",
        text: "Being outside the line is not the end of the conversation. It changes it. The routes that still work, in rough order of how often we see them succeed around Cranleigh:",
      },
      {
        type: "ul",
        items: [
          "**Householder extensions to an existing house.** The house is already there; you are not creating development in the countryside, you are altering it. Scale and design are scrutinised harder, but this is normal work.",
          "**Permitted development**, where it applies. It is not switched off outside settlement boundaries, though it is restricted in conservation areas, on listed buildings and where an Article 4 direction is in force.",
          "**Reuse of an existing building.** Converting a redundant barn or outbuilding is a recognised route where the building is substantial, permanent and capable of conversion without effectively rebuilding it.",
          "**Replacement dwellings**, subject to policy limits on how much bigger the replacement can be.",
          "**Rural worker dwellings**, where there is a genuine, evidenced functional need. This is a high bar and needs specialist advice, not optimism.",
        ],
      },
      {
        type: "p",
        text: "What almost never works is a new open-market house in a field because the field is big and the owner would like one there. That is precisely what the boundary exists to prevent, and Waverley defends it.",
      },
      { type: "h2", text: "Where this leaves you" },
      {
        type: "p",
        text: "The settlement boundary is not a technicality that a good architect can design around. It sets the question. Find out which side of it you are on before you spend money — and if your plot straddles it, find out exactly where the line runs across your garden, because that is where your options change.",
      },
      {
        type: "p",
        text: "We work on both sides of that line every week and we are happy to look at a site and tell you honestly whether a scheme is worth designing. That is the sort of thing local knowledge is actually for, and it is why people use [builders in Cranleigh](/areas/cranleigh) rather than a firm coming down from the M25 corridor who has never opened Waverley's policies map.",
      },
    ],
    faqs: [
      {
        question: "How do I find out if my house is inside Cranleigh's settlement boundary?",
        answer:
          "Search your address on Waverley Borough Council's interactive policies map and turn on the settlement boundaries layer. Check the whole plot, not just the house — long Cranleigh gardens often straddle the line, with the house inside and the bottom of the garden outside.",
      },
      {
        question: "Is Cranleigh in the Green Belt?",
        answer:
          "Cranleigh's built-up area is not in the Green Belt. The land immediately beyond the settlement boundary is designated countryside rather than Green Belt. Rowly, in the same parish, is washed over by the Green Belt. All three designations behave differently, so check which applies to your site rather than assuming.",
      },
      {
        question: "Can I build a new house outside the settlement boundary?",
        answer:
          "Rarely, and not as a straightforward open-market proposal. The routes that do work are replacement dwellings within policy limits, conversion of an existing substantial building, or a rural worker dwelling with genuinely evidenced functional need. Each needs specialist advice before any design work.",
      },
      {
        question: "Does being outside the boundary stop me extending my house?",
        answer:
          "No. Householder extensions to an existing dwelling are normal work outside the boundary — the house already exists. Expect scale and design to be looked at more critically, and expect outbuildings and annexes to be questioned more closely than they would be inside the village.",
      },
      {
        question: "What is a pre-application enquiry and is it worth it?",
        answer:
          "It is a paid enquiry to Waverley that gets you an officer's written view on a proposal before you submit. It costs a few hundred pounds. On anything where the settlement boundary, Green Belt or the conservation area is in play, it is consistently the best value money in the project.",
      },
    ],
    art: BLOG_ART["cranleigh-settlement-boundary"],
  },
  {
    slug: "cranleigh-conservation-area-consent",
    title: "Building inside the Cranleigh Conservation Area: what needs consent",
    category: "Heritage",
    date: "2026-08-24",
    updated: "2026-09-04",
    seoTitle: "Cranleigh Conservation Area | What Needs Planning Consent",
    metaDescription:
      "Inside the Cranleigh Conservation Area, permitted development shrinks and demolition over 115 cubic metres needs permission. What you can and cannot do without consent.",
    excerpt:
      "The Cranleigh Conservation Area covers a large part of the village centre, and inside it several things you would normally just get on with need permission first. Taking down an old garage is the one that catches people.",
    imageAlt:
      "Illustration of a conservation-area street frontage: a row of period shopfronts and cottages with an amber dashed boundary running around them, a demolition volume marked 115 cubic metres flagged for consent, and a rear extension behind the roofline marked as unaffected",
    related: [
      "cranleigh-buildings-of-local-merit",
      "trickle-vents-approved-document-f",
      "cranleigh-neighbourhood-plan-householders",
      "garden-rooms-cranleigh-permitted-development",
      "solar-panels-cranleigh-planning-permission",
      "re-roofing-cranleigh-cottage-conservation-area",
      "replacing-windows-cranleigh-conservation-area",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cranleigh's conservation area was designated **October 1973** and extended in **July 1985** and again in **July 2016**. It is one of **43** in Waverley borough.",
          "Inside it, demolishing an unlisted building of more than **115 cubic metres** needs planning permission. That is a large garage, not a mansion.",
          "Permitted development rights are **cut back**, not removed: cladding, side extensions, roof alterations and some outbuildings that would be permitted elsewhere are not permitted here.",
          "Trees in a conservation area are protected. **Six weeks' written notice** to Waverley is required before work on most of them.",
          "None of this stops good work happening. It changes the order you do things in, and it punishes people who start first and ask later.",
        ],
      },
      {
        type: "p",
        text: "There is a particular phone call we get two or three times a year. Someone has bought a house near the High Street, the tumbledown garage at the side is coming down to make room for the extension, the digger is booked, and somebody at the pub has just mentioned the conservation area. Usually there is still time. Occasionally there is not, and unauthorised demolition in a conservation area is a criminal offence, not a paperwork problem.",
      },
      {
        type: "p",
        text: "Cranleigh's conservation area is not a small designation around the church. It covers a substantial part of the village centre, and it has grown twice since it was first drawn.",
      },
      { type: "h2", text: "What and where it is" },
      {
        type: "p",
        text: "The Cranleigh Conservation Area was **designated in October 1973**, **extended in July 1985**, and **extended again in July 2016**. Waverley Borough Council has **43** conservation areas in total, and it published a character appraisal for Cranleigh's in 2016 alongside the most recent extension. That appraisal is the document that explains what the designation is actually protecting — the historic street pattern, the grain of the frontages, particular groups of buildings and the trees and spaces between them.",
      },
      {
        type: "p",
        text: "It is worth reading it if you own a property inside the boundary. A conservation area is not a blanket ban on change; it is a statutory duty on the council to pay special attention to preserving or enhancing the character and appearance of the area. Knowing what the appraisal says the character *is* tells you which arguments will work.",
      },
      {
        type: "callout",
        title: "Check the boundary, not the postcode",
        text: "The boundary follows historic plot lines, not roads. Two neighbouring houses on the same street can be one in and one out. Search your address on Waverley's interactive policies map with the conservation area layer turned on — and check where the line crosses your garden, not just where your front door is.",
      },
      { type: "h2", text: "Demolition: the 115 cubic metre rule" },
      {
        type: "p",
        text: "This is the one that catches people. Inside a conservation area, **demolishing an unlisted building with a volume of more than 115 cubic metres requires planning permission**. So does demolishing a gate, wall, fence or other means of enclosure over one metre high where it adjoins a highway, waterway or open space, or over two metres high anywhere else.",
      },
      {
        type: "p",
        text: "115 cubic metres sounds like a lot until you measure something. A double garage roughly six metres by six metres with an average height of three and a half metres is about 126 cubic metres. It is over. A generous garden outbuilding can be over. The rule is about volume, not about whether anyone would call the building important.",
      },
      {
        type: "table",
        head: ["Structure", "Rough volume", "Consent needed to demolish?"],
        rows: [
          ["Single garage, 3m × 6m × 2.6m average", "≈ 47 m³", "No — under the threshold"],
          ["Double garage, 6m × 6m × 3.5m average", "≈ 126 m³", "**Yes** — over 115 m³"],
          ["Large garden workshop, 4m × 8m × 3m", "≈ 96 m³", "No — but check the measurement carefully"],
          ["Front boundary wall, 1.4m high, adjoining the road", "n/a", "**Yes** — over 1m and adjoins a highway"],
          ["Rear garden fence, 1.8m high, between two gardens", "n/a", "No — under 2m and not adjoining a highway"],
        ],
        caption: "Volumes are external and include the roof space. Measure before you assume — the difference between 110 m³ and 120 m³ is the difference between getting on with it and committing an offence.",
      },
      {
        type: "quote",
        text: "Nobody sets out to break the law by knocking a garage down. They just measure it by eye and it looks small. Get a tape on it. Ten minutes with a tape measure has saved more than one of my clients a very bad afternoon.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Permitted development is reduced, not removed" },
      {
        type: "p",
        text: "The other common misunderstanding is that a conservation area removes permitted development entirely. It does not. It removes specific rights. The ones that matter most on ordinary Cranleigh houses:",
      },
      {
        type: "ul",
        items: [
          "**Cladding.** Applying stone, artificial stone, pebble dash, render, timber, plastic or tiles to the outside of a house is **not** permitted development in a conservation area. It needs planning permission.",
          "**Side extensions.** Extensions beyond a side wall are not permitted development here — a rear extension may still be, a side one is not.",
          "**Two-storey rear extensions** are not permitted development in a conservation area.",
          "**Roof extensions and dormers.** Additions to the roof are not permitted development, which is the single biggest constraint on loft conversions inside the boundary. See [our post on which Cranleigh roofs work for a conversion](/blog/loft-conversions-cranleigh-roof-types).",
          "**Outbuildings to the side** of the house, and buildings with more than one storey, are outside permitted development here.",
          "**Satellite dishes and some flues** on front or side elevations facing a highway.",
        ],
      },
      {
        type: "p",
        text: "What generally *does* survive is a modest single-storey rear extension within the normal permitted development limits, plus a single-storey outbuilding to the rear within the usual height and area rules. That is a real amount of useful space, and plenty of good projects live entirely inside it.",
      },
      { type: "h2", text: "Trees: six weeks, in writing" },
      {
        type: "p",
        text: "Every tree in a conservation area above a modest size threshold is protected as if it had a Tree Preservation Order, whether or not one exists. Before pruning or felling, you must give the council **six weeks' written notice**, which gives Waverley the chance to make a TPO if it thinks the tree warrants one.",
      },
      {
        type: "p",
        text: "Six weeks is a long time in a build programme, and tree work is often on the critical path — you cannot get a piling rig into a back garden past a tree you are not allowed to touch yet. It is also worth remembering that the tree may be setting your foundation depth in the first place, which is a separate and more expensive problem: see [trees and foundation depth in Cranleigh](/blog/trees-and-foundation-depth-cranleigh).",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Serve the tree notice and submit any demolition application **at the same time as the main planning application**, not after it is approved. Run in parallel they cost you nothing in programme. Run in sequence they add six to twelve weeks to the start on site — which, on a project where you are paying for somewhere else to live, is real money.",
      },
      { type: "h2", text: "The order to do things in" },
      {
        type: "ol",
        items: [
          "**Confirm the boundary** on Waverley's policies map, and check whether the building is also listed or on the borough's local list — that is a separate and stricter regime, covered in [the second list your house might be on](/blog/cranleigh-buildings-of-local-merit).",
          "**Read the 2016 character appraisal** for the part of the area you are in. It tells you what the officer is protecting.",
          "**Measure anything you intend to demolish**, in cubic metres, externally.",
          "**Book a pre-application enquiry** if the scheme touches a frontage, a roof, or anything visible from the street.",
          "**Serve the six-week tree notice early**, in parallel with everything else.",
          "**Design with the appraisal in hand.** Schemes that reference the existing grain, materials and roof forms get through. Schemes that ignore them get refused and redesigned at your cost.",
        ],
      },
      {
        type: "p",
        text: "None of this makes a conservation area a bad place to own a house. It is why the middle of Cranleigh looks the way it does. It does mean the sequencing matters more than it would three miles up the road, which is a good reason to use [builders in Cranleigh](/areas/cranleigh) who deal with Waverley's conservation team as a matter of routine rather than as an unwelcome surprise.",
      },
    ],
    faqs: [
      {
        question: "Do I need permission to demolish a garage in the Cranleigh Conservation Area?",
        answer:
          "If the building's volume is more than 115 cubic metres, yes — demolition of an unlisted building above that threshold inside a conservation area needs planning permission. A typical double garage is around 126 cubic metres, so it is over. Measure it externally, including the roof space, before assuming.",
      },
      {
        question: "Can I still do a rear extension in the conservation area without planning permission?",
        answer:
          "A modest single-storey rear extension within the normal permitted development limits usually still qualifies. Side extensions, two-storey rear extensions, roof alterations and cladding do not — those rights are removed inside a conservation area and need a planning application.",
      },
      {
        question: "When was the Cranleigh Conservation Area designated?",
        answer:
          "It was designated in October 1973 and extended twice, in July 1985 and July 2016. Waverley Borough Council published a character appraisal alongside the 2016 extension. It is one of 43 conservation areas in the borough.",
      },
      {
        question: "Do I need permission to cut down a tree in a conservation area?",
        answer:
          "You must give Waverley six weeks' written notice before pruning or felling most trees in a conservation area, whether or not the tree has a Tree Preservation Order. During those six weeks the council can make a TPO. Serve the notice early — six weeks on the critical path is expensive.",
      },
      {
        question: "Can I render or clad my house in a conservation area?",
        answer:
          "Not as permitted development. Applying render, cladding, stone, tiles or pebble dash to the exterior of a house in a conservation area needs planning permission, and whether it is granted depends on whether it preserves or enhances the character of the area as described in the appraisal.",
      },
    ],
    art: BLOG_ART["cranleigh-conservation-area-consent"],
  },
  {
    slug: "part-l-extension-insulation",
    title: "Part L and why your extension needs more insulation than the house",
    category: "Insulation & energy",
    date: "2026-08-21",
    updated: "2026-09-04",
    seoTitle: "Part L Extension U-Values 2026 | Insulation Rules Explained",
    metaDescription:
      "New extensions must hit far tighter U-values than the house they join: 0.18 for walls and floors, 0.15 for roofs. What that does to your wall thickness and your budget.",
    excerpt:
      "Your new extension has to be dramatically better insulated than the house it is bolted onto. That means thicker walls, and thicker walls eat the floor area you are paying for. Better to know that at design stage than at first fix.",
    imageAlt:
      "Illustration of a house in section with the original solid wall on the left shown thin and poorly insulated, and the new extension on the right shown with a thicker build-up, an amber insulation layer and U-value labels for wall, roof and floor",
    related: [
      "flat-roof-extensions-cranleigh",
      "trickle-vents-approved-document-f",
      "building-control-completion-certificate",
      "extending-1930s-semi-cranleigh",
      "underfloor-heating-screed-depth-response-time",
      "sap-calculations-when-you-need-one",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "New parts of an extension must meet **Table 4.2 of Approved Document L, Volume 1 (2021 edition)**: walls **0.18**, floors **0.18**, roofs **0.15**, windows and doors **1.4**, rooflights **2.2** W/m²K.",
          "You do **not** have to bring the existing house up to the same standard. Only the new work is tested.",
          "Hitting 0.18 in a cavity wall typically means a **300–330mm build-up** rather than the 260mm of a 1970s house. That is floor area you lose from inside.",
          "Glazing in the extension is normally capped at **25% of the new floor area**, plus the area of any openings you are closing up.",
          "There is a compliance route that trades one element against another. Used properly it is what lets you have the wall of glass you wanted.",
        ],
      },
      {
        type: "p",
        text: "Almost every extension client has the same moment of confusion at some point in the design. They are being asked to pay for an extension built to a far higher standard than the house it is joining, and it feels absurd. The 1930s semi has nine-inch solid brick walls with nothing in them at all. The new bit has to hit 0.18. Why?",
      },
      {
        type: "p",
        text: "The answer is not satisfying but it is simple: the regulations apply to the work being done. New building work is held to today's standard. Nobody is going to make you insulate the existing house, and nobody is going to let you build the new bit to 1930s standards either.",
      },
      { type: "h2", text: "The numbers you are actually being held to" },
      {
        type: "p",
        text: "Approved Document L Volume 1 (2021 edition) sets the standards for new thermal elements in existing dwellings. These are the figures your building control officer is checking against:",
      },
      {
        type: "table",
        head: ["Element", "Maximum U-value (W/m²K)", "What that means in practice"],
        rows: [
          ["Wall", "0.18", "Roughly 100–150mm of insulation in the cavity or a full-fill cavity plus insulated plasterboard, depending on product"],
          ["Floor", "0.18", "Typically 100–150mm of rigid insulation under the slab or screed"],
          ["Roof (pitched or flat)", "0.15", "The tightest of the lot — a cold flat roof at 0.15 is a deep build-up, which is why warm-roof construction is now the default"],
          ["Windows and doors", "1.4", "Standard modern double glazing hits this comfortably; poor units do not"],
          ["Rooflights", "2.2", "Measured in the vertical plane; a large lantern is a real heat loss and needs to be designed for"],
        ],
        caption: "Source: Approved Document L, Volume 1 (2021 edition), Table 4.2 — the standards for new thermal elements. Lower is better.",
      },
      {
        type: "p",
        text: "The roof figure is the one that surprises builders as well as homeowners. 0.15 W/m²K in a flat roof is not achievable with a token layer of insulation between joists, which is why almost every flat roof we build now is a warm-deck construction with the insulation above the structural deck. It costs more per square metre and it is worth every penny, because a cold flat roof at that standard is an interstitial condensation risk waiting to happen.",
      },
      { type: "h2", text: "The bit nobody warns you about: your walls get fatter" },
      {
        type: "p",
        text: "This is the practical consequence people are not told at design stage, and it is the one that costs them.",
      },
      {
        type: "p",
        text: "A typical 1970s cavity wall is around 260mm thick. A modern wall built to 0.18 is more commonly **300 to 330mm**, depending on the insulation product and whether you are using a full-fill or partial-fill cavity. On a 5m × 6m extension with three external walls, that extra 50–60mm of wall thickness costs you somewhere between half and three-quarters of a square metre of internal floor area.",
      },
      {
        type: "p",
        text: "At Surrey extension rates of **£2,700–£3,100 per m²** — the range we quote and the range on our [extension cost guide](/guides/house-extension-costs-surrey) — that is £1,500 to £2,300 of floor area you have paid for and cannot use. It also matters far more than the money if you are working to a fixed internal dimension: a room that has to take a 3m kitchen run, or a bedroom that has to take a double bed and a wardrobe, can fail on 60mm.",
      },
      {
        type: "quote",
        text: "The drawing says four metres internally and everyone assumes that is what you get. Then the wall build-up comes back at 330mm and it is 3.88. If you have already ordered a kitchen to fit four metres, that is a very expensive 120 millimetres.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Ask your designer for the **actual wall build-up in millimetres**, and the **internal** dimensions, before you order anything made to measure — kitchens, wardrobes, sliding doors, bookcases. It costs nothing to ask and it is the single most common source of \"but the drawing said\" arguments on site.",
      },
      { type: "h2", text: "The glazing cap, and how to get round it honestly" },
      {
        type: "p",
        text: "There is a second rule that catches the people who want the extension to be mostly glass. The standard route through Part L limits the total area of windows, doors and rooflights in the extension to **25% of the extension's floor area**, plus the area of any existing openings that are being closed up as part of the work.",
      },
      {
        type: "p",
        text: "On a 30m² extension that is 7.5m² of glazing, plus whatever the old back door and window added up to. A 4m bifold set alone is about 8m² before you have added a single rooflight, so on the standard route a big glazed rear elevation fails.",
      },
      {
        type: "p",
        text: "The way through is not to argue. It is to use the alternative compliance route, where the extension is assessed as a whole against a notional equivalent — you demonstrate that the design is no worse overall than a compliant one. Improve the walls, roof and floor beyond the minimum, specify better glass, and you buy back the glazing area.",
      },
      {
        type: "table",
        head: ["What you want", "Standard route", "Calculation route"],
        rows: [
          ["25% glazing or less", "Passes. Cheapest and simplest.", "Not needed."],
          ["A 4m bifold on a 30m² extension", "Fails.", "Passes if the fabric elsewhere is improved to compensate."],
          ["Bifolds plus two large rooflights", "Fails comfortably.", "Usually achievable, but expect to spend on triple glazing or better insulation to get there."],
          ["A near-fully glazed garden room", "Fails.", "May still fail. This is the point to involve an energy assessor early rather than late."],
        ],
        caption: "The calculation route costs a few hundred pounds in assessor's fees. It is far cheaper than redesigning a rear elevation after building control refuses it.",
      },
      { type: "h2", text: "What this costs, and where it pays back" },
      {
        type: "p",
        text: "Building to current Part L rather than to the standard of the existing house adds real money to the build — realistically a few thousand pounds on a typical single-storey extension once you have counted the insulation, the better glazing, the warm-roof build-up and the extra wall thickness.",
      },
      {
        type: "p",
        text: "It is also the part of the spend with the clearest return. A modern extension built to 0.18 and 0.15 costs a fraction of the existing house per square metre to heat. In practice the new room ends up being the warm room, and the family lives in it. That is not an argument we invented — it is what clients tell us a year later.",
      },
      {
        type: "callout",
        title: "Worth knowing",
        text: "If you are extending anyway, the marginal cost of upgrading the **adjoining** parts of the existing house at the same time — insulating the loft above, or the wall you have already opened up — is a fraction of doing it as a separate job later. The scaffold is up, the trades are there, and the disruption is already happening. This is the single best value energy work most houses ever get.",
      },
      { type: "h2", text: "Questions to ask before you sign anything" },
      {
        type: "ol",
        items: [
          "**What is the wall build-up, in millimetres?** And what are the resulting internal dimensions of each room?",
          "**Which compliance route are we using** — the elemental standards or a whole-extension calculation? If the latter, who is doing the calculation and is it in the price?",
          "**What is the total glazed area** as a percentage of the new floor area?",
          "**Is the flat roof a warm deck or a cold deck?** If cold, ask how 0.15 is being achieved and where the vapour control layer sits.",
          "**Is the insulation specified by product and thickness** in the quotation, or just as \"insulation to Building Regs\"? The second is where value engineering happens without you being told.",
        ],
      },
      {
        type: "p",
        text: "We price insulation by product and thickness, and we give internal dimensions off the build-up rather than off the drawing, because those are the two places extension budgets quietly leak. If you want a quote read over before you commit to it, that is something we do for people locally — it is part of the job of being [builders in Cranleigh](/areas/cranleigh) rather than a firm that appears for a fortnight and leaves.",
      },
    ],
    faqs: [
      {
        question: "Do I have to insulate my existing house when I build an extension?",
        answer:
          "No. Approved Document L applies to the new work. The existing walls, floors and roof are not required to be upgraded to the new standard. The exception is any existing element you are substantially altering as part of the work — and it is usually worth doing the adjoining parts anyway, because the marginal cost while the trades are already on site is small.",
      },
      {
        question: "What U-values does an extension have to achieve?",
        answer:
          "Under Table 4.2 of Approved Document L Volume 1 (2021 edition): walls 0.18, floors 0.18, roofs 0.15, windows and doors 1.4 and rooflights 2.2 W/m²K. Lower numbers mean better insulation, and these are maximums rather than targets.",
      },
      {
        question: "How much floor area do I lose to thicker walls?",
        answer:
          "A modern wall built to 0.18 is typically 300–330mm thick against about 260mm for a 1970s cavity wall. On a 5m by 6m extension with three external walls that is roughly half to three-quarters of a square metre of internal floor area — around £1,500 to £2,300 at Surrey extension rates. Always work from internal dimensions, not the drawing's external ones.",
      },
      {
        question: "Can I have bifold doors and rooflights and still pass Part L?",
        answer:
          "Usually yes, but not on the standard route, which caps glazing at 25% of the extension's floor area plus any openings closed up. Use the whole-extension calculation route instead and compensate with better insulation and glazing elsewhere. Involve an energy assessor at design stage — it costs a few hundred pounds and saves redesigning the rear elevation later.",
      },
      {
        question: "Is a warm roof or a cold roof better for a flat-roofed extension?",
        answer:
          "For a new extension, warm deck — insulation above the structural deck — is now the default. Achieving 0.15 W/m²K in a cold-deck flat roof requires a very deep build-up and carries a real interstitial condensation risk. Warm roofs cost more per square metre and are worth it.",
      },
    ],
    art: BLOG_ART["part-l-extension-insulation"],
  },
  {
    slug: "cranleigh-neighbourhood-plan-householders",
    title: "The Cranleigh Neighbourhood Plan: what it changed for householders",
    category: "Planning & surveys",
    date: "2026-08-19",
    updated: "2026-09-04",
    seoTitle: "Cranleigh Neighbourhood Plan | What It Means For Homeowners",
    metaDescription:
      "Cranleigh's Neighbourhood Plan was made on 15 July 2024 and is now part of the development plan. What that means when you apply to extend your house.",
    excerpt:
      "Since 15 July 2024 Cranleigh has had its own statutory planning policies, written locally and applied by Waverley. If you are extending here, there is now a second document your application is judged against — and most people have never read it.",
    imageAlt:
      "Illustration of a planning document with an amber seal marked made, sitting alongside a map of a village with green space and garden plots highlighted, and a smaller borough plan document behind it",
    related: [
      "cranleigh-settlement-boundary",
      "cranleigh-conservation-area-consent",
      "self-build-infill-plots-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "The Cranleigh Neighbourhood Plan was **made on 15 July 2024** and now forms part of the statutory development plan for the parish.",
          "That means Waverley must **determine applications in accordance with it**, alongside the Local Plan, unless material considerations say otherwise.",
          "It matters most to householders through its **design and character policies**, its protection of **residential gardens**, and its **parking** expectations.",
          "It is a local document written by local people. Officers use it. Almost no applicant quotes it.",
          "Quoting the plan's own words back in your design and access statement is free, takes an hour, and demonstrably helps.",
        ],
      },
      {
        type: "p",
        text: "There is an odd asymmetry in the planning system. Councils are legally required to determine applications in accordance with the development plan. The development plan for Cranleigh now includes a document written by Cranleigh people about what Cranleigh should look like. And in our experience almost no householder application from this village mentions it at all.",
      },
      {
        type: "p",
        text: "That is a free advantage sitting on the table. This post is about what the plan is, what it changed, and how to use it.",
      },
      { type: "h2", text: "What \"made\" means, and why the date matters" },
      {
        type: "p",
        text: "A neighbourhood plan goes through consultation, independent examination and a local referendum before a council formally \"makes\" it. Cranleigh's was **made on 15 July 2024**, by Waverley Borough Council under delegated authority. From that date it stopped being an aspiration and became policy.",
      },
      {
        type: "p",
        text: "The legal effect is set out in the Planning and Compulsory Purchase Act 2004: planning applications must be determined in accordance with the development plan unless material considerations indicate otherwise. The neighbourhood plan is part of that development plan. It carries the same statutory weight as Waverley's Local Plan policies — a point worth remembering if an officer or a neighbour tells you it is only advisory.",
      },
      {
        type: "callout",
        title: "Two documents, not one",
        text: "Your application in Cranleigh is now judged against **both** Waverley's Local Plan and the Cranleigh Neighbourhood Plan. Where they cover the same ground, the more recently adopted policy generally carries more weight. A design that complies with the borough policy but ignores the local one is only half-answered.",
      },
      { type: "h2", text: "The parts that affect an ordinary householder" },
      {
        type: "p",
        text: "Much of the plan is about site allocations — the specific pieces of land the village accepted for housing, which between them account for a modest number of dwellings. Those matter enormously if you own one of those sites and not at all if you are extending a semi on a side road. The parts that reach into ordinary householder applications are narrower and worth knowing.",
      },
      { type: "h3", text: "Design and local character" },
      {
        type: "p",
        text: "The plan's design policies (CRAN2 and CRAN3 in the examined plan) ask for high quality design that preserves and enhances the village feel and local character, and that maintains identified vistas and views. That is a lever in both directions. If your scheme sits comfortably in its street, say so and say why — materials, roof form, ridge height, the rhythm of the frontage. If it does not, expect an officer to have a policy to hang a refusal on that did not exist before July 2024.",
      },
      { type: "h3", text: "Gardens" },
      {
        type: "p",
        text: "Policy CRAN13 states that residential gardens are very important to the character of Cranleigh and to its biodiversity. This is the one householders underestimate. It gives officers a policy basis to push back on schemes that consume a disproportionate share of a plot, or that pave over most of a garden for parking. If your extension leaves a decent, usable, planted garden, that is a positive to state explicitly rather than leave implied.",
      },
      { type: "h3", text: "Parking" },
      {
        type: "p",
        text: "Policy CRAN16 requires developments to be supported by appropriate car and cycle parking. On a householder application this bites when you add bedrooms. Turning a three-bed into a five-bed with no change to the driveway invites a highways comment, and highways comments are one of the commonest reasons a straightforward-looking application drifts by six weeks.",
      },
      {
        type: "quote",
        text: "Adding a bedroom is a parking application as well as a building one. If you can show two cars still park off the road without blocking each other in, put it on the drawing. It answers the objection before anyone raises it.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "How to actually use it" },
      {
        type: "p",
        text: "The practical technique is unglamorous and it works. Read the plan — it is on Cranleigh Parish Council's website — find the two or three policies your scheme touches, and answer them by name in your design and access statement.",
      },
      {
        type: "ol",
        items: [
          "**Download the made plan** from Cranleigh Parish Council and skim it for the policies that apply to your type of application. For most householders that is the design, character, garden and parking policies.",
          "**Quote the policy number and its own wording** in your statement, then say in one or two sentences how the design responds to it.",
          "**Deal with the garden explicitly.** State how much usable garden remains after the extension, and what happens to planting and permeable surfacing.",
          "**Deal with parking explicitly** if you are adding bedrooms. Show the spaces on the block plan.",
          "**Say what the design takes from its neighbours** — ridge height, eaves line, brick, tile, window proportion. This is the character argument, and it is the one that gets schemes through.",
          "**Check the constraints layers too.** The neighbourhood plan sits on top of the [settlement boundary](/blog/cranleigh-settlement-boundary) and, in the village centre, the [conservation area](/blog/cranleigh-conservation-area-consent). They are separate tests.",
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "A householder application in England costs **£548 since 1 April 2026**, rising to roughly £575 from 8 December 2026, and a refusal costs you that fee plus the redesign plus, typically, three to five months. Answering the local policies by name in the first submission is an hour's work with a genuine effect on the odds. It is the cheapest risk reduction in the whole process.",
      },
      { type: "h2", text: "What it does not do" },
      {
        type: "p",
        text: "Two things worth saying plainly, because the plan gets blamed for both.",
      },
      {
        type: "ul",
        items: [
          "**It does not remove permitted development rights.** If your scheme is permitted development, the neighbourhood plan does not change that. Permitted development is national legislation; a neighbourhood plan is local policy for applications. (An Article 4 direction is the tool that removes permitted development, and that is a separate thing entirely.)",
          "**It does not stop development.** It shapes it, and it allocated sites for housing itself. A plan that refused everything would not have passed examination.",
        ],
      },
      {
        type: "p",
        text: "The plan is, on balance, good news for a householder who wants to build something that fits. It is bad news for a scheme that ignores its street. That is more or less what the village voted for.",
      },
      {
        type: "p",
        text: "We deal with Waverley's planning department constantly and we read the local policy because it changes what gets approved here. If you want a view on whether a scheme is likely to fly before you commission the drawings, ask — that is the kind of thing you should expect from [builders in Cranleigh](/areas/cranleigh) who work in this parish week in, week out.",
      },
    ],
    faqs: [
      {
        question: "When was the Cranleigh Neighbourhood Plan made?",
        answer:
          "It was made on 15 July 2024 by Waverley Borough Council under delegated authority, following examination and a local referendum. From that date it forms part of the statutory development plan for the parish and applications must be determined in accordance with it.",
      },
      {
        question: "Does the Neighbourhood Plan apply to my house extension?",
        answer:
          "Yes, if you need planning permission. Its design, character, garden and parking policies apply to householder applications alongside Waverley's Local Plan. It does not apply if your work is permitted development, because permitted development is national legislation rather than a local application.",
      },
      {
        question: "Does the Neighbourhood Plan take away permitted development rights?",
        answer:
          "No. Permitted development rights come from national legislation and are only removed by an Article 4 direction, by a planning condition, or by the property being in a conservation area or listed. A neighbourhood plan sets policy for applications that need permission.",
      },
      {
        question: "How much weight does a neighbourhood plan carry against the borough Local Plan?",
        answer:
          "Both are part of the development plan and carry statutory weight. Where they overlap, the more recently adopted policy generally carries more weight. In practice an application in Cranleigh needs to answer both, and most applications only answer the borough policies.",
      },
      {
        question: "Where can I read the Cranleigh Neighbourhood Plan?",
        answer:
          "The made version is published on Cranleigh Parish Council's website and referenced on Waverley Borough Council's neighbourhood planning pages. Read the policies that apply to your type of application and quote them by number in your design and access statement.",
      },
    ],
    art: BLOG_ART["cranleigh-neighbourhood-plan-householders"],
  },
  {
    slug: "cranleigh-buildings-of-local-merit",
    title: "Cranleigh heritage: the second list your house might be on",
    category: "Heritage",
    date: "2026-08-17",
    updated: "2026-09-04",
    seoTitle: "Buildings of Local Merit Cranleigh | The Second Heritage List",
    metaDescription:
      "Cranleigh parish has more than eighty listed buildings — and a second, local list that most owners have never heard of. What being on it does to your plans.",
    excerpt:
      "Everyone knows about listed buildings. Far fewer know about the local list, which carries no criminal sanction, requires no consent, and can still lose you a planning application if you ignore it.",
    imageAlt:
      "Illustration of two heritage certificates side by side: a formal national listing with a crown seal on the left, and a lighter local list document with an amber seal on the right, above a row of village cottages",
    related: [
      "listed-building-consent-curtilage-cranleigh",
      "cranleigh-conservation-area-consent",
      "cranleigh-neighbourhood-plan-householders",
      "trickle-vents-approved-document-f",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cranleigh parish contains **81 nationally listed buildings** — 80 Grade II and one Grade II*, the church of St Nicolas — per the Cranleigh Neighbourhood Plan.",
          "There is a **second list**: locally identified buildings of merit, which are **non-designated heritage assets** in planning terms.",
          "Being on the local list needs **no consent** to alter and creates **no offence** — but it is a material planning consideration and it changes how an application is judged.",
          "The national test is a **balanced judgement** having regard to the scale of harm and the significance of the asset. That is a real test, and applications fail it.",
          "Check both lists before you design. Historic England's National Heritage List is free and searchable; the local list sits with Waverley.",
        ],
      },
      {
        type: "p",
        text: "There are two ways a building in Cranleigh can be considered historically important, and only one of them comes with a letter through the door that people remember receiving.",
      },
      {
        type: "p",
        text: "The first is national listing, and everybody understands it. The second is a local list of buildings identified as making a positive contribution to the character of the area. Owners frequently do not know their house is on it. They find out when a planning officer mentions it in a report — which is a bad moment to find out, because by then the drawings are done.",
      },
      { type: "h2", text: "The national list" },
      {
        type: "p",
        text: "The Cranleigh Neighbourhood Plan records **81 nationally listed buildings** in the parish: 80 at Grade II, and one at Grade II* — the parish church of St Nicolas, spelt with one l, which catches out more people than you would expect, including the odd consultant. Grade II* is the top eight per cent or so of listed buildings nationally. The stock is predominantly 15th to 17th century timber-framed, refronted in brick or stone in the 18th and 19th.",
      },
      {
        type: "p",
        text: "Listing is a national designation made by the Secretary of State on advice from Historic England, and it is serious. The building is protected in its entirety, inside and out, including later additions and often including structures within its curtilage. Altering it in a way that affects its special interest without **listed building consent** is a criminal offence, and unlike most planning breaches there is no time limit after which it becomes lawful.",
      },
      {
        type: "callout",
        title: "Check it yourself, free",
        text: "Search your address on Historic England's **National Heritage List for England**. It gives you the grade, the list entry number and the official description of what is significant about the building. That description is the single most useful document you will read before designing anything, because it tells you what a conservation officer is protecting.",
      },
      { type: "h2", text: "The local list, and why it still matters" },
      {
        type: "p",
        text: "Alongside national listing, local authorities maintain lists of buildings that are locally important — often described as buildings of local merit — without meeting the national threshold. In planning terms these are **non-designated heritage assets**. In Cranleigh parish there are **174 of them**, according to the Cranleigh Neighbourhood Plan, against 81 nationally listed buildings. So a house here is more than twice as likely to be on the list nobody has heard of as on the one everybody has.",
      },
      {
        type: "p",
        text: "The distinction that matters is this:",
      },
      {
        type: "table",
        head: ["", "Listed building", "Locally listed / non-designated"],
        rows: [
          ["Who designates it", "The Secretary of State, on Historic England's advice", "The local authority, from local evidence"],
          ["Consent needed to alter", "**Yes** — listed building consent, separate from planning permission", "No separate consent"],
          ["Offence to alter without consent", "**Yes** — a criminal offence, with no time limit", "No"],
          ["Effect on a planning application", "Very strong protection; substantial harm is exceptionally hard to justify", "A material consideration; harm is weighed in a balanced judgement"],
          ["Permitted development", "Heavily restricted", "Unaffected by the listing itself"],
          ["Practical effect on your project", "Everything changes — programme, materials, cost", "Design and justification have to work harder; programme usually unaffected"],
        ],
        caption: "Two different regimes. People treat the second as if it were nothing, which is where applications come unstuck.",
      },
      {
        type: "p",
        text: "National policy is explicit about the weight given to a non-designated heritage asset: in weighing an application affecting one, a balanced judgement is required, having regard to the scale of any harm or loss and the significance of the asset. That is not a rubber stamp and it is not a veto. It is a genuine test, and a scheme that demolishes or obscures the very thing the building was listed locally for will fail it.",
      },
      {
        type: "quote",
        text: "The local list is not a problem, it is information. If someone has written down what is good about your house, that is a head start on designing something that will get approved. The people who come unstuck are the ones who never looked.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What actually changes on site" },
      {
        type: "p",
        text: "If your building is nationally listed, almost everything changes. Realistically:",
      },
      {
        type: "ul",
        items: [
          "**Consent runs in parallel with planning**, and listed building consent has its own application, its own drawings and its own justification. Allow for the full determination period, and allow for a conservation officer's comments coming back mid-way.",
          "**Materials are specified, not chosen.** Lime mortar rather than cement, traditional plaster, matched bricks, hand-dressed lead. These are slower to work with and need trades who know them.",
          "**Cost per square metre rises.** Our own heritage rate sits between **£3,400 and £4,200 per m²**, against £2,700–£3,100 for a standard extension — the difference is skill, materials and time, not margin. Those figures are on our [pricing page](/pricing).",
          "**Regulations get balanced against significance.** This is the case where the usual answer on things like [trickle vents](/blog/trickle-vents-approved-document-f) is genuinely negotiable — but negotiated in advance, with building control, not decided on site.",
          "**Recording matters.** Photograph and record what is there before you touch it. It protects you as much as the building.",
        ],
      },
      {
        type: "p",
        text: "If your building is only locally listed, the programme is usually normal and the cost is usually normal. What changes is the application: the design has to acknowledge what the building contributes, and the statement has to say so. A scheme that keeps the frontage, respects the roof line and puts the new work behind will almost always be fine. A scheme that removes the feature the building is known for will not.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Find out which list you are on **before** you commission drawings. A listed building consent application designed from the list description is a different, cheaper animal from one designed in ignorance and then redrawn after the conservation officer's comments. We have seen the redraw cost more than the original design fee, and add four months.",
      },
      { type: "h2", text: "The five-minute check" },
      {
        type: "ol",
        items: [
          "**Search the National Heritage List for England** for your address. Note the grade and read the list description in full.",
          "**Check Waverley's local list** and its conservation area layer on the interactive policies map. A building can be on the local list, in the [conservation area](/blog/cranleigh-conservation-area-consent), or both.",
          "**Check the curtilage.** Outbuildings, walls and structures within the curtilage of a listed building, pre-dating July 1948, can be protected as part of the listing even though nobody ever listed them separately. This is the single most common unpleasant surprise.",
          "**Check your neighbours.** Work that affects the setting of a nearby listed building is a material consideration even if your own house is entirely unprotected.",
          "**Book a pre-application enquiry** if any of the above returns a hit. On heritage work it is the best money in the project.",
        ],
      },
      {
        type: "p",
        text: "Heritage work is a large part of what we do, and it is the part where local knowledge earns its keep — knowing which conservation officer will want what, and which specialist trades are available in this part of Surrey. If you have a period house here and you are not sure what you are dealing with, that is exactly the conversation to have with [builders in Cranleigh](/areas/cranleigh) before anything is drawn.",
      },
    ],
    faqs: [
      {
        question: "How do I find out if my house is listed?",
        answer:
          "Search your address on Historic England's National Heritage List for England. It is free and it gives you the grade, the list entry number and the official description of what is significant. Also check whether outbuildings or walls in the curtilage that pre-date July 1948 are covered by the same listing.",
      },
      {
        question: "What is a building of local merit, and do I need consent to alter one?",
        answer:
          "It is a building the council has identified as locally important without meeting the national listing threshold — a non-designated heritage asset in planning terms. You do not need any separate consent to alter it, and altering it is not an offence. But it is a material planning consideration, and an application affecting it is judged on a balanced view of the harm caused against the building's significance.",
      },
      {
        question: "How many listed buildings are there in Cranleigh?",
        answer:
          "81, according to the Cranleigh Neighbourhood Plan — 80 at Grade II and one at Grade II*, the church of St Nicolas, spelt with one l. There are also 174 Buildings of Local Merit, which are non-designated heritage assets rather than listed buildings.",
      },
      {
        question: "Does being locally listed stop me extending?",
        answer:
          "No. It means the application has to acknowledge what the building contributes and explain how the design responds. Schemes that keep the significant frontage and put new work behind or to the rear are routinely approved. Schemes that remove the feature the building was listed for are the ones that fail.",
      },
      {
        question: "How much more does work on a listed building cost?",
        answer:
          "Our heritage rate runs between £3,400 and £4,200 per square metre against £2,700 to £3,100 for standard extension work. The difference is traditional materials, specialist trades and the slower pace the fabric demands, plus the additional consent process running alongside the planning application.",
      },
    ],
    art: BLOG_ART["cranleigh-buildings-of-local-merit"],
  },
  {
    slug: "building-control-completion-certificate",
    title: "Building control: what a completion certificate is actually for",
    category: "Building control",
    date: "2026-08-17",
    updated: "2026-09-04",
    seoTitle: "Building Control Completion Certificate | Why You Need One",
    metaDescription:
      "A completion certificate is the document that proves your building work was signed off. Without it, buyers' solicitors stall, and indemnity insurance is not a fix.",
    excerpt:
      "The completion certificate is the single most valuable piece of paper your build produces, and the one most likely to be quietly forgotten. It costs nothing extra to get at the time and thousands to work around later.",
    imageAlt:
      "Illustration of a completion certificate with an amber stamp, sitting on a house sale file beside a set of keys, with a rejected indemnity policy shown behind it",
    related: [
      "part-l-extension-insulation",
      "trickle-vents-approved-document-f",
      "extension-value-cranleigh",
      "retention-snagging-practical-completion",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A **completion certificate** is issued by building control when the work has been inspected and found to comply. It is not the same as planning permission and not the same as a final invoice.",
          "It is the document a **buyer's solicitor** asks for. Missing paperwork is one of the most common causes of a conveyancing delay on an extended house.",
          "**Indemnity insurance is not a substitute.** It protects against enforcement, not against the work being wrong.",
          "You get it by **booking the final inspection** — and the reason most people do not have one is simply that nobody booked it.",
          "There is no charge for the certificate itself. The inspection is already in the fee you paid at the start.",
        ],
      },
      {
        type: "p",
        text: "The most expensive piece of paper in a building project is the one that does not exist. We have been called into houses years after somebody else's extension was built, not to fix anything structural, but because a sale has stalled and the seller cannot produce a completion certificate for work done in 2019.",
      },
      {
        type: "p",
        text: "It is a solvable problem. It is also an entirely avoidable one, and it costs nothing to avoid at the time.",
      },
      { type: "h2", text: "What the certificate is, and what it is not" },
      {
        type: "p",
        text: "Building control regulates how a building is constructed: structure, fire safety, drainage, ventilation, insulation, stairs, safe glazing. It is a separate process from planning, which regulates whether the building should be there and what it looks like. You can have full planning permission and be in breach of building regulations, and vice versa. They are different departments, different applications and different pieces of paper.",
      },
      {
        type: "p",
        text: "At the end of the job, if the inspections have been carried out and the work complies, building control issues a **completion certificate**. That certificate is your evidence — for a buyer, a lender, an insurer or a future building control officer — that the work was done properly and checked.",
      },
      {
        type: "table",
        head: ["Document", "What it proves", "Who asks for it"],
        rows: [
          ["Planning permission / decision notice", "The council agreed the building could be there, in that form", "Buyer's solicitor, on anything that needed permission"],
          ["**Building regulations completion certificate**", "The construction was inspected and complies", "Buyer's solicitor, lender, insurer — every time"],
          ["FENSA / CERTASS certificate", "Replacement windows and doors comply and were self-certified", "Buyer's solicitor, on any window replacement since April 2002"],
          ["Electrical installation certificate (Part P)", "Notifiable electrical work was carried out and certified competently", "Buyer's solicitor, and increasingly insurers"],
          ["Structural engineer's calculations", "The steel and foundations were designed, not guessed", "Building control during the job; occasionally a buyer's surveyor after"],
        ],
        caption: "Keep all of these in one folder from day one. Reassembling them five years later is where the cost is.",
      },
      { type: "h2", text: "The two ways people end up without one" },
      {
        type: "p",
        text: "In our experience it is almost never dishonesty. It is one of two things.",
      },
      {
        type: "p",
        text: "**Nobody booked the final inspection.** The job finished, the scaffold came down, everybody moved on, and the last visit never happened. The work is fine. The file is simply still open. This is by far the most common case, and it is the easiest to fix if you notice within a reasonable time — often a phone call and a visit.",
      },
      {
        type: "p",
        text: "**The work was never notified at all.** Somebody decided the job was small enough not to bother. Removing a chimney breast, moving a load-bearing wall, replacing a flat roof, installing a new bathroom in a room that never had one, changing the windows — these are all notifiable, and all routinely done without notification.",
      },
      {
        type: "quote",
        text: "The final inspection is free. It is already in the fee you paid at the beginning. The number of houses I have been into where the whole job is sound and the only thing missing is a phone call somebody forgot to make is genuinely depressing.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Why indemnity insurance is not the answer" },
      {
        type: "p",
        text: "When a sale hits this problem, the estate agent usually suggests an indemnity policy. They are cheap, they are quick, and they are widely accepted, so it is worth being clear about what they actually do.",
      },
      {
        type: "p",
        text: "A building regulations indemnity policy insures against **the local authority taking enforcement action**. That is all. It does not confirm the work complies. It does not protect the buyer against the steel being undersized, the foundations being shallow, or the flat roof having no ventilation. It insures against a risk that, for older work, was already close to nil — local authority enforcement powers under the Building Act are time-limited in ways that make action on old work unlikely anyway.",
      },
      {
        type: "callout",
        title: "The catch nobody mentions",
        text: "Applying to building control for a **regularisation certificate** after the fact usually **voids** an indemnity policy, and most policies say so explicitly. So you have to choose: fix it properly, or paper over it. You cannot buy the policy first and then decide to do it properly later. If you are buying a house, that is a reason to ask the question before you accept the policy.",
      },
      { type: "h2", text: "How to fix it if the work is already done" },
      {
        type: "p",
        text: "The route is **regularisation**: an application to the local authority to inspect and, if satisfied, certify work already carried out without approval. It is a real process with a real outcome, and it is the only route that produces a certificate rather than a workaround.",
      },
      {
        type: "ol",
        items: [
          "**Gather what you have** — drawings, engineer's calculations, invoices, photographs taken during the build. Photographs of foundations and steelwork before they were covered are worth a great deal here.",
          "**Apply to the local authority** for regularisation. Note that this route is with the council, not with a private approved inspector.",
          "**Expect opening up.** The officer may require parts of the work to be exposed — a section of foundation dug to, plasterboard removed at a steel — because they cannot certify what they cannot see. Budget for the making good.",
          "**Do the remedial work** if anything is found short, then get it re-inspected.",
          "**Receive the regularisation certificate**, which does the same job for a solicitor as a completion certificate.",
        ],
      },
      {
        type: "p",
        text: "Cost varies with what has to be opened up, which is why the honest answer to \"what will it cost\" is that it depends entirely on how much is hidden. A straightforward case where the work is sound and accessible is modest. A case where a foundation has to be excavated to, in an occupied house, is not.",
      },
      { type: "h2", text: "The habit that prevents all of this" },
      {
        type: "ol",
        items: [
          "**Book the final inspection yourself** on the day the job finishes. Do not assume the builder has. Put it in your own calendar.",
          "**Ask for the certificate in writing** and chase it until it arrives. It is often issued weeks after the visit.",
          "**Photograph the hidden work** as it goes — foundations before the concrete, steels before the plasterboard, insulation before the screed. Ten minutes on a phone, and it is what makes a future regularisation cheap instead of expensive.",
          "**Keep one folder** — physical or digital — with the planning decision, the building control certificate, the electrical certificate, the FENSA certificate, the engineer's calculations and the guarantees.",
          "**Hand it over on completion.** Any builder should be giving you this. If yours cannot, that tells you something.",
        ],
      },
      {
        type: "p",
        text: "We book the final inspection as part of closing a job and we hand over the file, because a build is not finished when the last trade leaves — it is finished when you can prove it was built properly. If you have inherited a house with a paperwork gap and want an honest view on what it would take to regularise, that is a normal enquiry for [builders in Cranleigh](/areas/cranleigh) and we are happy to look.",
      },
    ],
    faqs: [
      {
        question: "What is a building regulations completion certificate?",
        answer:
          "It is the document building control issues at the end of a job, once the work has been inspected and found to comply with the building regulations. It is separate from planning permission, which deals with whether the building should be there at all rather than how it is constructed.",
      },
      {
        question: "What happens if I do not have a completion certificate?",
        answer:
          "Usually nothing at all until you sell. Then the buyer's solicitor asks for it, the sale stalls, and you are choosing between an indemnity policy and a regularisation application under time pressure. It is one of the most common causes of delay on the sale of an extended house.",
      },
      {
        question: "Is indemnity insurance as good as a completion certificate?",
        answer:
          "No. An indemnity policy insures against local authority enforcement action. It says nothing about whether the work complies, and it does not protect a buyer from defective construction. Applying for regularisation afterwards normally voids the policy, so you have to choose one route or the other.",
      },
      {
        question: "Can I get a certificate for work that was finished years ago?",
        answer:
          "Yes, through a regularisation application to the local authority. The officer will inspect and may require parts of the work to be opened up so they can be seen. If anything falls short it has to be put right and re-inspected. The certificate that results does the same job for a solicitor as a completion certificate.",
      },
      {
        question: "Which jobs need building control at all?",
        answer:
          "More than people expect. Extensions, loft conversions, removing or altering load-bearing walls, taking out a chimney breast, new or altered drainage, replacing a roof covering, new windows and doors, most electrical work, and installing a bathroom or WC where there was not one before. If in doubt, ask before you start rather than after.",
      },
    ],
    art: BLOG_ART["building-control-completion-certificate"],
  },
  {
    slug: "extension-value-cranleigh",
    title: "Does an extension add value in Cranleigh? What the numbers say",
    category: "Extensions",
    date: "2026-08-14",
    updated: "2026-09-04",
    seoTitle: "Does An Extension Add Value In Cranleigh? 2026 Numbers",
    metaDescription:
      "Cranleigh averages about £585,000 a home, detached about £796,000. Whether an extension adds value here depends on one number: your street's ceiling price.",
    excerpt:
      "An extension in Cranleigh costs roughly £2,700–£3,100 a square metre to build. Whether it comes back when you sell depends less on the build than on how close your street already is to its ceiling.",
    imageAlt:
      "Illustration of a bar chart comparing build cost per square metre against value added per square metre, with an amber ceiling line drawn across the top of the chart showing where the street price caps out",
    related: [
      "extending-1930s-semi-cranleigh",
      "loft-conversions-cranleigh-roof-types",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cranleigh's average sold price is around **£584,800**, with detached homes averaging about **£796,300** and semis about **£505,900** (Land Registry data via Rightmove, twelve months to mid-2026).",
          "Extension build cost here runs **£2,700–£3,100 per m²** for a standard single storey; a kitchen extension with fit-out runs **£3,500–£4,500 per m²**.",
          "Whether that comes back depends on the **ceiling price of your street**, not on the national average return.",
          "The reliable value gains are **a bedroom**, **a second bathroom** and **a usable kitchen-dining space**. The unreliable ones are extra square metres of the same thing.",
          "A house without the [completion certificate](/blog/building-control-completion-certificate) for its extension gets marked down at the point of sale, whatever the extension is worth.",
        ],
      },
      {
        type: "p",
        text: "Everybody asks this question and almost nobody gets a straight answer, because the honest answer starts with \"it depends\" and most people stop listening there. So let us do it with numbers instead.",
      },
      { type: "h2", text: "What Cranleigh houses actually sell for" },
      {
        type: "p",
        text: "Over the twelve months to mid-2026, Land Registry data published through Rightmove puts the average sold price in Cranleigh at around **£584,800**. Broken down by type:",
      },
      {
        type: "table",
        head: ["Property type", "Average sold price, Cranleigh", "Rough £ per m² at 120m²"],
        rows: [
          ["Detached", "≈ £796,300", "≈ £6,600"],
          ["All types", "≈ £584,800", "≈ £4,900"],
          ["Semi-detached", "≈ £505,900", "≈ £4,200"],
        ],
        caption: "Averages from Land Registry sold-price data via Rightmove, twelve months to mid-2026. The per-m² column is illustrative only — it assumes a 120m² house, and real houses vary enormously.",
      },
      {
        type: "p",
        text: "Set those against build cost. A standard single-storey extension in this area costs **£2,700 to £3,100 per m²** to build, and a kitchen extension including the fit-out **£3,500 to £4,500 per m²** — the figures on our [extension cost guide](/guides/house-extension-costs-surrey).",
      },
      {
        type: "p",
        text: "On the face of it the arithmetic looks wonderful: build at £2,900, sell at £4,900. That is the arithmetic that gets quoted in newspapers and it is misleading, because the new square metres are not worth the same as the average square metre of the house, and because of the thing everyone forgets.",
      },
      { type: "h2", text: "The ceiling price is the whole game" },
      {
        type: "p",
        text: "Every street has a price above which buyers stop paying, more or less regardless of what you have done to the house. It is set by what the street is, where it is, what the schools are, what the neighbours' houses look like, and what else the buyer could get for the money a few miles away.",
      },
      {
        type: "p",
        text: "If your house is well below its street's ceiling, an extension has room to add value and generally does. If your house is already at or near the ceiling, you can spend £120,000 and add £40,000, because the buyer who would pay more simply buys in a different road.",
      },
      {
        type: "quote",
        text: "The question I ask first is not what do you want to build, it is what is the best house in your road worth. If you are already close to that number, build what you actually want to live in, and stop pretending it is an investment. If you are a long way below it, you have room.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      {
        type: "callout",
        title: "How to find your ceiling, free, in twenty minutes",
        text: "Look up **sold prices** — not asking prices — for your street and the two nearest comparable roads over the last two years. Filter to the largest, most extended houses. That top figure is your ceiling. Then subtract your current value. What is left is the maximum the market will ever pay you back, before you have spent a penny."
      },
      { type: "h2", text: "What adds value and what does not" },
      {
        type: "p",
        text: "Two extensions of the same size and cost can perform completely differently, because buyers pay for functions, not for floor area.",
      },
      {
        type: "table",
        head: ["What you add", "Typical effect on value", "Why"],
        rows: [
          ["A genuine extra bedroom (with a wardrobe and a window that meets the rules)", "Strong", "Moves the house into a different search filter. A four-bed appears in searches a three-bed never sees."],
          ["A second bathroom or en-suite", "Strong", "Consistently one of the most requested features, and cheap relative to its effect."],
          ["Kitchen-dining-family space", "Strong", "The single most common reason people move. Removing that reason is worth money."],
          ["A downstairs WC where there was none", "Good, relative to cost", "Small spend, disproportionate effect on saleability."],
          ["More living room", "Weak", "The house already has one. Buyers rarely pay again for the same function."],
          ["A garden room or annexe with no proper heating or bathroom", "Weak", "Does not count in the habitable floor area and is valued as an outbuilding."],
          ["Losing most of the garden", "**Negative** in Cranleigh", "Gardens are explicitly valued here — the [Neighbourhood Plan](/blog/cranleigh-neighbourhood-plan-householders) says so, and buyers agree."],
        ],
        caption: "Function beats floor area. The extension that changes which searches your house appears in is the one that pays."
      },
      { type: "h2", text: "The costs people leave out of the sum" },
      {
        type: "p",
        text: "When people say an extension did not pay for itself, this is usually why. The build cost is not the project cost.",
      },
      {
        type: "ul",
        items: [
          "**Planning fee** — £548 for a householder application since 1 April 2026, rising to about £575 from 8 December 2026.",
          "**Design and drawings** — architect or technologist fees, typically a meaningful percentage of the build.",
          "**Structural engineer** — £1,500–£3,000 for steel and foundation design.",
          "**Party wall surveyor** — from around £1,000 where a neighbour dissents. See [the party wall notice that sets your start date](/blog/party-wall-notice-timing).",
          "**Building control** application and inspections.",
          "**Surveys** where they apply — tree, drainage, and in some cases a [bat survey](/blog/bat-surveys-timing-cranleigh) that can cost you a whole season.",
          "**Kitchen, flooring, decoration and landscaping** — routinely 20–30% on top of the shell for a kitchen extension, and the part people budget last.",
          "**Living costs** if you move out, or the cost of living in a building site if you do not."
        ]
      },
      {
        type: "callout",
        title: "The saving",
        text: "Get the ceiling-price check done **before** the architect, not after. Twenty minutes on sold-price data is what tells you whether you are designing an investment or designing a home. Both are legitimate — but they lead to different decisions about specification, and finding out afterwards costs tens of thousands.",
      },
      { type: "h2", text: "When the answer is \"do it anyway\"" },
      {
        type: "p",
        text: "It is worth saying plainly: not adding value is not the same as wasting money. If the alternative is moving, the extension only has to beat the cost of moving to be the better financial decision — and in Surrey that means stamp duty, agents' fees, legal fees, removals and the difference in purchase price. On a £585,000 house, moving costs are substantial before you have gained a single extra room.",
      },
      {
        type: "p",
        text: "And there are five or ten years of living in the house to weigh. A family that gets the kitchen it wanted for a decade has had something for its money that does not appear in a sold-price table.",
      },
      {
        type: "p",
        text: "What we will not do is tell someone a scheme will pay for itself when the street says otherwise. If you want an honest read on whether your plan makes financial sense here, ask — knowing what this town's houses sell for is part of what makes [builders in Cranleigh](/areas/cranleigh) worth using instead of a firm working from a national rate card.",
      },
    ],
    faqs: [
      {
        question: "How much does an extension add to a house in Cranleigh?",
        answer:
          "It depends far more on your street's ceiling price than on the extension itself. Cranleigh averages about £584,800 a home, with detached at about £796,300 and semis at about £505,900. If your house is well below the best price on your road, an extension has room to add value. If it is already near that number, you may recover only a fraction of the spend.",
      },
      {
        question: "What is a ceiling price and how do I find mine?",
        answer:
          "It is the price above which buyers stop paying for a house on your street regardless of its condition or size. Find it by looking up sold prices — not asking prices — for the largest and most extended houses on your road and the nearest comparable roads over the last two years. The gap between your current value and that figure is the most the market will ever pay you back.",
      },
      {
        question: "Which extension adds the most value?",
        answer:
          "Anything that changes which searches your house appears in. A genuine extra bedroom, a second bathroom or en-suite, and an open kitchen-dining-family space are the reliable ones. More of a room the house already has — a bigger living room — adds the least. Losing most of the garden can reduce value in Cranleigh, where gardens are explicitly valued.",
      },
      {
        question: "Is extending cheaper than moving?",
        answer:
          "Frequently, yes. On a Surrey house at around £585,000, stamp duty, agents' fees, legal costs and removals add up before you have gained a single room. If the extension solves the reason you were going to move, it only has to beat those costs to be the better financial decision.",
      },
      {
        question: "Does missing paperwork affect the value of an extension?",
        answer:
          "Yes, at the point of sale. If you cannot produce the building regulations completion certificate, the buyer's solicitor will raise it, the sale slows, and the price often gets renegotiated. The certificate is free at the time and expensive to reconstruct later.",
      },
    ],
    art: BLOG_ART["extension-value-cranleigh"],
  },
  {
    slug: "party-wall-notice-timing",
    title: "The party wall notice that sets your start date",
    category: "Planning & surveys",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Party Wall Notice Timing | 1 And 2 Month Rules Explained",
    metaDescription:
      "A party structure notice needs two months. Excavation and line of junction notices need one. Serve them late and your start date moves, whatever the programme says.",
    excerpt:
      "The Party Wall etc. Act 1996 is the most common reason a build that had planning permission still cannot start. The notice periods are fixed, they cannot be shortened, and almost nobody serves them early enough.",
    imageAlt:
      "Illustration of a calendar strip with two months blocked out in amber against a party wall between two houses, and a foundation trench shown within three metres of the boundary",
    related: [
      "extending-1930s-semi-cranleigh",
      "trees-and-foundation-depth-cranleigh",
      "extension-value-cranleigh",
      "basements-cellars-cranleigh-weald-clay",
      "fences-gates-boundary-walls-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "**Party structure notice** (work to a shared wall): **two months'** notice.",
          "**Line of junction notice** (building up to or astride the boundary) and **adjacent excavation notice** (digging within 3m or 6m): **one month's** notice.",
          "Your neighbour has **14 days** to reply. Silence counts as **dissent**, which means surveyors.",
          "A notice is valid for **twelve months** — so serving early costs nothing and buys you the whole programme.",
          "Getting this wrong is the single most common reason a project with full planning permission still cannot start on the date everybody agreed.",
        ],
      },
      {
        type: "p",
        text: "Planning permission tells you the council will allow the building. It says nothing at all about whether you may dig next to your neighbour's house. That is a different piece of legislation, with its own timetable, and it is the one that quietly moves start dates.",
      },
      {
        type: "p",
        text: "The Party Wall etc. Act 1996 applies whether or not you needed planning permission, and whether or not you get on with your neighbours. It is not optional and it is not a formality.",
      },
      { type: "h2", text: "Which notice, and how long" },
      {
        type: "table",
        head: ["What you are doing", "Notice", "Period"],
        rows: [
          ["Cutting into, raising, underpinning, rebuilding or removing part of a shared wall", "Party structure notice (s.3)", "**2 months**"],
          ["Building a new wall up to or astride the boundary line", "Line of junction notice (s.1)", "**1 month**"],
          ["Excavating within **3 metres** of a neighbour's building, to a depth below their foundations", "Adjacent excavation notice (s.6)", "**1 month**"],
          ["Excavating within **6 metres** of a neighbour's building, where a 45° line from the bottom of their foundations would meet your excavation", "Adjacent excavation notice (s.6)", "**1 month**"],
        ],
        caption: "Periods run from the date the notice is served, not the date you posted it or the date the neighbour got round to reading it.",
      },
      {
        type: "p",
        text: "The 3-metre and 6-metre rules are the ones people miss, because there is no shared wall involved and it does not feel like a party wall matter. It is. A rear extension on a typical Cranleigh plot, with foundations dug deeper than the neighbour's because of a nearby tree, will very often fall inside the 3-metre rule — and [trees are exactly what drives foundation depth around here](/blog/trees-and-foundation-depth-cranleigh).",
      },
      { type: "h2", text: "What happens after you serve it" },
      {
        type: "p",
        text: "Your neighbour has **14 days** to respond, and there are three possible outcomes.",
      },
      {
        type: "ol",
        items: [
          "**They consent in writing.** Best case. No surveyors, no award, and you can start once the notice period expires. Costs you nothing beyond the notice.",
          "**They dissent and appoint their own surveyor.** You each have a surveyor; the two of them agree a party wall award setting out how the work is done, records the condition of the neighbour's property beforehand, and settles who pays for what. You pay both sets of fees.",
          "**They do not reply within 14 days.** This is deemed **dissent**. A neighbour who ignores the letter has not made the problem go away — they have automatically triggered the dispute procedure, and you must then appoint a surveyor on their behalf.",
        ],
      },
      {
        type: "callout",
        title: "The most expensive misunderstanding on this page",
        text: "Silence is not consent. A neighbour who says nothing has legally dissented, and you are then into the surveyor process — typically **£1,000 and upwards**, and often more where two surveyors are appointed. A cup of tea and an explanation before the letter arrives is genuinely the cheapest risk management in the whole build.",
      },
      {
        type: "quote",
        text: "Nine times out of ten the neighbour dissents because a legal-looking letter turned up with no warning and they got nervous. Knock on the door first, show them the drawings, then send the notice. It has saved my clients thousands, and it means you are still speaking to each other when the digger arrives.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "The timeline that actually works" },
      {
        type: "p",
        text: "The mistake is treating the party wall notice as something you do once planning is granted. That sequences two waiting periods one after the other. Run them in parallel and you get the time back.",
      },
      {
        type: "table",
        head: ["Approach", "Planning", "Party wall", "Earliest realistic start"],
        rows: [
          ["Sequential — notice served after approval", "8–10 weeks", "2 months after that, plus surveyors if they dissent", "**5–6 months**"],
          ["Parallel — notice served during determination", "8–10 weeks", "Runs alongside", "**2–3 months**"],
        ],
        caption: "A party wall notice is valid for twelve months from service, so serving it while the planning application is still being determined costs you nothing if the scheme changes slightly — and if it changes substantially you re-serve.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Serving the notice early does not just save weeks — it saves money you are actually spending. If you are renting elsewhere, or storing furniture, or holding a builder's slot, three months of delay is a real bill. The notice itself costs postage.",
      },
      { type: "h2", text: "Getting the notice right" },
      {
        type: "p",
        text: "A defective notice is worse than a late one, because you find out it was defective when someone challenges it. A valid notice needs:",
      },
      {
        type: "ul",
        items: [
          "**Your full name and address** as the building owner — the legal owner, not just whoever is managing the job.",
          "**A clear description of the proposed work**, usually with drawings and, for excavation notices, sections showing the depth of your foundations relative to theirs.",
          "**The proposed start date**, no earlier than the end of the notice period.",
          "**The date of service** and, for a party structure notice, a statement of the neighbour's rights.",
          "**Service on every adjoining owner** — including freeholders and long leaseholders where a property is divided, and including the neighbour on the other side if the work affects both.",
        ],
      },
      {
        type: "p",
        text: "For a straightforward rear extension with a cooperative neighbour, serving it yourself is perfectly reasonable and there are standard forms available. For anything involving underpinning, a shared wall being cut into, or a neighbour you already have a difficult relationship with, use a party wall surveyor from the start. It is cheaper than fixing it.",
      },
      { type: "h2", text: "What the award actually gives you" },
      {
        type: "p",
        text: "If it does go to an award, it is worth knowing it is not purely a cost. The award includes a **schedule of condition** — a photographic record of the neighbour's property before you start. That record is what protects you when a crack that has been there since 1987 is attributed to your digger. Plenty of builders would tell you to get one voluntarily even where the Act does not require it.",
      },
      {
        type: "p",
        text: "We serve party wall notices as a matter of routine at the start of a job rather than at the end of the planning process, because a start date that slips by three months is the thing clients remember. If you are planning an extension here and are not sure which notices apply, that is a five-minute conversation — and the sort of thing you should be able to ask [builders in Cranleigh](/areas/cranleigh) before you are committed to anything.",
      },
    ],
    faqs: [
      {
        question: "How much notice do I have to give my neighbour for a party wall?",
        answer:
          "Two months for a party structure notice, which covers cutting into, raising, underpinning or removing part of a shared wall. One month for a line of junction notice, where you build up to or astride the boundary, and one month for an adjacent excavation notice where you dig within three metres, or within six metres in some circumstances, of a neighbour's building.",
      },
      {
        question: "What if my neighbour ignores the party wall notice?",
        answer:
          "Silence is treated as dissent. If they do not respond within 14 days, a dispute is deemed to have arisen and you must appoint a surveyor on their behalf. That is why a conversation before the letter arrives is worth so much — it is the difference between a free consent and a surveyor's bill of £1,000 or more.",
      },
      {
        question: "Do I need a party wall notice for a rear extension?",
        answer:
          "Often yes, even where no shared wall is touched, because of the excavation rules. If your foundations go within three metres of a neighbour's building and deeper than their foundations, you need an adjacent excavation notice. Deeper foundations near trees make this very common in Cranleigh.",
      },
      {
        question: "When should I serve the notice?",
        answer:
          "While the planning application is still being determined, not after approval. A notice is valid for twelve months from service, so serving early costs nothing and runs the two waiting periods in parallel instead of one after the other. That difference is typically two to three months on the start date.",
      },
      {
        question: "Do I need a party wall surveyor?",
        answer:
          "Only if the neighbour dissents or does not reply. If they consent in writing, no surveyor is needed. For straightforward work with a cooperative neighbour you can serve the notice yourself. For underpinning, cutting into a shared wall, or a neighbour you already have difficulty with, appoint a surveyor from the start.",
      },
    ],
    art: BLOG_ART["party-wall-notice-timing"],
  },
  {
    slug: "loft-conversions-cranleigh-roof-types",
    title: "Loft conversions in Cranleigh: which roofs work and which do not",
    category: "Loft conversions",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Loft Conversion Cranleigh | Which Roof Types Work",
    metaDescription:
      "Whether your loft converts comes down to head height and how the roof is built. Cut roofs convert easily. Trussed roofs from the 1970s onward need structural work.",
    excerpt:
      "Two things decide whether your loft converts: how tall it is and how it was built. Get someone in the hatch with a tape measure before you get excited — it takes ten minutes and it answers most of the question.",
    imageAlt:
      "Illustration of two roof sections side by side: a traditional cut roof with open space under the purlins on the left, and a modern W-shaped trussed rafter roof full of webs on the right, with an amber head height dimension marked between floor and ridge",
    related: [
      "extension-value-cranleigh",
      "cranleigh-conservation-area-consent",
      "part-l-extension-insulation",
      "bungalow-extensions-cranleigh",
      "fire-doors-escape-routes-loft-conversion",
      "minimum-ceiling-height-loft-basement",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Measure floor to ridge first. Below about **2.2m** of existing height, a straightforward conversion is unlikely without altering the roof.",
          "A **traditional cut roof** — rafters, purlins, open space — converts readily. A **trussed rafter roof**, standard from around the 1960s–70s onward, is full of structural webs and needs an engineered solution.",
          "Building regulations require **2m headroom over the stairs**, which is often the thing that actually kills a scheme, not the roof.",
          "Permitted development allows **40m³** of additional roof space on a terrace and **50m³** on a semi or detached — but **not in a conservation area**.",
          "A conversion runs **£2,000–£2,800 per m²** — cheaper than a ground-floor extension because there are no new foundations.",
        ],
      },
      {
        type: "p",
        text: "A loft conversion is the best value floor area most Cranleigh houses can add. The roof is already there, the foundations are already there, and you are not losing an inch of garden — which matters more here than it does in most places. It is also the project most likely to be abandoned three weeks in, after somebody finally gets in the hatch with a tape measure.",
      },
      {
        type: "p",
        text: "So start with the tape measure.",
      },
      { type: "h2", text: "Head height: the first and hardest test" },
      {
        type: "p",
        text: "Measure from the top of the existing ceiling joists to the underside of the ridge, at the highest point. The number you get is not the number you end up with — a conversion takes height off the top for insulation between and under the rafters, and off the bottom for a new structural floor.",
      },
      {
        type: "table",
        head: ["Existing floor-to-ridge height", "Realistic outcome"],
        rows: [
          ["Under 2.2m", "A conventional conversion will not give usable height. Options are a roof lift, a dormer that changes the roof form, or abandoning the idea."],
          ["2.2m – 2.4m", "Possible, but tight. Expect to need a dormer to create the usable zone, and expect careful design around the stair."],
          ["2.4m – 2.8m", "Comfortable. This is the sweet spot, and where most successful conversions sit."],
          ["Over 2.8m", "Generous. Often room for a full dormer or even a small en-suite without compromise."],
        ],
        caption: "Measured to the underside of the ridge, from the top of the existing ceiling joists. Finished head height will be materially less."
      },
      {
        type: "callout",
        title: "The test people forget",
        text: "Building regulations require **2m of headroom over the staircase** — in a loft conversion Approved Document K allows that to drop to 1.9m at the centre of the stair and 1.8m at the side, but no lower. On a typical semi the new stair has to rise into the roof space right where the roof is lowest. We have seen more conversions fail on the stair than on the room. Check where the stair will land before you get attached to a layout.",
      },
      { type: "h2", text: "Cut roof or trussed roof" },
      {
        type: "p",
        text: "Put your head through the hatch and look at what is holding the roof up. There are two families, and they behave completely differently.",
      },
      { type: "h3", text: "Traditional cut roof" },
      {
        type: "p",
        text: "Rafters running from wall plate to ridge, with horizontal purlins part way up giving them mid-span support, and struts down to a load-bearing wall below. The middle of the roof space is largely open — you can stand up in it, and people store things there.",
      },
      {
        type: "p",
        text: "This is what most Cranleigh houses built before roughly the 1960s have, including the Victorian and Edwardian stock near the centre and the interwar semis. It converts well. The purlins can usually be replaced or supplemented with steel beams and the structure reworked without touching the roof covering from outside.",
      },
      { type: "h3", text: "Trussed rafter roof" },
      {
        type: "p",
        text: "Prefabricated triangular trusses, delivered as units and craned on, with a W or fink pattern of timber webs filling the space. You cannot walk through it — you climb between the webs. Standard on housing from around the 1960s and 70s onward, and near-universal by the 1980s.",
      },
      {
        type: "p",
        text: "A trussed roof is not a lost cause, but it is a different job. Every one of those webs is doing structural work, and you cannot simply cut them out. The conversion needs an engineered solution — typically new steel beams and a new floor structure installed to carry the loads before the webs are removed, sequenced so the roof is never unsupported. It works, it is done all the time, and it costs more.",
      },
      {
        type: "quote",
        text: "People think a trussed roof means no. It does not mean no, it means an engineer and a bigger number. What it does mean is that anyone quoting you the same price per square metre for a truss roof and a cut roof has not been up there.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "Planning: what Cranleigh's constraints do to this" },
      {
        type: "p",
        text: "Under permitted development, a loft conversion can add up to **40 cubic metres** of roof space on a terraced house and **50 cubic metres** on a semi-detached or detached house, subject to the usual conditions — no extension beyond the plane of the existing roof slope on the principal elevation, materials similar in appearance, no verandas or balconies, and side-facing windows obscure-glazed and non-opening below 1.7m.",
      },
      {
        type: "p",
        text: "In a conservation area, **roof extensions are not permitted development at all**. That is the single biggest constraint on lofts in the middle of Cranleigh, and it is covered in more detail in [what needs consent in the Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent). It does not mean no dormer — it means a planning application and a design that the conservation officer will accept.",
      },
      { type: "h2", text: "Fire safety, and why the whole staircase changes" },
      {
        type: "p",
        text: "Adding a third storey changes the fire strategy for the entire house, and this catches people financially as well as practically. On a two-storey house you can usually escape from a first-floor window. On a three-storey house you cannot, so the staircase itself has to become the protected escape route.",
      },
      {
        type: "ul",
        items: [
          "**A protected stairway** from the loft all the way down to a final exit — which means the stair enclosure has to achieve 30 minutes' fire resistance.",
          "**Fire doors (FD30) to every habitable room** off that stairway, on every floor. Yes, including the rooms you were not touching.",
          "**Mains-powered, interlinked smoke alarms** on every storey.",
          "**An escape window** in the new loft room meeting the minimum openable area and sill height requirements.",
          "Sometimes **a sprinkler or mist system**, where an open-plan ground floor makes a protected stairway impossible without gutting the layout.",
        ],
      },
      {
        type: "callout",
        title: "The cost people do not budget for",
        text: "Replacing every door on the ground and first floor with fire doors, plus frames, plus intumescent strips and closers where required, plus the alarm system, plus making good and redecorating around them, is routinely **£3,000–£6,000** on an ordinary three-bed. It is not optional and it is not in the headline square-metre rate. Ask specifically whether the quote includes it.",
      },
      { type: "h2", text: "What it costs and what it returns" },
      {
        type: "p",
        text: "A loft conversion in this area runs around **£2,000 to £2,800 per m²**, which is meaningfully less than a ground-floor extension at £2,700–£3,100 because there are no new foundations and no new roof. Those figures are on our [extension cost guide](/guides/house-extension-costs-surrey).",
      },
      {
        type: "p",
        text: "Value-wise it is usually the strongest move available, for a reason that has nothing to do with floor area: it typically adds a bedroom and often a bathroom, and a bedroom changes which searches your house shows up in. That mechanism is explained properly in [does an extension add value in Cranleigh](/blog/extension-value-cranleigh).",
      },
      { type: "h2", text: "The ten-minute survey to do before anything else" },
      {
        type: "ol",
        items: [
          "**Measure floor to ridge** at the highest point. Write the number down.",
          "**Look at the structure.** Open space with purlins, or a forest of diagonal webs?",
          "**Find where the stair will go**, and check the head height at that point specifically.",
          "**Check the water tank and the boiler.** Relocating a tank is minor; relocating a boiler and rerouting a flue is not.",
          "**Check for a chimney breast** running through the space — it is either a design feature or a demolition job needing building control.",
          "**Check the conservation area** layer on Waverley's policies map before assuming permitted development."
        ]
      },
      {
        type: "p",
        text: "We will come and do that survey and tell you honestly if the answer is no, because a loft that cannot take a compliant staircase is not a job we want to have started. If you want someone to put their head through the hatch before you spend money on a designer, that is a normal call for [builders in Cranleigh](/areas/cranleigh) to take — and what the job involves is set out on our [loft conversions](/services/loft-conversions) page.",
      },
    ],
    faqs: [
      {
        question: "What head height do I need for a loft conversion?",
        answer:
          "Measure from the top of the existing ceiling joists to the underside of the ridge. Below about 2.2m a conventional conversion will not leave usable height once you allow for insulation above and a new floor below. Between 2.4m and 2.8m is comfortable. Remember you also need 2m of headroom over the new staircase, or at least 1.9m at the centre and 1.8m at the side where a loft conversion can't achieve 2m.",
      },
      {
        question: "Can you convert a loft with modern roof trusses?",
        answer:
          "Yes, but it is a different and more expensive job than converting a traditional cut roof. The W-shaped webs are structural and cannot simply be cut out. The conversion needs an engineered solution — usually steel beams and a new floor structure installed to take the loads before the webs are removed, in a sequence that never leaves the roof unsupported.",
      },
      {
        question: "Do I need planning permission for a loft conversion in Cranleigh?",
        answer:
          "Outside the conservation area, often not — permitted development allows up to 40 cubic metres of added roof space on a terrace and 50 cubic metres on a semi or detached house, subject to conditions. Inside the Cranleigh Conservation Area, roof extensions are not permitted development at all and need a planning application.",
      },
      {
        question: "Why do I need fire doors throughout the house for a loft conversion?",
        answer:
          "Adding a third storey means you can no longer escape from a first-floor window, so the staircase becomes the protected escape route for the whole house. That requires 30 minutes' fire resistance to the stair enclosure, FD30 fire doors to habitable rooms off it on every floor, and mains-linked interlinked alarms. Budget £3,000–£6,000 for this on a typical three-bed — it is rarely in the headline rate.",
      },
      {
        question: "How much does a loft conversion cost?",
        answer:
          "Around £2,000 to £2,800 per square metre in this area, lower than a ground-floor extension because there are no new foundations or roof. Add the fire safety works, any structural solution for a trussed roof, and the bathroom fit-out if you are adding one.",
      },
    ],
    art: BLOG_ART["loft-conversions-cranleigh-roof-types"],
  },
  {
    slug: "extending-1930s-semi-cranleigh",
    title: "Extending a 1930s semi in Cranleigh: what to expect",
    category: "Extensions",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Extending A 1930s Semi In Cranleigh | Costs And Surprises",
    metaDescription:
      "1930s semis extend well, but there are four things that reliably cost more than the quote assumed: foundations, the party wall, the drains and the chimney breast.",
    excerpt:
      "Interwar semis are among the best houses in Cranleigh to extend — generous plots, simple structure, forgiving layouts. They also hide the same four expensive surprises again and again.",
    imageAlt:
      "Illustration of a 1930s semi-detached house in section, showing shallow strip foundations, a suspended timber ground floor, a chimney breast running up the party wall and a drainage run passing under the proposed extension",
    related: [
      "kitchen-extensions-cranleigh-layout-budget",
      "trees-and-foundation-depth-cranleigh",
      "party-wall-notice-timing",
      "part-l-extension-insulation",
      "garage-conversions-cranleigh-permitted-development",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Interwar semis extend well: deep plots, straightforward structure, and rear elevations that take a full-width extension comfortably.",
          "The four costs that reliably get missed are **foundation depth**, **the party wall process**, **drainage under the footprint**, and **the chimney breast**.",
          "Foundations are the big one. Cranleigh sits largely on **Weald Clay**, which is highly shrink–swell reactive, and the original footings are typically far shallower than anything you can build today.",
          "Budget **£2,700–£3,100 per m²** for the shell, and **£3,500–£4,500 per m²** if the extension includes the kitchen.",
          "Every one of these is knowable before you sign. None of them is knowable from a drawing alone.",
        ],
      },
      {
        type: "p",
        text: "Interwar semis are the backbone of a lot of Cranleigh's housing, and they are genuinely good houses to work on. The plots are usually deep, the rear elevation is usually simple, and the internal layout — front room, back room, kitchen at the end — is almost designed to be opened up. When people picture the extension they want, they are usually picturing something one of these houses can deliver.",
      },
      {
        type: "p",
        text: "What they do not picture is the four things that come out of the ground and the walls. These are not obscure risks. They are the same four every time, and a quote that does not mention them has not been priced properly.",
      },
      { type: "h2", text: "1. The foundations will be deeper than you expect" },
      {
        type: "p",
        text: "A 1930s semi typically sits on a shallow strip footing, often less than half a metre deep. Perfectly adequate for what it carries, and completely irrelevant to what you are allowed to build now.",
      },
      {
        type: "p",
        text: "Cranleigh sits largely on the **Weald Clay Formation** — stiff, fissured clay with a moderate to high shrink–swell potential, among the more reactive soils in England. Clay that dries out shrinks, and clay that rewets swells, and the thing that dries it out is tree roots. The current minimum for a new foundation is generally **0.9m**, and near a mature high-water-demand tree such as an oak, NHBC Chapter 4.2 guidance can push that to **2.5m or more**.",
      },
      {
        type: "p",
        text: "That difference is not a detail. Going from 0.9m to 2.5m across the footprint of a 25m² extension means several times the excavation, several times the concrete, spoil to remove, and often a change from a simple trench fill to a piled or beam-and-block solution. It is the single largest source of variation between an optimistic quote and a real one. We cover the mechanism properly in [the tree in your garden sets your foundation depth](/blog/trees-and-foundation-depth-cranleigh).",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Dig a trial hole before you accept a fixed price. It costs a few hundred pounds, takes an afternoon, and tells you the existing foundation depth and the soil you are into. It converts the largest unknown in the project into a known number — which means your quote is a price rather than a guess, and you are not having the conversation about a variation with a hole already open in your garden.",
      },
      { type: "h2", text: "2. The party wall is not a formality" },
      {
        type: "p",
        text: "It is a semi. There is a shared wall, and your neighbour's house is a few metres from where you are digging. Both the party structure rules and the excavation rules are in play.",
      },
      {
        type: "p",
        text: "The periods are fixed: **two months** for a party structure notice, **one month** for a line of junction or adjacent excavation notice. Your neighbour has 14 days to respond, and **silence counts as dissent**, which puts you into the surveyor process at £1,000 and up. The whole sequence is set out in [the party wall notice that sets your start date](/blog/party-wall-notice-timing).",
      },
      {
        type: "quote",
        text: "On a semi, go and see your neighbour before the letter arrives. Show them the drawing, tell them roughly when the noisy bit is, give them a phone number. It costs an evening and it is worth more than anything else you will do that month.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "3. There is a drain under where you want to build" },
      {
        type: "p",
        text: "Interwar houses were built with the soil pipe on the outside rear wall and the run heading down the garden to a manhole. Your extension almost certainly goes over it.",
      },
      {
        type: "p",
        text: "There are three ways this goes, in increasing order of expense:",
      },
      {
        type: "ol",
        items: [
          "**Build over it with a concrete lintel or encasement**, where the run is shallow, in good condition and you can satisfy building control. Cheapest.",
          "**Divert the run** around the new footprint to a new or existing manhole. Middling — a day or two of groundworks and some new pipe.",
          "**Build over a public sewer**, which needs a formal build-over agreement with the water company. Adds weeks and a fee, and occasionally forces a redesign.",
        ],
      },
      {
        type: "p",
        text: "The important part is finding out which one you are in **before** the price is agreed. Lift the manhole covers, run a survey camera if there is any doubt, and check whether the run is shared with the neighbour — on a semi it very often is, which turns a private drain into a shared one and changes who has to agree what.",
      },
      { type: "h2", text: "4. The chimney breast" },
      {
        type: "p",
        text: "Almost every 1930s semi has a chimney breast on the party wall, and almost every open-plan scheme wants it gone. Removing it is entirely normal work, and it is **notifiable to building control**, because you are taking out something structural.",
      },
      {
        type: "ul",
        items: [
          "The stack above has to be **supported** — usually on gallows brackets or a beam — or removed all the way to the roof.",
          "The **neighbour's flue** may share the same stack. This is a party wall matter as well as a structural one.",
          "**Making good** the roof where a stack is removed, and dealing with the resulting hole in the ridge, is a roofing job people forget to price.",
          "Half-removals — taking the breast out downstairs and leaving it upstairs — are the classic source of unsupported stacks found by a buyer's surveyor a decade later.",
        ],
      },
      { type: "h2", text: "What it all costs" },
      {
        type: "table",
        head: ["Element", "Guide figure", "Note"],
        rows: [
          ["Single-storey extension shell", "£2,700 – £3,100 per m²", "Our standard Surrey range"],
          ["Kitchen extension including fit-out", "£3,500 – £4,500 per m²", "The fit-out is the variable, not the shell"],
          ["Deeper foundations near a mature tree", "Add materially to the groundworks", "Depends entirely on depth — this is why the trial hole matters"],
          ["Structural engineer", "£1,500 – £3,000", "Steel and foundation design"],
          ["Party wall surveyor, if the neighbour dissents", "From £1,000", "Avoidable with a conversation"],
          ["Planning fee (householder)", "£548", "Since 1 April 2026; about £575 from 8 December 2026"],
          ["Drain diversion", "Low four figures, typically", "Build-over agreement adds weeks as well as cost"],
        ],
        caption: "Guide figures for this area in 2026. Our full breakdown is on the [extension cost guide](/guides/house-extension-costs-surrey) and the [pricing page](/pricing).",
      },
      {
        type: "callout",
        title: "How to compare quotes properly",
        text: "Ask every builder quoting to state, in writing, **what foundation depth they have allowed** and **what happens to the drain run**. If two quotes differ by £15,000, this is almost always where the difference is — and the cheaper one is usually the one that has assumed the best case and will raise a variation when it turns out otherwise.",
      },
      { type: "h2", text: "The good news" },
      {
        type: "p",
        text: "None of this makes a 1930s semi a difficult house. Every one of these four issues has a known solution and a known cost. What separates a project that runs to budget from one that does not is whether they were investigated before the price was agreed or discovered after the digger arrived.",
      },
      {
        type: "p",
        text: "We price these houses regularly and we would rather spend an afternoon digging a trial hole than have the conversation about a variation. If you have an interwar semi here and want a realistic number rather than an optimistic one, that is what [builders in Cranleigh](/areas/cranleigh) who know the local ground should be giving you.",
      },
    ],
    faqs: [
      {
        question: "How deep do foundations need to be for an extension on a 1930s semi?",
        answer:
          "The general minimum is 0.9m, but Cranleigh sits largely on Weald Clay, which is highly shrink–swell reactive. Near a mature high-water-demand tree such as an oak, NHBC guidance can require 2.5m or more. The original house's footings are usually well under half a metre and are no guide at all to what you will need. Dig a trial hole before agreeing a fixed price.",
      },
      {
        question: "Do I need a party wall agreement to extend a semi-detached house?",
        answer:
          "Almost certainly some form of notice. If you cut into the shared wall you need a party structure notice with two months' notice. If you dig within three metres of the neighbour's house and deeper than their foundations you need an adjacent excavation notice with one month's notice. If the neighbour does not respond within 14 days that counts as dissent and surveyors get appointed.",
      },
      {
        question: "Can I build an extension over a drain?",
        answer:
          "Often yes, by encasing it or bridging it with a lintel, if it is shallow, sound and building control accept it. Otherwise the run gets diverted around the new footprint. If it is a public sewer you need a formal build-over agreement with the water company, which adds weeks. Lift the manhole covers before the price is agreed, not after.",
      },
      {
        question: "Is removing a chimney breast a big job?",
        answer:
          "It is routine, but it is notifiable to building control because it is structural. The stack above has to be supported on brackets or a beam, or taken down entirely, and where the stack is shared with the neighbouring house it is a party wall matter too. Half-removals that leave an unsupported stack upstairs are a common defect found by buyers' surveyors.",
      },
      {
        question: "Why do extension quotes for the same job vary so much?",
        answer:
          "Usually foundations and drains. A builder who has assumed 0.9m foundations and no drain diversion will quote considerably less than one who has allowed for 2m near a tree and a diversion — and will raise a variation when the ground says otherwise. Ask every quote to state the assumed foundation depth and the drainage strategy in writing, then compare like with like.",
      },
    ],
    art: BLOG_ART["extending-1930s-semi-cranleigh"],
  },
  {
    slug: "bathroom-fitting-cost-cranleigh",
    title: "What a bathroom fitting costs in Cranleigh, and what changes the price",
    category: "Bathrooms",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Bathroom Fitting Cost Cranleigh | 2026 Price Guide",
    metaDescription:
      "A full bathroom refit in Cranleigh starts around £9,000. What moves the number is not the suite — it is whether the pipework, the floor and the layout move with it.",
    excerpt:
      "A complete bathroom refit here starts around £9,000. The suite you choose is rarely what decides the final figure — moving the soil pipe, lifting the floor and discovering what is behind the old tiles is.",
    imageAlt:
      "Illustration of a bathroom in section showing the soil pipe run, a stud wall being opened up, tanking membrane behind the tiles in amber, and a cost scale rising from a like-for-like swap to a full reconfiguration",
    related: [
      "tiles-are-not-waterproof",
      "building-control-completion-certificate",
      "extension-value-cranleigh",
      "wet-rooms-cranleigh-cottage",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A complete refit — strip-out, new suite, tiling, plastering, lighting and decoration — **starts from around £9,000** with us.",
          "The **suite** is usually a small part of the number. **Moving the soil pipe** is a big part of it.",
          "**Like-for-like** replacement is the cheap version. **Reconfiguring the layout** is a different job with a different price.",
          "Waterproofing behind the tiles is not optional and is where cheap quotes are cheap — [tiles are not waterproof](/blog/tiles-are-not-waterproof).",
          "A second bathroom or en-suite is one of the most reliable value-adding things you can do to a house here.",
        ],
      },
      {
        type: "p",
        text: "\"How much for a new bathroom?\" is the hardest question we get, because the honest answer ranges over a factor of three and it depends on things the person asking cannot see. So here is what actually drives it.",
      },
      { type: "h2", text: "The starting number" },
      {
        type: "p",
        text: "A complete bathroom refit with us **starts from around £9,000**. That is a whole job, not a suite: strip-out and disposal, first and second fix plumbing, electrics, plastering, tiling, the suite and brassware, lighting, extract ventilation and decoration, done by one team from start to finish. It is the figure on our [pricing page](/pricing) and it is a starting point, not an average.",
      },
      {
        type: "p",
        text: "What takes it up from there is, in rough order of impact:",
      },
      {
        type: "table",
        head: ["What changes", "Effect on price", "Why"],
        rows: [
          ["**Moving the WC**", "Large", "The soil pipe has to move. That often means lifting the floor, cutting joists (with an engineer's say-so), and new external pipework."],
          ["**Reconfiguring the layout**", "Large", "Everything moves — supply, waste, electrics, and usually a stud wall or two."],
          ["**Wet room / level-access shower**", "Large", "Floor build-up, falls to a linear drain, and full tanking. A different construction, not a different fitting."],
          ["**Tile size and material**", "Medium", "Large-format porcelain needs a flatter substrate and more skilled setting-out. Natural stone needs sealing and heavier support."],
          ["**Underfloor heating**", "Medium", "Adds a floor build-up, a manifold or mat, and a controls circuit."],
          ["**The suite itself**", "Small to medium", "The spread between a decent mid-range suite and a very good one is smaller than people expect, and it is the bit you can control at the end."],
          ["**Brassware**", "Surprisingly large if you let it", "This is where budgets quietly vanish. A single shower valve can be £200 or £1,800."],
        ],
        caption: "The pattern is consistent: what moves the price is what has to be moved, not what gets installed.",
      },
      {
        type: "quote",
        text: "If you keep the WC where it is, we are refitting a bathroom. If you move it two metres, we are doing joinery, drainage and structural work with a bathroom on top. Same room, different job, and the price reflects that.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "The three tiers, honestly described" },
      {
        type: "table",
        head: ["Tier", "What it is", "Rough position"],
        rows: [
          ["Like-for-like refit", "Everything stays where it is. New suite, new tiling, new lighting, replastered and decorated.", "The £9,000 starting point"],
          ["Refit with modest changes", "Bath out, larger shower in; basin moves a metre; new extract; underfloor heating.", "Meaningfully above the starting point"],
          ["Full reconfiguration or wet room", "Layout redesigned, WC moved, walls moved, level-access shower with full tanking.", "Substantially above — a different scope of work"],
        ],
        caption: "Every quote you receive should tell you which of these it is. If it does not, that is the first question to ask.",
      },
      { type: "h2", text: "What the cheap quote is leaving out" },
      {
        type: "p",
        text: "Bathrooms are the easiest room in the house to quote cheaply, because most of what makes one last is invisible when it is finished. The things that reliably go missing from a low quote:",
      },
      {
        type: "ul",
        items: [
          "**Waterproofing.** A tanking system behind the tiles in the wet zones. Tiles and grout are not a waterproof layer, and the failure shows up as a stain on a ceiling two years later — the whole argument is in [tiles are not waterproof](/blog/tiles-are-not-waterproof).",
          "**A proper substrate.** Tile backer board rather than standard plasterboard in the shower, and a floor that is stiff enough not to crack the grout.",
          "**Extract ventilation** that meets the required rate and actually vents outside rather than into the loft. This is a building regulations matter, not a preference.",
          "**Electrical zoning.** Bathrooms have specific requirements for what fitting can go where, and the work is notifiable under Part P.",
          "**Making good.** Plastering, decoration and the strip of floor outside the door where the old tiles finished.",
          "**Disposal.** A bathroom strip-out fills a skip, and skips cost money.",
        ],
      },
      {
        type: "callout",
        title: "The saving",
        text: "Ask for the quote **itemised by trade** rather than as one figure. It takes a good builder ten minutes and it makes the comparison honest: you can see immediately whether the cheap quote is cheaper because it is efficient or because it has no tanking, no backer board and no extract fan in it. That single request is worth more than any amount of haggling.",
      },
      { type: "h2", text: "Where to spend and where not to" },
      {
        type: "p",
        text: "After a lot of these, the pattern is fairly clear.",
      },
      { type: "h3", text: "Worth spending on" },
      {
        type: "ul",
        items: [
          "**The shower valve and the pipework behind it.** It is the most-used item in the room and the most expensive to replace once tiled in.",
          "**Waterproofing.** Non-negotiable.",
          "**The extract fan.** A quiet, effective fan on a humidistat is the difference between a bathroom that stays fresh and one that grows mould in the grout.",
          "**Tiling labour.** The same tiles look completely different depending on the setting-out, and setting-out is skill, not material cost.",
          "**Lighting.** A good scheme with the right IP rating transforms a small room more cheaply than anything else on this list.",
        ],
      },
      { type: "h3", text: "Rarely worth it" },
      {
        type: "ul",
        items: [
          "**Very expensive sanitaryware.** A mid-range ceramic WC and basin from a good manufacturer performs the same as one costing three times as much.",
          "**Fashionable tile formats** that will date faster than the bathroom wears out.",
          "**Complex shower enclosures** with lots of moving parts and seals. Simple is more reliable and usually looks better.",
        ],
      },
      { type: "h2", text: "Does it add value?" },
      {
        type: "p",
        text: "A **second** bathroom or an en-suite is one of the most reliable value-adding changes to a house in this area — it consistently ranks near the top of what buyers ask for, and it is cheap relative to its effect. Replacing a perfectly serviceable existing bathroom adds much less; it makes the house easier to sell rather than worth more. The mechanism, and the ceiling-price test that governs all of it, is in [does an extension add value in Cranleigh](/blog/extension-value-cranleigh).",
      },
      {
        type: "p",
        text: "One point on paperwork: adding a bathroom or WC in a room that never had one is **notifiable to building control**, and the electrical work is notifiable under Part P. Get the certificates and keep them — a missing certificate is a problem at the point of sale, as set out in [what a completion certificate is actually for](/blog/building-control-completion-certificate).",
      },
      {
        type: "p",
        text: "We quote bathrooms itemised, we tank the wet zones as standard, and we would rather tell you the honest number for moving the WC than quote for not moving it and raise it later. If you want a bathroom priced properly, that is a conversation to have with [builders in Cranleigh](/areas/cranleigh) who will still be here if the shower valve fails.",
      },
    ],
    faqs: [
      {
        question: "How much does a new bathroom cost in Cranleigh?",
        answer:
          "A complete refit — strip-out, new suite, tiling, plastering, lighting, ventilation and decoration — starts from around £9,000. What takes it higher is moving the WC, reconfiguring the layout, or building a level-access wet room, rather than the choice of suite.",
      },
      {
        question: "Why does moving the toilet cost so much?",
        answer:
          "Because the soil pipe has to move with it. That usually means lifting the floor, notching or cutting joists — which needs structural sign-off — and running new external pipework at the right fall. It turns a bathroom refit into a drainage and joinery job with a bathroom on top.",
      },
      {
        question: "What should be in a bathroom quote that is often missing?",
        answer:
          "Tanking to the wet zones, tile backer board rather than plasterboard in the shower, an extract fan meeting the required rate and vented outside, Part P notifiable electrical work, making good and decoration, and skip hire. Ask for the quote itemised by trade and these become visible immediately.",
      },
      {
        question: "Does a new bathroom add value to a house?",
        answer:
          "A second bathroom or en-suite reliably does — it is consistently near the top of what buyers ask for and is cheap relative to its effect. Replacing an existing, serviceable bathroom mostly makes the house easier to sell rather than worth more.",
      },
      {
        question: "Do I need building control for a new bathroom?",
        answer:
          "If you are adding a bathroom or WC to a room that did not have one, yes. The electrical work is notifiable under Part P in all cases, and the ventilation has to meet the required extract rate. Keep the certificates — they are what a buyer's solicitor asks for.",
      },
    ],
    art: BLOG_ART["bathroom-fitting-cost-cranleigh"],
  },
  {
    slug: "bat-surveys-timing-cranleigh",
    title: "Bat surveys in Cranleigh: why timing can cost you a year",
    category: "Planning & surveys",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Bat Survey Timing Cranleigh | Why It Can Cost You A Year",
    metaDescription:
      "Bat emergence surveys can only be done May to September. Miss the season on a barn or roof conversion and your project waits until the following May.",
    excerpt:
      "Of everything that delays a building project, this is the one with no workaround. Emergence surveys can only be done in a specific window, and if you miss it, no amount of money brings it forward.",
    imageAlt:
      "Illustration of a twelve-month calendar strip with May to August highlighted in amber as the optimal survey window, September shown as sub-optimal, and a barn roof with a bat silhouette above it",
    related: [
      "removing-chimney-capping-flue-cranleigh",
      "cranleigh-settlement-boundary",
      "cranleigh-buildings-of-local-merit",
      "trees-and-foundation-depth-cranleigh",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "A **preliminary roost assessment** can be done at any time of year. It is the daytime inspection that decides whether anything further is needed.",
          "**Emergence and re-entry surveys** can only be done **May to September**, with **May to August optimal** and September sub-optimal, per the Bat Conservation Trust's Good Practice Guidelines.",
          "Where more than one visit is required, they must be **at least three weeks apart** — so a two-visit programme is a two-month programme, minimum.",
          "All UK bat species and their roosts are **protected by law**, whether or not bats are present at the time.",
          "Miss the window on a barn, an outbuilding or a roof conversion and the honest answer is **next May**. There is no expedited option.",
        ],
      },
      {
        type: "p",
        text: "Most delays in a building project can be bought off. You can pay for a faster survey, a bigger team, an expedited service. This one you cannot. Bats emerge when bats emerge, and if the season has closed, the season has closed.",
      },
      {
        type: "p",
        text: "Around Cranleigh this matters more than it does in most places, because of what people are converting. Barns, stables, outbuildings, old roofs with gaps under the tiles and behind the fascias — the buildings that make this area attractive to live in are the same buildings bats like.",
      },
      { type: "h2", text: "When you will be asked for one" },
      {
        type: "p",
        text: "A planning authority will typically require bat survey information where the proposal affects:",
      },
      {
        type: "ul",
        items: [
          "**A barn, stable or agricultural building** being converted — the highest-risk category by some distance.",
          "**A roof**, where it is being stripped, altered, insulated between rafters, or converted into living space.",
          "**Soffits, fascias, bargeboards and hanging tile**, all of which are common roost features.",
          "**A building near woodland, water or mature trees** — which in this parish is a great many of them.",
          "**Mature trees** themselves, where they have cavities, splits or lifting bark and are to be felled or heavily pruned.",
          "**Older and traditional buildings** generally, especially where the roof void is open and undisturbed.",
        ],
      },
      {
        type: "p",
        text: "The trigger is usually the validation checklist on the planning application. You find out you need a survey when the council tells you the application is invalid without one — which is precisely the wrong moment, because by then you have already lost weeks and the season may have moved.",
      },
      { type: "h2", text: "The two stages, and the calendar that governs them" },
      { type: "h3", text: "Stage one: preliminary roost assessment" },
      {
        type: "p",
        text: "A daytime inspection by an ecologist, looking at the building for potential roost features and for evidence — droppings, staining, feeding remains. This can be done **at any time of year**, including December. It produces one of three outcomes: negligible potential (no further work), some potential (further surveys needed), or evidence of a roost (further surveys and probably a licence).",
      },
      { type: "h3", text: "Stage two: emergence and re-entry surveys" },
      {
        type: "p",
        text: "Ecologists watch the building at dusk as bats emerge, and at dawn as they return. This is the part that is season-bound.",
      },
      {
        type: "table",
        head: ["Month", "Preliminary assessment", "Emergence / re-entry survey"],
        rows: [
          ["January – April", "Yes", "**No**"],
          ["May – August", "Yes", "**Yes — optimal**"],
          ["September", "Yes", "Sub-optimal, but possible"],
          ["October – December", "Yes", "**No**"],
        ],
        caption: "Per the Bat Conservation Trust's Bat Surveys for Professional Ecologists: Good Practice Guidelines. July and August visits are what evidence maternity roosts, so a programme that only samples May may not be accepted.",
      },
      {
        type: "p",
        text: "Two further constraints turn this from a date into a programme. Where more than one visit is required — and for a building with moderate or high potential, two or three is normal — the visits must be **separated by at least three weeks**, because roost use changes across the season. And surveys are weather-dependent: a cold, wet or windy night does not count and has to be repeated.",
      },
      {
        type: "callout",
        title: "The arithmetic that ends projects",
        text: "A building with moderate roost potential needs a preliminary assessment plus two emergence surveys three weeks apart, with weather contingency. Start that in **early May** and you have a report in **July**. Start it in **September** and the second visit cannot happen — you are waiting for **next May**. One month's difference in when you commission the ecologist can be a difference of eight months in when you start on site.",
      },
      {
        type: "quote",
        text: "I have had to tell a client in October that his barn conversion was starting the following July, and there was nothing anyone could do with money to change it. That conversation is why I now ask about bats at the first meeting, before we talk about anything else.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "If bats are found" },
      {
        type: "p",
        text: "It is not the end of the project. All UK bat species are protected — it is an offence to deliberately kill, injure or disturb them, or to damage or destroy a breeding site or resting place, **whether or not bats are present at the time**. But protection is not prohibition.",
      },
      {
        type: "ol",
        items: [
          "The ecologist designs **mitigation** — usually retaining or replacing the roost, with bat access tiles, a bat loft, or purpose-built boxes.",
          "Where the work will affect a roost, a **European Protected Species licence** is applied for from Natural England, supported by the survey work and the mitigation plan.",
          "The work is then carried out **under the licence**, often with timing restrictions — no roof work during the maternity season, for instance — and sometimes with an ecologist present at key stages.",
        ],
      },
      {
        type: "p",
        text: "The licence process takes weeks and has its own fee, and the timing restrictions are another thing to build into the programme. But schemes get consented and built. What does not work is doing the work first and asking afterwards: this is criminal law rather than planning law, and ignorance of a roost you were told to survey for is not a defence anyone wants to test.",
      },
      { type: "h2", text: "How to stay ahead of it" },
      {
        type: "ol",
        items: [
          "**Ask about bats at the first meeting**, before the design work starts. If the project involves a barn, an outbuilding or a roof, assume a survey will be wanted until an ecologist says otherwise.",
          "**Book the preliminary roost assessment in winter.** It can be done any time, it is the cheaper of the two stages, and its outcome tells you whether you are on the clock.",
          "**If further surveys are needed, book them for May.** Not June, not July — May, so you have the rest of the season as contingency for bad weather.",
          "**Build the ecology programme into the planning programme**, alongside the [party wall notices](/blog/party-wall-notice-timing) and any [tree work notice in the conservation area](/blog/cranleigh-conservation-area-consent), which also runs to six weeks.",
          "**Budget for it properly.** A preliminary assessment is a few hundred pounds; a full survey programme with a licence application runs into the low thousands. Both are trivial next to a year of delay.",
        ],
      },
      {
        type: "p",
        text: "The single most useful thing a builder can do on a barn conversion around here is ask the bat question in October rather than in April. We ask it early, and we would rather lose a fortnight at the start than a season in the middle. That kind of local sequencing knowledge is a large part of what using [builders in Cranleigh](/areas/cranleigh) is actually for.",
      },
    ],
    faqs: [
      {
        question: "When can bat surveys be carried out?",
        answer:
          "A preliminary roost assessment — the daytime inspection — can be done at any time of year. Emergence and re-entry surveys can only be done between May and September, with May to August considered optimal and September sub-optimal under the Bat Conservation Trust's Good Practice Guidelines. Where several visits are needed they must be at least three weeks apart.",
      },
      {
        question: "Do I need a bat survey for a barn conversion in Cranleigh?",
        answer:
          "Almost certainly. Barns, stables and agricultural buildings are the highest-risk category for roosts, and Waverley's validation checklist will normally require survey information before an application is valid. Commission the preliminary assessment in winter so you know where you stand before the season opens.",
      },
      {
        question: "What happens if bats are found in my roof?",
        answer:
          "The project continues, with mitigation. The ecologist designs a scheme to retain or replace the roost — bat access tiles, a bat loft, or boxes — and where the work affects a roost you apply to Natural England for a European Protected Species licence. Expect timing restrictions, particularly around the maternity season, and expect the licence to take weeks.",
      },
      {
        question: "Can I pay to have a bat survey done faster?",
        answer:
          "No. This is the one delay money does not solve. Emergence surveys depend on bats being active, which happens between May and September, and repeat visits must be three weeks apart. Miss the window and the honest answer is the following May.",
      },
      {
        question: "How much does a bat survey cost?",
        answer:
          "A preliminary roost assessment is typically a few hundred pounds. A full programme of emergence surveys, a mitigation design and a licence application runs into the low thousands. Both are small compared with the cost of a project sitting idle for a season.",
      },
    ],
    art: BLOG_ART["bat-surveys-timing-cranleigh"],
  },
  {
    slug: "tiles-are-not-waterproof",
    title: "Tiles are not waterproof, and why that matters",
    category: "Bathrooms",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Are Tiles Waterproof? | Why Bathrooms Need Tanking",
    metaDescription:
      "Tiles and grout are water-resistant, not waterproof. The waterproof layer is the tanking behind them — and it is the first thing a cheap bathroom quote leaves out.",
    excerpt:
      "The most common bathroom failure we are called to is not a leaking pipe. It is water going straight through the grout, into the wall behind, and appearing on a ceiling downstairs eighteen months later.",
    imageAlt:
      "Illustration of a shower wall in section: tiles and grout on the surface with water passing through the grout joints, an amber tanking membrane behind them stopping it, and the wall board and timber stud beyond staying dry",
    related: [
      "bathroom-fitting-cost-cranleigh",
      "trickle-vents-approved-document-f",
      "building-control-completion-certificate",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Tiles are waterproof. **Grout is not.** Grout is a porous cement-based material and water passes through it steadily.",
          "The waterproof layer in a shower is the **tanking system behind the tiles**, not the tiles themselves.",
          "**Standard plasterboard is the wrong substrate** for a shower enclosure. Tile backer board is the right one.",
          "Failures show up **twelve to twenty-four months later**, as a stain on a ceiling or a soft patch at the base of a wall — long after the tiler has gone.",
          "Tanking a shower properly is a small part of a bathroom budget. Rebuilding a floor is not.",
        ],
      },
      {
        type: "p",
        text: "This is the most useful hundred words in any bathroom conversation, so here they are up front. Water gets through grout. It always has. Grout is a cement-based, porous material with a fine capillary structure, and a shower puts water against it under pressure for an hour a day, every day, for fifteen years. Sealing it helps and wears off. The tile is impervious; the joint between the tiles is not.",
      },
      {
        type: "p",
        text: "Which means: whatever is behind the tiles is what is keeping the water out of your wall. If that is a sheet of standard plasterboard, you have no waterproofing at all — you have a paper-faced gypsum board slowly absorbing water.",
      },
      { type: "h2", text: "What failure actually looks like" },
      {
        type: "p",
        text: "The reason this is so common is that it is invisible for a long time. There is no leak, no drip, no obvious event. Water passes through the grout, wets the board behind, and the board wicks it downward and outward.",
      },
      {
        type: "table",
        head: ["Roughly when", "What you see", "What is happening"],
        rows: [
          ["0 – 12 months", "Nothing. The bathroom looks perfect.", "Board behind the tiles is absorbing water and staying damp between showers."],
          ["12 – 24 months", "A hairline crack in the grout at an internal corner; grout darkening in one spot.", "The board has softened and is moving slightly. Movement cracks the grout, which lets in more water."],
          ["18 – 36 months", "A stain on the ceiling below, or peeling paint on the far side of the wall.", "Water has reached the floor void and is tracking along a joist."],
          ["2 – 5 years", "A tile sounds hollow; the shower tray edge is soft; a musty smell.", "The substrate has failed. The tiles are now held on by adhesive to something with no strength."],
          ["The repair", "Strip the tiles, replace the board, replace anything rotten, re-tile.", "You are paying for the bathroom twice, plus the ceiling below."],
        ],
        caption: "By the time it is visible, the fix is not a tube of sealant. This is why it is worth getting right the first time.",
      },
      {
        type: "quote",
        text: "Nobody has ever called me because the tanking failed. They call because there was no tanking. It is a couple of hundred pounds of material and half a day, in a job costing thousands, and it is the first thing that gets left out when someone is trying to win the work on price.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What a proper shower wall is made of" },
      {
        type: "p",
        text: "Working outward from the stud:",
      },
      {
        type: "ol",
        items: [
          "**A stiff, correctly spaced substrate.** Studs at appropriate centres, with noggins where boards meet. Deflection is what cracks grout.",
          "**Tile backer board** in the wet zone — a cement or foam-cored board that does not degrade when wet — rather than standard or even moisture-resistant plasterboard. Moisture-resistant board is designed for humidity, not for direct wetting.",
          "**A tanking system**: a liquid-applied membrane or a bonded sheet membrane, taken over the whole wet zone, with reinforcing tape bedded into every internal corner and around every pipe penetration.",
          "**A suitable adhesive**, appropriate for the board and for the tile weight.",
          "**Tiles and grout**, with **silicone rather than grout** at every internal corner and change of plane, because those are the joints that move.",
        ],
      },
      {
        type: "p",
        text: "Corners and penetrations are where systems fail, not the middle of a wall. Any tanking product will keep water out of a flat expanse of board. What separates a job that lasts is the reinforcing tape in the corner where the wall meets the tray, and the collar around the shower valve pipework.",
      },
      { type: "h2", text: "Wet rooms are a different animal again" },
      {
        type: "p",
        text: "In a wet room there is no tray to contain the water, so the **floor** becomes part of the waterproofing and the whole floor build-up changes: falls formed to a linear or centre drain, tanking taken across the floor and up the walls as a continuous membrane, and the junction between floor and wall detailed properly.",
      },
      {
        type: "p",
        text: "On a suspended timber floor — which is most Cranleigh houses of any age — this needs proper design, because you are forming falls in a floor that also has to stay stiff. It is entirely doable and it is the reason a wet room costs more than a shower enclosure. Anyone quoting a wet room at shower-enclosure prices has not understood the job.",
      },
      {
        type: "callout",
        title: "The saving",
        text: "Ask one question of every bathroom quote: **\"What tanking system are you using, and how far does it extend?\"** A good answer names a product and describes the zone. A vague answer — \"it'll be fine, the tiles are waterproof\" — has just told you the quote is cheap because the waterproofing is missing. That question costs nothing and is worth thousands.",
      },
      { type: "h2", text: "The other half: ventilation" },
      {
        type: "p",
        text: "Waterproofing stops water going into the wall. It does nothing about the water in the air, and a bathroom generates an enormous amount of it. Without effective extract ventilation, that moisture condenses on the coldest surfaces in the room and you get mould in the grout and on the ceiling — which people then blame on the tiling.",
      },
      {
        type: "p",
        text: "Extract ventilation in a bathroom is a building regulations requirement with a specified rate, and the fan has to actually vent to outside rather than into a loft void. It is the same principle as the [trickle vent argument on windows](/blog/trickle-vents-approved-document-f): a sealed, well-built room needs a designed route for moisture to leave.",
      },
      { type: "h2", text: "If you already suspect a problem" },
      {
        type: "ol",
        items: [
          "**Tap the tiles** around the shower. A hollow note where others sound solid means the adhesive has lost its grip on a failing substrate.",
          "**Press the grout at the internal corners** and at the tray junction. Any softness or movement behind is a bad sign.",
          "**Look at the ceiling below**, and at the wall on the other side, for staining or peeling paint.",
          "**Check the floor at the shower threshold** for softness or springiness.",
          "**Do not just re-grout.** Re-grouting a failing wall hides the symptom for a few months and lets the substrate rot further. If the board behind has gone, the only real fix is to strip and rebuild that wall.",
        ],
      },
      {
        type: "p",
        text: "We tank the wet zones on every bathroom as standard and we itemise it on the quote so you can see it is there. If you are comparing bathroom prices and one is noticeably cheaper, ask that question about tanking before you decide — it is the sort of thing you should be able to check with [builders in Cranleigh](/areas/cranleigh) who expect to be working in this town in ten years' time.",
      },
    ],
    faqs: [
      {
        question: "Are bathroom tiles waterproof?",
        answer:
          "The tiles are. The grout between them is not — it is a porous cement-based material and water passes through it steadily. The waterproof layer in a shower is the tanking membrane behind the tiles, not the tiles themselves.",
      },
      {
        question: "What is tanking and do I need it?",
        answer:
          "Tanking is a waterproof membrane — liquid-applied or a bonded sheet — installed over the substrate before tiling, with reinforcing tape in the corners and collars around pipe penetrations. In a shower enclosure or wet room, yes, you need it. It is a small part of a bathroom budget and it is what prevents the wall behind the tiles failing.",
      },
      {
        question: "Can you tile straight onto plasterboard in a shower?",
        answer:
          "You should not. Standard plasterboard is paper-faced gypsum and degrades when wet, and even moisture-resistant board is designed for humidity rather than direct wetting. A shower enclosure needs tile backer board — cement or foam-cored — with a tanking system over it.",
      },
      {
        question: "How long before a badly waterproofed shower fails?",
        answer:
          "Typically twelve to twenty-four months before anything is visible, and two to five years before the substrate has failed properly. That delay is why the problem is so common — it appears long after the work was signed off and paid for.",
      },
      {
        question: "Can I just re-grout a shower that is leaking into the wall?",
        answer:
          "No. Re-grouting hides the symptom for a few months while the board behind continues to rot. If water has got through and the substrate has softened, the wall has to be stripped back, the board replaced, tanked properly and re-tiled.",
      },
    ],
    art: BLOG_ART["tiles-are-not-waterproof"],
  },
  {
    slug: "trees-and-foundation-depth-cranleigh",
    title: "In Cranleigh, the tree in your garden sets your foundation depth",
    category: "Foundations",
    date: "2026-08-13",
    updated: "2026-09-04",
    seoTitle: "Trees And Foundation Depth Cranleigh | Weald Clay Explained",
    metaDescription:
      "Cranleigh sits on Weald Clay, one of the most shrink-swell reactive soils in England. Near a mature oak, foundations can go from 0.9m to 2.5m — and so can the price.",
    excerpt:
      "The biggest single variable in an extension quote here is not the kitchen or the glazing. It is how deep the hole has to be, and that is decided by the clay under your garden and the tree standing in it.",
    imageAlt:
      "Illustration of a section through a garden showing a mature oak, its root zone spreading through orange clay, and two foundation trenches side by side — a shallow 0.9 metre one and a deep 2.5 metre one marked in amber",
    related: [
      "extending-1930s-semi-cranleigh",
      "cranleigh-conservation-area-consent",
      "party-wall-notice-timing",
      "building-on-weald-clay-cranleigh-footings",
    ],
    body: [
      {
        type: "takeaways",
        items: [
          "Cranleigh sits largely on the **Weald Clay Formation** — stiff, fissured clay with moderate to high shrink–swell potential, among the most reactive soils in England.",
          "Clay shrinks when trees draw moisture out of it and swells when it rewets. Foundations that are too shallow move with it.",
          "The general minimum foundation depth is **0.9m**. Near a mature high-water-demand tree such as an oak, **NHBC Chapter 4.2** can require **2.5m or more**.",
          "The governing figure is the **D/M ratio** — distance to the tree divided by that species' mature height — combined with soil shrinkability.",
          "This is the largest single source of variation between two extension quotes for the same drawing. A trial hole resolves it for a few hundred pounds.",
        ],
      },
      {
        type: "p",
        text: "Two builders quote for the same extension on the same drawing. One comes back at £68,000, the other at £84,000. The homeowner assumes one is greedy or one is cutting corners. Usually neither is true: one has allowed for a 0.9m foundation and the other has allowed for 2.2m, because there is an oak forty feet from the corner of the proposed footprint.",
      },
      {
        type: "p",
        text: "Understanding this one thing will tell you more about why building quotes differ around here than anything else you could read.",
      },
      { type: "h2", text: "What the ground under Cranleigh is doing" },
      {
        type: "p",
        text: "Cranleigh sits largely on the **Weald Clay Formation**. It is a thick, highly plastic clay, and it is one of the more shrink–swell reactive soils in the country. The behaviour is straightforward: the clay minerals absorb water and swell, and lose water and shrink. The volume change is significant and it is seasonal.",
      },
      {
        type: "p",
        text: "Left alone, that seasonal movement happens in the top metre or so and everything below stays fairly stable. Put a large tree next to it and the picture changes. A mature tree draws a great deal of water out of the soil over a summer, from a root zone that extends far wider than the canopy and deeper than people expect. The clay in that zone shrinks — not just at the surface, but to depth.",
      },
      {
        type: "p",
        text: "A foundation sitting above the depth of that seasonal movement moves with it: down in a dry summer, back up over a wet winter. That cycle is what cracks walls. It is also what happens in reverse when a tree is **removed** — the clay rehydrates and heaves, which can be more damaging than the shrinkage was.",
      },
      {
        type: "callout",
        title: "Do not fell the tree to solve the problem",
        text: "Removing a mature tree next to a house on shrinkable clay causes **heave** as the ground rehydrates over the following years, and heave is harder to design for than settlement. It may also be illegal — trees in the [Cranleigh Conservation Area](/blog/cranleigh-conservation-area-consent) need six weeks' written notice to Waverley, and a Tree Preservation Order makes it an offence. Design for the tree; do not try to remove the design problem.",
      },
      { type: "h2", text: "How the depth is actually decided" },
      {
        type: "p",
        text: "The standard reference is **NHBC Standards Chapter 4.2, Building Near Trees**, and it works on three inputs.",
      },
      {
        type: "ol",
        items: [
          "**The shrinkability of the soil** — low, medium or high, determined from the plasticity of the clay. Weald Clay sits at the reactive end.",
          "**The water demand of the tree species.** Oak, elm, willow and poplar are high demand. Others are moderate or low. It is the species, not the size today, that matters.",
          "**The D/M ratio** — the distance from the tree to the foundation (D), divided by that species' **mature** height (M). A young oak is assessed on the height an oak reaches, not the height it is now.",
        ],
      },
      {
        type: "table",
        head: ["Situation", "Indicative foundation depth"],
        rows: [
          ["No influencing trees, low shrinkability", "**0.9m** — the general minimum"],
          ["Low water demand species, low shrinkability soil", "**0.9m** may be sufficient"],
          ["Moderate demand species at moderate distance, medium shrinkability", "Typically **1.2 – 1.8m**"],
          ["High demand species such as oak, high shrinkability clay, at 0.5–1× mature height away", "**2.5 – 3.0m**"],
        ],
        caption: "Indicative only, from NHBC Chapter 4.2 guidance. Your actual depth comes from an engineer working from a site investigation, not from a table on a website.",
      },
      {
        type: "quote",
        text: "The tree that decides your foundation is often not in your garden. It is the neighbour's oak, or the one on the verge that the council owns, and you cannot touch either of them. Measure the distance to every mature tree within about thirty metres, not just your own.",
        attribution: "Paul Martyn, P Martyn Co Ltd",
      },
      { type: "h2", text: "What the depth does to the price" },
      {
        type: "p",
        text: "Depth does not scale the cost linearly. It changes the method.",
      },
      {
        type: "ul",
        items: [
          "**Up to about 1.2m**: conventional trench fill. A digger, a day or two, and concrete. Straightforward.",
          "**1.2m to about 2.5m**: deep trench fill. Considerably more concrete, more spoil to cart away, and trench support for safety. Costs rise steeply with depth because the volume of concrete rises with it.",
          "**Beyond about 2.5m**, or on a tight site: **piled foundations with ground beams**, and often a suspended floor with a void beneath so the slab is not sitting on the moving clay. A different specialist, a different programme and a different price.",
          "**Clay heave protection** — compressible material to the sides of the foundation and under ground beams — where the design has to allow for the ground swelling.",
        ],
      },
      {
        type: "p",
        text: "So the honest answer to \"how much will the foundations cost\" is that it depends on a number nobody has measured yet. Which is exactly why the next section matters.",
      },
      { type: "h2", text: "The trial hole, and why it is the best money in the project" },
      {
        type: "callout",
        title: "The saving",
        text: "A trial hole costs a few hundred pounds and takes an afternoon. It tells you the depth of the existing foundations, the soil profile, the water table, and whether there is anything unexpected down there. It turns the single largest variable in the project into a known number — which means the quote you sign is a **price**, not an estimate that will be revised once the hole is open and the digger is on hire.",
      },
      {
        type: "p",
        text: "If you take one practical thing from this post, take that. Almost every dispute we hear about between a homeowner and a builder over a variation traces back to something the ground did that nobody investigated. A fixed price is only as fixed as the assumptions underneath it, and this is the assumption that moves.",
      },
      { type: "h2", text: "The checklist before you accept a quote" },
      {
        type: "ol",
        items: [
          "**Identify every mature tree within roughly thirty metres**, including neighbours' trees and street trees, and identify the species.",
          "**Check for Tree Preservation Orders** and whether the site is in the conservation area, where a six-week notice applies to tree work.",
          "**Get a trial hole dug** and, where the site warrants it, a soil investigation with plasticity testing.",
          "**Have a structural engineer specify the foundation** from that evidence — £1,500–£3,000 covers steel and foundation design, and it is not the place to economise.",
          "**Ask every quote in writing what foundation depth it assumes.** This is the single question that makes two quotes comparable.",
          "**Ask what happens if the depth turns out to be greater** — how the variation is calculated, and at what rate.",
        ],
      },
      {
        type: "p",
        text: "We would rather dig a hole in your garden in week one than have a difficult conversation in week six, and we state the assumed depth on our quotations so you can compare them honestly against anyone else's. Knowing what the ground does here is not general building knowledge — it is local knowledge, and it is a large part of why it is worth using [builders in Cranleigh](/areas/cranleigh) on Weald Clay.",
      },
    ],
    faqs: [
      {
        question: "How deep do foundations need to be near a tree?",
        answer:
          "It depends on the soil's shrinkability, the tree species' water demand, and the distance to the tree relative to that species' mature height. The general minimum is 0.9m. On high-shrinkage clay near a high-water-demand species such as oak, NHBC Chapter 4.2 guidance can indicate 2.5 to 3.0m. Your actual depth should come from an engineer working from a site investigation.",
      },
      {
        question: "What soil is Cranleigh built on?",
        answer:
          "Largely the Weald Clay Formation — a stiff, fissured, highly plastic clay with moderate to high shrink–swell potential, among the most reactive soils in England. It swells when wet and shrinks when dry, and mature trees drawing water out of it are what drives the seasonal movement that damages shallow foundations.",
      },
      {
        question: "Should I cut down the tree so I can have shallower foundations?",
        answer:
          "No. Removing a mature tree from shrinkable clay next to a building causes heave as the ground rehydrates over subsequent years, which is harder to design for than settlement. It may also be unlawful — conservation area trees need six weeks' notice to Waverley and a Tree Preservation Order makes felling an offence. Design for the tree instead.",
      },
      {
        question: "Why do two builders quote such different prices for the same extension?",
        answer:
          "Most often because they have assumed different foundation depths. The difference between 0.9m of trench fill and 2.2m across a 25m² footprint is several times the concrete, much more spoil to remove and trench support. Ask every quote to state its assumed depth in writing, and ask how a variation would be priced if the ground says otherwise.",
      },
      {
        question: "What is a trial hole and is it worth paying for?",
        answer:
          "It is an excavation dug before work starts to reveal the existing foundation depth, the soil profile and the water table. It costs a few hundred pounds and an afternoon, and it converts the largest unknown in the project into a number. On Weald Clay near mature trees it is consistently the best-value spend in the whole job.",
      },
    ],
    art: BLOG_ART["trees-and-foundation-depth-cranleigh"],
  },
];
