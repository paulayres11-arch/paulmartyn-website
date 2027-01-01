import type { ReactNode } from "react";

/**
 * The blog infographics, one per post slug.
 *
 * These used to sit inline in blogPosts.tsx. They were moved out on
 * 2026-09-04 when the posts were rewritten long-form: a 2,000-word post plus a
 * 100-line SVG in the same object made the file impossible to edit safely, and
 * the automation that writes a post every other day has to edit that file.
 * Art here, words there.
 *
 * Every image is an ORIGINAL drawn as inline SVG. Nothing is lifted from the
 * web — reusing stock or press photography on a commercial site is a real legal
 * exposure, and these are cheap to draw and sharper at any size than a bitmap.
 * House style is dark slate with an amber accent and the brand name in the
 * corner, per the blog brief.
 */
export const BLOG_ART: Record<string, ReactNode> = {
  "nhbc-warranty-defective-premises-act": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="nwSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e4ecd8" />
          </linearGradient>
          <linearGradient id="nwGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb06e" /><stop offset="1" stopColor="#6c8f4e" />
          </linearGradient>
          <linearGradient id="nwBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="nwRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6c7880" /><stop offset="1" stopColor="#3f474d" />
          </linearGradient>
          <radialGradient id="nwRing1" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e08a2b" stopOpacity=".5" /><stop offset="1" stopColor="#e08a2b" stopOpacity=".12" />
          </radialGradient>
          <radialGradient id="nwRing2" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e08a2b" stopOpacity=".22" /><stop offset="1" stopColor="#e08a2b" stopOpacity=".04" />
          </radialGradient>
          <radialGradient id="nwRing3" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#8fa0a8" stopOpacity=".16" /><stop offset="1" stopColor="#8fa0a8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="150" fill="url(#nwSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#1f2a30">Ten years of cover is really three things</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#48555c">and the legal backstop behind it just got longer</text>

        <rect y="150" width="400" height="190" fill="url(#nwGrass)" />

        {/* concentric cover zones: statutory backstop (dashed), NHBC insurance, builder warranty */}
        <circle cx="150" cy="215" r="140" fill="url(#nwRing3)" />
        <circle cx="150" cy="215" r="140" fill="none" stroke="#56646b" strokeWidth="1.2" strokeDasharray="5 5" opacity=".6" />
        <circle cx="150" cy="215" r="95" fill="url(#nwRing2)" />
        <circle cx="150" cy="215" r="95" fill="none" stroke="#e08a2b" strokeWidth="1" opacity=".45" />
        <circle cx="150" cy="215" r="55" fill="url(#nwRing1)" />
        <circle cx="150" cy="215" r="55" fill="none" stroke="#e08a2b" strokeWidth="1.4" opacity=".75" />

        {/* the house the cover wraps around */}
        <path d="M85,175 L150,105 L215,175 Z" fill="url(#nwRoof)" stroke="#2f363b" strokeWidth="1.2" />
        <rect x="185" y="118" width="13" height="32" fill="#9d6044" stroke="#6b3f2d" strokeWidth="1" />
        <rect x="100" y="175" width="100" height="80" fill="url(#nwBrick)" stroke="#6b3f2d" strokeWidth="1" />
        <rect x="110" y="190" width="20" height="20" fill="#cfe3ee" stroke="#6b3f2d" strokeWidth="1" />
        <rect x="170" y="190" width="20" height="20" fill="#cfe3ee" stroke="#6b3f2d" strokeWidth="1" />
        <rect x="138" y="215" width="22" height="40" fill="#2f363b" />
        <circle cx="155" cy="236" r="1.4" fill="#e8e4dc" />

        {/* legend */}
        <circle cx="300" cy="140" r="5" fill="#e08a2b" opacity=".85" />
        <text x="312" y="137" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#1f2a30">YEARS 1–2</text>
        <text x="312" y="149" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fill="#48555c">Builder fixes it</text>

        <circle cx="300" cy="195" r="5" fill="#e08a2b" opacity=".45" />
        <text x="312" y="192" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#1f2a30">YEARS 3–10</text>
        <text x="312" y="204" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fill="#48555c">NHBC insures it</text>

        <circle cx="300" cy="250" r="5" fill="none" stroke="#56646b" strokeWidth="1.3" strokeDasharray="2 2" />
        <text x="312" y="247" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#1f2a30">AFTER THAT</text>
        <text x="312" y="259" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fill="#48555c">DPA — up to 15 yrs</text>

        <rect y="340" width="400" height="60" fill="#1f2a30" />
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">A warranty, then a longer legal backstop</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.2" fill="#8fa0a8">Source: NHBC Buildmark policy booklet; Defective Premises Act 1972 s.2A; Building Safety Act 2022 s.135</text>
        <text x="376" y="358" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "retaining-walls-sloping-gardens-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rwSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e4ecd8" />
          </linearGradient>
          <linearGradient id="rwGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb06e" /><stop offset="1" stopColor="#6c8f4e" />
          </linearGradient>
          <linearGradient id="rwClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b98a68" /><stop offset="1" stopColor="#8f6244" />
          </linearGradient>
          <linearGradient id="rwWall" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a9198" /><stop offset="1" stopColor="#5c646b" />
          </linearGradient>
          <linearGradient id="rwGravel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d8d4c6" /><stop offset="1" stopColor="#b6b2a2" />
          </linearGradient>
          <linearGradient id="rwPatio" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cdc4b4" /><stop offset="1" stopColor="#aca290" />
          </linearGradient>
          <linearGradient id="rwWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb6d6" stopOpacity=".9" /><stop offset="1" stopColor="#7fb6d6" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="78" fill="url(#rwSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#1f2a30">A slope only looks simple</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#48555c">until the wall holding it back has to do the work</text>

        {/* house gable, upper left, sitting on the higher ground */}
        <rect x="26" y="40" width="70" height="40" fill="#e9e3d6" stroke="#9a948a" strokeWidth="1" />
        <path d="M22,40 L61,14 L100,40 Z" fill="#6c7880" stroke="#3f474d" strokeWidth="1" />
        <rect x="40" y="56" width="14" height="24" fill="#4a565d" />
        <rect x="68" y="52" width="16" height="14" fill="#cfe3ee" stroke="#3f474d" strokeWidth="1" />

        {/* upper lawn, sloping down to the wall */}
        <path d="M0,78 H400 V118 Q 330,104 230,112 Q150,120 90,134 L0,150 Z" fill="url(#rwGrass)" />
        <path d="M30,96 q10,-4 20,0 M130,104 q10,-4 20,0 M190,112 q10,-4 20,0" stroke="#5a7a3e" strokeWidth="1.2" fill="none" opacity=".55" />

        {/* ground cutaway: clay behind the wall, drainage zone, wall, lower patio */}
        <rect x="0" y="150" width="400" height="190" fill="url(#rwClay)" />
        <path d="M0,150 q60,10 120,2 q70,-9 140,4 q80,13 140,-2" fill="none" stroke="#7a553a" strokeWidth="1" opacity=".5" />
        <path d="M20,180 q70,10 150,0 M10,215 q80,12 170,-2 M30,250 q70,8 140,-2 M15,285 q75,10 155,0" stroke="#7a553a" strokeWidth="1" opacity=".4" fill="none" />
        <text x="18" y="172" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#4a362a" letterSpacing=".3">WEALD CLAY</text>

        {/* drainage zone behind wall: gravel + perforated land drain */}
        <rect x="150" y="150" width="30" height="150" fill="url(#rwGravel)" stroke="#9a9484" strokeWidth="1" />
        {Array.from({ length: 18 }).map((_, i) => (
          <circle key={`gv-${i}`} cx={156 + (i % 3) * 9} cy={158 + Math.floor(i / 3) * 16} r="3" fill="#c7c2b0" stroke="#9a9484" strokeWidth=".4" />
        ))}
        <rect x="156" y="286" width="18" height="9" rx="4.5" fill="#3f474d" stroke="#202427" strokeWidth="1" />
        <circle cx="160" cy="290.5" r="1.3" fill="#1a1d1f" />
        <circle cx="165" cy="290.5" r="1.3" fill="#1a1d1f" />
        <circle cx="170" cy="290.5" r="1.3" fill="#1a1d1f" />

        {/* the wall itself, reinforced block, with a weep hole trickling out */}
        <rect x="180" y="118" width="22" height="182" fill="url(#rwWall)" stroke="#2f363b" strokeWidth="1.5" />
        <path d="M180,140 h22 M180,162 h22 M180,184 h22 M180,206 h22 M180,228 h22 M180,250 h22 M180,272 h22" stroke="#3f474d" strokeWidth=".7" opacity=".5" />
        <rect x="178" y="112" width="26" height="8" fill="#5c646b" stroke="#2f363b" strokeWidth="1" />
        <rect x="190" y="280" width="7" height="5" rx="2" fill="#2f363b" />
        <path d="M193,285 q-2,8 -1,16 q2,8 -2,14" stroke="url(#rwWater)" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* retained-height dimension arrow, amber */}
        <path d="M212,120 v178" stroke="#e08a2b" strokeWidth="1.6" />
        <path d="M212,120 l-4,8 h8 z" fill="#e08a2b" />
        <path d="M212,298 l-4,-8 h8 z" fill="#e08a2b" />
        <rect x="216" y="192" width="92" height="17" rx="3" fill="#1f2a30" opacity=".88" />
        <text x="262" y="204" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e8e4dc">RETAINED HEIGHT</text>

        {/* lower patio to the right, at the reduced level */}
        <rect x="202" y="300" width="198" height="40" fill="url(#rwPatio)" />
        <path d="M202,312 h198 M202,324 h198 M234,300 v40 M266,300 v40 M298,300 v40 M330,300 v40 M362,300 v40" stroke="#8c836f" strokeWidth=".7" opacity=".5" />
        <rect x="316" y="282" width="34" height="18" rx="2" fill="#d9d3c2" stroke="#9a9484" strokeWidth="1" />
        <rect x="320" y="286" width="4" height="10" fill="#b6b2a2" />
        <rect x="328" y="286" width="4" height="10" fill="#b6b2a2" />
        <rect x="336" y="286" width="4" height="10" fill="#b6b2a2" />
        <rect x="344" y="286" width="4" height="10" fill="#b6b2a2" />

        <rect y="340" width="400" height="60" fill="#1f2a30" />
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Design the drainage, not just the wall</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Planning Portal (fences, gates &amp; garden walls); Highways Act 1980 s.167; NHBC retaining-wall guidance</text>
        <text x="376" y="358" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "rainwater-goods-cast-iron-plastic-guttering-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rgSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e4ecd8" />
          </linearGradient>
          <linearGradient id="rgTile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a6a52" /><stop offset="1" stopColor="#74493a" />
          </linearGradient>
          <linearGradient id="rgBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="rgIron" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a5056" /><stop offset="1" stopColor="#202427" />
          </linearGradient>
          <linearGradient id="rgPlastic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3f1ea" /><stop offset="1" stopColor="#cfd0c8" />
          </linearGradient>
          <linearGradient id="rgGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8aa96a" /><stop offset="1" stopColor="#5f7f46" />
          </linearGradient>
          <linearGradient id="rgRust" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a24a2f" stopOpacity="0" /><stop offset=".5" stopColor="#a24a2f" stopOpacity=".55" /><stop offset="1" stopColor="#a24a2f" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="95" fill="url(#rgSky)" />
        <text x="24" y="33" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Same cottage, two different gutters</text>
        <text x="24" y="54" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#48555c">One of them a conservation officer may insist on</text>

        <rect x="0" y="95" width="400" height="195" fill="url(#rgSky)" />
        <text x="105" y="114" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fontWeight="700" fill="#2a2d30" letterSpacing=".3">CAST IRON</text>
        <text x="295" y="114" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fontWeight="700" fill="#51605f" letterSpacing=".3">PLASTIC</text>

        {/* LEFT: tiled eave, deep ogee cast-iron gutter, hopper, swan-neck pipe, brick with a rust streak */}
        <rect x="40" y="120" width="130" height="24" fill="url(#rgTile)" stroke="#4a362a" strokeWidth="1" />
        <path d="M40,132 h130 M40,140 h130" stroke="#5a4232" strokeWidth=".6" opacity=".5" />
        {[52, 70, 88, 106, 124, 142, 160].map((x) => (
          <path key={`til-l-${x}`} d={`M${x - 7},144 a7,7 0 0 0 14,0 z`} fill="url(#rgTile)" stroke="#4a362a" strokeWidth=".5" />
        ))}
        <rect x="38" y="146" width="134" height="10" rx="2" fill="url(#rgIron)" stroke="#15181a" strokeWidth="1" />
        <path d="M38,150 h134" stroke="#6b7278" strokeWidth=".8" opacity=".6" />
        {[55, 105, 155].map((x) => (
          <rect key={`ear-l-${x}`} x={x - 1.5} y="144" width="3" height="14" fill="#202427" />
        ))}
        <rect x="58" y="156" width="14" height="12" rx="1.5" fill="url(#rgIron)" stroke="#15181a" strokeWidth="1" />
        <rect x="40" y="168" width="130" height="106" fill="url(#rgBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M40,182 h130 M40,196 h130 M40,210 h130 M40,224 h130 M40,238 h130 M40,252 h130 M40,266 h130" stroke="#8a5a3e" strokeWidth=".6" opacity=".45" />
        <rect x="78" y="156" width="14" height="118" fill="url(#rgRust)" />
        <path d="M65,168 L55,180 L65,192 L65,274" fill="none" stroke="url(#rgIron)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        {[205, 230, 255].map((y) => (
          <rect key={`clip-l-${y}`} x="60" y={y} width="10" height="3" fill="#15181a" />
        ))}

        {/* RIGHT: same eave, thin half-round plastic gutter with visible union collars, straight clipped pipe, plain brick */}
        <rect x="230" y="120" width="130" height="24" fill="url(#rgTile)" stroke="#4a362a" strokeWidth="1" />
        <path d="M230,132 h130 M230,140 h130" stroke="#5a4232" strokeWidth=".6" opacity=".5" />
        {[242, 260, 278, 296, 314, 332, 350].map((x) => (
          <path key={`til-r-${x}`} d={`M${x - 7},144 a7,7 0 0 0 14,0 z`} fill="url(#rgTile)" stroke="#4a362a" strokeWidth=".5" />
        ))}
        <rect x="228" y="147" width="134" height="6" rx="2" fill="url(#rgPlastic)" stroke="#9aa0a0" strokeWidth=".8" />
        {[245, 290, 335].map((x) => (
          <rect key={`bkt-r-${x}`} x={x - 1} y="144" width="2" height="8" fill="#9aa0a0" />
        ))}
        {[262, 318].map((x) => (
          <rect key={`un-r-${x}`} x={x - 2} y="146" width="4" height="8" rx="1" fill="#e3e4dd" stroke="#9aa0a0" strokeWidth=".6" />
        ))}
        <rect x="289" y="153" width="12" height="15" rx="1" fill="url(#rgPlastic)" stroke="#9aa0a0" strokeWidth=".8" />
        <rect x="230" y="168" width="130" height="106" fill="url(#rgBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M230,182 h130 M230,196 h130 M230,210 h130 M230,224 h130 M230,238 h130 M230,252 h130 M230,266 h130" stroke="#8a5a3e" strokeWidth=".6" opacity=".45" />
        <rect x="291" y="168" width="8" height="106" fill="url(#rgPlastic)" stroke="#9aa0a0" strokeWidth=".8" />
        {[200, 225, 250].map((y) => (
          <rect key={`clip-r-${y}`} x="286" y={y} width="18" height="3" rx="1" fill="#cfd0c8" stroke="#9aa0a0" strokeWidth=".4" />
        ))}

        <rect x="0" y="274" width="400" height="16" fill="url(#rgGround)" />
        <circle cx="200" cy="205" r="22" fill="#e08a2b" stroke="#1f2a30" strokeWidth="1.5" />
        <text x="200" y="211" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">VS</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Match the street before you order</text>
        <text x="24" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">A conservation officer&apos;s default on a listed cottage is cast iron, not plastic</text>
        <text x="24" y="366" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: Planning Portal — maintaining drainpipes; Cranleigh Conservation Area Appraisal (adopted 2016)</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "ventilation-extractor-fans-approved-document-f": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="vSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e9f0e0" />
          </linearGradient>
          <linearGradient id="vRoofL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c8a92" /><stop offset="1" stopColor="#56646c" />
          </linearGradient>
          <linearGradient id="vRoofR" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7c8a92" /><stop offset="1" stopColor="#56646c" />
          </linearGradient>
          <linearGradient id="vInsul" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6d8b8" /><stop offset="1" stopColor="#eab878" />
          </linearGradient>
          <linearGradient id="vFan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3c27a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="vRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef1ef" /><stop offset="1" stopColor="#dde3e0" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#vSky)" />

        {/* gable roof over the whole scene */}
        <polygon points="200,38 16,150 384,150" fill="url(#vRoofL)" stroke="#2f3a40" strokeWidth="1" />
        <path d="M16,150 L200,38 L384,150" fill="none" stroke="#2f3a40" strokeWidth="1.4" />
        <path d="M40,138 L196,52 M64,138 L212,56 M336,138 L204,56 M312,138 L220,60" stroke="#3f4d55" strokeWidth=".7" opacity=".45" />

        {/* loft void + ceiling + room below */}
        <rect x="16" y="150" width="368" height="80" fill="#eef1ef" stroke="#2f3a40" strokeWidth="1" />
        <rect x="16" y="226" width="368" height="4" fill="#44535a" />
        <rect x="16" y="230" width="368" height="78" fill="url(#vRoom)" stroke="#2f3a40" strokeWidth="1" />

        {/* insulation along the ceiling joists */}
        {[40, 76, 112, 148, 252, 288, 324, 360].map((x) => (
          <ellipse key={x} cx={x} cy="216" rx="15" ry="7" fill="url(#vInsul)" opacity=".8" />
        ))}
        <path d="M16,210 h368" stroke="#c89a62" strokeWidth=".6" strokeDasharray="2 3" opacity=".6" />

        {/* centre divider */}
        <path d="M200,56 V296" stroke="#e08a2b" strokeWidth="1.4" strokeDasharray="5 4" opacity=".7" />
        <circle cx="200" cy="178" r="13" fill="#1f2a30" />
        <text x="200" y="182" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#e08a2b">VS</text>

        {/* labels */}
        <text x="104" y="166" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#7a2c20" letterSpacing=".3">LONG, BENDY DUCT</text>
        <text x="296" y="166" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#2f6a3a" letterSpacing=".3">SHORT, STRAIGHT DUCT</text>

        {/* LEFT: fan in ceiling */}
        <rect x="94" y="222" width="24" height="10" rx="2" fill="url(#vFan)" stroke="#a8671f" strokeWidth=".8" />
        <circle cx="106" cy="227" r="3.4" fill="#1f2a30" />
        <path d="M106,224.5 v5.2 M103.5,227 h5.2" stroke="#f3c27a" strokeWidth=".6" />

        {/* LEFT: flexible duct, corrugated, two sharp bends, to a gable vent */}
        <path d="M106,222 V196" fill="none" stroke="#8a9096" strokeWidth="6" strokeDasharray="2.4 2.4" strokeLinecap="round" />
        <path d="M106,196 H44" fill="none" stroke="#8a9096" strokeWidth="6" strokeDasharray="2.4 2.4" strokeLinecap="round" />
        <path d="M44,196 V156" fill="none" stroke="#8a9096" strokeWidth="6" strokeDasharray="2.4 2.4" strokeLinecap="round" />
        <rect x="34" y="144" width="20" height="14" rx="2" fill="#5a6168" stroke="#2f3a40" strokeWidth=".8" />
        <path d="M34,151 l-10,0" stroke="#a24a35" strokeWidth="2.6" strokeLinecap="round" />
        <polygon points="24,151 30,147.5 30,154.5" fill="#a24a35" />
        <text x="30" y="135" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#a24a35">LESS AIR</text>
        <text x="72" y="208" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#5a6168">2 SHARP BENDS</text>

        {/* RIGHT: fan in ceiling */}
        <rect x="282" y="222" width="24" height="10" rx="2" fill="url(#vFan)" stroke="#a8671f" strokeWidth=".8" />
        <circle cx="294" cy="227" r="3.4" fill="#1f2a30" />
        <path d="M294,224.5 v5.2 M291.5,227 h5.2" stroke="#f3c27a" strokeWidth=".6" />

        {/* RIGHT: rigid duct, straight run through the roof */}
        <rect x="289" y="92" width="10" height="130" fill="#c7ccd0" stroke="#5a6168" strokeWidth="1" />
        <rect x="282" y="86" width="24" height="10" rx="2" fill="#c7ccd0" stroke="#5a6168" strokeWidth="1" />
        <path d="M294,84 l0,-14" stroke="#2f6a3a" strokeWidth="3.2" strokeLinecap="round" />
        <polygon points="294,64 289.5,74 298.5,74" fill="#2f6a3a" />
        <text x="294" y="58" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#2f6a3a">FULL RATE</text>
        <text x="294" y="208" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#5a6168">NO BENDS</text>

        {/* simple room hints below */}
        <path d="M40,300 v-40 M72,300 v-40 M328,300 v-40 M360,300 v-40" stroke="#c3cac6" strokeWidth=".7" opacity=".5" />

        <rect y="308" width="400" height="92" fill="#1f2a30" />
        <text x="24" y="334" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Fans fail on the duct, not the fan</text>
        <text x="24" y="357" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">The box rating is free-air — bends and long runs are what building control actually measures</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#8fa0a8">Source: Approved Document F, Volume 1 (2021 ed.); BSRIA commissioning research</text>
        <text x="376" y="390" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "flat-roof-extensions-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e9f0e0" />
          </linearGradient>
          <linearGradient id="frGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#aac48a" /><stop offset="1" stopColor="#8aab68" />
          </linearGradient>
          <linearGradient id="frRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a4a34" /><stop offset="1" stopColor="#53301f" />
          </linearGradient>
          <linearGradient id="frBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#a06a4a" />
          </linearGradient>
          <linearGradient id="frMembrane" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a6168" /><stop offset="1" stopColor="#32373c" />
          </linearGradient>
          <linearGradient id="frInsul" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3c27a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="frDeck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4a" /><stop offset="1" stopColor="#6b4e30" />
          </linearGradient>
          <linearGradient id="frGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dceef5" /><stop offset="1" stopColor="#aed2e4" />
          </linearGradient>
          <linearGradient id="frPuddle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fc9e0" /><stop offset="1" stopColor="#6fa8c9" />
          </linearGradient>
        </defs>

        <rect width="400" height="88" fill="url(#frSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.4" fontWeight="700" fill="#1f2a30">Flat roofs fail on the fall, not the covering</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#48555c">Warm-deck build-up and a 1:40 design fall are what make one last</text>

        {/* sky continues over the scene, grass grounds it */}
        <rect x="0" y="88" width="400" height="180" fill="url(#frSky)" />
        <rect x="0" y="268" width="400" height="30" fill="url(#frGrass)" />

        {/* original house, pitched roof, behind/left */}
        <polygon points="40,118 18,154 152,154" fill="url(#frRoof)" stroke="#2f1d12" strokeWidth="1" />
        <rect x="28" y="154" width="96" height="114" fill="url(#frBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M28 154 v114 M46 154 v114 M64 154 v114 M82 154 v114 M100 154 v114 M28 190 h96 M28 226 h96" stroke="#8a5a3e" strokeWidth=".6" opacity=".5" />
        <rect x="50" y="196" width="22" height="26" fill="url(#frGlass)" stroke="#5c4530" strokeWidth="1.1" />

        {/* single-storey flat-roof extension */}
        <rect x="124" y="207" width="186" height="61" fill="url(#frBrick)" stroke="#7a4a34" strokeWidth="1" />
        <rect x="150" y="217" width="134" height="48" fill="url(#frGlass)" stroke="#44535a" strokeWidth="1.3" />
        <path d="M184 217 v48 M218 217 v48 M252 217 v48" stroke="#44535a" strokeWidth="1" opacity=".7" />

        {/* flat roof slab, warm-deck layers, subtle fall left-to-right */}
        <polygon points="120,186 308,190 308,197 120,193" fill="url(#frDeck)" stroke="#4a3620" strokeWidth=".8" />
        <polygon points="120,182 308,186 308,190 120,186" fill="url(#frInsul)" stroke="#a8671f" strokeWidth=".8" />
        <polygon points="120,178 308,181 308,186 120,182" fill="url(#frMembrane)" stroke="#202427" strokeWidth=".8" />

        {/* upstand + outlet at the low end */}
        <rect x="305" y="170" width="7" height="20" fill="url(#frMembrane)" stroke="#202427" strokeWidth=".8" />
        <path d="M303,190 q6,10 0,18" fill="none" stroke="#32373c" strokeWidth="3" strokeLinecap="round" />
        <rect x="304" y="207" width="5" height="40" fill="#4a535a" stroke="#2c3236" strokeWidth=".6" />
        <circle cx="306.5" cy="252" r="3.4" fill="url(#frPuddle)" />
        <text x="318" y="215" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#44535a">OUTLET</text>

        {/* rooflight */}
        <rect x="185" y="160" width="38" height="20" fill="url(#frGlass)" stroke="#a8671f" strokeWidth="1.1" />
        <path d="M185 160 h38" stroke="#e08a2b" strokeWidth="1.6" />

        {/* fall arrow along the roof */}
        <path d="M134,188 L296,193" fill="none" stroke="#e08a2b" strokeWidth="1.6" strokeDasharray="4 3" />
        <polygon points="296,193 290,189.5 290,196.5" fill="#e08a2b" />
        <text x="195" y="206" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#a8671f">1:40 DESIGN FALL</text>

        {/* zoom callout: the three layers, named */}
        <rect x="246" y="96" width="140" height="76" rx="3" fill="#fbf8f2" stroke="#8a6a4a" strokeWidth="1" strokeDasharray="3 2" />
        <path d="M296,181 L270,172" fill="none" stroke="#8a6a4a" strokeWidth="1" strokeDasharray="2 2" />
        <rect x="256" y="104" width="120" height="10" fill="url(#frMembrane)" />
        <text x="380" y="112" textAnchor="end" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fontWeight="700" fill="#1f2a30">MEMBRANE</text>
        <rect x="256" y="118" width="120" height="30" fill="url(#frInsul)" />
        <text x="380" y="130" textAnchor="end" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fontWeight="700" fill="#1f2a30">INSULATION</text>
        <text x="380" y="139" textAnchor="end" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fontWeight="700" fill="#1f2a30">(WARM DECK)</text>
        <rect x="256" y="152" width="120" height="10" fill="url(#frDeck)" />
        <text x="380" y="160" textAnchor="end" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fontWeight="700" fill="#e8e4dc">TIMBER DECK</text>

        {/* ponding comparison vignette */}
        <rect x="20" y="206" width="90" height="56" rx="3" fill="#f3efe6" stroke="#a24a35" strokeWidth="1" strokeDasharray="3 2" />
        <text x="65" y="217" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#a24a35">WITHOUT THE FALL</text>
        <path d="M30,236 h70" stroke="#6b4e30" strokeWidth="2" />
        <ellipse cx="65" cy="240" rx="18" ry="5" fill="url(#frPuddle)" />
        <path d="M50,246 l4,5 l-3,4 M58,248 l3,4" stroke="#a24a35" strokeWidth=".8" fill="none" />
        <text x="65" y="258" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.8" fontWeight="700" fill="#a24a35">PONDING</text>

        <text x="200" y="294" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#3f5a2e" fontStyle="italic">not to scale — layer thicknesses shown for clarity</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.4" fontWeight="700" fill="#e8e4dc">Built on a slope, even though it looks flat</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">Roof U-value 0.15 W/m²K under Part L — the tightest figure on the job</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.2" fill="#8fa0a8">Source: NHBC Standards, Ch.7.1; BS 6229; Approved Document L, Volume 1 (2021 ed.)</text>
        <text x="376" y="390" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "listed-building-consent-curtilage-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="lbcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e9f0e0" />
          </linearGradient>
          <linearGradient id="lbcGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#aac48a" /><stop offset="1" stopColor="#8aab68" />
          </linearGradient>
          <linearGradient id="lbcTimberWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f1e6cf" /><stop offset="1" stopColor="#e2d3ad" />
          </linearGradient>
          <linearGradient id="lbcRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a4a34" /><stop offset="1" stopColor="#53301f" />
          </linearGradient>
          <linearGradient id="lbcBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#a06a4a" />
          </linearGradient>
          <linearGradient id="lbcShed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c7ccce" /><stop offset="1" stopColor="#9fa5a8" />
          </linearGradient>
        </defs>

        <rect width="400" height="88" fill="url(#lbcSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#1f2a30">Listing doesn&apos;t stop at the front door</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#48555c">A pre-1948 wall or outbuilding inside the boundary can be listed too</text>

        {/* garden / plot */}
        <rect x="0" y="88" width="400" height="212" fill="url(#lbcGrass)" />

        {/* curtilage boundary — dashed amber line looping cottage, wall and outbuilding */}
        <path d="M44,108 L44,250 Q44,262 56,262 L300,262 Q312,262 312,250 L312,150 Q312,138 300,138 L205,138 L205,108 Z"
          fill="none" stroke="#e08a2b" strokeWidth="2.4" strokeDasharray="7 5" />
        <text x="54" y="122" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#a8671f" letterSpacing=".3">CURTILAGE BOUNDARY</text>

        {/* main cottage — timber framed, jettied, listed Grade II */}
        <polygon points="130,118 72,152 188,152" fill="url(#lbcRoof)" stroke="#2f1d12" strokeWidth="1" />
        <rect x="80" y="152" width="100" height="72" fill="url(#lbcTimberWall)" stroke="#5c4530" strokeWidth="1" />
        <path d="M80 152 v72 M100 152 v72 M120 152 v72 M140 152 v72 M160 152 v72 M180 152 v72 M80 176 h100 M80 200 h100" stroke="#6b4e30" strokeWidth="2.4" opacity=".85" />
        <rect x="118" y="188" width="22" height="36" fill="#4a3620" stroke="#2f1d12" strokeWidth="1" />
        <rect x="90" y="166" width="14" height="14" fill="#cfe3ee" stroke="#4a3620" strokeWidth="1.1" />
        <rect x="158" y="166" width="14" height="14" fill="#cfe3ee" stroke="#4a3620" strokeWidth="1.1" />
        <rect x="100" y="100" width="18" height="7" fill="#2f1d12" />
        <text x="130" y="240" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#1f2a30">LISTED — GRADE II</text>

        {/* garden wall linking cottage to outbuilding, inside the boundary */}
        <rect x="188" y="206" width="70" height="18" fill="url(#lbcBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M188 212 h70 M196 206 v18 M212 206 v18 M228 206 v18 M244 206 v18" stroke="#8a5a3e" strokeWidth=".7" opacity=".6" />
        <text x="223" y="202" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#1f2a30">C18 WALL</text>

        {/* outbuilding inside curtilage — brick, pre-1948, same protection as the house */}
        <polygon points="283,158 258,180 308,180" fill="url(#lbcRoof)" stroke="#2f1d12" strokeWidth="1" />
        <rect x="263" y="180" width="40" height="46" fill="url(#lbcBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M263 192 h40 M263 204 h40 M263 216 h40" stroke="#8a5a3e" strokeWidth=".7" opacity=".6" />
        <rect x="276" y="200" width="14" height="26" fill="#4a3620" stroke="#2f1d12" strokeWidth="1" />
        <text x="283" y="238" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#1f2a30">OLD GARAGE</text>
        <text x="283" y="246" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fontWeight="700" fill="#a8671f">PRE-1948 + INSIDE = LISTED TOO</text>

        {/* modern shed outside the boundary — not caught */}
        <rect x="332" y="222" width="44" height="34" fill="url(#lbcShed)" stroke="#5c6a72" strokeWidth="1" />
        <polygon points="330,222 378,222 368,210 340,210" fill="#8d9194" stroke="#5c6a72" strokeWidth="1" />
        <text x="354" y="266" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fontWeight="700" fill="#44535a">2015 SHED</text>
        <text x="354" y="273" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fontWeight="700" fill="#44535a">OUTSIDE = NOT CAUGHT</text>

        <rect x="0" y="282" width="400" height="18" fill="url(#lbcGrass)" opacity=".001" />
        <text x="200" y="296" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#3f5a2e" fontStyle="italic">not to scale — every curtilage is judged on its own facts</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Free to apply for. Not free to ignore.</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#8fa0a8">No fee for Listed Building Consent itself — but working without it is a criminal offence with no time limit</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Planning Portal; Historic England Advice Note 10; Section 9, Planning (Listed Buildings) Act 1990</text>
        <text x="376" y="390" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "minimum-ceiling-height-loft-basement": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="mchSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e9f0e0" />
          </linearGradient>
          <linearGradient id="mchRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7a82" /><stop offset="1" stopColor="#424e54" />
          </linearGradient>
          <linearGradient id="mchSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4a" /><stop offset="1" stopColor="#5c452f" />
          </linearGradient>
          <linearGradient id="mchRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3efe6" /><stop offset="1" stopColor="#e6ddcd" />
          </linearGradient>
        </defs>

        <rect width="400" height="94" fill="url(#mchSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#1f2a30">No fixed minimum — but two numbers that are</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#48555c">What Building Regulations actually control in a loft or basement</text>

        {/* loft panel: roof cross-section, ridge-height dimension, low-headroom eaves zones */}
        <rect x="0" y="94" width="400" height="118" fill="url(#mchSky)" />
        <polygon points="200,100 314,162 86,162" fill="url(#mchRoof)" stroke="#2f3a40" strokeWidth="1.2" />
        <rect x="192" y="98" width="16" height="6" fill="#2f3a40" />
        <rect x="86" y="162" width="228" height="30" fill="url(#mchRoom)" stroke="#9aa39e" strokeWidth="1" />
        <path d="M86 188 h228" stroke="#b7ab95" strokeWidth="1" strokeDasharray="3 2" opacity=".7" />

        <path d="M86,162 L86,192 L146,192 L122,140 Z" fill="#e08a2b" opacity=".22" />
        <path d="M314,162 L314,192 L254,192 L278,140 Z" fill="#e08a2b" opacity=".22" />
        <text x="112" y="183" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fill="#a8671f" fontWeight="700">&lt;1.5M</text>
        <text x="112" y="190" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="4.6" fill="#a8671f">EXCLUDED (RICS)</text>

        <path d="M200 100 V192" stroke="#1f2a30" strokeWidth="1.1" strokeDasharray="2 3" opacity=".8" />
        <path d="M200 100 l-4 6 M200 100 l4 6" stroke="#1f2a30" strokeWidth="1.1" fill="none" />
        <text x="206" y="124" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.2" fill="#1f2a30" fontWeight="700">RIDGE: 2.4M IDEAL</text>
        <text x="206" y="158" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.2" fill="#1f2a30" fontWeight="700">2.2M MIN USABLE</text>
        <text x="200" y="207" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#48555c" fontStyle="italic">rest of house below, not to scale</text>

        {/* basement panel: ground line, stairs with headroom, escape window */}
        <path d="M0 212 H400" stroke="#e08a2b" strokeWidth="1.2" strokeDasharray="5 3" opacity=".8" />
        <text x="24" y="209" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#a8671f" fontWeight="700" letterSpacing=".3">GROUND LEVEL</text>

        <rect x="70" y="212" width="260" height="78" fill="url(#mchSoil)" />
        <rect x="84" y="218" width="232" height="60" fill="url(#mchRoom)" stroke="#9aa39e" strokeWidth="1" />

        <path d="M84 222 h14 v8 h-14 Z M98 230 h14 v8 h-14 Z M112 238 h14 v8 h-14 Z M126 246 h14 v8 h-14 Z" fill="#cfc6b4" stroke="#9aa39e" strokeWidth=".7" />
        <path d="M84 220 H150" stroke="#1f2a30" strokeWidth="1" strokeDasharray="2 3" opacity=".8" />
        <text x="90" y="216" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fill="#1f2a30" fontWeight="700">2M STANDARD</text>
        <text x="90" y="266" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.1" fill="#7a2c20" fontWeight="700">LOFT’S 1.9–1.8M EXCEPTION</text>
        <text x="90" y="273" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.1" fill="#7a2c20" fontWeight="700">DOESN’T APPLY HERE</text>

        <rect x="260" y="230" width="30" height="20" fill="#dfe9ee" stroke="#5c6a72" strokeWidth="1.2" />
        <path d="M260 240 H290 M275 230 V250" stroke="#5c6a72" strokeWidth="1" />
        <path d="M275 230 C 275 202, 318 198, 328 178" stroke="#4a6a3a" strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
        <path d="M328 178 l-6 5 M328 178 l2 7" stroke="#4a6a3a" strokeWidth="1.3" fill="none" />
        <text x="292" y="272" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fill="#4a6a3a" fontWeight="700">ESCAPE ROUTE</text>
        <text x="292" y="279" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.4" fill="#4a6a3a" fontWeight="700">PART B</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Height isn’t the rule — the stair and the exit are</text>
        <text x="24" y="340" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#8fa0a8">No general minimum ceiling height; 2m stair headroom, reduced for loft stairs only</text>
        <text x="24" y="362" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.2" fill="#8fa0a8">Source: Approved Document K; Approved Document B; RICS Property Measurement</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "oil-tank-heat-pump-cranleigh-off-grid": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="othpSkyLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#aebcc4" /><stop offset="1" stopColor="#d7dee0" />
          </linearGradient>
          <linearGradient id="othpSkyRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e4ecd8" />
          </linearGradient>
          <linearGradient id="othpWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="othpTank" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8a97a0" /><stop offset="1" stopColor="#5c6a72" />
          </linearGradient>
          <linearGradient id="othpOil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3d9a0" /><stop offset="1" stopColor="#c58e3a" />
          </linearGradient>
          <linearGradient id="othpUnit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2efe8" /><stop offset="1" stopColor="#cfd2cc" />
          </linearGradient>
          <radialGradient id="othpSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#f3b94a" />
          </radialGradient>
        </defs>

        <rect width="400" height="94" fill="url(#othpSkyLeft)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#1f2a30">Off the grid, two different rulebooks</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#48555c">Replacing a failed oil tank, or fitting a heat pump instead</text>

        <rect x="0" y="94" width="200" height="196" fill="url(#othpSkyLeft)" />
        <rect x="200" y="94" width="200" height="196" fill="url(#othpSkyRight)" />
        <path d="M200 94 V290" stroke="#e08a2b" strokeWidth="1.4" strokeDasharray="5 4" opacity=".7" />
        <text x="100" y="112" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#4a5a62" letterSpacing=".3">OIL TANK</text>
        <text x="300" y="112" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#a8671f" letterSpacing=".3">HEAT PUMP</text>

        {/* left scene: house wall with oil tank on a bunded base, fire-separation distances marked */}
        <circle cx="42" cy="26" r="13" fill="#eef1f2" opacity=".6" />
        <rect x="56" y="150" width="60" height="108" fill="url(#othpWall)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M56 164 h60 M56 180 h60 M56 196 h60 M56 212 h60 M56 228 h60 M56 244 h60" stroke="#8a5a3e" strokeWidth=".6" opacity=".5" />
        <rect x="68" y="164" width="30" height="32" fill="#f6efe0" stroke="#5a4030" strokeWidth="1.2" />
        <path d="M83 164 V196 M68 180 H98" stroke="#5a4030" strokeWidth="1" />
        <rect x="128" y="206" width="48" height="4" fill="#7a4a34" opacity=".5" />
        <rect x="130" y="186" width="44" height="20" rx="2" fill="url(#othpTank)" stroke="#424e54" strokeWidth="1.2" />
        <rect x="133" y="190" width="38" height="10" fill="url(#othpOil)" opacity=".9" />
        <circle cx="163" cy="191" r="1.6" fill="#1f2a30" />
        <path d="M118 258 V150" stroke="#8a97a0" strokeWidth="1.1" strokeDasharray="3 3" opacity=".7" />
        <path d="M118 182 H130" stroke="#a8671f" strokeWidth="1.2" />
        <path d="M118 182 l5 -3 M118 182 l5 3 M130 182 l-5 -3 M130 182 l-5 3" stroke="#a8671f" strokeWidth="1.2" fill="none" />
        <text x="124" y="176" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#a8671f" fontWeight="700">1.8M</text>
        <path d="M176 196 H196" stroke="#2f4a5c" strokeWidth="1.1" strokeDasharray="3 3" opacity=".7" />
        <rect x="194" y="150" width="4" height="108" fill="#8a5a3e" opacity=".55" />
        <text x="186" y="212" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#2f4a5c" fontWeight="700">760MM</text>
        <text x="153" y="272" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#48555c">fire-separation distances, Approved Document J</text>

        {/* right scene: house wall with wall-mounted heat pump, warm air waves, crossed-out 1m boundary rule, listed flag */}
        <circle cx="358" cy="26" r="16" fill="url(#othpSun)" opacity=".9" />
        <rect x="236" y="150" width="60" height="108" fill="url(#othpWall)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M236 164 h60 M236 180 h60 M236 196 h60 M236 212 h60 M236 228 h60 M236 244 h60" stroke="#8a5a3e" strokeWidth=".6" opacity=".5" />
        <rect x="248" y="164" width="30" height="32" fill="#f6efe0" stroke="#5a4030" strokeWidth="1.2" />
        <path d="M263 164 V196 M248 180 H278" stroke="#5a4030" strokeWidth="1" />
        <rect x="300" y="204" width="40" height="26" rx="2" fill="url(#othpUnit)" stroke="#9aa39e" strokeWidth="1.2" />
        <rect x="304" y="209" width="14" height="16" fill="#dfe3e0" stroke="#9aa39e" strokeWidth=".8" />
        <path d="M322 212 h12 M322 217 h12 M322 222 h12" stroke="#9aa39e" strokeWidth="1" />
        <path d="M320 198 q4 -8 0 -16 M330 198 q4 -8 0 -16 M310 198 q4 -8 0 -16" stroke="#e08a2b" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".75" />
        <path d="M340 150 V258" stroke="#8a97a0" strokeWidth="1" strokeDasharray="2 3" opacity=".55" />
        <path d="M296 240 H364" stroke="#a8671f" strokeWidth="1.3" strokeDasharray="4 3" opacity=".8" />
        <path d="M310 234 l48 12 M358 234 l-48 12" stroke="#7a2c20" strokeWidth="1.6" />
        <text x="332" y="252" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#4a6a3a" fontWeight="700">1M BOUNDARY RULE DROPPED 2025</text>
        <path d="M350 160 v20" stroke="#4a5a62" strokeWidth="1.6" />
        <path d="M350 160 h12 v7 l-12 4 Z" fill="#7a2c20" />
        <text x="250" y="272" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#48555c">listed? consent still needed, whatever the rule says</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Off the grid still means on the rules</text>
        <text x="24" y="340" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#8fa0a8">No ban on replacing oil; easier permitted development for a heat pump since 2025</text>
        <text x="24" y="362" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.2" fill="#8fa0a8">Source: GPDO 2015 Parts 1 &amp; 14; OFTEC PUB19; Approved Document J; MCS 020</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "rights-of-light-overlooking-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rolSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#e4ecd8" />
          </linearGradient>
          <linearGradient id="rolLeftBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef4f8" /><stop offset="1" stopColor="#e2ecf2" />
          </linearGradient>
          <linearGradient id="rolRightBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef0e4" /><stop offset="1" stopColor="#e4e8d8" />
          </linearGradient>
          <linearGradient id="rolWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="rolRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c6a72" /><stop offset="1" stopColor="#424e54" />
          </linearGradient>
          <radialGradient id="rolSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#f3b94a" />
          </radialGradient>
        </defs>

        <rect width="400" height="94" fill="url(#rolSky)" />
        <circle cx="358" cy="28" r="16" fill="url(#rolSun)" opacity=".9" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#1f2a30">One window, two separate problems</text>
        <text x="24" y="50" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#48555c">A civil right the courts decide, and a planning test the council decides</text>

        <rect x="0" y="94" width="200" height="196" fill="url(#rolLeftBg)" />
        <rect x="200" y="94" width="200" height="196" fill="url(#rolRightBg)" />
        <path d="M200 94 V290" stroke="#e08a2b" strokeWidth="1.4" strokeDasharray="5 4" opacity=".7" />
        <text x="100" y="112" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#2b5a7a" letterSpacing=".3">RIGHT TO LIGHT</text>
        <text x="300" y="112" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#4a6a3a" letterSpacing=".3">OVERLOOKING</text>

        {/* left scene: sunlight reaching a window across the boundary, a scale of justice for the civil right */}
        <path d="M178 120 L120 158 M184 134 L128 166 M188 150 L134 178" stroke="#f3b94a" strokeWidth="2.6" strokeLinecap="round" opacity=".75" />
        <rect x="58" y="158" width="62" height="100" fill="url(#rolWall)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M58 172 h62 M58 188 h62 M58 204 h62 M58 220 h62 M58 236 h62" stroke="#8a5a3e" strokeWidth=".6" opacity=".5" />
        <rect x="72" y="172" width="34" height="36" fill="#f6efe0" stroke="#5a4030" strokeWidth="1.4" />
        <path d="M89 172 V208 M72 190 H106" stroke="#5a4030" strokeWidth="1" />
        <path d="M150 110 V258" stroke="#8a97a0" strokeWidth="1.2" strokeDasharray="3 3" opacity=".75" />
        <text x="150" y="268" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#48555c">neighbour&apos;s boundary</text>
        <path d="M44 232 V260 M32 232 H56" stroke="#2f4a5c" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 232 q-7 14 0 20 q7 -6 0 -20" fill="none" stroke="#2f4a5c" strokeWidth="1.6" />
        <path d="M56 232 q-7 14 0 20 q7 -6 0 -20" fill="none" stroke="#2f4a5c" strokeWidth="1.6" />
        <path d="M44 260 h18" stroke="#2f4a5c" strokeWidth="2" strokeLinecap="round" />
        <text x="44" y="276" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#2f4a5c">decided by a court</text>
        <text x="106" y="92" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#a8671f">20 YEARS&apos; UNBROKEN LIGHT</text>

        {/* right scene: two facing houses, a measured distance, an eye for overlooking */}
        <path d="M234 258 V196 L262 176 L290 196 V258 Z" fill="url(#rolRoof)" opacity=".92" />
        <rect x="244" y="212" width="36" height="46" fill="#dfe3e0" stroke="#9aa39e" strokeWidth="1" />
        <rect x="256" y="222" width="14" height="16" fill="#4a6a3a" stroke="#2f4a22" strokeWidth="1" />
        <path d="M320 258 V196 L348 176 L376 196 V258 Z" fill="url(#rolRoof)" opacity=".92" />
        <rect x="330" y="212" width="36" height="46" fill="#dfe3e0" stroke="#9aa39e" strokeWidth="1" />
        <rect x="342" y="222" width="14" height="16" fill="#4a6a3a" stroke="#2f4a22" strokeWidth="1" />
        <path d="M270 230 H340" stroke="#4a6a3a" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M270 230 l7 -4 M270 230 l7 4 M340 230 l-7 -4 M340 230 l-7 4" stroke="#4a6a3a" strokeWidth="1.3" fill="none" />
        <text x="305" y="222" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#2f4a22">distance &amp; angle, not one rule</text>
        <ellipse cx="305" cy="256" rx="15" ry="8" fill="#f6efe0" stroke="#2f4a22" strokeWidth="1.2" />
        <circle cx="305" cy="256" r="5" fill="#2f4a22" />
        <text x="305" y="278" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#2f4a22">decided by the council</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">Permission settles one of these — not both</text>
        <text x="24" y="340" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Right to light is a court matter; overlooking is a council one — check both before you dig</text>
        <text x="24" y="362" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Prescription Act 1832 s3; Waverley Residential Extensions SPD (2010)</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cavity-wall-insulation-damp": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="cwiSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#dfeaf0" />
          </linearGradient>
          <linearGradient id="cwiBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="cwiBrickDamp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9d6044" /><stop offset=".6" stopColor="#6e4a38" /><stop offset="1" stopColor="#3f2d24" />
          </linearGradient>
          <linearGradient id="cwiFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3d9a0" /><stop offset="1" stopColor="#e8c178" />
          </linearGradient>
          <linearGradient id="cwiWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb3d8" /><stop offset="1" stopColor="#2c6f99" />
          </linearGradient>
          <linearGradient id="cwiGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4c" /><stop offset="1" stopColor="#6c5038" />
          </linearGradient>
        </defs>

        <rect width="400" height="105" fill="url(#cwiSky)" />
        <text x="24" y="32" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Same cavity, two different results</text>
        <text x="24" y="52" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#48555c">Fill it right and it&apos;s dry; fill a bad cavity and water finds a bridge</text>

        <rect x="0" y="105" width="400" height="185" fill="#e9e2d2" />
        <text x="129" y="128" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#2f4a22" letterSpacing=".3">SURVEYED FIRST</text>
        <text x="271" y="128" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#7a2c20" letterSpacing=".3">NOT SURVEYED</text>

        {/* left column: outer leaf, cavity evenly filled, inner leaf, dry */}
        <rect x="98" y="140" width="22" height="140" fill="url(#cwiBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M98 152 h22 M98 170 h22 M98 188 h22 M98 206 h22 M98 224 h22 M98 242 h22 M98 260 h22" stroke="#8a5a3e" strokeWidth=".7" opacity=".5" />
        <rect x="120" y="140" width="24" height="140" fill="url(#cwiFill)" stroke="#c9a35a" strokeWidth="1" />
        <circle cx="128" cy="150" r="2" fill="#fff" opacity=".5" /><circle cx="136" cy="160" r="2" fill="#fff" opacity=".5" /><circle cx="130" cy="172" r="2" fill="#fff" opacity=".5" />
        <circle cx="138" cy="186" r="2" fill="#fff" opacity=".5" /><circle cx="127" cy="198" r="2" fill="#fff" opacity=".5" /><circle cx="137" cy="210" r="2" fill="#fff" opacity=".5" />
        <circle cx="129" cy="224" r="2" fill="#fff" opacity=".5" /><circle cx="139" cy="236" r="2" fill="#fff" opacity=".5" /><circle cx="128" cy="250" r="2" fill="#fff" opacity=".5" />
        <circle cx="137" cy="264" r="2" fill="#fff" opacity=".5" /><circle cx="130" cy="274" r="2" fill="#fff" opacity=".5" />
        <rect x="144" y="140" width="16" height="140" fill="#e4dcc6" stroke="#c9bd9e" strokeWidth="1" />
        <circle cx="109" cy="160" r="2.2" fill="#5a4030" /><circle cx="109" cy="220" r="2.2" fill="#5a4030" />
        <text x="130" y="273" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#2f4a22">cavity filled level, top to bottom</text>

        {/* right column: outer leaf, insulation only partway, debris bridging, water tracking to damp patch */}
        <rect x="246" y="140" width="22" height="140" fill="url(#cwiBrickDamp)" stroke="#4a362a" strokeWidth="1" />
        <path d="M246 152 h22 M246 170 h22 M246 188 h22 M246 206 h22 M246 224 h22 M246 242 h22 M246 260 h22" stroke="#5a4232" strokeWidth=".7" opacity=".5" />
        <rect x="268" y="210" width="24" height="70" fill="url(#cwiFill)" stroke="#c9a35a" strokeWidth="1" opacity=".9" />
        <circle cx="276" cy="222" r="2" fill="#fff" opacity=".5" /><circle cx="284" cy="238" r="2" fill="#fff" opacity=".5" /><circle cx="278" cy="256" r="2" fill="#fff" opacity=".5" /><circle cx="286" cy="268" r="2" fill="#fff" opacity=".5" />
        <ellipse cx="280" cy="196" rx="13" ry="7" fill="#7a6a52" stroke="#4a3f30" strokeWidth="1" />
        <text x="280" y="187" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.2" fill="#4a362a" fontWeight="700">debris</text>
        <path d="M280 148 q2 20 0 40 q3 10 0 16" stroke="url(#cwiWater)" strokeWidth="3" fill="none" opacity=".9" />
        <rect x="292" y="140" width="16" height="140" fill="#9d6044" stroke="#6b4a34" strokeWidth="1" opacity=".9" />
        <path d="M296 150 q4 60 -1 120" stroke="#2c6f99" strokeWidth="2.4" fill="none" opacity=".75" />
        <ellipse cx="299" cy="272" rx="9" ry="5" fill="url(#cwiWater)" opacity=".85" />
        <circle cx="257" cy="160" r="2.2" fill="#2a1f18" /><circle cx="257" cy="220" r="2.2" fill="#2a1f18" />
        <text x="280" y="131" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#7a2c20">bridges the gap, water tracks through</text>

        {/* VS badge */}
        <circle cx="200" cy="210" r="19" fill="#1f2a30" />
        <text x="200" y="215" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e08a2b">VS</text>

        <rect x="0" y="134" width="400" height="156" fill="url(#cwiGround)" opacity="0" />

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Survey the cavity before the drill</text>
        <text x="24" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Most &quot;insulation damp&quot; is a defect the survey should have caught</text>
        <text x="24" y="366" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: BRE Report BR 262 / BS 8104; Energy Saving Trust; CIGA</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "underpinning-subsidence-weald-clay-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="uscSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3d9a0" /><stop offset="1" stopColor="#f6e8c8" />
          </linearGradient>
          <linearGradient id="uscGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9c7a52" /><stop offset="1" stopColor="#6e5436" />
          </linearGradient>
          <linearGradient id="uscCanopy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fa15a" /><stop offset="1" stopColor="#4c7a3e" />
          </linearGradient>
          <linearGradient id="uscTrunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5a4330" /><stop offset="1" stopColor="#3f2f22" />
          </linearGradient>
          <linearGradient id="uscBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="uscConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b8bcbe" /><stop offset="1" stopColor="#8d9194" />
          </linearGradient>
        </defs>

        <rect width="400" height="115" fill="url(#uscSky)" />
        <circle cx="356" cy="40" r="22" fill="#f3b94a" opacity=".9" />
        <text x="24" y="32" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">The clay moves before the house does</text>
        <text x="24" y="52" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5c4a30">A dry summer and a tree root, not a structural fault</text>
        <text x="24" y="70" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#a8671f" letterSpacing=".4">DRY SUMMER</text>

        <rect x="0" y="115" width="400" height="175" fill="url(#uscGround)" />

        {/* tree and roots, left side, drawing moisture from the clay */}
        <rect x="68" y="150" width="12" height="70" fill="url(#uscTrunk)" />
        <ellipse cx="74" cy="130" rx="46" ry="34" fill="url(#uscCanopy)" />
        <ellipse cx="50" cy="145" rx="26" ry="20" fill="url(#uscCanopy)" opacity=".9" />
        <ellipse cx="100" cy="145" rx="26" ry="20" fill="url(#uscCanopy)" opacity=".9" />
        <path d="M74 220 q30 10 60 28 q24 14 48 20" stroke="#4a3722" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <path d="M74 220 q24 22 50 46 q18 16 34 30" stroke="#4a3722" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity=".85" />
        <path d="M74 220 q36 2 74 10 q30 6 56 2" stroke="#4a3722" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity=".7" />
        <path d="M110 225 l-5 10 M150 240 l-5 10 M190 255 l-5 9 M218 262 l-5 9" stroke="#3a2a1a" strokeWidth="1.4" strokeLinecap="round" opacity=".6" />

        {/* dashed moisture pulled from the clay toward the roots */}
        <path d="M150 260 q-10 -14 -30 -18" stroke="#f3d9a0" strokeWidth="1.6" strokeDasharray="3 3" fill="none" opacity=".8" />
        <path d="M200 268 q-10 -16 -36 -22" stroke="#f3d9a0" strokeWidth="1.6" strokeDasharray="3 3" fill="none" opacity=".8" />

        {/* shrunken, fissured clay texture under the roots */}
        <path d="M90 238 l14 10 l-6 12 l16 8 l-8 14 l18 6" stroke="#4a3722" strokeWidth="1.1" fill="none" opacity=".55" />
        <path d="M150 250 l12 10 l-8 10 l16 10 l-10 12" stroke="#4a3722" strokeWidth="1.1" fill="none" opacity=".55" />
        <text x="130" y="284" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fill="#2f2316">clay shrinks as roots draw out moisture</text>

        {/* house wall, right side, on its original footing with a diagonal crack */}
        <rect x="268" y="150" width="90" height="75" fill="url(#uscBrick)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M268 164 h90 M268 180 h90 M268 196 h90 M268 212 h90" stroke="#8a5a3e" strokeWidth=".8" opacity=".5" />
        <rect x="262" y="222" width="102" height="14" fill="#c9bfae" stroke="#9c9280" strokeWidth="1" />
        <text x="313" y="217" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#4a362a" opacity=".8">original footing</text>

        <path d="M300 225 l6 -16 l-4 -14 l7 -15 l-3 -14 l6 -16" stroke="#2a1a14" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <text x="332" y="165" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#7a2c20">crack widens toward the top</text>

        {/* new mass-concrete underpinning beneath the original footing, past root depth */}
        <rect x="270" y="236" width="86" height="34" fill="url(#uscConcrete)" stroke="#6b6f71" strokeWidth="1" />
        <path d="M270 252 h86 M292 236 v34 M314 236 v34 M336 236 v34" stroke="#6b6f71" strokeWidth=".7" opacity=".6" />
        <text x="313" y="280" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#2f3335">new concrete below the root zone</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Most cracks are not the house failing</text>
        <text x="24" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">The clay around it is drying out, then wetting back up</text>
        <text x="24" y="366" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: British Geological Survey — shrink-swell hazard; BRE Digest 251</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "render-cranleigh-conservation-area": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rcwWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9e2d2" /><stop offset="1" stopColor="#d9cfb8" />
          </linearGradient>
          <linearGradient id="rcwBrickGood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#a06a4a" />
          </linearGradient>
          <linearGradient id="rcwBrickDamp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9d6044" /><stop offset=".55" stopColor="#6e4a38" /><stop offset="1" stopColor="#3f2d24" />
          </linearGradient>
          <linearGradient id="rcwLime" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5f0e4" /><stop offset="1" stopColor="#e4dcc6" />
          </linearGradient>
          <linearGradient id="rcwCement" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b8bcbe" /><stop offset="1" stopColor="#8d9194" />
          </linearGradient>
          <linearGradient id="rcwWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb3d8" /><stop offset="1" stopColor="#2c6f99" />
          </linearGradient>
          <linearGradient id="rcwGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4c" /><stop offset="1" stopColor="#6c5038" />
          </linearGradient>
        </defs>

        <rect width="400" height="105" fill="#cfe3ee" />
        <text x="24" y="32" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Same wall, two different renders</text>
        <text x="24" y="52" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#48555c">Lime breathes; cement traps what&apos;s underneath</text>

        <rect x="0" y="105" width="400" height="185" fill="url(#rcwWall)" />
        <text x="129" y="128" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fontWeight="700" fill="#2f4a22" letterSpacing=".3">LIME RENDER</text>
        <text x="271" y="128" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fontWeight="700" fill="#7a2c20" letterSpacing=".3">CEMENT RENDER</text>

        {/* lime column: healthy brick, breathable render, vapour escaping */}
        <rect x="106" y="140" width="60" height="140" fill="url(#rcwBrickGood)" stroke="#7a4a34" strokeWidth="1" />
        <path d="M106 152 h60 M106 170 h60 M106 188 h60 M106 206 h60 M106 224 h60 M106 242 h60 M106 260 h60" stroke="#8a5a3e" strokeWidth=".8" opacity=".5" />
        <rect x="92" y="140" width="14" height="140" fill="url(#rcwLime)" stroke="#c9bd9e" strokeWidth="1" />
        <path d="M99 266 q5 -10 0 -20 M99 226 q5 -10 0 -20 M99 186 q5 -10 0 -20 M99 150 q4 -8 0 -14" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".85" />
        <text x="129" y="273" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fill="#2f4a22">moisture escapes through the render</text>

        {/* cement column: damp-stained brick, cracked render, water trapped and pooling */}
        <rect x="234" y="140" width="60" height="140" fill="url(#rcwBrickDamp)" stroke="#4a362a" strokeWidth="1" />
        <path d="M234 152 h60 M234 170 h60 M234 188 h60 M234 206 h60 M234 224 h60 M234 242 h60 M234 260 h60" stroke="#5a4232" strokeWidth=".8" opacity=".5" />
        <rect x="294" y="140" width="14" height="140" fill="url(#rcwCement)" stroke="#6b6f71" strokeWidth="1" />
        <path d="M297 158 l4 10 l-4 10 l4 10 l-4 10 l4 10 l-4 10" stroke="#4a4e50" strokeWidth="1" fill="none" />
        <path d="M300 148 q3 20 0 40 q-3 20 0 40 q3 20 0 40" stroke="url(#rcwWater)" strokeWidth="3.2" fill="none" opacity=".85" />
        <ellipse cx="300" cy="277" rx="10" ry="5" fill="url(#rcwWater)" opacity=".85" />
        <text x="271" y="273" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fill="#7a2c20">water trapped against the brick</text>

        {/* ground either side, and the amber VS badge tying the comparison together */}
        <rect x="80" y="280" width="100" height="10" fill="url(#rcwGround)" />
        <rect x="220" y="280" width="100" height="10" fill="url(#rcwGround)" />
        <circle cx="200" cy="202" r="22" fill="#e08a2b" stroke="#1f2a30" strokeWidth="1.5" />
        <text x="200" y="208" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">VS</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Match the render to the wall, not the price</text>
        <text x="24" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Cement on an old wall often ends in damp it never had before</text>
        <text x="24" y="366" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: SPAB — breathability and old buildings; Planning Portal — permitted development</text>
        <text x="376" y="388" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "flood-risk-assessment-extensions": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="fraSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8d9aa6" /><stop offset="1" stopColor="#c7d4da" />
          </linearGradient>
          <linearGradient id="fraZone1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9cc277" /><stop offset="1" stopColor="#7fa95f" />
          </linearGradient>
          <linearGradient id="fraZone2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9c879" /><stop offset="1" stopColor="#c7ac5a" />
          </linearGradient>
          <linearGradient id="fraZone3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c98f5a" /><stop offset="1" stopColor="#a86c3f" />
          </linearGradient>
          <linearGradient id="fraWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb3d8" /><stop offset="1" stopColor="#2c6f99" />
          </linearGradient>
          <linearGradient id="fraRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="fraBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
        </defs>

        <rect width="400" height="130" fill="url(#fraSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Which band is your plot standing in?</text>
        <text x="24" y="49" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#48555c">Flood Zone decides whether you need an assessment at all</text>

        {/* rain cloud over the high ground */}
        <ellipse cx="88" cy="70" rx="42" ry="17" fill="#aeb9bf" opacity=".9" />
        <ellipse cx="60" cy="78" rx="26" ry="13" fill="#9ca8ae" opacity=".9" />
        <path d="M54 96 l-6 16 M78 98 l-6 18 M102 96 l-6 16" stroke="#cfe3ee" strokeWidth="2.4" strokeLinecap="round" opacity=".75" />

        {/* hillside bands, high ground (zone 1) down to the watercourse (zone 3) */}
        <rect x="0" y="130" width="400" height="58" fill="url(#fraZone1)" />
        <rect x="0" y="188" width="400" height="50" fill="url(#fraZone2)" />
        <rect x="0" y="238" width="400" height="38" fill="url(#fraZone3)" />
        <path d="M0 276 Q70 262 140 276 T280 276 T400 268 V300 H0 Z" fill="url(#fraWater)" />
        <path d="M30 282 q10 -6 20 0 q10 6 20 0 M140 286 q10 -6 20 0 q10 6 20 0 M260 280 q10 -6 20 0 q10 6 20 0" stroke="#bfe3f2" strokeWidth="1.6" fill="none" opacity=".65" />

        <text x="16" y="150" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#2f4a22" letterSpacing=".4">ZONE 1</text>
        <text x="16" y="164" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fill="#375c28">low risk — FRA rarely needed</text>
        <text x="16" y="208" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#4a3a14" letterSpacing=".4">ZONE 2</text>
        <text x="16" y="222" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fill="#5c4a1e">FRA needed — any size of extension</text>
        <text x="300" y="256" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#3a2410" textAnchor="end" letterSpacing=".4">ZONE 3</text>
        <text x="300" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fill="#4a3014" textAnchor="end">FRA + sequential test may apply</text>

        {/* house straddling the zone 2/3 boundary, set on a raised plinth */}
        <path d="M212 196 L256 158 L300 196 Z" fill="url(#fraRoof)" />
        <rect x="222" y="196" width="68" height="46" fill="url(#fraBrick)" stroke="#7a4a34" strokeWidth="1.3" />
        <rect x="232" y="206" width="16" height="16" fill="#eef1f2" stroke="#6a4034" strokeWidth="1" />
        <rect x="264" y="214" width="14" height="28" fill="#5b4530" stroke="#3a2c1c" strokeWidth="1" />
        <rect x="216" y="242" width="80" height="10" fill="#8c98a0" stroke="#5b6670" strokeWidth="1" />

        {/* dashed estimated flood level line reaching from the water up to just under the raised threshold */}
        <path d="M296 248 H90" stroke="#1f2a30" strokeWidth="1.4" strokeDasharray="5 4" />
        <text x="92" y="244" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#1f2a30">ESTIMATED FLOOD LEVEL</text>
        <path d="M296 252 v-6 M284 252 v-6" stroke="#e08a2b" strokeWidth="2.4" strokeLinecap="round" />
        <text x="300" y="232" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#e08a2b" textAnchor="end">floor raised above it</text>

        {/* flood gauge post by the water, marked with past local high-water years */}
        <rect x="52" y="226" width="5" height="54" fill="#e3e8ea" stroke="#1f2a30" strokeWidth="1.2" />
        <path d="M52 246 h5 M52 260 h5 M52 272 h5" stroke="#1f2a30" strokeWidth="1" />
        <text x="62" y="249" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#1f2a30">1981</text>
        <text x="62" y="263" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fill="#1f2a30">1979</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Check the zone before the drawings, not after</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Zone 2 or 3 needs a Flood Risk Assessment, whatever size the extension is</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: gov.uk — Flood risk assessments: applying for planning permission</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "drainage-soakaways-weald-clay-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="dswSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="dswGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb86a" /><stop offset="1" stopColor="#6d9a4e" />
          </linearGradient>
          <linearGradient id="dswTopsoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4c" /><stop offset="1" stopColor="#6c5038" />
          </linearGradient>
          <linearGradient id="dswClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a68f63" /><stop offset="1" stopColor="#7d6a46" />
          </linearGradient>
          <linearGradient id="dswRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="dswBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="dswWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb3d8" stopOpacity=".85" /><stop offset="1" stopColor="#2f78a3" stopOpacity=".9" />
          </linearGradient>
        </defs>

        <rect width="400" height="170" fill="url(#dswSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Where does the rain actually go?</text>
        <text x="24" y="49" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">On Weald clay, test before you dig</text>

        {/* ground layers: grass, topsoil, clay with fissures */}
        <rect x="0" y="170" width="400" height="40" fill="url(#dswGrass)" />
        <rect x="0" y="210" width="400" height="45" fill="url(#dswTopsoil)" />
        <rect x="0" y="255" width="400" height="45" fill="url(#dswClay)" />
        <path d="M30 255 q6 14 -4 28 M120 255 q-8 16 4 30 M300 255 q8 15 -2 28 M360 255 q-6 14 6 28" stroke="#5c4a2c" strokeWidth="1.3" fill="none" opacity=".55" />
        <text x="8" y="268" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#44392a" letterSpacing=".3">WEALD CLAY — SLOW TO DRAIN</text>

        {/* house, gutter and downpipe feeding underground */}
        <path d="M18 112 L54 76 L90 112 Z" fill="url(#dswRoof)" />
        <rect x="26" y="112" width="56" height="58" fill="url(#dswBrick)" stroke="#7a4a34" strokeWidth="1.3" />
        <rect x="34" y="130" width="13" height="13" fill="#eef1f2" stroke="#6a4034" strokeWidth="1" />
        <rect x="86" y="108" width="6" height="6" fill="#e3e8ea" stroke="#6a4034" strokeWidth=".8" />
        <path d="M92 111 h8" stroke="#6a4034" strokeWidth="2" />
        <rect x="96" y="111" width="5" height="100" fill="#7c8a90" stroke="#4a585e" strokeWidth="1" />
        <path d="M98 211 q0 20 26 20 h34" stroke="#7c8a90" strokeWidth="5" fill="none" />

        {/* percolation test hole, dashed, with a small tape measure */}
        <rect x="118" y="214" width="26" height="36" fill="#cfe3ee" opacity=".55" stroke="#1f2a30" strokeWidth="1.4" strokeDasharray="3 2" />
        <path d="M131 214 v36" stroke="#1f2a30" strokeWidth="1" strokeDasharray="1.5 2" />
        <rect x="150" y="212" width="5" height="40" fill="#e08a2b" />
        <path d="M150 220 h5 M150 230 h5 M150 240 h5" stroke="#1f2a30" strokeWidth="1" />
        <text x="131" y="206" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#44515a" textAnchor="middle">PERCOLATION TEST</text>
        <text x="131" y="196" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#5d7078" textAnchor="middle">(BRE Digest 365)</text>

        {/* soakaway crate, surrounded by gravel, with pooling water because clay won't absorb it */}
        <rect x="190" y="235" width="74" height="34" fill="#dfe6e8" stroke="#44515a" strokeWidth="1.5" />
        <path d="M190 246 h74 M190 258 h74 M203 235 v34 M217 235 v34 M231 235 v34 M245 235 v34 M259 235 v34" stroke="#8c9aa0" strokeWidth="1" />
        <circle cx="182" cy="268" r="2.6" fill="#b9b2a0" /><circle cx="272" cy="240" r="2.6" fill="#b9b2a0" /><circle cx="266" cy="272" r="2.6" fill="#b9b2a0" /><circle cx="186" cy="238" r="2.6" fill="#b9b2a0" /><circle cx="278" cy="258" r="2.6" fill="#b9b2a0" />
        <path d="M184 240 q43 -14 86 0 q4 14 0 28 q-43 14 -86 0 q-4 -14 0 -28 Z" fill="url(#dswWater)" />
        <text x="227" y="257" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#eef4f7" textAnchor="middle">WATER POOLS —</text>
        <text x="227" y="265" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#eef4f7" textAnchor="middle">CLAY WON&apos;T DRAIN IT</text>

        {/* overflow pipe running off to watercourse / sewer as last resort */}
        <path d="M264 248 h110" stroke="#7c8a90" strokeWidth="5" fill="none" />
        <path d="M368 248 l10 -5 v10 Z" fill="#7c8a90" />
        <text x="310" y="238" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44392a" textAnchor="middle">OVERFLOW: WATERCOURSE,</text>
        <text x="310" y="246" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44392a" textAnchor="middle">THEN SEWER — LAST RESORT</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.5" fontWeight="700" fill="#e8e4dc">Drainage and soakaways for a Cranleigh extension</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">A percolation test decides the design before the first spade goes in</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Then: Approved Document H&apos;s hierarchy, and Waverley&apos;s SuDS checks for smaller sites</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Building Regulations Approved Document H; BRE Digest 365; Surrey CC (LLFA)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "self-build-infill-plots-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sbiSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="sbiGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fb86a" /><stop offset="1" stopColor="#6d9a4e" />
          </linearGradient>
          <linearGradient id="sbiRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="sbiBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="sbiCanopy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7cab5a" /><stop offset="1" stopColor="#4f7a38" />
          </linearGradient>
          <linearGradient id="sbiSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a4c" /><stop offset="1" stopColor="#5c4530" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#sbiSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Which side of the line are you on?</text>
        <text x="24" y="49" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Cranleigh&apos;s settlement boundary decides the whole conversation</text>

        {/* ground: grass band with a soil strip for the tree roots */}
        <rect x="0" y="232" width="400" height="68" fill="url(#sbiGrass)" />
        <rect x="0" y="282" width="400" height="18" fill="url(#sbiSoil)" />

        {/* dashed amber settlement boundary line */}
        <line x1="222" y1="66" x2="222" y2="282" stroke="#e08a2b" strokeWidth="2.2" strokeDasharray="1 7" />
        <text x="222" y="60" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#a8652a" textAnchor="middle" letterSpacing=".4">SETTLEMENT BOUNDARY</text>

        {/* INSIDE: an existing brick house */}
        <path d="M34 190 L66 158 L98 190 Z" fill="url(#sbiRoof)" />
        <rect x="42" y="190" width="48" height="42" fill="url(#sbiBrick)" stroke="#7a4a34" strokeWidth="1.3" />
        <rect x="50" y="205" width="12" height="12" fill="#eef1f2" stroke="#6a4034" strokeWidth="1" />
        <rect x="72" y="210" width="10" height="22" fill="#5c4327" stroke="#3a2a18" strokeWidth="1" />

        {/* INSIDE: the proposed self-build, dashed outline, flag on the roof */}
        <path d="M112 196 L150 150 L188 196 Z" fill="none" stroke="#1f2a30" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="122" y="196" width="56" height="48" fill="#eef1f2" opacity=".5" stroke="#1f2a30" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="140" y="214" width="20" height="30" fill="none" stroke="#1f2a30" strokeWidth="1.3" strokeDasharray="3 2" />
        <line x1="150" y1="150" x2="150" y2="128" stroke="#1f2a30" strokeWidth="1.6" />
        <path d="M150 128 L172 134 L150 142 Z" fill="#e08a2b" />
        <circle cx="150" cy="264" r="13" fill="#fdf1de" stroke="#2f6b3f" strokeWidth="1.8" />
        <path d="M144 264 l4,5 8,-10" stroke="#2f6b3f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="150" y="214" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44515a" textAnchor="middle">YOUR PLOT</text>
        <text x="150" y="112" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#44515a" textAnchor="middle">INSIDE &#8594; acceptable in principle</text>

        {/* OUTSIDE: open field with a lone tree and visible roots into the soil */}
        <path d="M322 190 q14 -26 0 -46 q-14 20 0 46 Z" fill="url(#sbiCanopy)" />
        <circle cx="322" cy="150" r="22" fill="url(#sbiCanopy)" />
        <rect x="317" y="178" width="10" height="36" fill="#6a4a30" stroke="#4a3320" strokeWidth="1" />
        <path d="M322 214 q-16 10 -22 34 M322 214 q16 8 20 34 M322 214 q-2 14 0 34" stroke="#4a3320" strokeWidth="1.6" fill="none" />
        <circle cx="322" cy="264" r="13" fill="#fdf1de" stroke="#a8321f" strokeWidth="1.8" />
        <path d="M316 258 l12,12 M328 258 l-12,12" stroke="#a8321f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <text x="322" y="112" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#44515a" textAnchor="middle">OUTSIDE &#8594; countryside, exceptions only</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.5" fontWeight="700" fill="#e8e4dc">Self-build and infill plots in Cranleigh</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">The settlement boundary decides the planning argument before the design does</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Then: the neighbourhood plan, biodiversity net gain and the CIL self-build exemption</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Waverley Local Plan Part 2 (Policy DM13); Cranleigh Neighbourhood Plan (2024)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "epc-rating-what-it-actually-measures": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="epcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="epcRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="epcBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <radialGradient id="epcGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffe3ac" stopOpacity=".95" /><stop offset="1" stopColor="#f0a94a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="400" fill="url(#epcSky)" />

        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">Same letter, two different houses</text>
        <text x="24" y="54" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#5d7078">The EPC model vs. what&apos;s actually happening inside</text>

        <path d="M200 76 v194" stroke="#e08a2b" strokeWidth="1.6" strokeDasharray="1 6" />

        {/* left: THE MODEL — flat, dashed, schematic house under a fixed sun */}
        <circle cx="86" cy="104" r="14" fill="none" stroke="#7a93a0" strokeWidth="1.6" />
        <path d="M86 84 v8 M86 120 v8 M66 104 h8 M98 104 h8 M72 90 l5 5 M100 90 l-5 5 M72 118 l5 -5 M100 118 l-5 -5" stroke="#7a93a0" strokeWidth="1.6" />
        <path d="M38 196 L86 158 L134 196 Z" fill="none" stroke="#7a93a0" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="48" y="196" width="76" height="62" fill="#cdd8de" opacity=".55" stroke="#7a93a0" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="64" y="212" width="20" height="20" fill="none" stroke="#7a93a0" strokeWidth="1.4" strokeDasharray="3 2" />
        <rect x="90" y="226" width="16" height="32" fill="none" stroke="#7a93a0" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="86" y="280" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#5d7078" textAnchor="middle" letterSpacing=".5">THE MODEL</text>
        <text x="86" y="294" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fill="#7a8d94" textAnchor="middle">standard occupant · standard weather</text>

        {/* right: THE HOME — a real, lived-in cottage at dusk */}
        <path d="M266 196 L314 156 L362 196 Z" fill="url(#epcRoof)" />
        <rect x="276" y="196" width="76" height="62" fill="url(#epcBrick)" stroke="#7a4a34" strokeWidth="1.5" />
        <circle cx="328" cy="222" r="30" fill="url(#epcGlow)" />
        <rect x="292" y="210" width="22" height="22" fill="#f0c56a" stroke="#6a4034" strokeWidth="1.6" />
        <path d="M303 210 v22 M292 221 h22" stroke="#6a4034" strokeWidth="1.2" />
        <rect x="322" y="226" width="16" height="32" fill="#7c4a34" stroke="#4a3324" strokeWidth="1.4" />
        <rect x="346" y="168" width="10" height="20" fill="#8a6a56" stroke="#5d4535" strokeWidth="1.2" />
        <path d="M350 166 q-6 -10 2 -16 q6 8 -2 20 M351 158 q-5 -9 2 -15 q5 7 -2 18" stroke="#c7ccce" strokeWidth="2" fill="none" opacity=".75" strokeLinecap="round" />
        <path d="M264 258 q4 -10 10 0 M276 258 q4 -10 10 0 M354 258 q4 -10 10 0 M364 258 q4 -10 10 0" stroke="#5a8a52" strokeWidth="1.6" fill="none" />
        <text x="314" y="280" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle" letterSpacing=".5">THE HOME</text>
        <text x="314" y="294" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fill="#8a6a4a" textAnchor="middle">real woodburner · real draughts</text>

        {/* converging dashed lines from both houses to one shared rating badge */}
        <path d="M110 150 q50 -40 90 0" stroke="#5d7078" strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
        <path d="M290 150 q-50 -40 -90 0" stroke="#a8652a" strokeWidth="1.3" strokeDasharray="3 2" fill="none" />
        <rect x="178" y="94" width="44" height="30" rx="4" fill="#e3c23c" stroke="#1f2a30" strokeWidth="1.6" />
        <text x="200" y="115" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30" textAnchor="middle">D</text>
        <text x="200" y="138" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#5d7078" textAnchor="middle">SAME EPC RATING</text>

        <path d="M18 276 q4 -10 10 0 M30 276 q4 -10 10 0 M362 276 q4 -10 10 0 M374 276 q4 -10 10 0" stroke="#5a8a52" strokeWidth="1.6" fill="none" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">An EPC rates the building, not the bill</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Standard occupant, weather and fuel price — not your real bill</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: gov.uk — What EPCs measure; EPC accuracy research</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "removing-internal-wall-cranleigh-cottage": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="iwcBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eadfc6" /><stop offset="1" stopColor="#e2d4b4" />
          </linearGradient>
          <linearGradient id="iwcRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e7eef0" /><stop offset="1" stopColor="#d9e3e6" />
          </linearGradient>
          <linearGradient id="iwcWallL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0e6cc" /><stop offset="1" stopColor="#dfd0a9" />
          </linearGradient>
          <linearGradient id="iwcWallR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6f2e8" /><stop offset="1" stopColor="#e9e2d2" />
          </linearGradient>
          <linearGradient id="iwcOak" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6e4a2e" /><stop offset="1" stopColor="#4a3220" />
          </linearGradient>
          <linearGradient id="iwcJoist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9b7a52" /><stop offset="1" stopColor="#7a5c3a" />
          </linearGradient>
        </defs>

        <rect width="400" height="34" fill="url(#iwcBg)" />
        <text x="200" y="20" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">Not every &quot;partition&quot; in an old cottage is one</text>

        <rect x="14" y="34" width="372" height="226" fill="url(#iwcRoom)" />

        {/* dashed divider with magnifying-glass badge */}
        <line x1="200" y1="70" x2="200" y2="256" stroke="#8c979c" strokeWidth="1.3" strokeDasharray="4,4" />
        <circle cx="200" cy="112" r="15" fill="#1f2a30" />
        <circle cx="196" cy="108" r="5" fill="none" stroke="#e08a2b" strokeWidth="1.6" />
        <line x1="200" y1="112" x2="205" y2="117" stroke="#e08a2b" strokeWidth="2" strokeLinecap="round" />
        <text x="200" y="134" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.1" fontWeight="700" fill="#44515a" textAnchor="middle">CAN YOU TELL</text>
        <text x="200" y="142" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.1" fontWeight="700" fill="#44515a" textAnchor="middle">BY EYE?</text>

        {/* LEFT: timber-framed structural wall */}
        <text x="106" y="44" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44515a" textAnchor="middle">TIMBER FRAME</text>
        <path d="M80 52 L80 42 M106 52 L106 40 M132 52 L132 42" stroke="#e08a2b" strokeWidth="1.8" />
        <path d="M80 42 l-3,6 l6,0 Z M106 40 l-3,6 l6,0 Z M132 42 l-3,6 l6,0 Z" fill="#e08a2b" />
        <rect x="72" y="52" width="16" height="20" fill="url(#iwcJoist)" stroke="#5c4327" strokeWidth="1" />
        <rect x="98" y="52" width="16" height="20" fill="url(#iwcJoist)" stroke="#5c4327" strokeWidth="1" />
        <rect x="124" y="52" width="16" height="20" fill="url(#iwcJoist)" stroke="#5c4327" strokeWidth="1" />

        <rect x="66" y="74" width="80" height="186" fill="url(#iwcWallL)" stroke="#8c979c" strokeWidth="1" />
        <rect x="70" y="74" width="12" height="186" fill="url(#iwcOak)" stroke="#3a2614" strokeWidth="1" />
        <rect x="124" y="74" width="12" height="186" fill="url(#iwcOak)" stroke="#3a2614" strokeWidth="1" />
        <rect x="70" y="150" width="66" height="9" fill="url(#iwcOak)" stroke="#3a2614" strokeWidth="1" />
        {/* wattle-and-daub hatching in the infill panels, between the structural posts */}
        <path d="M88 92 l9,9 M88 104 l9,9 M88 116 l9,9 M106 92 l9,9 M106 104 l9,9 M106 116 l9,9" stroke="#c3ad84" strokeWidth="1" opacity=".55" />
        <path d="M88 175 l9,9 M88 187 l9,9 M88 199 l9,9 M106 175 l9,9 M106 187 l9,9 M106 199 l9,9" stroke="#c3ad84" strokeWidth="1" opacity=".55" />

        <circle cx="106" cy="222" r="13" fill="#fdf1de" stroke="#a8321f" strokeWidth="1.8" />
        <path d="M100 216 l12,12 M112 216 l-12,12" stroke="#a8321f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <text x="106" y="246" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#a8321f" textAnchor="middle">STRUCTURAL FRAME</text>

        {/* RIGHT: lightweight non-structural stud partition */}
        <text x="294" y="44" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44515a" textAnchor="middle">STUD PARTITION</text>
        <rect x="258" y="52" width="72" height="16" rx="1.5" fill="none" stroke="#8c979c" strokeWidth="1.3" strokeDasharray="3,3" />
        <text x="294" y="63" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.8" fontWeight="700" fill="#6b757a" textAnchor="middle">NO LOAD ABOVE</text>

        <rect x="254" y="74" width="80" height="186" fill="url(#iwcWallR)" stroke="#8c979c" strokeWidth="1" />
        <rect x="261" y="74" width="4" height="186" fill="#c9ad87" stroke="#9c825f" strokeWidth="0.8" />
        <rect x="281" y="74" width="4" height="186" fill="#c9ad87" stroke="#9c825f" strokeWidth="0.8" />
        <rect x="301" y="74" width="4" height="186" fill="#c9ad87" stroke="#9c825f" strokeWidth="0.8" />
        <rect x="321" y="74" width="4" height="186" fill="#c9ad87" stroke="#9c825f" strokeWidth="0.8" />
        <path d="M258 92 H330 M258 112 H330 M258 132 H330 M258 152 H330 M258 172 H330 M258 192 H330 M258 212 H330 M258 232 H330" stroke="#c7bfa9" strokeWidth="0.7" opacity=".7" />

        <circle cx="294" cy="222" r="13" fill="#fdf1de" stroke="#2f6b3f" strokeWidth="1.8" />
        <path d="M288 222 l4,5 8,-10" stroke="#2f6b3f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="294" y="246" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#2f6b3f" textAnchor="middle">NON-STRUCTURAL</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Removing an internal wall in a Cranleigh cottage</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">An old timber frame or solid wall can look like a partition — it may carry the floor above</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Get a structural engineer&apos;s assessment and building control sign-off before anything comes out</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Approved Document A; Historic England; Waverley Borough Council building control</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "removing-chimney-capping-flue-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="chmSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="chmRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b8a90" /><stop offset="1" stopColor="#566069" />
          </linearGradient>
          <linearGradient id="chmWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef1f2" /><stop offset="1" stopColor="#d7dde0" />
          </linearGradient>
        </defs>

        <rect width="400" height="34" fill="url(#chmSky)" />
        <text x="200" y="20" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">Chimney removal: what holds the stack up afterwards?</text>

        <rect x="14" y="34" width="372" height="226" fill="url(#chmSky)" />

        {/* dashed VS divider down the middle */}
        <line x1="200" y1="74" x2="200" y2="260" stroke="#8c979c" strokeWidth="1.3" strokeDasharray="4,4" />
        <circle cx="200" cy="112" r="15" fill="#1f2a30" />
        <text x="200" y="117" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#e08a2b" textAnchor="middle">VS</text>

        {/* small bat silhouette hovering between the two roof voids */}
        <g transform="translate(200,56)">
          <circle cx="0" cy="0" r="17" fill="none" stroke="#e08a2b" strokeWidth="1.3" strokeDasharray="3,3" />
          <path d="M0 2 C-3,-5 -10,-6 -14,-2 C-10,-1 -6,1 -3,0 C-6,3 -11,4 -14,8 C-9,7 -4,4 0,6 C4,4 9,7 14,8 C11,4 6,3 3,0 C6,1 10,-1 14,-2 C10,-6 3,-5 0,2 Z" fill="#2a2f33" />
        </g>
        <text x="200" y="80" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44515a" textAnchor="middle">CHECK FOR BATS FIRST</text>

        {/* LEFT house: supported */}
        <polygon points="60,74 106,42 152,74" fill="url(#chmRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="66" y="74" width="80" height="186" fill="url(#chmWall)" stroke="#8c979c" strokeWidth="1" />
        <rect x="116" y="14" width="24" height="8" fill="#7b8a90" stroke="#44515a" strokeWidth="1" />
        <rect x="120" y="20" width="16" height="54" fill="#9aa3a6" stroke="#5d6568" strokeWidth="1.1" />
        <rect x="120" y="74" width="16" height="79" fill="#9b5a42" stroke="#6e3c28" strokeWidth="1" />
        <rect x="104" y="153" width="48" height="9" fill="#5d6568" stroke="#3a4247" strokeWidth="1" />
        <text x="128" y="148" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#2f6b3f" textAnchor="middle">STEEL BEAM</text>
        <line x1="88" y1="162" x2="88" y2="256" stroke="#8c979c" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="168" y1="162" x2="168" y2="256" stroke="#8c979c" strokeWidth="1" strokeDasharray="3,3" />
        <circle cx="106" cy="200" r="13" fill="#fdf1de" stroke="#2f6b3f" strokeWidth="1.8" />
        <path d="M100 200 l4,5 8,-10" stroke="#2f6b3f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="106" y="232" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#2f6b3f" textAnchor="middle">SUPPORTED</text>

        {/* RIGHT house: unsupported */}
        <polygon points="248,74 294,42 340,74" fill="url(#chmRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="254" y="74" width="80" height="186" fill="url(#chmWall)" stroke="#8c979c" strokeWidth="1" />
        <rect x="304" y="14" width="24" height="8" fill="#7b8a90" stroke="#44515a" strokeWidth="1" />
        <rect x="308" y="20" width="16" height="54" fill="#9aa3a6" stroke="#5d6568" strokeWidth="1.1" />
        <rect x="308" y="74" width="16" height="79" fill="#9b5a42" stroke="#6e3c28" strokeWidth="1" />
        <path d="M296 153 q12,-5 16,0 M324,153 q12,-5 16,0" fill="none" stroke="#6e3c28" strokeWidth="1.4" />
        <path d="M316 74 L312 108 L320 136 L310 160" stroke="#a8321f" strokeWidth="1.6" fill="none" strokeDasharray="2,2" />
        <line x1="276" y1="162" x2="276" y2="256" stroke="#8c979c" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="356" y1="162" x2="356" y2="256" stroke="#8c979c" strokeWidth="1" strokeDasharray="3,3" />
        <circle cx="294" cy="200" r="13" fill="#fdf1de" stroke="#a8321f" strokeWidth="1.8" />
        <path d="M288 194 l12,12 M300 194 l-12,12" stroke="#a8321f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <text x="294" y="232" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#a8321f" textAnchor="middle">UNSUPPORTED</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Removing a chimney in Cranleigh</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">A chimney breast is structural — building control approval is never optional</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Check for roosting bats first: a preliminary assessment can run any time of year</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Planning Portal; Richmond and Thurrock building control guidance; Bat Conservation Trust</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "japanese-knotweed-mortgage-rics-survey": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="knkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="knkGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="knkSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9876a" /><stop offset="1" stopColor="#7d6248" />
          </linearGradient>
          <linearGradient id="knkRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b8a90" /><stop offset="1" stopColor="#566069" />
          </linearGradient>
          <linearGradient id="knkWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef1f2" /><stop offset="1" stopColor="#d7dde0" />
          </linearGradient>
        </defs>

        <rect width="400" height="34" fill="url(#knkSky)" />
        <text x="200" y="20" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">Japanese knotweed: category, not distance, decides your mortgage</text>

        <rect x="14" y="34" width="372" height="40" fill="url(#knkSky)" opacity=".5" />
        <rect x="14" y="74" width="372" height="26" fill="url(#knkGrass)" />
        <rect x="14" y="100" width="372" height="140" fill="url(#knkSoil)" />

        {/* house gable, right side, foundation cutaway reaching into the soil */}
        <polygon points="300,56 344,32 388,56" fill="url(#knkRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="306" y="56" width="76" height="44" fill="url(#knkWall)" stroke="#8c979c" strokeWidth="1" />
        <rect x="320" y="70" width="16" height="18" fill="#9cc7da" stroke="#5d6568" strokeWidth="1" />
        <rect x="352" y="70" width="16" height="18" fill="#9cc7da" stroke="#5d6568" strokeWidth="1" />
        <rect x="306" y="100" width="76" height="30" fill="#8c979c" stroke="#5d6568" strokeWidth="1.2" />

        {/* knotweed clump: red-flecked stems and heart-shaped leaves */}
        <g>
          <path d="M150 100 V58 M160 96 V66 M140 96 V66 M168 88 V70 M132 88 V70" stroke="#5a3a28" strokeWidth="2.2" fill="none" />
          <circle cx="150" cy="96" r="1.6" fill="#a8321f" /><circle cx="160" cy="88" r="1.6" fill="#a8321f" /><circle cx="140" cy="78" r="1.6" fill="#a8321f" />
          <path d="M150 62 q-10,-12 -20,-2 q-4,8 10,16 q4,-2 10,-14 Z" fill="#4f8f52" stroke="#2f6b3f" strokeWidth="1" />
          <path d="M150 62 q10,-12 20,-2 q4,8 -10,16 q-4,-2 -10,-14 Z" fill="#5aa05d" stroke="#2f6b3f" strokeWidth="1" />
          <path d="M160 70 q-8,-10 -16,-1 q-3,7 8,13 q4,-2 8,-12 Z" fill="#4f8f52" stroke="#2f6b3f" strokeWidth="1" />
          <path d="M140 72 q8,-10 16,-1 q3,7 -8,13 q-4,-2 -8,-12 Z" fill="#5aa05d" stroke="#2f6b3f" strokeWidth="1" />
        </g>

        {/* underground rhizome creeping from the knotweed toward the house foundation */}
        <path d="M150 100 C190 118, 230 108, 270 122 S330 118, 352 116" stroke="#a8321f" strokeWidth="2.2" fill="none" strokeDasharray="5,4" opacity=".85" />
        <text x="255" y="146" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#f3efe4" textAnchor="middle">RHIZOME SPREAD</text>

        {/* a crossed-out tape measure: the old 7m rule, dropped */}
        <g transform="translate(60,150)">
          <rect x="0" y="0" width="70" height="14" rx="2" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
          <path d="M8 0 V14 M20 0 V10 M32 0 V14 M44 0 V10 M56 0 V14" stroke="#5d6568" strokeWidth="1" />
          <text x="35" y="11" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.2" fontWeight="700" fill="#44515a" textAnchor="middle">7m RULE</text>
          <line x1="-4" y1="18" x2="74" y2="-4" stroke="#a8321f" strokeWidth="2.6" />
        </g>
        <text x="95" y="182" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#f3efe4" textAnchor="middle">DROPPED BY RICS, 2022</text>

        {/* category legend, A to D */}
        <rect x="14" y="248" width="372" height="40" rx="3" fill="#f3efe4" stroke="#5d6568" strokeWidth="1" />
        <circle cx="50" cy="264" r="10" fill="#a8321f" /><text x="50" y="267.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#fff" textAnchor="middle">A</text>
        <circle cx="150" cy="264" r="10" fill="#c47a33" /><text x="150" y="267.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#fff" textAnchor="middle">B</text>
        <circle cx="250" cy="264" r="10" fill="#a89a3a" /><text x="250" y="267.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#fff" textAnchor="middle">C</text>
        <circle cx="350" cy="264" r="10" fill="#2f6b3f" /><text x="350" y="267.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#fff" textAnchor="middle">D</text>
        <text x="50" y="282" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44515a" textAnchor="middle">Damage now</text>
        <text x="150" y="282" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44515a" textAnchor="middle">Within 7m</text>
        <text x="250" y="282" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44515a" textAnchor="middle">Managed / further</text>
        <text x="350" y="282" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44515a" textAnchor="middle">No live plant</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Japanese knotweed and your mortgage</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">RICS replaced the old seven-metre rule with categories A to D in 2022</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Category and condition now decide the lending risk, not distance</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: RICS Japanese Knotweed and Residential Property (2022); Wildlife and Countryside Act 1981</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "septic-tanks-private-drainage-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sepSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="sepGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="sepClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a9876a" /><stop offset="1" stopColor="#7d6248" />
          </linearGradient>
          <linearGradient id="sepRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b8a90" /><stop offset="1" stopColor="#566069" />
          </linearGradient>
          <linearGradient id="sepWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef1f2" /><stop offset="1" stopColor="#d7dde0" />
          </linearGradient>
          <linearGradient id="sepWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb6cf" /><stop offset="1" stopColor="#4c88a3" />
          </linearGradient>
        </defs>

        <rect width="400" height="34" fill="url(#sepSky)" />
        <text x="200" y="20" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">Septic tanks on Cranleigh&apos;s clay: where does it drain to?</text>

        <rect x="14" y="34" width="372" height="30" fill="url(#sepSky)" opacity=".5" />
        <rect x="14" y="64" width="372" height="18" fill="url(#sepGrass)" />
        <rect x="14" y="82" width="372" height="178" fill="url(#sepClay)" />
        {/* shrink-swell crack lines through the clay */}
        <path d="M70 90 L62 130 L74 170 L58 230 M150 86 L158 140 L146 190 L156 250 M250 88 L260 136 L248 182 L262 240 M330 90 L322 140 L334 196 L318 250" stroke="#5e4a35" strokeWidth="1" opacity=".45" fill="none" />

        <line x1="200" y1="64" x2="200" y2="260" stroke="#e8e4dc" strokeWidth="1.3" strokeDasharray="4,4" />
        <text x="104" y="74" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#8a3420" textAnchor="middle">OLD TANK TO A DITCH</text>
        <text x="298" y="74" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#2f6b3f" textAnchor="middle">TREATMENT PLANT TO A DRAINAGE FIELD</text>

        {/* left house, gable only, above grass */}
        <polygon points="36,58 78,36 120,58" fill="url(#sepRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="42" y="58" width="72" height="24" fill="url(#sepWall)" stroke="#8c979c" strokeWidth="1" />

        {/* left: pipe down to an old grey tank, on to a ditch, discharging raw */}
        <path d="M78 82 V116" stroke="#5d6568" strokeWidth="3" fill="none" />
        <rect x="58" y="116" width="40" height="26" rx="2" fill="#9aa3a6" stroke="#5d6568" strokeWidth="1.3" />
        <path d="M78 142 V168 Q78 182 56 190" stroke="#5d6568" strokeWidth="3" fill="none" />
        <path d="M18 196 Q50 182 86 198 Q118 214 150 200 L150 232 Q118 220 86 226 Q50 234 18 226 Z" fill="url(#sepWater)" stroke="#2f5668" strokeWidth="1" />
        <text x="84" y="214" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#e3eef4" textAnchor="middle">DITCH</text>

        <circle cx="130" cy="186" r="12" fill="#fdf1de" stroke="#a8321f" strokeWidth="1.8" />
        <text x="130" y="183" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#a8321f" textAnchor="middle">NON-</text>
        <text x="130" y="192" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#a8321f" textAnchor="middle">COMPLIANT</text>

        {/* right house, gable only */}
        <polygon points="280,58 322,36 364,58" fill="url(#sepRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="286" y="58" width="72" height="24" fill="url(#sepWall)" stroke="#8c979c" strokeWidth="1" />

        {/* right: pipe down to a green-topped treatment plant, out to a buried drainage field */}
        <path d="M322 82 V112" stroke="#5d6568" strokeWidth="3" fill="none" />
        <rect x="300" y="112" width="44" height="30" rx="3" fill="#8c979c" stroke="#44515a" strokeWidth="1.3" />
        <rect x="300" y="112" width="44" height="8" rx="3" fill="#3c7c4c" stroke="#2f6b3f" strokeWidth="1" />
        <path d="M322 142 V158" stroke="#5d6568" strokeWidth="3" fill="none" />
        <path d="M250 158 H394" stroke="#5d6568" strokeWidth="2.6" fill="none" />
        <path d="M250 158 L246 172 M274 158 L270 172 M298 158 L294 172 M322 158 V176 M346 158 L350 172 M370 158 L374 172 M394 158 L390 172" stroke="#2f6b3f" strokeWidth="1.6" opacity=".7" fill="none" />
        <text x="322" y="196" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#e8e4dc" textAnchor="middle">DRAINAGE FIELD</text>

        <circle cx="266" cy="186" r="12" fill="#fdf1de" stroke="#2f6b3f" strokeWidth="1.8" />
        <path d="M261 186 l3.5,4.5 7,-9" stroke="#2f6b3f" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* legend strip */}
        <rect x="14" y="264" width="372" height="30" rx="3" fill="#f3efe4" stroke="#5d6568" strokeWidth="1" />
        <text x="24" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#8a3420">Raw discharge to a ditch — against the rules since 1 Jan 2020</text>
        <text x="24" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#2f6b3f">Treated effluent to a drainage field in the ground — compliant</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Septic tanks and private drainage in Cranleigh</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">A tank draining straight to a ditch has been non-compliant since 2020</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Weald clay often fails a standard percolation test — survey the ground first</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Environment Agency general binding rules; Approved Document H; BS 6297:2007</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "ev-chargers-cranleigh-permitted-development": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="evSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="evGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="evRoofA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b8a90" /><stop offset="1" stopColor="#566069" />
          </linearGradient>
          <linearGradient id="evRoofB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c47a4a" /><stop offset="1" stopColor="#9c5c33" />
          </linearGradient>
          <linearGradient id="evWallA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef1f2" /><stop offset="1" stopColor="#d7dde0" />
          </linearGradient>
          <linearGradient id="evWallB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece4d2" /><stop offset="1" stopColor="#d6ccb4" />
          </linearGradient>
        </defs>

        <rect width="400" height="38" fill="url(#evSky)" />
        <text x="200" y="21" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">EV chargers in Cranleigh: who needs permission?</text>

        <rect x="14" y="38" width="372" height="222" fill="url(#evSky)" opacity=".4" />
        <rect x="14" y="238" width="372" height="22" fill="url(#evGrass)" />

        {/* divider between the two scenarios */}
        <line x1="200" y1="44" x2="200" y2="260" stroke="#8a97a0" strokeWidth="1.3" strokeDasharray="4,4" />
        <text x="104" y="52" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#2f6b3f" textAnchor="middle">STANDARD CURTILAGE</text>
        <text x="298" y="52" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.2" fontWeight="700" fill="#8a3420" textAnchor="middle">CURTILAGE OF A LISTED BUILDING</text>

        {/* left: ordinary house, not listed */}
        <polygon points="40,118 110,78 180,118" fill="url(#evRoofA)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="48" y="118" width="124" height="70" fill="url(#evWallA)" stroke="#8c979c" strokeWidth="1" />
        <rect x="58" y="134" width="26" height="28" fill="#9cc7da" stroke="#5d6568" strokeWidth="1" />
        <rect x="134" y="134" width="26" height="28" fill="#9cc7da" stroke="#5d6568" strokeWidth="1" />
        <rect x="96" y="158" width="28" height="30" fill="#6f5a3f" stroke="#473a28" strokeWidth="1" />

        <polygon points="40,188 180,188 196,238 24,238" fill="#c7c4bc" stroke="#9a968c" strokeWidth="1" />

        {/* car, left */}
        <rect x="66" y="206" width="60" height="18" rx="5" fill="#2f6b3f" stroke="#1f4a2a" strokeWidth="1" />
        <rect x="78" y="196" width="34" height="14" rx="4" fill="#3c7c4c" stroke="#1f4a2a" strokeWidth="1" />
        <circle cx="78" cy="224" r="5" fill="#2a2f33" /><circle cx="114" cy="224" r="5" fill="#2a2f33" />

        {/* wall charger and cable, left */}
        <rect x="34" y="150" width="10" height="16" rx="2" fill="#2a2f33" stroke="#e08a2b" strokeWidth="1.2" />
        <path d="M39 166 q-6,20 30,36" stroke="#2a2f33" strokeWidth="2" fill="none" />
        <circle cx="30" cy="150" r="9" fill="#fdf1de" stroke="#2f6b3f" strokeWidth="1.6" />
        <text x="30" y="153.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#2f6b3f" textAnchor="middle">1</text>

        {/* right: timber-framed listed cottage */}
        <polygon points="222,112 300,68 378,112" fill="url(#evRoofB)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="230" y="112" width="140" height="76" fill="url(#evWallB)" stroke="#8f8468" strokeWidth="1" />
        <path d="M238 112 V188 M258 112 V188 M278 112 V188 M300 112 V188 M322 112 V188 M344 112 V188 M362 112 V188" stroke="#4b3b26" strokeWidth="1.6" opacity=".55" />
        <path d="M230 134 H370 M230 156 H370" stroke="#4b3b26" strokeWidth="1.6" opacity=".55" />
        <rect x="252" y="140" width="20" height="24" fill="#9cc7da" stroke="#4b3b26" strokeWidth="1" />
        <rect x="328" y="140" width="20" height="24" fill="#9cc7da" stroke="#4b3b26" strokeWidth="1" />
        <rect x="288" y="160" width="24" height="28" fill="#6f5a3f" stroke="#473a28" strokeWidth="1" />

        {/* heritage plaque */}
        <circle cx="356" cy="104" r="11" fill="#fdf1de" stroke="#2a5fa0" strokeWidth="1.6" />
        <text x="356" y="107" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#2a5fa0" textAnchor="middle">LISTED</text>

        <polygon points="222,188 370,188 386,238 206,238" fill="#c7c4bc" stroke="#9a968c" strokeWidth="1" />

        {/* car, right */}
        <rect x="250" y="206" width="60" height="18" rx="5" fill="#7b8a90" stroke="#44515a" strokeWidth="1" />
        <rect x="262" y="196" width="34" height="14" rx="4" fill="#8c979c" stroke="#44515a" strokeWidth="1" />
        <circle cx="262" cy="224" r="5" fill="#2a2f33" /><circle cx="298" cy="224" r="5" fill="#2a2f33" />

        {/* cable with a dashed, unresolved line and a warning badge */}
        <path d="M322 166 q6,20 -28,36" stroke="#2a2f33" strokeWidth="2" fill="none" strokeDasharray="3,3" />
        <circle cx="330" cy="150" r="9" fill="#fdf1de" stroke="#a8652a" strokeWidth="1.6" />
        <text x="330" y="153.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">2</text>

        {/* legend strip */}
        <rect x="14" y="264" width="372" height="30" rx="3" fill="#f3efe4" stroke="#5d6568" strokeWidth="1" />
        <text x="24" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#2f6b3f">1 Standard driveway — no planning application needed</text>
        <text x="24" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#8a3420">2 Listed curtilage — planning permission + listed building consent</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">EV chargers: permitted development vs a listed home</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">Most Cranleigh driveways need no planning application at all</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">A listed building&apos;s curtilage always needs consent — one of Cranleigh&apos;s 81</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: GPDO 2015 Parts 2 &amp; 3 (as amended); Cranleigh Neighbourhood Plan 2024</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "asbestos-survey-pre-2000-house": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="asbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="asbGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="asbRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7b8a90" /><stop offset="1" stopColor="#566069" />
          </linearGradient>
          <linearGradient id="asbWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece4d2" /><stop offset="1" stopColor="#d6ccb4" />
          </linearGradient>
          <linearGradient id="asbGarageRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9aa3a6" /><stop offset="1" stopColor="#767f82" />
          </linearGradient>
        </defs>

        <rect width="400" height="38" fill="url(#asbSky)" />
        <text x="200" y="21" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">Where asbestos hides in a pre-2000 house</text>

        <rect x="14" y="38" width="372" height="222" fill="url(#asbSky)" opacity=".4" />
        <rect x="14" y="238" width="372" height="22" fill="url(#asbGrass)" />

        {/* house cutaway, left: loft/ceiling, room, service cupboard */}
        <polygon points="38,112 122,58 206,112" fill="url(#asbRoof)" stroke="#44515a" strokeWidth="1.1" />
        <rect x="44" y="112" width="156" height="38" fill="#efe6d8" stroke="#8f8468" strokeWidth="1" />
        <rect x="44" y="150" width="156" height="9" fill="#cfcdb9" stroke="#8f8468" strokeWidth=".6" />
        <path d="M48 154 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0 q4,-4.5 8,0" stroke="#8f8468" strokeWidth=".8" fill="none" opacity=".6" />
        <rect x="44" y="159" width="156" height="51" fill="url(#asbWall)" stroke="#8f8468" strokeWidth="1" />
        <rect x="44" y="210" width="156" height="10" fill="#c7a977" stroke="#8f8468" strokeWidth=".6" />
        <path d="M57 210 V220 M70 210 V220 M83 210 V220 M96 210 V220 M109 210 V220 M122 210 V220 M135 210 V220 M148 210 V220 M161 210 V220 M174 210 V220 M187 210 V220" stroke="#8f8468" strokeWidth=".5" opacity=".6" />
        <rect x="150" y="196" width="34" height="44" fill="#e3dccb" stroke="#8f8468" strokeWidth="1" />
        <rect x="158" y="202" width="18" height="30" rx="3" fill="#d8d2c2" stroke="#6f6652" strokeWidth="1" />
        <path d="M158 207 H176 M158 213 H176 M158 219 H176 M158 225 H176" stroke="#6f6652" strokeWidth=".9" opacity=".55" />
        <text x="122" y="104" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">PRE-2000 HOUSE</text>

        <circle cx="44" cy="154" r="8" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="44" y="157.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">1</text>
        <circle cx="44" cy="215" r="8" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="44" y="218.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">2</text>
        <circle cx="167" cy="194" r="8" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="167" y="197.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">3</text>

        {/* garage, right: corrugated cement roof sheets, the single most common find */}
        <path d="M244 160 L250 138 L370 138 L376 160 Z" fill="url(#asbGarageRoof)" stroke="#44515a" strokeWidth="1.1" />
        <path d="M248 144 H372 M248 149 H372 M248 154 H372" stroke="#5d6568" strokeWidth=".7" opacity=".55" />
        <rect x="250" y="160" width="120" height="78" fill="url(#asbWall)" stroke="#8f8468" strokeWidth="1" />
        <rect x="270" y="190" width="60" height="48" fill="#b9823f" stroke="#7a5527" strokeWidth="1" />
        <path d="M270 202 H330 M270 214 H330 M270 226 H330" stroke="#7a5527" strokeWidth=".7" opacity=".5" />
        <text x="310" y="252" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">GARAGE</text>
        <circle cx="310" cy="148" r="8" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="310" y="151.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">4</text>

        {/* legend strip */}
        <rect x="14" y="264" width="372" height="30" rx="3" fill="#f3efe4" stroke="#5d6568" strokeWidth="1" />
        <text x="24" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#1f2a30">1 Textured ceiling coatings</text>
        <text x="24" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#1f2a30">2 Vinyl floor tiles + black adhesive</text>
        <text x="206" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#1f2a30">3 Pipe and tank lagging</text>
        <text x="206" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#8a3420">4 Cement roof sheets — most common find</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Where asbestos hides in a pre-2000 house</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">Ceilings, floor tiles, pipe lagging and the garage roof are the four most common domestic finds</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">A refurbishment survey before work starts costs far less than stopping mid-job to arrange one</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: Control of Asbestos Regulations 2012; HSE HSG264 Asbestos: The Survey Guide</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "orangeries-glazed-extensions-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="ogaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="ogaWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ece4d2" /><stop offset="1" stopColor="#d6ccb4" />
          </linearGradient>
          <linearGradient id="ogaBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="ogaGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="ogaGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dcebf0" stopOpacity=".92" /><stop offset="1" stopColor="#aac4cc" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="ogaAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="38" fill="url(#ogaSky)" />
        <text x="200" y="21" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same glass box, two different rulebooks</text>

        <rect x="14" y="38" width="372" height="158" fill="url(#ogaSky)" opacity=".4" />
        <rect x="14" y="178" width="372" height="18" fill="url(#ogaGrass)" />

        {/* left scene: conservatory, door kept shut, exempt */}
        <rect x="14" y="70" width="26" height="108" fill="url(#ogaWall)" stroke="#8f8468" strokeWidth="1" />
        <rect x="21" y="86" width="12" height="16" fill="#aac4cc" opacity=".8" />
        <polygon points="40,96 172,138 172,144 40,102" fill="url(#ogaGlass)" stroke="#5d6568" strokeWidth="1.1" />
        <polygon points="40,102 172,144 172,178 40,178" fill="url(#ogaGlass)" opacity=".55" stroke="#5d6568" strokeWidth="1" />
        <path d="M60 104 L60,178 M90 112 L90,178 M120 122 L120,178 M150 132 L150,178" stroke="#5d6568" strokeWidth=".7" opacity=".35" />
        {/* door between house and conservatory, drawn shut */}
        <rect x="38" y="138" width="10" height="40" fill="#b9823f" stroke="#7a5527" strokeWidth="1" />
        <circle cx="45" cy="158" r="1.3" fill="#2f2213" />
        <circle cx="40" cy="183" r="8.5" fill="#fdf1de" stroke="#4f8a3f" strokeWidth="1.3" />
        <path d="M36.5 183 l2.5,3 l5,-6" stroke="#4f8a3f" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="106" y="63" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">CONSERVATORY</text>
        <text x="106" y="193" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#2f6b2a" textAnchor="middle">DOOR STAYS SHUT, UNDER 30m² = EXEMPT</text>

        <path d="M200 44 V190" stroke="#5d6568" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="200" cy="117" r="13" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="200" y="121" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">VS</text>

        {/* right scene: orangery, dividing wall removed, full regs */}
        <rect x="360" y="70" width="26" height="108" fill="url(#ogaWall)" stroke="#8f8468" strokeWidth="1" />
        <rect x="367" y="86" width="12" height="16" fill="#aac4cc" opacity=".8" />
        <rect x="214" y="140" width="146" height="38" fill="url(#ogaBrick)" stroke="#6f3f28" strokeWidth="1" />
        <path d="M214 153 H360 M214 166 H360" stroke="#6f3f28" strokeWidth=".7" opacity=".4" />
        <rect x="210" y="92" width="154" height="8" fill="#8a8d8f" stroke="#5d6568" strokeWidth=".8" />
        <rect x="258" y="68" width="48" height="26" fill="url(#ogaGlass)" stroke="#5d6568" strokeWidth="1.1" />
        <path d="M282 68 V94 M258 81 H306" stroke="#5d6568" strokeWidth=".7" opacity=".5" />
        <polygon points="214,100 360,100 360,140 214,140" fill="url(#ogaGlass)" opacity=".5" stroke="#5d6568" strokeWidth="1" />
        {/* dashed gap where the dividing wall used to be, marked removed */}
        <rect x="337" y="112" width="23" height="66" fill="none" stroke="#b23a2e" strokeWidth="1.3" strokeDasharray="3 2" />
        <path d="M339 114 L358,176 M358 114 L339,176" stroke="#b23a2e" strokeWidth="1.1" opacity=".7" />
        <text x="287" y="63" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fontWeight="700" fill="#1f2a30" textAnchor="middle">ORANGERY</text>
        <text x="287" y="193" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#8a3420" textAnchor="middle">WALL OUT = FULL BUILDING REGS</text>

        {/* lower strip: permitted development depth ruler and the listed-building exception */}
        <rect x="14" y="200" width="372" height="92" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <rect x="26" y="238" width="30" height="40" fill="url(#ogaBrick)" />
        <rect x="56" y="256" width="66" height="22" fill="url(#ogaGlass)" opacity=".7" stroke="#5d6568" strokeWidth="1" />
        <path d="M56 246 V282 M122 246 V282" stroke="#1f2a30" strokeWidth="1.1" />
        <path d="M56 250 H122" stroke="#1f2a30" strokeWidth="1" />
        <text x="89" y="218" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#1f2a30" textAnchor="middle">PERMITTED DEVELOPMENT DEPTH</text>
        <text x="89" y="233" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#a8652a" textAnchor="middle">3m attached / 4m detached</text>
        <path d="M128 262 H168" stroke="#8a97a0" strokeWidth="1" strokeDasharray="3 2" />
        <circle cx="206" cy="245" r="15" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.6" />
        <path d="M200 251 h12 M203 238 v13 l3,4 M200 238 h12" stroke="#a8652a" strokeWidth="1.3" fill="none" />
        <text x="206" y="268" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44535a" textAnchor="middle">LISTED</text>
        <text x="300" y="222" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">On one of Cranleigh&apos;s</text>
        <text x="300" y="233" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">81 listed buildings,</text>
        <text x="300" y="244" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">consent is needed</text>
        <text x="300" y="255" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">whatever the size —</text>
        <text x="300" y="266" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#8a3420" textAnchor="middle">PD limits don&apos;t apply</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">Same glass box, two different rulebooks</text>
        <text x="24" y="346" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#8fa0a8">Conservatory under 30m² with the door kept shut can be exempt from most Building Regulations</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.9" fill="#8fa0a8">Open it into the kitchen and it&apos;s an orangery — full Part L, SAP and building control sign-off</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#8fa0a8">Source: gov.uk Building Regs exemptions; GPDO 2015 Sch.2 Pt.1 Class A</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "fences-gates-boundary-walls-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="fwSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="fwBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="fwGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="fwRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a8d8f" /><stop offset="1" stopColor="#676b6e" />
          </linearGradient>
          <linearGradient id="fwFence" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9bd68" /><stop offset="1" stopColor="#c99a4d" />
          </linearGradient>
          <linearGradient id="fwAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="38" fill="url(#fwSky)" />
        <text x="200" y="21" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.3" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same rule, two different height limits</text>

        {/* left scene: roadside fence, 1m limit */}
        <rect x="14" y="38" width="178" height="80" fill="url(#fwBrick)" opacity=".9" />
        <rect x="30" y="52" width="26" height="24" fill="#eaf6fb" opacity=".85" />
        <rect x="140" y="52" width="26" height="24" fill="#eaf6fb" opacity=".85" />
        <rect x="14" y="150" width="178" height="26" fill="url(#fwRoad)" />
        <path d="M14 163 H60 M80 163 H126 M146 163 H192" stroke="#f3efe4" strokeWidth="2.4" opacity=".7" />
        {/* low fence, ~1m scale */}
        <rect x="26" y="130" width="150" height="6" fill="url(#fwFence)" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={`fwa${i}`} x={30 + i * 15} y="118" width="7" height="30" fill="url(#fwFence)" stroke="#8f7042" strokeWidth=".6" />
        ))}
        <path d="M200 146 V120 M195 146 H205 M195 120 H205" stroke="#1f2a30" strokeWidth="1.2" />
        <text x="207" y="136" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30">1m</text>
        <text x="101" y="190" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#1f2a30" textAnchor="middle">NEXT TO A ROAD</text>

        {/* right scene: garden wall, 2m limit */}
        <rect x="208" y="86" width="178" height="32" fill="url(#fwGrass)" opacity="0" />
        <rect x="208" y="150" width="178" height="26" fill="url(#fwGrass)" />
        <rect x="222" y="86" width="150" height="64" fill="url(#fwBrick)" stroke="#6f3f28" strokeWidth="1" />
        <path d="M222 106 H372 M222 126 H372" stroke="#6f3f28" strokeWidth="1" opacity=".4" />
        <rect x="218" y="80" width="158" height="8" fill="#d8bd92" stroke="#8f7550" strokeWidth=".8" />
        <path d="M200 150 V82 M195 150 H205 M195 82 H205" stroke="#1f2a30" strokeWidth="1.2" />
        <text x="207" y="118" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30">2m</text>
        <text x="297" y="190" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#1f2a30" textAnchor="middle">ANYWHERE ELSE</text>

        <path d="M200 44 V180" stroke="#5d6568" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="200" cy="44" r="13" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="200" y="48" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">VS</text>

        {/* lower strip: wall astride the boundary, line of junction notice */}
        <rect x="14" y="196" width="372" height="90" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <text x="200" y="210" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fontWeight="700" fill="#2f3a40" textAnchor="middle">A WALL BUILT ON THE BOUNDARY IS A &quot;PARTY FENCE WALL&quot;</text>
        <polygon points="26,270 26,228 90,220 90,270" fill="url(#fwBrick)" opacity=".5" />
        <polygon points="374,270 374,228 310,220 310,270" fill="url(#fwBrick)" opacity=".5" />
        <rect x="90" y="222" width="220" height="48" fill="url(#fwGrass)" opacity=".35" />
        <path d="M200 218 V272" stroke="#8a4a1f" strokeWidth="1.6" strokeDasharray="5 3" />
        <rect x="178" y="230" width="44" height="42" fill="url(#fwBrick)" stroke="#6f3f28" strokeWidth="1" />
        <path d="M178 244 H222 M178 258 H222" stroke="#6f3f28" strokeWidth=".8" opacity=".5" />
        <rect x="174" y="226" width="52" height="6" fill="#d8bd92" stroke="#8f7550" strokeWidth=".7" />
        <path d="M222 236 h14 l-4 -5 M236 236 l-4 5" stroke="#e08a2b" strokeWidth="1.6" fill="none" />
        <text x="265" y="235" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#7a4414">LINE OF JUNCTION</text>
        <text x="265" y="243" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#7a4414">NOTICE — 1 MONTH</text>
        <text x="60" y="280" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#44535a" textAnchor="middle">Your garden</text>
        <text x="340" y="280" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#44535a" textAnchor="middle">Next door</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.8" fontWeight="700" fill="#e8e4dc">Fences, gates and walls: 2m, or 1m near a road</text>
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.4" fill="#8fa0a8">Build one astride the boundary and it becomes a party fence wall</text>
        <text x="24" y="364" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">A Line of Junction notice needs a month — serving it late costs nothing to avoid</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.3" fill="#8fa0a8">Source: GPDO 2015, Sch.2 Pt.2 Class A; Party Wall etc. Act 1996, s.1</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "fire-doors-escape-routes-loft-conversion": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="flSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="flRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7478" /><stop offset="1" stopColor="#434e56" />
          </linearGradient>
          <linearGradient id="flBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="flGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="flGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="flDoor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a9499" /><stop offset="1" stopColor="#5d6568" />
          </linearGradient>
        </defs>

        <rect width="400" height="40" fill="url(#flSky)" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">Three storeys, one protected escape route</text>

        {/* pitched roof over the loft */}
        <polygon points="40,42 200,10 360,42" fill="url(#flRoof)" stroke="#2f3a3d" strokeWidth="1.3" />
        {/* dormer rescue window in the roof slope */}
        <rect x="222" y="26" width="38" height="20" fill="url(#flGlass)" stroke="#3a4448" strokeWidth="1.3" />
        <path d="M241 26 V46 M222 36 H260" stroke="#3a4448" strokeWidth="1" />
        <circle cx="277" cy="30" r="12" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <text x="277" y="34.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#a8652a" textAnchor="middle">✕</text>
        <text x="277" y="49" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#2f3a3d" textAnchor="middle">RESCUE WINDOW ONLY</text>
        <text x="277" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#2f3a3d" textAnchor="middle">NOT THE MAIN ESCAPE</text>

        {/* house body: three storeys */}
        <rect x="40" y="42" width="320" height="238" fill="url(#flBrick)" stroke="#6f3f28" strokeWidth="1" />
        <path d="M40 122 H360 M40 202 H360" stroke="#6f3f28" strokeWidth="1.6" opacity=".55" />

        <text x="58" y="68" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#f3efe4">LOFT — NEW 3RD STOREY</text>
        <text x="58" y="148" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#f3efe4">1ST FLOOR</text>
        <text x="58" y="228" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#f3efe4">GROUND FLOOR</text>

        {/* protected stairway shaft, full height */}
        <rect x="168" y="42" width="64" height="238" fill="#f0a94a" fillOpacity=".28" stroke="#e08a2b" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="200" y="100" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#7a4414" textAnchor="middle">PROTECTED</text>
        <text x="200" y="108" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#7a4414" textAnchor="middle">STAIRWAY</text>
        {/* stair treads, zig-zag through all three floors */}
        <path d="M174 272 L226 252 M174 252 L226 232 M174 232 L226 212 M174 212 L226 192 M174 192 L226 172 M174 172 L226 152 M174 152 L226 132 M174 132 L226 112 M174 112 L226 92 M174 92 L226 72 M174 72 L226 52" stroke="#c9873a" strokeWidth="1.1" opacity=".55" />

        {/* FD30 door onto loft landing */}
        <rect x="140" y="76" width="16" height="34" fill="url(#flDoor)" stroke="#3a4448" strokeWidth="1" />
        <circle cx="152" cy="68" r="12.5" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.3" />
        <text x="152" y="71.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#a8652a" textAnchor="middle">FD30</text>

        {/* FD30 door onto first-floor landing */}
        <rect x="140" y="156" width="16" height="34" fill="url(#flDoor)" stroke="#3a4448" strokeWidth="1" />
        <circle cx="152" cy="148" r="12.5" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.3" />
        <text x="152" y="151.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#a8652a" textAnchor="middle">FD30</text>

        {/* final exit at ground floor */}
        <rect x="252" y="236" width="20" height="38" fill="url(#flDoor)" stroke="#3a4448" strokeWidth="1" />
        <path d="M278 255 H306 M298 248 L306 255 L298 262" stroke="#f3efe4" strokeWidth="1.6" fill="none" />
        <text x="312" y="258" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#f3efe4">FINAL EXIT</text>

        {/* interlinked smoke alarms */}
        <path d="M200 50 V276" stroke="#dce7ea" strokeWidth="1" strokeDasharray="2 3" opacity=".8" />
        <circle cx="200" cy="50" r="5.5" fill="#eef3f4" stroke="#44535a" strokeWidth="1" />
        <circle cx="200" cy="130" r="5.5" fill="#eef3f4" stroke="#44535a" strokeWidth="1" />
        <circle cx="200" cy="210" r="5.5" fill="#eef3f4" stroke="#44535a" strokeWidth="1" />

        {/* 4.5m height marker */}
        <path d="M348 280 V130 M343 280 H353 M343 130 H353" stroke="#1f2a30" strokeWidth="1.3" />
        <text x="358" y="208" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#1f2a30" transform="rotate(-90 358 208)" textAnchor="middle">≈4.5m</text>

        <rect x="40" y="280" width="320" height="10" fill="url(#flGrass)" opacity=".75" />

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#e8e4dc">A loft room can make your house a 3rd storey</text>
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#8fa0a8">Protected stair + FD30 doors replace escape windows above 4.5m</text>
        <text x="24" y="364" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">Mains-wired, interlinked smoke alarms needed on every storey</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.3" fill="#8fa0a8">Source: Approved Document B, Vol.1 (Dwellings); BS 5839-6</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "garage-conversions-cranleigh-permitted-development": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="gcSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="gcBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="gcDoor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a9499" /><stop offset="1" stopColor="#5d6568" />
          </linearGradient>
          <linearGradient id="gcGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="gcGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="gcAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="gcSlab" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcbab2" /><stop offset="1" stopColor="#9a978d" />
          </linearGradient>
          <linearGradient id="gcInsul" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6d9a0" /><stop offset="1" stopColor="#e9bd68" />
          </linearGradient>
        </defs>

        <rect width="400" height="40" fill="url(#gcSky)" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same garage, two different checklists</text>

        {/* house wall */}
        <rect x="20" y="40" width="360" height="170" fill="url(#gcBrick)" />
        <path d="M20 68 H380 M20 96 H380 M20 124 H380 M20 152 H380 M20 180 H380" stroke="#6f3f28" strokeWidth="1.1" opacity=".35" />

        {/* left — BEFORE: roller garage door */}
        <rect x="36" y="56" width="140" height="138" fill="url(#gcDoor)" stroke="#44504f" strokeWidth="2" />
        <path d="M36 72 H176 M36 88 H176 M36 104 H176 M36 120 H176 M36 136 H176 M36 152 H176 M36 168 H176 M36 184 H176" stroke="#44504f" strokeWidth="1.3" opacity=".6" />
        <circle cx="106" cy="146" r="3.2" fill="#2f3a3d" />
        <text x="106" y="203" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#44342a" textAnchor="middle">BEFORE</text>

        {/* right — AFTER: wall built in, window, same brick */}
        <rect x="224" y="56" width="140" height="138" fill="url(#gcBrick)" stroke="#6f3f28" strokeWidth="1" />
        <rect x="256" y="76" width="76" height="72" fill="#5d6568" />
        <rect x="260" y="80" width="68" height="64" fill="url(#gcGlass)" stroke="#5d6568" strokeWidth="1.6" />
        <rect x="292" y="80" width="4" height="64" fill="#5d6568" opacity=".8" />
        <rect x="260" y="110" width="68" height="4" fill="#5d6568" opacity=".8" />
        <rect x="246" y="150" width="96" height="9" fill="#d8bd92" stroke="#8f7550" strokeWidth="1" />
        <text x="294" y="203" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#44342a" textAnchor="middle">AFTER</text>

        {/* parking-condition badge over the before side */}
        <circle cx="176" cy="68" r="15" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.5" />
        <text x="176" y="73" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#a8652a" textAnchor="middle">?</text>
        <text x="176" y="92" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#f3efe4" textAnchor="middle">PARKING CONDITION?</text>
        <text x="176" y="100" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#f3efe4" textAnchor="middle">CHECK THE PERMISSION</text>

        {/* grass strip */}
        <rect x="20" y="210" width="360" height="12" fill="url(#gcGrass)" opacity=".7" />

        {/* floor build-up cutaway inset */}
        <rect x="20" y="228" width="360" height="68" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <text x="200" y="240" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#2f3a40" textAnchor="middle">THE FLOOR IS THE SURPRISE, NOT THE WALL</text>
        <rect x="30" y="248" width="150" height="10" fill="url(#gcSlab)" /><text x="186" y="256" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Existing concrete slab — kept as the base</text>
        <path d="M30 262 q10 -3 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t10 0" stroke="#2f5468" strokeWidth="1.6" fill="none" /><text x="186" y="266" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">New damp-proof membrane</text>
        <rect x="30" y="270" width="150" height="9" fill="url(#gcInsul)" /><text x="186" y="278" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Insulation to meet Part L</text>
        <rect x="30" y="281" width="150" height="7" fill="#d8bd92" stroke="#8f7550" strokeWidth=".8" /><text x="186" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Floor finish — new level is higher, not lower</text>
        <text x="200" y="291" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#6b7378" textAnchor="middle">Expect to lose headroom at the door threshold, not gain it</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.3" fontWeight="700" fill="#e8e4dc">Permitted development ≠ building regs ≠ the old condition</text>
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Internal conversion is usually permitted — check for a parking condition first</text>
        <text x="24" y="364" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Building Control approval is needed almost every time, even when planning isn&apos;t</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fill="#8fa0a8">Source: Planning Portal, GPDO Sch.2 Pt.1; Town and Country Planning Act 1990 s.73</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "replacing-windows-cranleigh-conservation-area": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="winBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="winGlassOld" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d7e3d2" /><stop offset="1" stopColor="#b9c9b2" />
          </linearGradient>
          <linearGradient id="winGlassNew" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="winGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="winAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <clipPath id="winOldClip"><rect x="120" y="55" width="80" height="150" /></clipPath>
          <clipPath id="winNewClip"><rect x="200" y="55" width="80" height="150" /></clipPath>
        </defs>

        <rect width="400" height="40" fill="url(#winSky)" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same window, two different permissions</text>

        {/* cottage wall */}
        <rect x="20" y="40" width="360" height="175" fill="url(#winBrick)" />
        <path d="M20 70 H380 M20 100 H380 M20 130 H380 M20 160 H380 M20 190 H380" stroke="#6f3f28" strokeWidth="1.1" opacity=".35" />

        {/* window frame */}
        <rect x="116" y="51" width="168" height="158" fill="#5d6568" />
        <rect x="120" y="55" width="160" height="150" fill="#f3efe4" stroke="#5d6568" strokeWidth="2" />

        {/* left sash — original single glazing */}
        <g clipPath="url(#winOldClip)">
          <rect x="120" y="55" width="80" height="150" fill="url(#winGlassOld)" />
          <path d="M122 80 q20 6 40 0 t40 0 M122 130 q20 -6 40 0 t40 0" stroke="#8aa082" strokeWidth="1" opacity=".5" fill="none" />
        </g>
        <text x="160" y="176" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#44534a" textAnchor="middle">ORIGINAL</text>

        {/* right sash — slim double glazing, same bars */}
        <g clipPath="url(#winNewClip)">
          <rect x="200" y="55" width="80" height="150" fill="url(#winGlassNew)" />
          <rect x="206" y="61" width="68" height="138" fill="none" stroke="#9fc3d6" strokeWidth="1.4" opacity=".6" />
        </g>
        <text x="240" y="170" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#2f5468" textAnchor="middle">SLIM DOUBLE</text>
        <text x="240" y="180" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#2f5468" textAnchor="middle">GLAZING</text>

        {/* glazing bars — 6-over-6 look */}
        <rect x="197" y="55" width="6" height="150" fill="#f3efe4" stroke="#5d6568" strokeWidth="1" />
        <rect x="157" y="55" width="4" height="150" fill="#f3efe4" opacity=".92" />
        <rect x="239" y="55" width="4" height="150" fill="#f3efe4" opacity=".92" />
        <rect x="120" y="102" width="160" height="5" fill="#f3efe4" opacity=".92" />
        <rect x="120" y="152" width="160" height="5" fill="#f3efe4" opacity=".92" />

        {/* sill */}
        <rect x="110" y="205" width="180" height="10" fill="#d8bd92" stroke="#8f7550" strokeWidth="1.2" />

        {/* listed-building check badge */}
        <circle cx="345" cy="68" r="15" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.5" />
        <text x="345" y="73" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#a8652a" textAnchor="middle">?</text>
        <text x="345" y="92" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#f3efe4" textAnchor="middle">LISTED? ASK</text>
        <text x="345" y="100" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#f3efe4" textAnchor="middle">WAVERLEY FIRST</text>

        {/* FENSA tag */}
        <rect x="26" y="172" width="86" height="22" rx="11" fill="url(#winAmber)" stroke="#c4741f" strokeWidth="1.3" />
        <text x="69" y="184" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">FENSA =</text>
        <text x="69" y="191" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#1f2a30" textAnchor="middle">REGS ONLY</text>

        {/* grass strip */}
        <rect x="20" y="215" width="360" height="14" fill="url(#winGrass)" opacity=".7" />

        {/* three-options comparison inset */}
        <rect x="20" y="233" width="360" height="62" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <text x="200" y="245" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#2f3a40" textAnchor="middle">THREE WAYS TO GLAZE AN OLD SASH</text>
        <rect x="28" y="252" width="13" height="7" fill="#8fa0a8" /><text x="45" y="258" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Secondary glazing — separate pane, original window untouched</text>
        <rect x="28" y="264" width="13" height="7" fill="#a9d4e8" /><text x="45" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Slim double glazing — fits the existing frame, same bars</text>
        <rect x="28" y="276" width="13" height="7" fill="#5ba0c9" /><text x="45" y="282" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Standard double glazing — new unit, often a new frame too</text>
        <text x="200" y="291" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#6b7378" textAnchor="middle">All three can still need Listed Building Consent — ask before ordering</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="324" fontFamily="Helvetica,Arial,sans-serif" fontSize="13.3" fontWeight="700" fill="#e8e4dc">A FENSA certificate proves Building Regs — not planning</text>
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Conservation area alone rarely removes permitted development rights for windows</text>
        <text x="24" y="364" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Listed? Even matching double glazing can need consent — ask Waverley first</text>
        <text x="24" y="384" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fill="#8fa0a8">Source: GPDO Sch.2 Pt.1 Class A; Historic England, Traditional Windows (2017)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "scaffolding-licence-pavement-neighbour-access": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="scfSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="scfRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7378" /><stop offset="1" stopColor="#4a5257" />
          </linearGradient>
          <linearGradient id="scfBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="scfGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="scfGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="scfPave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9d0d3" /><stop offset="1" stopColor="#aab3b7" />
          </linearGradient>
          <linearGradient id="scfAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#scfSky)" />
        <circle cx="358" cy="24" r="13" fill="#f6d98a" opacity=".85" />
        <text x="200" y="24" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.3" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same scaffold, two different permissions</text>
        <text x="200" y="42" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.4" fill="#44535a" textAnchor="middle">One covers the pavement. Crossing the fence needs the neighbour, not the council.</text>

        {/* street side, left: house, scaffold, licensed pavement tunnel */}
        <rect x="14" y="58" width="186" height="232" fill="url(#scfPave)" opacity=".55" />
        <path d="M44 128 L112 92 L180 128 Z" fill="url(#scfRoof)" stroke="#333b40" strokeWidth="1.1" />
        <rect x="52" y="128" width="120" height="100" fill="url(#scfBrick)" />
        <rect x="66" y="146" width="28" height="34" fill="url(#scfGlass)" stroke="#3f4a50" strokeWidth="1.1" />
        <rect x="130" y="166" width="24" height="56" fill="#5f4f36" stroke="#3a2f1f" strokeWidth="1" />

        {/* scaffold grid in front of the house */}
        <path d="M38 112 V268 M74 112 V268 M110 112 V268 M146 112 V268 M182 112 V268" stroke="#8a9196" strokeWidth="3" />
        <path d="M34 130 H186 M34 160 H186 M34 190 H186 M34 220 H186 M34 250 H186" stroke="#8a9196" strokeWidth="3" />
        <path d="M34 130 L186 250 M186 130 L34 250" stroke="#aab3b7" strokeWidth="1.3" opacity=".5" />

        {/* covered pedestrian tunnel over the pavement, hazard-striped fascia */}
        <path d="M24 260 L196 260 L196 272 L24 272 Z" fill="#f0a94a" />
        <path d="M28 260 l10 12 M48 260 l10 12 M68 260 l10 12 M88 260 l10 12 M108 260 l10 12 M128 260 l10 12 M148 260 l10 12 M168 260 l10 12 M188 260 l10 12" stroke="#1f2a30" strokeWidth="3" opacity=".75" />
        <rect x="24" y="272" width="172" height="12" fill="url(#scfPave)" />
        {/* pedestrian walking through the tunnel */}
        <circle cx="90" cy="266" r="5" fill="#2f3a40" />
        <path d="M90 271 v10 M90 277 l-6 7 M90 277 l7 6" stroke="#2f3a40" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        <circle cx="178" cy="112" r="13" fill="#3f8f52" stroke="#eff4f7" strokeWidth="2" />
        <path d="M172 112 l4 5 l9 -11" stroke="#eff4f7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="18" y="238" width="178" height="18" rx="3" fill="#1f2a30" opacity=".88" />
        <text x="107" y="251" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#9cd99c" textAnchor="middle">LICENSED BY SURREY COUNTY COUNCIL</text>

        {/* dashed boundary / fence line between the two scenes */}
        <path d="M200 60 V290" stroke="#5d6568" strokeWidth="1.3" strokeDasharray="4 3" opacity=".7" />
        <path d="M196 96 l8 -8 M196 120 l8 -8 M196 144 l8 -8 M196 168 l8 -8 M196 192 l8 -8 M196 216 l8 -8" stroke="#8f7a52" strokeWidth="3" />

        {/* garden side, right: neighbour's land, oversailing scaffold tube */}
        <rect x="200" y="58" width="186" height="232" fill="url(#scfGrass)" opacity=".8" />
        <circle cx="330" cy="236" r="16" fill="#6a9a4c" /><circle cx="312" cy="248" r="11" fill="#7cab6b" />
        <rect x="320" y="246" width="7" height="18" fill="#5f4f36" />

        {/* scaffold pole oversailing the boundary into the neighbour's airspace */}
        <path d="M182 150 L326 192" stroke="#8a9196" strokeWidth="6" strokeLinecap="round" />
        <path d="M182 150 L326 192" stroke="#c9d0d3" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <rect x="308" y="178" width="30" height="22" fill="url(#scfGlass)" opacity=".6" stroke="#3f4a50" strokeWidth="1.1" />

        <circle cx="344" cy="184" r="15" fill="url(#scfAmber)" stroke="#eff4f7" strokeWidth="2" />
        <text x="344" y="189" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30" textAnchor="middle">!</text>
        <rect x="206" y="238" width="178" height="18" rx="3" fill="#1f2a30" opacity=".88" />
        <text x="295" y="251" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#f6d98a" textAnchor="middle">OVERSAILING NEXT DOOR — ASK FIRST</text>

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">The highway licence stops at the fence</text>
        <text x="24" y="339" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#8fa0a8">Surrey County Council licenses the pavement &mdash; a tube over next door&apos;s garden needs their agreement, not a form</text>
        <text x="24" y="358" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.1" fill="#8fa0a8">The &ldquo;pavement licence&rdquo; most searches find is for caf&eacute; tables, not scaffolding &mdash; a different Act, a different council</text>
        <text x="24" y="377" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: Highways Act 1980 s.169; Surrey CC highway fees schedule; Business and Planning Act 2020; NASC CG27:25 (Sep 2025)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "balconies-roof-terraces-cranleigh-permitted-development": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="balSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="balRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7378" /><stop offset="1" stopColor="#4a5257" />
          </linearGradient>
          <linearGradient id="balBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="balGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="balAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#balSky)" />
        <circle cx="358" cy="26" r="14" fill="#f6d98a" opacity=".85" />
        <text x="200" y="26" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same wall, two different rules</text>
        <text x="200" y="45" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#44535a" textAnchor="middle">A Juliet balcony has no platform to stand on — a deck over the roof does</text>

        {/* roof and rear elevation */}
        <path d="M40 64 L200 24 L360 64 Z" fill="url(#balRoof)" stroke="#333b40" strokeWidth="1.2" />
        <rect x="50" y="64" width="300" height="236" fill="url(#balBrick)" />

        {/* left: tall glazed door reaching down to roof level, Juliet balcony */}
        <rect x="82" y="100" width="64" height="122" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.4" />
        <path d="M114 100 v122 M82 150 h64" stroke="#3f4a50" strokeWidth="1" opacity=".5" />
        <rect x="82" y="208" width="64" height="6" fill="#5f4f36" stroke="#3a2f1f" strokeWidth="1" />
        <path d="M90 196 v12 M100 196 v12 M110 196 v12 M120 196 v12 M130 196 v12 M138 196 v12" stroke="#2f3a40" strokeWidth="2" />
        <circle cx="150" cy="118" r="13" fill="#3f8f52" stroke="#eff4f7" strokeWidth="2" />
        <path d="M144 118 l4 5 l9 -11" stroke="#eff4f7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="230" width="156" height="20" rx="3" fill="#1f2a30" opacity=".88" />
        <text x="122" y="244" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#9cd99c" textAnchor="middle">JULIET — NO PLATFORM, NO PERMISSION</text>

        {/* right: same door, but a real deck projects out over the flat roof */}
        <rect x="252" y="100" width="64" height="122" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.4" />
        <path d="M284 100 v122 M252 150 h64" stroke="#3f4a50" strokeWidth="1" opacity=".5" />
        <rect x="236" y="182" width="96" height="26" fill="url(#balGlass)" opacity=".75" stroke="#3f4a50" strokeWidth="1.3" />
        <path d="M236 182 v26 M256 182 v26 M276 182 v26 M296 182 v26 M316 182 v26" stroke="#3f4a50" strokeWidth="1" opacity=".6" />
        <rect x="236" y="208" width="96" height="10" fill="#8f7a52" stroke="#5f4f36" strokeWidth="1.2" />
        <path d="M244 218 L244 224 M324 218 L324 224" stroke="#5f4f36" strokeWidth="3" />
        <path d="M332 222 h22" stroke="#8c2a1f" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="356" y="225" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fill="#8c2a1f" textAnchor="middle">0.3m</text>
        <circle cx="340" cy="118" r="13" fill="url(#balAmber)" stroke="#eff4f7" strokeWidth="2" />
        <text x="340" y="123" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30" textAnchor="middle">!</text>
        <rect x="206" y="230" width="188" height="20" rx="3" fill="#1f2a30" opacity=".88" />
        <text x="300" y="244" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#f6d98a" textAnchor="middle">BALCONY OR TERRACE — PLANNING PERMISSION NEEDED</text>

        {/* extension roof and glazed ground floor beneath both doors */}
        <rect x="42" y="222" width="316" height="8" fill="url(#balRoof)" />
        <rect x="50" y="230" width="300" height="70" fill="#8a5a42" />
        <rect x="66" y="238" width="48" height="54" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="128" y="238" width="48" height="54" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="224" y="238" width="48" height="54" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="286" y="238" width="48" height="54" fill="url(#balGlass)" stroke="#3f4a50" strokeWidth="1.2" />

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">The balcony needs its own permission — the extension doesn&apos;t cover it</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">A Juliet balcony has no platform, so it sits outside the rule entirely</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Any platform over 0.3m always needs full planning permission, whatever its size</text>
        <text x="24" y="387" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#8fa0a8">Source: GPDO 2015 Sch.2 Pt.1 Class A; Planning Portal balconies guidance; gov.uk Planning Inspectorate appeal statistics</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "home-office-outbuilding-business-use-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="hobSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="hobGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="hobCabin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9c9a6" /><stop offset="1" stopColor="#b79e73" />
          </linearGradient>
          <linearGradient id="hobRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7378" /><stop offset="1" stopColor="#4a5257" />
          </linearGradient>
          <linearGradient id="hobGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="hobAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="60" fill="url(#hobSky)" />
        <circle cx="358" cy="24" r="13" fill="#f6d98a" opacity=".85" />
        <text x="200" y="24" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same garden room, two different questions</text>
        <text x="200" y="42" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.6" fill="#44535a" textAnchor="middle">The building is permitted development — the use inside it is judged separately</text>

        <rect y="60" width="400" height="230" fill="url(#hobGrass)" />

        {/* left cabin: ancillary home-office use */}
        <rect x="26" y="152" width="138" height="100" fill="url(#hobCabin)" stroke="#5f4f36" strokeWidth="1.4" />
        <path d="M18 152 L95 118 L172 152 Z" fill="url(#hobRoof)" stroke="#333b40" strokeWidth="1.2" />
        <rect x="42" y="176" width="46" height="50" fill="url(#hobGlass)" stroke="#3f4a50" strokeWidth="1.3" />
        {/* desk and laptop silhouette through the window */}
        <rect x="50" y="206" width="30" height="4" fill="#5f4f36" />
        <rect x="52" y="194" width="10" height="2.4" fill="#2f3a40" transform="rotate(-18 57 195)" />
        <rect x="62" y="193" width="12" height="9" rx="1" fill="#2f3a40" transform="rotate(4 68 198)" />
        <rect x="108" y="190" width="34" height="36" fill="#8f7a52" stroke="#5f4f36" strokeWidth="1.2" />
        <circle cx="137" cy="208" r="2.2" fill="#3a2f1f" />
        <rect x="42" y="226" width="100" height="26" fill="#8f7a52" opacity=".3" />

        <rect x="14" y="258" width="176" height="24" rx="4" fill="#1f2a30" opacity=".88" />
        <text x="102" y="273" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#9cd99c" textAnchor="middle">WORKING FROM HOME — ANCILLARY, NO APPLICATION</text>

        <circle cx="178" cy="156" r="15" fill="#3f8f52" stroke="#eff4f7" strokeWidth="2" />
        <path d="M171 156 l5 6 l10 -13" stroke="#eff4f7" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* right cabin: client-facing business use */}
        <rect x="236" y="152" width="138" height="100" fill="url(#hobCabin)" stroke="#5f4f36" strokeWidth="1.4" />
        <path d="M228 152 L305 118 L382 152 Z" fill="url(#hobRoof)" stroke="#333b40" strokeWidth="1.2" />
        <rect x="252" y="176" width="46" height="50" fill="url(#hobGlass)" stroke="#3f4a50" strokeWidth="1.3" />
        {/* reception counter and waiting client, through the window */}
        <rect x="258" y="212" width="34" height="10" fill="#5f4f36" />
        <circle cx="268" cy="196" r="6" fill="#c58462" />
        <rect x="262" y="202" width="12" height="10" fill="#8c2a1f" opacity=".75" />
        <circle cx="286" cy="200" r="5.2" fill="#c58462" />
        <rect x="281" y="205" width="10" height="9" fill="#2f6f8c" opacity=".75" />
        {/* van arriving beside the cabin */}
        <rect x="312" y="206" width="46" height="24" rx="3" fill="#cdd3d5" stroke="#5d6568" strokeWidth="1.3" />
        <rect x="312" y="198" width="22" height="12" rx="2" fill="#cdd3d5" stroke="#5d6568" strokeWidth="1.3" />
        <circle cx="322" cy="232" r="5.5" fill="#2f3a40" /><circle cx="350" cy="232" r="5.5" fill="#2f3a40" />

        <rect x="224" y="258" width="152" height="24" rx="4" fill="#1f2a30" opacity=".88" />
        <text x="300" y="273" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#f6d98a" textAnchor="middle">CLIENTS, STAFF OR VANS — CHECK FIRST</text>

        <circle cx="390" cy="156" r="15" fill="url(#hobAmber)" stroke="#eff4f7" strokeWidth="2" />
        <text x="390" y="161" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30" textAnchor="middle">?</text>

        {/* dashed divider between the two scenes */}
        <path d="M200 100 V256" stroke="#5d6568" strokeWidth="1.3" strokeDasharray="4 3" opacity=".6" />

        <rect y="290" width="400" height="110" fill="#1f2a30" />
        <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">The building is lawful — the question is how it&apos;s used</text>
        <text x="24" y="339" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Class E covers a use incidental to the home; visiting clients, staff or vans can be a material change of use</text>
        <text x="24" y="358" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">It can also tip part of the property from council tax onto business rates — the VOA judges that separately</text>
        <text x="24" y="377" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: GPDO 2015 Sch.2 Pt.1 Class E; Planning Portal, working from home guidance; VOA home-based businesses guide</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "sap-calculations-when-you-need-one": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sapSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="sapRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="sapBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="sapGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="sapGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eaf6fb" /><stop offset="1" stopColor="#bcdcee" />
          </linearGradient>
          <linearGradient id="sapAmber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#sapSky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />

        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">Same glazing, two routes to Part L</text>
        <text x="24" y="54" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#5d7078">Stay under the cap, or prove the sums with a SAP calculation</text>

        {/* house, pitched roof */}
        <path d="M38 150 L108 90 L178 150 Z" fill="url(#sapRoof)" />
        <rect x="48" y="150" width="130" height="126" fill="url(#sapBrick)" />
        <rect x="64" y="172" width="24" height="28" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="108" y="238" width="26" height="38" fill="#4a3324" stroke="#2f2015" strokeWidth="1" />

        {/* extension, lean-to roof, fully glazed rear wall */}
        <path d="M178 142 L332 186 L332 197 L178 153 Z" fill="url(#sapRoof)" />
        <rect x="178" y="197" width="154" height="79" fill="#7c4a34" />

        {/* five glazed panels across the extension wall */}
        <rect x="183" y="202" width="27" height="69" fill="url(#sapGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="213" y="202" width="27" height="69" fill="url(#sapGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="243" y="202" width="27" height="69" fill="url(#sapGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="273" y="202" width="27" height="69" fill="url(#sapGlass)" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="303" y="202" width="27" height="69" fill="url(#sapGlass)" stroke="#3f4a50" strokeWidth="1.2" />

        {/* within-cap: first two panels, dashed amber */}
        <rect x="181" y="200" width="61" height="73" fill="none" stroke="#e08a2b" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="211" y="194" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#a8652a" textAnchor="middle">WITHIN 25% CAP</text>

        {/* over-cap: last three panels, crossed red */}
        <rect x="242" y="200" width="91" height="73" fill="none" stroke="#c0392b" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M246 204 L329 267 M329 204 L246 267" stroke="#c0392b" strokeWidth="2" opacity=".8" />
        <text x="287" y="190" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#8c2a1f" textAnchor="middle">OVER THE CAP</text>

        {/* dashed arrow from the crossed glazing down to the SAP clipboard */}
        <path d="M300 273 q6 14 4 26" stroke="#8c2a1f" strokeWidth="1.4" strokeDasharray="3 2" fill="none" />
        <path d="M300 303 l-5 -7 l9 0 z" fill="#8c2a1f" />

        {/* clipboard: the SAP calculation */}
        <rect x="278" y="226" width="40" height="50" rx="3" fill="#f4f0e6" stroke="#5d7078" strokeWidth="1.3" />
        <rect x="290" y="222" width="16" height="7" rx="2" fill="#aeb8bd" stroke="#5d7078" strokeWidth="1" />
        <path d="M284 237 h28 M284 246 h28 M284 255 h18" stroke="#8fa0a8" strokeWidth="1.6" />
        <circle cx="308" cy="263" r="9" fill="#3f8f52" />
        <path d="M304 263 l3 4 l6 -8" stroke="#eff4f7" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="298" y="289" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#2f3a40" textAnchor="middle">SAP CALC</text>

        {/* EPC-style rating bar, the certificate it produces */}
        <rect x="346" y="210" width="20" height="63" fill="#3f8f52" />
        <rect x="346" y="219" width="20" height="9" fill="#6aab52" />
        <rect x="346" y="228" width="20" height="9" fill="#9cbf52" />
        <rect x="346" y="237" width="20" height="9" fill="#e3c23c" />
        <rect x="346" y="246" width="20" height="9" fill="#e08a2b" />
        <rect x="346" y="255" width="20" height="9" fill="#c2622b" />
        <rect x="346" y="264" width="20" height="9" fill="#8c2a1f" />
        <path d="M366 232 l9 -4 l0 8 z" fill="#1f2a30" />
        <text x="380" y="231" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#1f2a30">C</text>

        <rect y="276" width="400" height="24" fill="url(#sapGrass)" />

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Go over the cap and the sums have to prove it</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">A SAP calculation trades extra insulation for the extra glass</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.6" fill="#8fa0a8">Source: Approved Document L, Vol.1 (2021 ed.); SAP 10.3 / Future Homes Standard, gov.uk Notice of Approval, 24 Mar 2026</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "porches-cranleigh-permitted-development": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="poSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="poGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9bc98a" /><stop offset="1" stopColor="#7cab6b" />
          </linearGradient>
          <linearGradient id="poBrick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b6604a" /><stop offset="1" stopColor="#8f4836" />
          </linearGradient>
          <linearGradient id="poRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7378" /><stop offset="1" stopColor="#4a5257" />
          </linearGradient>
        </defs>

        <rect width="400" height="64" fill="url(#poSky)" />
        <circle cx="358" cy="26" r="14" fill="#f6d98a" opacity=".85" />
        <text x="200" y="24" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">The three numbers that decide the job</text>

        <rect y="64" width="400" height="206" fill="url(#poGrass)" />
        <rect y="258" width="400" height="12" fill="#cbd0d2" />
        <rect y="268" width="400" height="18" fill="#9aa0a3" />
        <path d="M0 277 h18 M38 277 h18 M78 277 h18 M118 277 h18 M158 277 h18" stroke="#e8ebec" strokeWidth="2" opacity=".6" />
        <text x="8" y="296" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#2f3a40">HIGHWAY</text>

        {/* cottage */}
        <rect x="42" y="118" width="150" height="110" fill="url(#poBrick)" stroke="#5f3024" strokeWidth="1.4" />
        <path d="M34 118 L117 70 L200 118 Z" fill="url(#poRoof)" stroke="#333b40" strokeWidth="1.3" />
        <rect x="56" y="134" width="26" height="30" fill="#dff0f7" stroke="#3f4a50" strokeWidth="1.2" />
        <rect x="150" y="134" width="26" height="30" fill="#dff0f7" stroke="#3f4a50" strokeWidth="1.2" />

        {/* compliant porch over the door */}
        <rect x="94" y="186" width="42" height="42" fill="#cdbfa0" stroke="#5f3024" strokeWidth="1.4" />
        <path d="M89 186 L115 160 L141 186 Z" fill="#8f4836" stroke="#5f3024" strokeWidth="1.3" />
        <rect x="107" y="200" width="16" height="28" fill="#4a3324" stroke="#2f2015" strokeWidth="1" />

        {/* footprint dashed box: <=3m2 */}
        <rect x="90" y="222" width="50" height="8" fill="none" stroke="#e08a2b" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="115" y="241" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#a8652a" textAnchor="middle">FOOTPRINT ≤ 3m²</text>

        {/* height dashed line: <=3m */}
        <path d="M150 230 V160" stroke="#e08a2b" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M146 160 l4 -6 l4 6 z" fill="#e08a2b" />
        <text x="183" y="193" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#a8652a" textAnchor="middle">HEIGHT{" "}≤{" "}3m</text>

        {/* 2m-from-highway dashed marker */}
        <path d="M136 258 V286" stroke="#e08a2b" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M94 272 H136" stroke="#e08a2b" strokeWidth="1.1" strokeDasharray="3 2" />
        <text x="60" y="266" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#a8652a" textAnchor="middle">2m TO</text>
        <text x="60" y="275" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#a8652a" textAnchor="middle">HIGHWAY</text>

        {/* conservation-area badge, unaffected */}
        <rect x="20" y="88" width="118" height="22" rx="4" fill="#1f2a30" opacity=".88" />
        <text x="79" y="103" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.4" fontWeight="700" fill="#f6d98a" textAnchor="middle">CONSERVATION AREA — PORCH UNAFFECTED</text>

        {/* oversized porch, crossed out */}
        <rect x="248" y="150" width="96" height="92" fill="none" stroke="#c0392b" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M248 150 h58 v-18 l20 18 M306 150 v92" fill="none" stroke="#c0392b" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M252 154 L340 238 M340 154 L252 238" stroke="#c0392b" strokeWidth="2.2" opacity=".85" />
        <text x="296" y="258" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#8c2a1f" textAnchor="middle">&gt; 3m² = FULL</text>
        <text x="296" y="268" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#8c2a1f" textAnchor="middle">APPLICATION</text>

        <rect y="286" width="400" height="114" fill="#1f2a30" />
        <text x="24" y="312" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">One addition the conservation area doesn&apos;t touch</text>
        <text x="24" y="335" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Stay under 3m² footprint, 3m height and 2m from a highway boundary — no application needed</text>
        <text x="24" y="354" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Unlike side extensions, roofs and outbuildings, Class D isn&apos;t restricted on designated land</text>
        <text x="24" y="373" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: GPDO 2015 Sch.2 Pt.1 Class D; Planning Portal</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "swimming-pools-hot-tubs-cranleigh-garden": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sphSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="sphClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ab7a52" /><stop offset="1" stopColor="#6f4c30" />
          </linearGradient>
          <linearGradient id="sphWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7cc3e6" /><stop offset="1" stopColor="#2f85b3" />
          </linearGradient>
          <linearGradient id="sphConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d7dadc" /><stop offset="1" stopColor="#a9afb3" />
          </linearGradient>
          <linearGradient id="sphTub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c48a52" /><stop offset="1" stopColor="#8a5a30" />
          </linearGradient>
          <linearGradient id="sphAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="40" fill="url(#sphSky)" />
        <path d="M0 40 Q20 32 40 40 T80 40 T120 40 T160 40 T200 40 T240 40 T280 40 T320 40 T360 40 T400 40" fill="#8fc77c" opacity=".5" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">Three questions before the digger arrives</text>

        <rect y="40" width="400" height="260" fill="url(#sphClay)" />
        {/* fissures in the clay */}
        <path d="M18 60 q8 20 -2 38 q10 16 0 34 q8 18 -2 34" fill="none" stroke="#4f3620" strokeWidth="1.3" opacity=".5" />
        <path d="M210 230 q8 16 -2 30 q9 14 0 26" fill="none" stroke="#4f3620" strokeWidth="1.2" opacity=".45" />
        <path d="M388 70 q-9 22 2 40 q-10 18 0 34" fill="none" stroke="#4f3620" strokeWidth="1.3" opacity=".45" />
        <text x="14" y="283" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#e8dcc8" opacity=".85">WEALD CLAY — SHRINK-SWELL</text>

        {/* pool shell, cut into the ground */}
        <rect x="46" y="78" width="150" height="150" fill="url(#sphConcrete)" stroke="#5d6568" strokeWidth="1.6" />
        <rect x="56" y="88" width="130" height="130" fill="url(#sphWater)" />
        <path d="M56 96 q16 -5 32 0 t32 0 t32 0 t32 0" fill="none" stroke="#e3f3fb" strokeWidth="1.6" opacity=".7" />
        <path d="M56 112 q16 -4 32 0 t32 0 t32 0 t32 0" fill="none" stroke="#e3f3fb" strokeWidth="1.2" opacity=".5" />
        <text x="121" y="155" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#fdf8ef" textAnchor="middle" opacity=".9">POOL SHELL</text>
        <text x="121" y="167" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#e3f3fb" textAnchor="middle" opacity=".85">RIGID — CRACKS IF GROUND MOVES</text>

        {/* drainage pipe to foul sewer */}
        <path d="M196 215 q40 20 70 35 t34 20" fill="none" stroke="#5d6568" strokeWidth="5" strokeLinecap="round" />
        <path d="M196 215 q40 20 70 35 t34 20" fill="none" stroke="#8fa0a8" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <ellipse cx="312" cy="277" rx="20" ry="9" fill="#5d6568" stroke="#2f3a40" strokeWidth="1.3" />
        <path d="M296 277 h32 M300 273 l4 8 M308 273 l4 8 M316 273 l4 8 M324 273 l-4 8" stroke="#2f3a40" strokeWidth="1" opacity=".6" />
        <text x="312" y="296" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">FOUL SEWER</text>
        <text x="312" y="305" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.4" fontWeight="700" fill="#44535a" textAnchor="middle">ASK YOUR WATER CO. FIRST</text>

        {/* hot tub beside the pool, with steam */}
        <ellipse cx="256" cy="94" rx="30" ry="22" fill="url(#sphTub)" stroke="#5f3c1e" strokeWidth="1.6" />
        <ellipse cx="256" cy="88" rx="23" ry="15" fill="#bfe3f0" opacity=".9" />
        <path d="M242 84 q4 -8 0 -16 M256 82 q4 -9 0 -18 M270 84 q4 -8 0 -16" fill="none" stroke="#eef7fb" strokeWidth="1.6" opacity=".75" strokeLinecap="round" />
        <text x="256" y="123" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#2f3a40" textAnchor="middle">HOT TUB</text>

        {/* neighbour's house, boundary marker and party wall badge */}
        <rect x="318" y="96" width="58" height="26" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.1" />
        <path d="M312 96 L347 76 L382 96 Z" fill="#9c5a3c" stroke="#6f3f28" strokeWidth="1.1" />
        <rect x="326" y="122" width="42" height="16" fill="url(#sphConcrete)" stroke="#5d6568" strokeWidth="1.2" />
        <path d="M198 150 H326" stroke="#e08a2b" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M198 150 l6 -4 v8 z M326 150 l-6 -4 v8 z" fill="#e08a2b" />
        <text x="262" y="143" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.6" fontWeight="700" fill="#a8652a" textAnchor="middle">WITHIN 3-6m</text>
        <circle cx="262" cy="178" r="14" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.4" />
        <path d="M255 173 h14 v10 h-14 z M255 173 l7 6 l7 -6" fill="none" stroke="#a8652a" strokeWidth="1.3" strokeLinejoin="round" />
        <text x="262" y="199" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.8" fontWeight="700" fill="#44535a" textAnchor="middle">PARTY WALL</text>
        <text x="262" y="208" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.8" fontWeight="700" fill="#44535a" textAnchor="middle">NOTICE — 1 MONTH</text>

        {/* pool house permitted development limits, inset */}
        <rect x="14" y="214" width="112" height="82" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <text x="70" y="227" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">POOL HOUSE LIMITS</text>
        <path d="M34 282 h40 v-20 l20 -14 l20 14 v20 h-40" fill="none" stroke="#44535a" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M34 262 H94" stroke="#e08a2b" strokeWidth="1.1" strokeDasharray="3 2" />
        <text x="100" y="265" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.3" fontWeight="700" fill="#a8652a">EAVES 2.5m</text>
        <path d="M24 248 H114" stroke="#e08a2b" strokeWidth="1.1" strokeDasharray="3 2" />
        <text x="24" y="241" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.3" fontWeight="700" fill="#a8652a">RIDGE 4m</text>
        <text x="70" y="291" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a" textAnchor="middle">Single storey — 50% garden cap</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">The water, the clay and the boundary decide the job</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">A pool house or hot tub deck is an outbuilding — Class E limits apply, not a pool exemption</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Backwash needs an approved sewer or soakaway route — never a septic tank</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: GPDO 2015 Sch.2 Pt.1 Class E; Water Supply (Water Fittings) Regs 1999</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "re-roofing-cranleigh-cottage-conservation-area": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rrSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="rrOldTile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6450" /><stop offset="1" stopColor="#5f4435" />
          </linearGradient>
          <linearGradient id="rrNewTile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9603f" /><stop offset="1" stopColor="#9c3f26" />
          </linearGradient>
          <linearGradient id="rrAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="40" fill="url(#rrSky)" />
        <path d="M0 40 Q20 32 40 40 T80 40 T120 40 T160 40 T200 40 T240 40 T280 40 T320 40 T360 40 T400 40" fill="#8fc77c" opacity=".5" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">Same roofline, different material, different rules</text>

        <rect x="0" y="260" width="400" height="40" fill="#8fc77c" opacity=".45" />

        <defs>
          <clipPath id="rrOldClip"><polygon points="130,205 250,90 250,205" /></clipPath>
          <clipPath id="rrNewClip"><polygon points="250,90 370,205 250,205" /></clipPath>
        </defs>

        {/* left slope — original, weathered */}
        <g clipPath="url(#rrOldClip)">
          <polygon points="130,205 250,90 250,205" fill="url(#rrOldTile)" />
          <path d="M60 196 H260 M55 182 H260 M50 168 H260 M46 154 H260 M42 140 H260 M38 126 H260 M34 112 H260" stroke="#4a3326" strokeWidth="1.1" opacity=".45" />
          <ellipse cx="165" cy="175" rx="13" ry="7" fill="#5f7a3f" opacity=".3" />
          <ellipse cx="200" cy="148" rx="9" ry="5" fill="#5f7a3f" opacity=".28" />
        </g>
        <text x="190" y="162" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#f3e9df" textAnchor="middle">ORIGINAL</text>

        {/* right slope — new, matched replacement, with scaffold */}
        <g clipPath="url(#rrNewClip)">
          <polygon points="250,90 370,205 250,205" fill="url(#rrNewTile)" />
          <path d="M240 196 H380 M240 182 H380 M240 168 H380 M240 154 H380 M240 140 H380 M240 126 H380" stroke="#6e2a18" strokeWidth="1.1" opacity=".4" />
        </g>
        <text x="300" y="160" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#fbe9de" textAnchor="middle">MATCHED</text>
        <text x="300" y="170" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#fbe9de" textAnchor="middle">REPLACEMENT</text>

        {/* ridge line */}
        <path d="M130 205 L250 90 L370 205" fill="none" stroke="#e08a2b" strokeWidth="2" strokeDasharray="5 3" opacity=".85" />

        {/* chimney on the new side */}
        <rect x="265" y="75" width="16" height="40" fill="#9c5a3c" stroke="#6f3f28" strokeWidth="1.1" />
        <rect x="263" y="73" width="20" height="5" fill="#6f3f28" />

        {/* house below */}
        <rect x="155" y="205" width="190" height="60" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.4" />
        <rect x="180" y="222" width="18" height="18" fill="#8fc4dd" stroke="#5a4a2a" strokeWidth="1" />
        <rect x="300" y="222" width="18" height="18" fill="#8fc4dd" stroke="#5a4a2a" strokeWidth="1" />
        <rect x="237" y="228" width="26" height="37" fill="#8a6b22" opacity=".8" />

        {/* scaffold against the new side */}
        <g stroke="#9aa1a6" strokeWidth="2" fill="none">
          <path d="M350 205 V95 M378 205 V95" />
          <path d="M350 170 H378 M350 135 H378 M350 100 H378" />
          <path d="M350 205 L378 170 M378 205 L350 170 M350 170 L378 135 M378 170 L350 135 M350 135 L378 100 M378 135 L350 100" strokeWidth="1" opacity=".6" />
        </g>
        <rect x="348" y="165" width="32" height="5" fill="url(#rrAmber)" opacity=".85" />
        <rect x="348" y="130" width="32" height="5" fill="url(#rrAmber)" opacity=".85" />

        {/* listed-building check badge */}
        <circle cx="300" cy="128" r="15" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.5" />
        <text x="300" y="133" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#a8652a" textAnchor="middle">?</text>
        <text x="300" y="112" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44535a" textAnchor="middle">LISTED? ASK</text>
        <text x="300" y="121" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fontWeight="700" fill="#44535a" textAnchor="middle">WAVERLEY FIRST</text>

        {/* roof build-up inset */}
        <rect x="14" y="214" width="112" height="82" rx="4" fill="#f3efe4" stroke="#5d6568" strokeWidth="1.2" />
        <text x="70" y="227" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">ROOF BUILD-UP</text>
        <rect x="24" y="233" width="13" height="7" fill="#c9603f" /><text x="41" y="239" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Tile — matched to existing</text>
        <rect x="24" y="244" width="13" height="7" fill="#c9a23f" /><text x="41" y="250" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Batten &amp; counter-batten</text>
        <rect x="24" y="255" width="13" height="7" fill="#8fa0a8" /><text x="41" y="261" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Underlay — BS 5534</text>
        <rect x="24" y="266" width="13" height="7" fill="#e08a2b" /><text x="41" y="272" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Insulation — Part L check</text>
        <rect x="24" y="277" width="13" height="7" fill="#9a9a95" /><text x="41" y="283" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fill="#44535a">Rafter / structure</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Like-for-like is rarely the question. The material is.</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">A genuine like-for-like repair usually isn&apos;t &quot;development&quot; at all — changing material is</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Listed? Even a matching repair can need consent — ask before the scaffold goes up</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: s.55 Town and Country Planning Act 1990; BS 5534:2014+A2:2018</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "basements-cellars-cranleigh-weald-clay": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="bscSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="bscClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ab7a52" /><stop offset="1" stopColor="#6f4c30" />
          </linearGradient>
          <linearGradient id="bscClayDeep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a5436" /><stop offset="1" stopColor="#4f3620" />
          </linearGradient>
          <linearGradient id="bscConcrete" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d7dadc" /><stop offset="1" stopColor="#a9afb3" />
          </linearGradient>
          <linearGradient id="bscTanking" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a8fc2" /><stop offset="1" stopColor="#2f6a99" />
          </linearGradient>
          <linearGradient id="bscAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="bscWater" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6fb3d6" stopOpacity=".55" /><stop offset="1" stopColor="#6fb3d6" stopOpacity=".2" />
          </linearGradient>
        </defs>

        <rect width="400" height="40" fill="url(#bscSky)" />
        <path d="M0 40 Q20 32 40 40 T80 40 T120 40 T160 40 T200 40 T240 40 T280 40 T320 40 T360 40 T400 40" fill="#8fc77c" opacity=".5" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">Digging down means designing for three things at once</text>

        <rect y="40" width="400" height="260" fill="url(#bscClay)" />
        <rect y="190" width="400" height="110" fill="url(#bscClayDeep)" opacity=".55" />
        {/* fissures in the clay, both sides of the dig */}
        <path d="M20 70 q8 20 -2 38 q10 16 0 34" fill="none" stroke="#4f3620" strokeWidth="1.3" opacity=".55" />
        <path d="M58 55 q10 24 -4 44 q12 18 -2 40 q10 20 -4 36" fill="none" stroke="#4f3620" strokeWidth="1.3" opacity=".5" />
        <path d="M380 60 q-9 22 2 40 q-11 18 0 36" fill="none" stroke="#4f3620" strokeWidth="1.3" opacity=".5" />
        <text x="14" y="285" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#e8dcc8" opacity=".8">WEALD CLAY —</text>
        <text x="14" y="295" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#e8dcc8" opacity=".8">FISSURED, SHRINK-SWELL</text>

        {/* groundwater table, running through the clay */}
        <path d="M0 210 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#6fb3d6" strokeWidth="2" opacity=".85" />
        <rect x="0" y="212" width="400" height="88" fill="url(#bscWater)" />
        <text x="372" y="207" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#2f6a99" textAnchor="end">GROUNDWATER</text>

        {/* basement box, left of centre */}
        <rect x="55" y="120" width="110" height="160" fill="url(#bscConcrete)" stroke="#5d6568" strokeWidth="1.6" />
        <rect x="55" y="120" width="8" height="160" fill="url(#bscTanking)" />
        <rect x="157" y="120" width="8" height="160" fill="url(#bscTanking)" />
        <rect x="55" y="272" width="110" height="8" fill="url(#bscTanking)" />
        <rect x="68" y="135" width="84" height="130" fill="#f3efe4" opacity=".9" />
        <text x="110" y="160" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">HABITABLE</text>
        <text x="110" y="172" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">ROOM</text>
        <text x="110" y="190" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#a8652a" textAnchor="middle">BS 8102</text>
        <text x="110" y="200" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#a8652a" textAnchor="middle">GRADE 3</text>
        <path d="M68 250 h84 M68 258 h84" stroke="#2f6a99" strokeWidth="1.2" strokeDasharray="3 3" opacity=".6" />
        <text x="110" y="246" fontFamily="Helvetica,Arial,sans-serif" fontSize="6.6" fill="#2f6a99" textAnchor="middle">DRAINED CAVITY + TANKING</text>

        {/* house above the basement */}
        <rect x="63" y="90" width="94" height="32" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.2" />
        <path d="M58 90 L110 65 L162 90 Z" fill="#9c5a3c" stroke="#6f3f28" strokeWidth="1.2" />

        {/* neighbour's shallower footing, right side, with the 3m / 1 month marker */}
        <rect x="300" y="95" width="70" height="25" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.1" />
        <rect x="312" y="120" width="46" height="22" fill="url(#bscConcrete)" stroke="#5d6568" strokeWidth="1.3" />
        <path d="M165 150 H312" stroke="#e08a2b" strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M165 150 l6 -4 v8 z M312 150 l-6 -4 v8 z" fill="#e08a2b" />
        <text x="238" y="143" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#a8652a" textAnchor="middle">WITHIN 3-6m</text>
        <circle cx="238" cy="178" r="15" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.5" />
        <path d="M230 173 h16 v11 h-16 z M230 173 l8 7 l8 -7" fill="none" stroke="#a8652a" strokeWidth="1.4" strokeLinejoin="round" />
        <text x="238" y="200" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#44535a" textAnchor="middle">PARTY WALL</text>
        <text x="238" y="210" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#44535a" textAnchor="middle">NOTICE — 1 MONTH</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">The ground, the water and the neighbours decide the job</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Weald clay is fissured and shrink-swell — temporary works are engineered, not assumed</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">A habitable basement needs BS 8102 Grade 3: no water penetration tolerated</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: BS 8102:2022 (code of practice) and the Party Wall etc. Act 1996</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "underfloor-heating-screed-depth-response-time": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="ufhRoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6ecd9" /><stop offset="1" stopColor="#ead9b8" />
          </linearGradient>
          <linearGradient id="ufhSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a87450" /><stop offset="1" stopColor="#6e4a2e" />
          </linearGradient>
          <linearGradient id="ufhInsul" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ecd48a" /><stop offset="1" stopColor="#c9a23f" />
          </linearGradient>
          <linearGradient id="ufhScreedA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c7cbcd" /><stop offset="1" stopColor="#9aa4ab" />
          </linearGradient>
          <linearGradient id="ufhScreedB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcd6de" /><stop offset="1" stopColor="#8fb6c2" />
          </linearGradient>
          <linearGradient id="ufhAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="ufhGlowSlow" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f7c177" stopOpacity=".4" /><stop offset="1" stopColor="#f7c177" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ufhGlowFast" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f7c177" stopOpacity=".65" /><stop offset="1" stopColor="#f7c177" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#ufhRoom)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Same heating, two very different floors</text>
        <text x="24" y="48" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#44535a">Screed type decides depth, drying time — and whether the levels line up</text>

        <path d="M200 60 V290" stroke="#c9c2ac" strokeWidth="1.2" strokeDasharray="4 4" opacity=".7" />
        <text x="105" y="70" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#44535a" textAnchor="middle">SAND &amp; CEMENT</text>
        <text x="295" y="70" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#44535a" textAnchor="middle">LIQUID SCREED</text>

        {/* slow-drying icon, left */}
        <circle cx="55" cy="95" r="13" fill="#eef1f2" stroke="#44535a" strokeWidth="1.5" />
        <path d="M55 95 V86 M55 95 H64" stroke="#44535a" strokeWidth="1.7" strokeLinecap="round" />
        <text x="73" y="92" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#44535a">≈100 DAYS TO DRY</text>
        <text x="73" y="103" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fill="#44535a">UNDER BS 8204-1&apos;S RULE</text>

        {/* fast-drying icon, right */}
        <circle cx="245" cy="95" r="13" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.5" />
        <path d="M245 95 V88 M245 95 H251" stroke="#e08a2b" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M230 90 h-6 M230 95 h-8 M230 100 h-6" stroke="#e08a2b" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
        <text x="263" y="92" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#a8652a">≈1 WEEK TO DRY</text>
        <text x="263" y="103" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fill="#a8652a">WITH A FAST-DRY ADDITIVE</text>

        {/* ground, shared */}
        <rect x="0" y="230" width="400" height="60" fill="url(#ufhSoil)" />

        {/* insulation boards, same thickness both sides — Part L sets the floor's U-value regardless of screed type */}
        <rect x="40" y="205" width="130" height="25" fill="url(#ufhInsul)" stroke="#8a6b22" strokeWidth="1.2" />
        <rect x="230" y="205" width="130" height="25" fill="url(#ufhInsul)" stroke="#8a6b22" strokeWidth="1.2" />
        <text x="105" y="220" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#5c4812" textAnchor="middle">INSULATION — PART L</text>
        <text x="295" y="220" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#5c4812" textAnchor="middle">INSULATION — PART L</text>

        {/* damp-proof membrane, both sides */}
        <path d="M40 205 H170" stroke="#3a6ea5" strokeWidth="1.4" strokeDasharray="4 3" opacity=".85" />
        <path d="M230 205 H360" stroke="#3a6ea5" strokeWidth="1.4" strokeDasharray="4 3" opacity=".85" />
        <text x="44" y="201" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#3a6ea5">DPM</text>

        {/* left: sand and cement screed, deep */}
        <rect x="40" y="125" width="130" height="80" fill="url(#ufhScreedA)" stroke="#5d6568" strokeWidth="1.4" />
        <rect x="40" y="125" width="130" height="60" fill="url(#ufhGlowSlow)" />
        <path d="M55 188 q15 -13 30 0 q15 -13 30 0 q15 -13 30 0 q15 -13 15 0" fill="none" stroke="url(#ufhAmber)" strokeWidth="4" strokeLinecap="round" />
        <text x="105" y="145" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">≈85mm COVER</text>
        <rect x="40" y="120" width="130" height="5" fill="#e8e4dc" stroke="#c9c2ac" strokeWidth="1" />

        {/* right: liquid screed, thin */}
        <rect x="230" y="160" width="130" height="45" fill="url(#ufhScreedB)" stroke="#5d6568" strokeWidth="1.4" />
        <rect x="230" y="160" width="130" height="45" fill="url(#ufhGlowFast)" />
        <path d="M245 193 q15 -11 30 0 q15 -11 30 0 q15 -11 30 0 q15 -11 15 0" fill="none" stroke="url(#ufhAmber)" strokeWidth="4" strokeLinecap="round" />
        <text x="295" y="178" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.3" fontWeight="700" fill="#2f3a40" textAnchor="middle">≈50mm COVER</text>
        <rect x="230" y="155" width="130" height="5" fill="#e8e4dc" stroke="#c9c2ac" strokeWidth="1" />

        {/* the finished floor levels don't match — the step a thinner screed leaves behind */}
        <path d="M170 120 H230" stroke="#b23a2e" strokeWidth="1.4" strokeDasharray="4 3" opacity=".85" />
        <path d="M200 120 V155" stroke="#b23a2e" strokeWidth="1.6" opacity=".85" />
        <path d="M200 120 l-4 7 h8 z M200 155 l-4 -7 h8 z" fill="#b23a2e" opacity=".85" />
        <text x="206" y="140" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.3" fontWeight="700" fill="#b23a2e">≈35mm STEP</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">The floor decides how fast the room warms up</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Sand &amp; cement: ≈85mm cover, ≈100 days to dry under BS 8204-1&apos;s own rule</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Liquid screed: ≈50mm cover, ready in about a week with a fast-drying additive</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: BS 8204-1 (code of practice) and screed manufacturers&apos; data sheets</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "bungalow-extensions-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="bgSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#edf4f7" />
          </linearGradient>
          <linearGradient id="bgWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3d3ad" /><stop offset="1" stopColor="#c2ab7c" />
          </linearGradient>
          <linearGradient id="bgRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="bgSoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a87450" /><stop offset="1" stopColor="#6e4a2e" />
          </linearGradient>
          <linearGradient id="bgAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="250" fill="url(#bgSky)" />
        <rect y="250" width="400" height="50" fill="url(#bgSoil)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">A bungalow has nowhere spare to put a floor</text>
        <text x="24" y="48" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#44535a">Three ways to add space, and what each one runs into</text>

        {/* ridge height limit line, spans the image */}
        <path d="M0 140 H400" stroke="#e08a2b" strokeWidth="1.6" strokeDasharray="5 4" opacity=".85" />
        <text x="398" y="134" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#a8652a" textAnchor="end">RIDGE HEIGHT LIMIT — CLASS A</text>

        {/* ghost new storey, Class AA, dashed amber, stacked on the roof */}
        <g opacity=".92">
          <path d="M145 70 L200 35 L255 70 Z" fill="none" stroke="url(#bgAmber)" strokeWidth="2" strokeDasharray="5 4" />
          <rect x="150" y="70" width="100" height="70" fill="#f0a94a" opacity=".12" stroke="url(#bgAmber)" strokeWidth="2" strokeDasharray="5 4" />
          <path d="M200 60 v-22 M200 38 l-7 9 h14 z" fill="#e08a2b" stroke="#e08a2b" />
          <text x="200" y="98" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#a8652a" textAnchor="middle">+1 STOREY</text>
          <text x="200" y="110" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#a8652a" textAnchor="middle">CLASS AA — PRIOR APPROVAL</text>
        </g>

        {/* main bungalow */}
        <path d="M120 190 L200 140 L280 190 Z" fill="url(#bgRoof)" stroke="#4a2c22" strokeWidth="1.8" />
        <rect x="130" y="190" width="140" height="60" fill="url(#bgWall)" stroke="#7a6a48" strokeWidth="1.6" />
        <rect x="145" y="205" width="20" height="20" fill="#dcecf5" stroke="#efe6d4" strokeWidth="1.3" />
        <rect x="235" y="205" width="20" height="20" fill="#dcecf5" stroke="#efe6d4" strokeWidth="1.3" />
        <rect x="190" y="218" width="20" height="32" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.2" />

        {/* single-storey side extension, capped at the ridge-height line */}
        <g>
          <path d="M35 190 L40 140 L115 140 L115 190 Z" fill="url(#bgWall)" opacity=".9" stroke="#7a6a48" strokeWidth="1.6" />
          <rect x="35" y="190" width="80" height="60" fill="url(#bgWall)" stroke="#7a6a48" strokeWidth="1.6" />
          <rect x="52" y="208" width="16" height="16" fill="#dcecf5" stroke="#efe6d4" strokeWidth="1.2" />
          <rect x="88" y="210" width="16" height="28" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.1" />
          <text x="75" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#44535a" textAnchor="middle">SINGLE STOREY —</text>
          <text x="75" y="281" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#44535a" textAnchor="middle">CAPPED AT RIDGE HEIGHT</text>
        </g>

        {/* foundation cutaway below ground, under the main house */}
        <rect x="145" y="254" width="110" height="16" fill="#9aa4ab" stroke="#5d6568" strokeWidth="1.4" />
        <path d="M150 254 h100 M150 258 h100 M150 262 h100 M150 266 h100" stroke="#5d6568" strokeWidth="1" opacity=".4" />
        <path d="M175 256 l-5 12 M195 254 l4 14 M225 256 l-4 12" stroke="#b23a2e" strokeWidth="1.6" strokeLinecap="round" opacity=".85" />
        <path d="M200 140 L200 252" stroke="#b23a2e" strokeWidth="1.8" strokeDasharray="3 4" opacity=".75" />
        <path d="M200 252 l-6 -10 h12 z" fill="#b23a2e" opacity=".85" />
        <text x="200" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#b23a2e" textAnchor="middle">ORIGINAL FOOTING — SIZED FOR ONE STOREY</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">Three ways up, one set of footings</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Class AA additional storey: prior approval, £249 (→£310 from 8 Dec 2026)</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Class A single storey: capped at the height of the existing roof</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: GPDO 2015, Schedule 2 Part 1 — Planning Portal</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-driveways-permeable-paving-dropped-kerbs": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="dkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb0de" /><stop offset="1" stopColor="#c7e2ee" />
          </linearGradient>
          <linearGradient id="dkRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c6670" /><stop offset="1" stopColor="#3a424a" />
          </linearGradient>
          <linearGradient id="dkWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3d3ad" /><stop offset="1" stopColor="#c2ab7c" />
          </linearGradient>
          <linearGradient id="dkTarmac" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#53595e" /><stop offset="1" stopColor="#363b3f" />
          </linearGradient>
          <linearGradient id="dkClay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a87450" /><stop offset="1" stopColor="#7a4f33" />
          </linearGradient>
          <linearGradient id="dkRoad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a4f53" /><stop offset="1" stopColor="#34383b" />
          </linearGradient>
          <linearGradient id="dkAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#dkSky)" />
        <text x="24" y="30" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">Where does the water go?</text>
        <text x="24" y="48" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#44535a">Driveways and dropped kerbs on Cranleigh&apos;s clay</text>

        {/* left scene: solid tarmac, water sheeting across kerb into the road */}
        <g transform="translate(18,66)">
          <path d="M14 70 L74 36 L134 70 Z" fill="url(#dkRoof)" stroke="#232a30" strokeWidth="1.8" />
          <rect x="34" y="70" width="80" height="48" fill="url(#dkWall)" stroke="#7a6a48" strokeWidth="1.6" />
          <rect x="46" y="82" width="16" height="16" fill="#dcecf5" stroke="#efe6d4" strokeWidth="1.4" />
          <rect x="88" y="94" width="16" height="24" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.2" />
          <path d="M0 150 L170 150 L170 170 L0 170 Z" fill="url(#dkTarmac)" stroke="#24282b" strokeWidth="1.6" />
          <rect x="0" y="170" width="170" height="22" fill="url(#dkRoad)" />
          <rect x="0" y="166" width="170" height="6" fill="#cfd3d5" opacity=".85" />
          <path d="M8 152 q4 10 -2 18 M30 150 q6 12 -3 20 M56 151 q5 9 -4 19 M84 150 q6 11 -2 20 M112 151 q5 10 -3 19 M140 150 q6 10 -3 20 M160 151 q4 9 -2 19" stroke="#aebec4" strokeWidth="1.4" fill="none" opacity=".7" />
          <path d="M-6 172 q20 -4 40 0 q20 4 40 0 q20 -4 40 0 q20 4 36 0" stroke="#6fa8d8" strokeWidth="3" fill="none" opacity=".85" />
          <path d="M-10 182 q25 -3 50 0 q25 3 50 0 q25 -3 46 0" stroke="#6fa8d8" strokeWidth="2.2" fill="none" opacity=".6" />
          <text x="85" y="210" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#b23a2e" textAnchor="middle">SOLID SURFACE — RUNS TO THE ROAD</text>
        </g>

        {/* right scene: permeable block paving, cross-section into Weald clay below */}
        <g transform="translate(206,66)">
          <path d="M14 70 L74 36 L134 70 Z" fill="url(#dkRoof)" stroke="#232a30" strokeWidth="1.8" />
          <rect x="34" y="70" width="80" height="48" fill="url(#dkWall)" stroke="#7a6a48" strokeWidth="1.6" />
          <rect x="46" y="82" width="16" height="16" fill="#dcecf5" stroke="#efe6d4" strokeWidth="1.4" />
          <rect x="88" y="94" width="16" height="24" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.2" />
          <rect x="0" y="150" width="170" height="20" fill="#8a7a63" stroke="#5f5340" strokeWidth="1.4" />
          <path d="M0 154 h170 M0 158 h170 M0 162 h170 M0 166 h170" stroke="#5f5340" strokeWidth="1" opacity=".4" />
          <path d="M14 150 v20 M28 150 v20 M42 150 v20 M56 150 v20 M70 150 v20 M84 150 v20 M98 150 v20 M112 150 v20 M126 150 v20 M140 150 v20 M154 150 v20" stroke="#5f5340" strokeWidth="1" opacity=".35" />
          <rect x="0" y="170" width="170" height="40" fill="url(#dkClay)" />
          <path d="M6 184 q8 6 0 12 M28 180 q8 8 -2 16 M54 186 q6 6 0 12 M80 182 q8 7 -1 15 M106 186 q6 6 0 12 M132 180 q8 8 -2 16 M156 186 q6 6 0 12" stroke="#5c3a24" strokeWidth="1.2" fill="none" opacity=".6" />
          <path d="M20 170 L16 204 M50 170 L54 206 M85 170 L85 208 M120 170 L116 205 M150 170 L154 206" stroke="#6fa8d8" strokeWidth="1.6" strokeDasharray="2 3" opacity=".8" />
          <text x="85" y="226" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#2f7a4a" textAnchor="middle">PERMEABLE — SOAKS IN</text>
        </g>

        {/* dropped kerb detail, bottom centre */}
        <g transform="translate(150,252)">
          <path d="M0 24 L100 24 L100 18 L18 18 L0 24 Z" fill="#cfd3d5" stroke="#8a9094" strokeWidth="1.3" />
          <text x="50" y="14" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#44535a" textAnchor="middle">DROPPED KERB — SURREY CC CONSENT</text>
        </g>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">Two permissions, two councils</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Paving over 5m²: porous, or direct the runoff — Waverley, under GPDO Class F</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Dropped kerb: Surrey CC, from £383 Stage 1 — Highways Act 1980, s.184</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: legislation.gov.uk — Surrey County Council</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "steel-beam-padstones": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="pbSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="pbBrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="pbBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="pbPad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c7ced3" /><stop offset="1" stopColor="#9aa4ab" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#pbSky)" />
        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">Load needs somewhere to go</text>
        <text x="24" y="53" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Why a steel beam needs a padstone</text>

        {/* left panel: no padstone — beam bearing straight on blockwork, crushing it */}
        <g transform="translate(24,78)">
          <rect x="0" y="0" width="166" height="178" fill="url(#pbBrick)" stroke="#7a4a34" strokeWidth="2" />
          <path d="M0 24 h166 M0 48 h166 M0 72 h166 M0 96 h166 M0 120 h166 M0 144 h166 M0 168 h166" stroke="#8a5138" strokeWidth="1" opacity=".4" />
          <rect x="18" y="68" width="130" height="16" fill="url(#pbBeam)" stroke="#c4741f" strokeWidth="1.5" />
          <path d="M18 84 q4 6 0 10 M148 84 q-4 6 0 10" stroke="#5d2a1f" strokeWidth="2" fill="none" />
          <path d="M24 86 l-10 30 M24 86 l6 34 M142 86 l10 30 M142 86 l-6 34" stroke="#b23a2e" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 116 l-8 16 M30 120 l-4 18 M134 116 l8 16 M148 120 l4 18" stroke="#b23a2e" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
          <path d="M60 10 v50 M83 10 v50 M106 10 v50" stroke="#1f2a30" strokeWidth="2.5" opacity=".5" />
          <path d="M60 56 l-5 -9 h10 z M83 56 l-5 -9 h10 z M106 56 l-5 -9 h10 z" fill="#1f2a30" opacity=".5" />
        </g>
        <text x="107" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#b23a2e" textAnchor="middle">NO PADSTONE — CRUSHED BEARING</text>

        {/* right panel: with padstone — beam bears on a spreader, load fans out safely */}
        <g transform="translate(210,78)">
          <rect x="0" y="0" width="166" height="178" fill="url(#pbBrick)" stroke="#7a4a34" strokeWidth="2" />
          <path d="M0 24 h166 M0 48 h166 M0 72 h166 M0 96 h166 M0 120 h166 M0 144 h166 M0 168 h166" stroke="#8a5138" strokeWidth="1" opacity=".4" />
          <rect x="14" y="76" width="30" height="20" fill="url(#pbPad)" stroke="#5d6568" strokeWidth="1.5" />
          <rect x="122" y="76" width="30" height="20" fill="url(#pbPad)" stroke="#5d6568" strokeWidth="1.5" />
          <rect x="18" y="62" width="130" height="16" fill="url(#pbBeam)" stroke="#c4741f" strokeWidth="1.5" />
          <path d="M20 96 L4 150 M44 96 L44 150 M14 96 L14 150 M122 96 L122 150 M152 96 L162 150 M146 96 L146 150" stroke="#e08a2b" strokeWidth="1.3" strokeDasharray="3 4" opacity=".75" />
          <path d="M60 4 v44 M83 4 v44 M106 4 v44" stroke="#1f2a30" strokeWidth="2.5" opacity=".5" />
          <path d="M60 44 l-5 -9 h10 z M83 44 l-5 -9 h10 z M106 44 l-5 -9 h10 z" fill="#1f2a30" opacity=".5" />
        </g>
        <text x="293" y="276" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#2f7a4a" textAnchor="middle">WITH PADSTONE — LOAD SPREAD</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">A £40 pad, under a beam worth thousands</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Padstone pair: £40–£90 · engineer&apos;s calculation: £1,500–£3,000</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Missed: £300–£700 report, then £350–£3,000+ of crack-stitching repair</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: NHBC Standards 6.5.5 — BS EN 1996 (Eurocode 6)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "solar-panels-cranleigh-planning-permission": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="spSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fa8dd" /><stop offset="1" stopColor="#bfe0f0" />
          </linearGradient>
          <linearGradient id="spGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fc25c" /><stop offset="1" stopColor="#5a9e3f" />
          </linearGradient>
          <linearGradient id="spRoof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c6670" /><stop offset="1" stopColor="#3a424a" />
          </linearGradient>
          <linearGradient id="spWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3d3ad" /><stop offset="1" stopColor="#c2ab7c" />
          </linearGradient>
          <linearGradient id="spPanel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#28406e" /><stop offset="1" stopColor="#0d1a30" />
          </linearGradient>
          <linearGradient id="spAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="190" fill="url(#spSky)" />
        <circle cx="345" cy="42" r="22" fill="#ffe6a0" opacity=".9" />
        <ellipse cx="66" cy="46" rx="36" ry="12" fill="#ffffff" opacity=".55" />
        <ellipse cx="92" cy="38" rx="24" ry="10" fill="#ffffff" opacity=".45" />
        <rect y="185" width="400" height="115" fill="url(#spGrass)" />

        {/* house, left — roof-mounted array on the right-hand slope */}
        <path d="M40 140 L130 78 L220 140 Z" fill="url(#spRoof)" stroke="#232a30" strokeWidth="2" />
        <rect x="75" y="140" width="110" height="75" fill="url(#spWall)" stroke="#7a6a48" strokeWidth="2" />
        <rect x="90" y="155" width="22" height="22" fill="#dcecf5" stroke="#efe6d4" strokeWidth="2" />
        <path d="M101 155 v22 M90 166 h22" stroke="#b9a97e" strokeWidth="1.2" />
        <rect x="118" y="175" width="24" height="40" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.5" />
        <path d="M118 175 q12 -10 24 0" fill="none" stroke="#dcecf5" strokeWidth="1.5" />

        <g transform="translate(179.5 111) rotate(35)">
          <rect x="-38" y="-9" width="76" height="18" rx="1.5" fill="url(#spPanel)" stroke="#0a1526" strokeWidth="1.5" />
          <path d="M-25 -9 v18 M-12 -9 v18 M0 -9 v18 M12 -9 v18 M25 -9 v18 M-38 0 h76" stroke="#3a5a8a" strokeWidth="1" opacity=".8" />
        </g>
        <path d="M130 78 L252 78" stroke="url(#spAmber)" strokeWidth="1.6" strokeDasharray="4 4" opacity=".85" />
        <text x="255" y="82" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#c4741f">NOT ABOVE THE RIDGE</text>
        <text x="205" y="132" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#c4741f" textAnchor="middle">≤200mm off the slope</text>

        {/* garden, right — 5m boundary line and a ground-mounted array */}
        <path d="M300 190 L300 300" stroke="#b23a2e" strokeWidth="2" strokeDasharray="4 5" opacity=".8" />
        <text x="300" y="182" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#b23a2e" textAnchor="middle">5m FROM BOUNDARY</text>

        <g transform="translate(275 265) rotate(-18)" opacity=".55">
          <rect x="-28" y="-7" width="56" height="14" rx="1.5" fill="url(#spPanel)" stroke="#0a1526" strokeWidth="1.3" />
        </g>
        <path d="M250 250 L300 282 M300 250 L250 282" stroke="#b23a2e" strokeWidth="3" strokeLinecap="round" />

        <path d="M320 278 L318 300 M370 272 L372 300" stroke="#8a6a45" strokeWidth="3.5" strokeLinecap="round" />
        <g transform="translate(345 264) rotate(-18)">
          <rect x="-34" y="-8" width="68" height="16" rx="1.5" fill="url(#spPanel)" stroke="#0a1526" strokeWidth="1.5" />
          <path d="M-22 -8 v16 M-9 -8 v16 M4 -8 v16 M17 -8 v16 M-34 0 h68" stroke="#3a5a8a" strokeWidth="1" opacity=".8" />
        </g>
        <path d="M395 300 L395 252" stroke="url(#spAmber)" strokeWidth="2.5" />
        <path d="M389 300 h12 M389 252 h12" stroke="url(#spAmber)" strokeWidth="2.5" />
        <text x="383" y="280" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#c4741f" textAnchor="end">4m max</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">Roof, ground or plug-in — three rules</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">200mm on the roof slope · 5m from the boundary in the garden</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Plug-in solar, from 27 Aug 2026: fine on metal, never on a wooden fence</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: GPDO 2015 Part 14, as amended 2026</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "annexes-multigenerational-living-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="anSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b3f6b" /><stop offset=".55" stopColor="#a6577a" /><stop offset="1" stopColor="#e8a463" />
          </linearGradient>
          <linearGradient id="anGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c8a4e" /><stop offset="1" stopColor="#3f6438" />
          </linearGradient>
          <linearGradient id="anWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b97d5a" /><stop offset="1" stopColor="#8a5a3e" />
          </linearGradient>
          <linearGradient id="anAnnexeWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cf9a6a" /><stop offset="1" stopColor="#a06f47" />
          </linearGradient>
          <radialGradient id="anGlow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ffdf9a" stopOpacity=".9" /><stop offset="1" stopColor="#ffdf9a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="230" fill="url(#anSky)" />
        <circle cx="330" cy="56" r="24" fill="#f6d9a0" opacity=".85" />
        <circle cx="40" cy="30" r="1.4" fill="#fff" opacity=".7" /><circle cx="70" cy="46" r="1" fill="#fff" opacity=".6" /><circle cx="110" cy="24" r="1.2" fill="#fff" opacity=".65" />
        <rect y="225" width="400" height="75" fill="url(#anGrass)" />

        <text x="200" y="26" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#fff8ef" textAnchor="middle">One roof, or two homes?</text>

        {/* main house, left */}
        <path d="M12 150 L73 105 L134 150 Z" fill="#5c3a28" />
        <rect x="18" y="150" width="110" height="100" fill="url(#anWall)" stroke="#6a4530" strokeWidth="2" />
        <rect x="70" y="120" width="9" height="22" fill="#3d281c" />
        <path d="M75 120 q-4 -13 4 -19 q6 8 -2 19" fill="#cbd3d6" opacity=".6" />
        <rect x="34" y="190" width="22" height="60" fill="#3d281c" />
        <rect x="90" y="178" width="26" height="26" fill="#ffdf9a" opacity=".92" stroke="#5c3a28" strokeWidth="2" />
        <circle cx="90" cy="196" r="16" fill="url(#anGlow)" />

        {/* annexe, right, smaller */}
        <path d="M262 196 L313 168 L364 196 Z" fill="#5c3a28" />
        <rect x="268" y="196" width="90" height="54" fill="url(#anAnnexeWall)" stroke="#6a4530" strokeWidth="2" />
        <rect x="278" y="214" width="16" height="36" fill="#3d281c" />
        <rect x="326" y="208" width="22" height="22" fill="#ffdf9a" opacity=".95" stroke="#5c3a28" strokeWidth="2" />
        <circle cx="337" cy="219" r="14" fill="url(#anGlow)" />

        {/* lit path connecting the two */}
        <path d="M100 250 Q210 270 280 250" fill="none" stroke="#e0c9a6" strokeWidth="10" strokeLinecap="round" opacity=".75" />
        <circle cx="150" cy="258" r="3" fill="#ffdf9a" /><circle cx="200" cy="264" r="3" fill="#ffdf9a" /><circle cx="245" cy="258" r="3" fill="#ffdf9a" />

        {/* signpost forking the two planning routes */}
        <rect x="196" y="150" width="6" height="78" fill="#5c4530" />
        <rect x="150" y="150" width="52" height="17" rx="2" fill="#5c8a4e" />
        <text x="176" y="162.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#f5f8f2" textAnchor="middle">INCIDENTAL</text>
        <rect x="200" y="132" width="76" height="17" rx="2" fill="#e08a2b" />
        <text x="238" y="144.5" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">FULL PLANNING</text>

        {/* small tool shed — the incidental route */}
        <path d="M26 222 L45 208 L64 222 Z" fill="#5d6a5f" />
        <rect x="30" y="222" width="30" height="26" fill="#9aa79c" stroke="#5d6a5f" strokeWidth="1.5" />
        <path d="M45 228 v9 M40 232.5 h10" stroke="#5d6a5f" strokeWidth="1.6" strokeLinecap="round" />

        {/* cutaway over the annexe: bed, tap and bath, stamped */}
        <rect x="253" y="56" width="122" height="72" rx="6" fill="#fdf6ec" stroke="#c9a06a" strokeWidth="2" />
        <rect x="264" y="98" width="26" height="14" rx="2" fill="none" stroke="#8a5a3e" strokeWidth="2" />
        <circle cx="271" cy="96" r="4" fill="none" stroke="#8a5a3e" strokeWidth="2" />
        <path d="M308 100 v10 M302 100 h12" stroke="#4a7fa0" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="308" cy="96" r="3" fill="none" stroke="#4a7fa0" strokeWidth="2" />
        <path d="M340 108 q0 -10 10 -10 q10 0 10 10 v4 h-20 z" fill="none" stroke="#4a7fa0" strokeWidth="2" />
        <path d="M338 112 h24" stroke="#4a7fa0" strokeWidth="2" />
        <g transform="rotate(-12 318 80)">
          <circle cx="318" cy="80" r="21" fill="none" stroke="#c0392b" strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="318" y="77" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#c0392b" textAnchor="middle">FULL</text>
          <text x="318" y="87" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#c0392b" textAnchor="middle">PLANNING</text>
        </g>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Kitchen + bath + bed = a separate home</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Class E (GPDO) covers a store or a gym, not a home</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Council tax discount · CIL annexe exemption · Waverley SPD</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "damp-rising-penetrating-condensation": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="dpsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="dpsoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a5138" /><stop offset="1" stopColor="#5c3420" />
          </linearGradient>
          <linearGradient id="dpbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="dpwet" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#4a7fa0" stopOpacity=".85" /><stop offset="1" stopColor="#4a7fa0" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="260" fill="url(#dpsky)" />
        <rect y="255" width="400" height="45" fill="url(#dpsoil)" />
        <path d="M10 256 q3 -8 6 0 M20 256 q3 -8 6 0 M380 256 q3 -8 6 0 M390 256 q3 -8 6 0" stroke="#5a8a52" strokeWidth="1.6" fill="none" />

        <text x="200" y="26" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30" textAnchor="middle">Three kinds of damp, one wall</text>

        {/* wall spanning full width, ground to eaves */}
        <rect x="0" y="110" width="400" height="150" fill="url(#dpbrick)" stroke="#7a4a34" strokeWidth="2" />
        <path d="M0 130 h400 M0 150 h400 M0 170 h400 M0 190 h400 M0 210 h400 M0 230 h400" stroke="#8a5138" strokeWidth="1" opacity=".35" />

        {/* zone dividers */}
        <path d="M133 58 v202" stroke="#e08a2b" strokeWidth="2" strokeDasharray="1 6" />
        <path d="M266 58 v202" stroke="#e08a2b" strokeWidth="2" strokeDasharray="1 6" />

        {/* zone labels */}
        <text x="66" y="74" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#c4741f" textAnchor="middle">RISING</text>
        <text x="199" y="74" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#c4741f" textAnchor="middle">PENETRATING</text>
        <text x="332" y="74" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fontWeight="700" fill="#c4741f" textAnchor="middle">CONDENSATION</text>
        <text x="66" y="94" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">tide mark + salts</text>
        <text x="199" y="94" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">follows a defect</text>
        <text x="332" y="94" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">cold surface, no air</text>

        {/* zone 1: rising damp — capillary lines from soil up to a tide mark */}
        <rect x="0" y="200" width="133" height="60" fill="url(#dpwet)" />
        <path d="M20 258 q4 -30 -2 -58 M40 258 q4 -34 -2 -60 M60 258 q4 -28 -2 -56 M80 258 q4 -32 -2 -58 M100 258 q4 -30 -2 -56" stroke="#2e6b8f" strokeWidth="1.6" fill="none" opacity=".75" />
        <path d="M0 200 h133" stroke="#7a5230" strokeWidth="3" strokeDasharray="4 3" />
        <circle cx="30" cy="215" r="1.6" fill="#f4ede0" /><circle cx="55" cy="222" r="1.4" fill="#f4ede0" /><circle cx="90" cy="210" r="1.5" fill="#f4ede0" />

        {/* zone 2: penetrating damp — overflowing gutter and a crack tracking down */}
        <rect x="150" y="56" width="50" height="12" fill="#8a8f92" stroke="#5d6568" strokeWidth="1.5" />
        <path d="M175 68 v12" stroke="#8a8f92" strokeWidth="4" />
        <path d="M172 80 q4 20 -3 34 q6 10 0 26 q6 8 -2 22" stroke="#2e6b8f" strokeWidth="2.2" fill="none" opacity=".8" />
        <ellipse cx="167" cy="200" rx="20" ry="14" fill="#3a4a52" opacity=".45" />

        {/* zone 3: condensation — window with droplets and mould */}
        <rect x="300" y="140" width="66" height="80" fill="#eef2f4" stroke="#c7d2d8" strokeWidth="2" />
        <path d="M333 140 v80" stroke="#c7d2d8" strokeWidth="2" />
        <path d="M308 158 q5 8 0 12 q-5 -4 0 -12 z M320 175 q5 8 0 12 q-5 -4 0 -12 z M350 165 q5 8 0 12 q-5 -4 0 -12 z M358 190 q5 8 0 12 q-5 -4 0 -12 z" fill="#8fd4f0" opacity=".9" />
        <circle cx="306" cy="212" r="3" fill="#3a4a2e" opacity=".7" /><circle cx="312" cy="216" r="2.2" fill="#3a4a2e" opacity=".6" /><circle cx="303" cy="217" r="1.8" fill="#3a4a2e" opacity=".55" />

        {/* DPC line */}
        <path d="M0 233 h400" stroke="#e08a2b" strokeWidth="2" strokeDasharray="1 5" opacity=".9" />
        <rect x="4" y="219" width="168" height="14" fill="#1f2a30" opacity=".85" />
        <text x="10" y="229" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#e08a2b">DPC ≈150mm above ground</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Three causes, three different fixes</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Diagnosis: BRE Digest 245 — a meter reading alone is not one</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">BS 6576 (code of practice) · Approved Document C · Approved Document F</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "barn-conversions-cranleigh-planning-route": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="bcsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3b563" /><stop offset=".55" stopColor="#f4cf8e" /><stop offset="1" stopColor="#cfe3ee" />
          </linearGradient>
          <linearGradient id="bcfield" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9a542" /><stop offset="1" stopColor="#8a7418" />
          </linearGradient>
          <linearGradient id="bcwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a3626" /><stop offset="1" stopColor="#2c2018" />
          </linearGradient>
          <linearGradient id="bcroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a4f36" /><stop offset="1" stopColor="#6e3524" />
          </linearGradient>
          <linearGradient id="bcamber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill="url(#bcsky)" />
        <circle cx="332" cy="66" r="26" fill="#fff2cf" opacity=".8" />
        {/* distant hills */}
        <path d="M0 200 Q100 176 210 196 T400 188 V300 H0 Z" fill="#c7d9c0" opacity=".7" />
        {/* village skyline behind, standing for the conservation area / listed-building route */}
        <g opacity=".85">
          <rect x="286" y="176" width="16" height="30" fill="#8a97a0" />
          <rect x="306" y="184" width="14" height="22" fill="#8a97a0" />
          <path d="M262 206 L262 168 L270 158 L278 168 L278 206 Z" fill="#7c8890" />
          <rect x="268" y="150" width="4" height="12" fill="#7c8890" />
        </g>
        <rect y="252" width="400" height="48" fill="url(#bcfield)" />
        <rect y="290" width="400" height="10" fill="#7a6414" />

        {/* hedgerow separating farmland from the lane */}
        <path d="M0 254 q20 -14 40 0 q20 -14 40 0 q20 -14 40 0 q20 -14 40 0" fill="none" stroke="#5c7a3a" strokeWidth="10" strokeLinecap="round" opacity=".55" />

        {/* the barn */}
        <g transform="translate(28,150)">
          <path d="M0 66 L74 8 L148 66 Z" fill="url(#bcroof)" stroke="#4a2417" strokeWidth="2" />
          <path d="M0 66 h148 M8 58 h132" stroke="#4a2417" strokeWidth="1" opacity=".4" />
          <rect x="10" y="66" width="128" height="94" fill="url(#bcwall)" stroke="#1f150e" strokeWidth="2" />
          <path d="M10 82 h128 M10 98 h128 M10 114 h128 M10 130 h128 M10 146 h128" stroke="#1f150e" strokeWidth="1" opacity=".5" />
          {/* big barn doors, closed */}
          <rect x="50" y="100" width="48" height="60" fill="#5c4530" stroke="#2c2018" strokeWidth="2" />
          <path d="M74 100 v60 M50 130 h48" stroke="#2c2018" strokeWidth="1.5" />
          {/* open hay-loft hatch revealing a truss and a roosting bat */}
          <rect x="60" y="72" width="28" height="22" fill="#1f150e" />
          <path d="M60 72 h28 M60 94 L52 100 M88 94 L96 100" stroke="#4a3626" strokeWidth="2" fill="none" />
          <path d="M64 90 L74 78 L84 90" stroke="#8a97a0" strokeWidth="1.6" fill="none" />
          <path d="M70 84 q4 -5 4 0 q0 -5 4 0" fill="none" stroke="#c9d3d8" strokeWidth="1.1" opacity=".85" />
        </g>

        {/* dashed boundary between working farmland and the village behind */}
        <path d="M232 150 V260" stroke="#e08a2b" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />

        {/* signpost forking toward the barn (Class Q) and the village (full planning) */}
        <g transform="translate(214,206)">
          <rect x="-3" y="0" width="6" height="54" fill="#6e5638" />
          <g transform="rotate(-6)">
            <rect x="-58" y="-30" width="60" height="18" rx="2" fill="url(#bcamber)" stroke="#a85f1c" strokeWidth="1.5" />
            <text x="-28" y="-17" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.5" fontWeight="700" fill="#1f2a30">CLASS Q</text>
          </g>
          <path d="M6 -22 l9 4 l-3 9 l-9 -4 Z" fill="#4c9a5b" />
          <path d="M9 -19 l2.4 2.6 l4.6 -5" stroke="#eaf5ea" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <g transform="rotate(7)">
            <rect x="4" y="-12" width="70" height="18" rx="2" fill="#dfe6ea" stroke="#8b98a0" strokeWidth="1.5" />
            <text x="39" y="1" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#3a424a">FULL PLANNING</text>
          </g>
          <path d="M76 -18 l8 8 M84 -18 l-8 8" stroke="#b23a2e" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* hay bales */}
        <g fill="#c9a542" stroke="#8a7418" strokeWidth="1.5">
          <circle cx="336" cy="272" r="14" />
          <circle cx="360" cy="274" r="12" />
        </g>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#e8e4dc">Four walls and a roof aren&apos;t enough</text>
        <text x="24" y="348" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Bigger limits since 2024 — but not every barn qualifies</text>
        <text x="24" y="372" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: GPDO 2015 Class Q, as amended by SI 2024/579</text>
        <text x="376" y="390" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "retention-snagging-practical-completion": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="rpsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="rpbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="rproof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="rpgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="rpbox" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#c4741f" />
          </linearGradient>
          <linearGradient id="rppaper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf6ec" /><stop offset="1" stopColor="#f0e6d2" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#rpsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Finished, or finished enough?</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Practical completion — what it releases, and when</text>

        {/* house nearing completion, one scaffold pole already down */}
        <path d="M40 190 L104 132 L168 190 Z" fill="url(#rproof)" />
        <rect x="52" y="190" width="104" height="78" fill="url(#rpbrick)" />
        <path d="M52 204 h104 M52 218 h104 M52 232 h104 M52 246 h104 M52 260 h104" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="64" y="200" width="26" height="24" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="118" y="200" width="26" height="24" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="92" y="240" width="22" height="28" fill="#40525a" />
        <line x1="30" y1="268" x2="46" y2="196" stroke="#9aa3a8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="46" cy="196" r="3.5" fill="#7c868b" />
        <rect x="24" y="268" width="352" height="32" fill="url(#rpgrass)" />

        {/* dashed line: a share of what's owed goes into the strongbox, not the builder's pocket, until it's proven */}
        <path d="M172 220 q26 -8 46 -14" stroke="#e08a2b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="1 7" />

        {/* retention held back, padlocked */}
        <g transform="translate(224,148)">
          <text x="44" y="-6" textAnchor="middle" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#1f2a30">5%</text>
          <rect x="0" y="0" width="88" height="60" rx="5" fill="url(#rpbox)" stroke="#a85f1c" strokeWidth="2" />
          <rect x="6" y="6" width="76" height="10" fill="#7a3f12" opacity=".35" />
          <circle cx="44" cy="32" r="14" fill="#3a424a" />
          <path d="M38 26 v-6 a6 6 0 0 1 12 0 v6" stroke="#1f2a30" strokeWidth="3" fill="none" />
          <rect x="38" y="26" width="12" height="14" rx="2" fill="#1f2a30" />
        </g>

        {/* snagging list, waiting to be ticked off before the strongbox opens */}
        <g transform="translate(230,224)">
          <rect x="0" y="0" width="76" height="58" rx="4" fill="#e7edf1" stroke="#c3ccd1" strokeWidth="2" />
          <rect x="24" y="-7" width="28" height="14" rx="3" fill="#8b98a0" />
          <path d="M10 16 h56 M10 28 h56 M10 40 h38" stroke="#5d7078" strokeWidth="2" opacity=".6" />
          <path d="M8 16 l5 5 l9 -10" stroke="#4c9a5b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(1,26)" />
        </g>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Half back at completion, half later</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Released once the snagging list is signed off, not before</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: JCT Building Contract for a Homeowner/Occupier</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "garden-rooms-cranleigh-permitted-development": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="gdsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fa8dd" /><stop offset="1" stopColor="#bfe0f0" />
          </linearGradient>
          <linearGradient id="gdgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fc25c" /><stop offset="1" stopColor="#5a9e3f" />
          </linearGradient>
          <linearGradient id="gdbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b06a4c" /><stop offset="1" stopColor="#8a4a34" />
          </linearGradient>
          <linearGradient id="gdroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5c6670" /><stop offset="1" stopColor="#3a424a" />
          </linearGradient>
          <linearGradient id="gdcabin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8b48a" /><stop offset="1" stopColor="#b48a5c" />
          </linearGradient>
          <linearGradient id="gdcabroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a545c" /><stop offset="1" stopColor="#2f363c" />
          </linearGradient>
          <linearGradient id="gdamber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="320" fill="url(#gdsky)" />
        <circle cx="352" cy="40" r="20" fill="#ffe9a8" opacity=".85" />
        <ellipse cx="70" cy="50" rx="38" ry="13" fill="#ffffff" opacity=".55" />
        <ellipse cx="96" cy="42" rx="26" ry="11" fill="#ffffff" opacity=".45" />
        <rect y="150" width="400" height="170" fill="url(#gdgrass)" />

        {/* rear elevation of the house, left */}
        <rect x="18" y="170" width="118" height="150" fill="url(#gdbrick)" stroke="#5a2c1e" strokeWidth="2" />
        <path d="M10 172 L77 118 L144 172 Z" fill="url(#gdroof)" stroke="#232a30" strokeWidth="2" />
        <rect x="40" y="220" width="26" height="30" fill="#dcecf5" stroke="#efe6d4" strokeWidth="2" />
        <path d="M53 220 v30 M40 235 h26" stroke="#b9a97e" strokeWidth="1.2" />
        <rect x="88" y="250" width="24" height="70" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.5" />
        <path d="M88 250 q12 -12 24 0" fill="none" stroke="#dcecf5" strokeWidth="2" />

        {/* rear boundary fence, right */}
        <g stroke="#8a6a45" strokeWidth="4" strokeLinecap="round">
          <path d="M350 150 L350 320" />
          <path d="M350 165 L392 165 M350 195 L392 195 M350 225 L392 225 M350 255 L392 255 M350 285 L392 285" />
        </g>
        <text x="371" y="146" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#3a424a" textAnchor="middle">BOUNDARY</text>

        {/* 2m-from-boundary line */}
        <path d="M310 150 L310 320" stroke="#b23a2e" strokeWidth="2" strokeDasharray="4 5" opacity=".8" />
        <text x="310" y="140" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#b23a2e" textAnchor="middle">2m FROM BOUNDARY</text>

        {/* small shed inside the 2m zone, capped at 2.5m whatever the roof */}
        <rect x="316" y="276" width="30" height="44" fill="url(#gdcabin)" stroke="#7a5b3a" strokeWidth="1.5" />
        <path d="M313 276 L331 268 L349 276 Z" fill="url(#gdcabroof)" stroke="#232a30" strokeWidth="1.5" />
        <path d="M300 320 L300 270" stroke="url(#gdamber)" strokeWidth="2.5" />
        <path d="M294 270 h12 M294 320 h12" stroke="url(#gdamber)" strokeWidth="2.5" />
        <text x="288" y="298" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#c4741f" textAnchor="end">2.5m</text>

        {/* garden room beyond the 2m line, dual-pitch roof up to 4m */}
        <rect x="170" y="270" width="110" height="50" fill="url(#gdcabin)" stroke="#7a5b3a" strokeWidth="2" />
        <path d="M162 270 L225 236 L288 270 Z" fill="url(#gdcabroof)" stroke="#232a30" strokeWidth="2" />
        <rect x="190" y="284" width="30" height="36" fill="#dcecf5" stroke="#efe6d4" strokeWidth="2" />
        <path d="M205 284 v36" stroke="#b9a97e" strokeWidth="1.2" />
        <rect x="236" y="292" width="24" height="28" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.5" />
        <path d="M236 292 q12 -10 24 0" fill="none" stroke="#dcecf5" strokeWidth="1.5" />
        <path d="M155 320 L155 240" stroke="url(#gdamber)" strokeWidth="2.5" />
        <path d="M149 240 h12 M149 320 h12" stroke="url(#gdamber)" strokeWidth="2.5" />
        <text x="143" y="284" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#c4741f" textAnchor="end">4m max</text>

        {/* raised deck, crossed out: over 0.3m removes permitted development entirely */}
        <rect x="178" y="314" width="94" height="10" fill="#c9b998" stroke="#8a6a45" strokeWidth="1.5" />
        <path d="M178 314 L272 324 M272 314 L178 324" stroke="#b23a2e" strokeWidth="3" strokeLinecap="round" />

        {/* inset: the conservation-area rule that removes side-garden PD */}
        <rect x="14" y="14" width="132" height="92" rx="6" fill="#f7f3ea" stroke="#c9b998" strokeWidth="2" opacity=".96" />
        <text x="80" y="29" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.5" fontWeight="700" fill="#1f2a30" textAnchor="middle">IN A CONSERVATION AREA</text>
        <rect x="28" y="38" width="42" height="44" fill="url(#gdbrick)" stroke="#5a2c1e" strokeWidth="1" />
        <rect x="70" y="38" width="20" height="44" fill="none" stroke="#b23a2e" strokeWidth="1" />
        <path d="M72 42 L88 42 M72 50 L88 50 M72 58 L88 58 M72 66 L88 66 M72 74 L88 74 M72 82 L88 82" stroke="#b23a2e" strokeWidth="1" opacity=".7" />
        <path d="M90 38 L90 82" stroke="#3a424a" strokeWidth="2" />
        <text x="80" y="99" fontFamily="Helvetica,Arial,sans-serif" fontSize="7.5" fontWeight="700" fill="#b23a2e" textAnchor="middle">NO PD DOWN THE SIDE</text>

        <rect y="320" width="400" height="80" fill="#1f2a30" />
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="14.5" fontWeight="700" fill="#e8e4dc">Behind the house, not down the side</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.5" fill="#8fa0a8">Height by boundary distance, 50% plot coverage, no side-garden PD in the conservation area</text>
        <text x="24" y="383" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: GPDO 2015, Part 1 Class E; Cranleigh Conservation Area designation</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-victorian-cottage-rewire-replumb": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="vcsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="vcbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8543c" /><stop offset="1" stopColor="#7a3a28" />
          </linearGradient>
          <linearGradient id="vcroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6b7680" /><stop offset="1" stopColor="#414a52" />
          </linearGradient>
          <linearGradient id="vcamber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="vcvoid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9e2d2" /><stop offset="1" stopColor="#d3c7ab" />
          </linearGradient>
          <linearGradient id="vcjoist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a45" /><stop offset="1" stopColor="#5f4630" />
          </linearGradient>
          <linearGradient id="vclead" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a3a9ad" /><stop offset="1" stopColor="#6f767a" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#vcsky)" />
        <rect y="250" width="400" height="70" fill="#7fae5c" />
        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">Route it through the void, not the wall</text>
        <text x="24" y="53" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Victorian cottage rewiring and replumbing</text>

        {/* cottage elevation, left: solid brick, slate roof, sash windows */}
        <path d="M28 150 L28 250 L158 250 L158 150 L93 96 Z" fill="url(#vcbrick)" stroke="#5a2c1e" strokeWidth="2" />
        <path d="M18 154 L93 90 L168 154 Z" fill="url(#vcroof)" stroke="#333b42" strokeWidth="2" />
        <rect x="116" y="74" width="14" height="32" fill="#4a545c" stroke="#333b42" strokeWidth="1.5" />
        <rect x="40" y="172" width="30" height="36" fill="#dcecf5" stroke="#efe6d4" strokeWidth="2" />
        <path d="M55 172 v36 M40 190 h30" stroke="#b9a97e" strokeWidth="1.5" />
        <rect x="116" y="172" width="30" height="36" fill="#dcecf5" stroke="#efe6d4" strokeWidth="2" />
        <path d="M131 172 v36 M116 190 h30" stroke="#b9a97e" strokeWidth="1.5" />
        <rect x="80" y="206" width="26" height="44" fill="#2f3a40" stroke="#1f2a30" strokeWidth="1.5" />
        <path d="M80 206 q13 -15 26 0" fill="none" stroke="#dcecf5" strokeWidth="2" />
        <text x="93" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#2f3a40" textAnchor="middle">VICTORIAN COTTAGE</text>

        {/* wall + floor void cutaway, right */}
        <rect x="190" y="100" width="186" height="170" fill="url(#vcvoid)" stroke="#b9a97e" strokeWidth="2" />
        <text x="283" y="120" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#c4741f" textAnchor="middle">FLOOR VOID ROUTE</text>

        {/* solid brick wall in section, with a thin lath-and-plaster face */}
        <rect x="198" y="108" width="30" height="154" fill="url(#vcbrick)" stroke="#5a2c1e" strokeWidth="1.5" />
        <rect x="228" y="108" width="6" height="154" fill="#efe6d4" stroke="#c9b998" strokeWidth="1" />

        {/* socket on the inner face */}
        <rect x="228" y="172" width="12" height="16" fill="#f7f3ea" stroke="#8a8f92" strokeWidth="1.5" />
        <rect x="231" y="176" width="2" height="4" fill="#5d6568" /><rect x="236" y="176" width="2" height="4" fill="#5d6568" />

        {/* joists in the floor void */}
        <rect x="248" y="216" width="14" height="46" fill="url(#vcjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="278" y="216" width="14" height="46" fill="url(#vcjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="308" y="216" width="14" height="46" fill="url(#vcjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="338" y="216" width="14" height="46" fill="url(#vcjoist)" stroke="#4a3826" strokeWidth="1.5" />

        {/* old lead pipe stub, replaced by new pipe alongside it */}
        <rect x="252" y="238" width="22" height="8" rx="3" fill="url(#vclead)" stroke="#5d6568" strokeWidth="1" />
        <rect x="282" y="238" width="22" height="8" rx="3" fill="url(#vcamber)" stroke="#c4741f" strokeWidth="1" />
        <text x="263" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#5d6568" textAnchor="middle">LEAD</text>
        <text x="293" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fontWeight="700" fill="#c4741f" textAnchor="middle">NEW</text>

        {/* amber cable: through the void, then a short rise to the socket — not a chase up the wall */}
        <path d="M362 234 L262 234 L234 234 L234 180" fill="none" stroke="url(#vcamber)" strokeWidth="4" strokeLinecap="round" />
        <path d="M234 186 l-5 -9 h10 z" fill="#e08a2b" />

        {/* the chase avoided: a crossed-out red line straight up the brick */}
        <path d="M213 258 L213 116" stroke="#b23a2e" strokeWidth="2.5" strokeDasharray="2 5" strokeLinecap="round" opacity=".85" />
        <path d="M205 190 L221 174 M205 174 L221 190" stroke="#b23a2e" strokeWidth="2.5" strokeLinecap="round" />

        <rect y="320" width="400" height="80" fill="#1f2a30" />
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Survey first, chase last</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">EICR: typically £120–£300 — rewire notifiable under Part P, tested to BS 7671</text>
        <text x="24" y="383" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Source: Historic England — Installing New Services; Water Supply (Water Fittings) Regs 1999</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "structural-calculations-building-control": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="scsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="scbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="scbeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="scpaper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf6ec" /><stop offset="1" stopColor="#f0e6d2" />
          </linearGradient>
          <linearGradient id="scseal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#scsky)" />
        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">The drawing behind the beam</text>
        <text x="24" y="53" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Structural calculations and building control</text>

        {/* calculation sheet, left: graph paper, a beam-and-load diagram, engineer's stamp */}
        <g transform="translate(26,86)">
          <rect x="0" y="0" width="150" height="170" rx="4" fill="url(#scpaper)" stroke="#d8c9a8" strokeWidth="2" />
          <path d="M22 0 v170 M52 0 v170 M82 0 v170 M112 0 v170 M142 0 v170 M0 28 h150 M0 56 h150 M0 84 h150 M0 112 h150 M0 140 h150" stroke="#e5d9bd" strokeWidth="1" />

          {/* beam diagram: supports, beam line, UDL load arrows */}
          <path d="M20 92 h108" stroke="#1f2a30" strokeWidth="3" />
          <path d="M20 92 l-8 14 h16 z" fill="#8a8f92" stroke="#5d6568" strokeWidth="1" />
          <path d="M128 92 l-8 14 h16 z" fill="#8a8f92" stroke="#5d6568" strokeWidth="1" />
          <path d="M40 62 v26 M60 62 v26 M80 62 v26 M100 62 v26 M120 62 v26" stroke="#c4741f" strokeWidth="2" />
          <path d="M40 88 l-4 -8 l8 0 z M60 88 l-4 -8 l8 0 z M80 88 l-4 -8 l8 0 z M100 88 l-4 -8 l8 0 z M120 88 l-4 -8 l8 0 z" fill="#c4741f" />
          <text x="74" y="54" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#c4741f" textAnchor="middle" fontWeight="700">LOAD</text>

          {/* handwritten calculation lines */}
          <path d="M14 122 h122 M14 136 h90 M14 150 h108 M14 160 h70" stroke="#b7a67e" strokeWidth="2" opacity=".6" strokeLinecap="round" />

          {/* engineer's stamp */}
          <circle cx="126" cy="24" r="17" fill="url(#scseal)" stroke="#c4741f" strokeWidth="2" />
          <path d="M118 24 l5 5 l10 -12" stroke="#1f2a30" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x="101" y="272" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#5d7078" textAnchor="middle">CALCULATION</text>

        {/* dashed arrow: the drawing becomes the beam */}
        <path d="M180 190 q22 0 26 0" stroke="#e08a2b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="1 7" />
        <path d="M200 184 l10 6 l-10 6 z" fill="#e08a2b" />

        {/* wall cutaway, right: steel beam on padstones under a load */}
        <g transform="translate(214,86)">
          <rect x="0" y="0" width="160" height="170" fill="url(#scbrick)" stroke="#7a4a34" strokeWidth="2" />
          <path d="M0 20 h160 M0 40 h160 M0 60 h160 M0 80 h160 M0 100 h160 M0 120 h160 M0 140 h160" stroke="#8a5138" strokeWidth="1" opacity=".4" />
          <rect x="12" y="66" width="136" height="60" fill="#eef2f4" stroke="#c7d2d8" strokeWidth="2" />

          {/* padstones */}
          <rect x="18" y="86" width="20" height="40" fill="#8a8f92" stroke="#5d6568" strokeWidth="1.5" />
          <rect x="122" y="86" width="20" height="40" fill="#8a8f92" stroke="#5d6568" strokeWidth="1.5" />
          {/* steel beam */}
          <rect x="18" y="72" width="124" height="16" fill="url(#scbeam)" stroke="#c4741f" strokeWidth="1.5" />
          {/* restraint straps tying beam into the wall */}
          <path d="M24 72 l-8 -10 M136 72 l8 -10" stroke="#c4741f" strokeWidth="3" strokeLinecap="round" />

          {/* load pressing down from the floor above */}
          <path d="M40 20 v40 M80 20 v40 M120 20 v40" stroke="#1f2a30" strokeWidth="2.5" opacity=".55" />
          <path d="M40 60 l-5 -9 h10 z M80 60 l-5 -9 h10 z M120 60 l-5 -9 h10 z" fill="#1f2a30" opacity=".55" />
        </g>
        <text x="294" y="272" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#c4741f" textAnchor="middle">BEAM &amp; PADSTONES</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Building control checks the beam against the drawing</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Structural engineer: £1,500–£3,000 — Building Regulations Part A</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Approved Document A — Registered Building Control Approvers, from 6 April 2024</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "wet-rooms-cranleigh-cottage": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="wrsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="wrwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#efe6d4" /><stop offset="1" stopColor="#d8cba8" />
          </linearGradient>
          <linearGradient id="wrroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c96a4a" /><stop offset="1" stopColor="#9c4c33" />
          </linearGradient>
          <linearGradient id="wrjoist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a6a45" /><stop offset="1" stopColor="#5f4630" />
          </linearGradient>
          <linearGradient id="wramber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="wrfloorcav" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9e2d2" /><stop offset="1" stopColor="#d3c7ab" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#wrsky)" />
        <rect y="250" width="400" height="70" fill="#7fae5c" />
        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">The floor decides before the tiles do</text>
        <text x="24" y="53" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Wet rooms in a Cranleigh cottage</text>

        {/* cottage elevation, left */}
        <path d="M24 150 L24 250 L154 250 L154 150 L89 100 Z" fill="url(#wrwall)" stroke="#b9a97e" strokeWidth="2" />
        <path d="M14 154 L89 96 L164 154 Z" fill="url(#wrroof)" stroke="#7a3a26" strokeWidth="2" />
        <rect x="78" y="86" width="16" height="26" fill="#7a3a26" />
        <rect x="46" y="168" width="34" height="34" fill="#dcecf5" stroke="#7a6a4a" strokeWidth="2" />
        <path d="M63 168 v34 M46 185 h34" stroke="#7a6a4a" strokeWidth="1.5" />
        <rect x="112" y="200" width="30" height="50" fill="#6b5138" stroke="#4a3826" strokeWidth="2" />
        <circle cx="136" cy="226" r="2" fill="#d8cba8" />
        <text x="89" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#2f3a40" textAnchor="middle">CRANLEIGH COTTAGE</text>

        {/* floor cavity, cutaway, right */}
        <rect x="190" y="110" width="186" height="160" fill="url(#wrfloorcav)" stroke="#b9a97e" strokeWidth="2" />
        <text x="283" y="124" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#c4741f" textAnchor="middle">WET ROOM FLOOR</text>
        <text x="283" y="142" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#c4741f" textAnchor="middle">FALL TO DRAIN</text>

        {/* tiles on top surface */}
        <rect x="198" y="150" width="168" height="14" fill="#eef2f4" stroke="#c7d2d8" strokeWidth="1" />
        <path d="M220 150 v14 M242 150 v14 M264 150 v14 M286 150 v14 M308 150 v14 M330 150 v14 M352 150 v14" stroke="#c7d2d8" strokeWidth="1" />

        {/* sloped screed and amber tanking membrane forming the fall */}
        <path d="M198 178 L366 196 L366 206 L198 188 Z" fill="#c9b998" stroke="#a9967a" strokeWidth="1.5" />
        <path d="M198 172 L366 190" stroke="url(#wramber)" strokeWidth="5" strokeLinecap="round" />
        <path d="M210 176 q40 6 80 10 q38 4 66 6" stroke="#6fa8cf" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
        <circle cx="366" cy="196" r="9" fill="#7d8790" stroke="#5d6568" strokeWidth="2" />
        <circle cx="366" cy="196" r="3.5" fill="#5d6568" />

        {/* joists in cross-section, checked before anything is built up */}
        <rect x="204" y="212" width="16" height="48" fill="url(#wrjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="240" y="212" width="16" height="48" fill="url(#wrjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="276" y="212" width="16" height="48" fill="url(#wrjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="312" y="212" width="16" height="48" fill="url(#wrjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <rect x="348" y="212" width="16" height="48" fill="url(#wrjoist)" stroke="#4a3826" strokeWidth="1.5" />
        <text x="283" y="278" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#2f3a40" textAnchor="middle">JOISTS CHECKED FIRST</text>

        <rect y="320" width="400" height="80" fill="#1f2a30" />
        <text x="24" y="345" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Survey the joists before you choose a tile</text>
        <text x="24" y="365" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Structural engineer: £1,500–£3,000 — listed building consent: 8-week statutory target</text>
        <text x="24" y="383" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Floor loading: Planning Portal — waterproofing: BS 5385 — ventilation: Approved Document F</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "kitchen-extensions-cranleigh-layout-budget": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="kesky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="kewall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#efe6d4" /><stop offset="1" stopColor="#d8cba8" />
          </linearGradient>
          <linearGradient id="keamber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="keglass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dcecf5" /><stop offset="1" stopColor="#aed4e8" />
          </linearGradient>
          <linearGradient id="kesoil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6a5238" /><stop offset="1" stopColor="#42311f" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#kesky)" />
        <text x="24" y="34" fontFamily="Helvetica,Arial,sans-serif" fontSize="16" fontWeight="700" fill="#1f2a30">The steel decides the room, not the units</text>
        <text x="24" y="53" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Kitchen extensions: layout before budget</text>

        {/* old kitchen, left */}
        <rect x="20" y="76" width="132" height="180" fill="url(#kewall)" stroke="#b9a97e" strokeWidth="2" />
        <rect x="42" y="108" width="40" height="46" fill="url(#keglass)" stroke="#b9a97e" strokeWidth="2" />
        <rect x="42" y="108" width="40" height="46" fill="none" stroke="#b9a97e" strokeWidth="1.5" />
        <path d="M62 108 v46 M42 131 h40" stroke="#b9a97e" strokeWidth="1.5" />
        <rect x="42" y="196" width="86" height="10" fill="#c9b998" />
        <rect x="46" y="176" width="30" height="20" fill="#dcd2b8" stroke="#b9a97e" />
        <text x="86" y="238" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#5d7078" textAnchor="middle">EXISTING</text>

        {/* opening: padstones + steel beam */}
        <rect x="152" y="204" width="18" height="52" fill="#8a8f92" stroke="#6b7275" strokeWidth="1.5" />
        <rect x="230" y="204" width="18" height="52" fill="#8a8f92" stroke="#6b7275" strokeWidth="1.5" />
        <rect x="152" y="186" width="96" height="18" fill="url(#keamber)" stroke="#c4741f" strokeWidth="1.5" />
        <path d="M170 262 v10 M230 262 v10 M170 272 h60 M167 266 h6 M227 266 h6" stroke="#c4741f" strokeWidth="2" fill="none" />
        <text x="200" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#c4741f" textAnchor="middle">STEEL SPAN</text>
        <path d="M164 220 v-10 M236 220 v-10" stroke="#dfe6ea" strokeWidth="10" opacity=".5" />

        {/* new extension, right, with lantern roof */}
        <rect x="248" y="76" width="132" height="180" fill="url(#kewall)" stroke="#b9a97e" strokeWidth="2" />
        <path d="M248 76 L280 40 L348 40 L380 76 Z" fill="url(#keglass)" stroke="#c4741f" strokeWidth="2" />
        <path d="M280 40 L280 76 M314 40 L314 76 M348 40 L348 76" stroke="#c4741f" strokeWidth="2" />
        <rect x="266" y="130" width="96" height="90" fill="url(#keglass)" stroke="#b9a97e" strokeWidth="2" />
        <path d="M314 130 v90 M266 175 h96" stroke="#b9a97e" strokeWidth="1.5" />
        <path d="M290 60 q6 14 -2 26" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        <text x="314" y="248" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#c4741f" textAnchor="middle">NEW KITCHEN</text>

        {/* underground: drainage run to manhole */}
        <rect y="300" width="400" height="30" fill="url(#kesoil)" />
        <path d="M300 300 v10 q0 8 20 8 h50 q10 0 10 10 v6" stroke="#8fa0a8" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="2 5" />
        <circle cx="380" cy="330" r="10" fill="#7d8790" stroke="#5d6568" strokeWidth="2" />
        <circle cx="380" cy="330" r="4" fill="#5d6568" />

        <rect y="330" width="400" height="70" fill="#1f2a30" />
        <text x="24" y="354" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Agree the opening before the worktop</text>
        <text x="24" y="374" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Structural calculation: £1,500–£3,000, whatever the size of the kitchen</text>
        <text x="24" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#8fa0a8">Guide costs: /pricing — planning limits: Planning Portal, Class A GPDO</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "trickle-vents-approved-document-f": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="tvsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="tvwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0e9d8" /><stop offset="1" stopColor="#ddd0b4" />
          </linearGradient>
          <linearGradient id="tvframe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e7dcc4" /><stop offset="1" stopColor="#cdbf9c" />
          </linearGradient>
          <linearGradient id="tvamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#tvwall)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Sealed shut, still needs to breathe</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Trickle vents under Approved Document F</text>

        {/* left window: sealed, no vent, condensation */}
        <rect x="28" y="80" width="152" height="190" rx="4" fill="url(#tvframe)" stroke="#a9967a" strokeWidth="2" />
        <rect x="40" y="92" width="128" height="166" fill="url(#tvsky)" />
        <rect x="40" y="172" width="128" height="2" fill="#a9967a" />
        <rect x="103" y="92" width="2" height="166" fill="#a9967a" />
        <path d="M62 106 q4 10 0 18 q-4 8 0 16 q4 8 0 16" stroke="#6fa8cf" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".85" />
        <path d="M84 100 q4 12 0 22 q-4 10 0 20 q4 10 0 18" stroke="#6fa8cf" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".7" />
        <path d="M132 106 q4 10 0 18 q-4 8 0 16 q4 8 0 16" stroke="#6fa8cf" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".8" />
        <path d="M150 100 q4 12 0 22 q-4 10 0 20 q4 10 0 18" stroke="#6fa8cf" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".65" />
        <circle cx="70" cy="150" r="2.5" fill="#6fa8cf" opacity=".7" />
        <circle cx="140" cy="160" r="2.5" fill="#6fa8cf" opacity=".7" />
        <rect x="28" y="272" width="152" height="20" rx="10" fill="#7d8790" />
        <text x="104" y="286" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#ffffff" textAnchor="middle">NO VENT</text>

        {/* right window: trickle vent fitted, dry glass, fresh air arrow */}
        <rect x="220" y="80" width="152" height="190" rx="4" fill="url(#tvframe)" stroke="#a9967a" strokeWidth="2" />
        <rect x="220" y="80" width="152" height="16" fill="url(#tvamber)" stroke="#c4741f" strokeWidth="1.5" />
        <rect x="234" y="85" width="18" height="6" rx="3" fill="#1f2a30" opacity=".5" />
        <rect x="260" y="85" width="18" height="6" rx="3" fill="#1f2a30" opacity=".5" />
        <rect x="286" y="85" width="18" height="6" rx="3" fill="#1f2a30" opacity=".5" />
        <rect x="312" y="85" width="18" height="6" rx="3" fill="#1f2a30" opacity=".5" />
        <rect x="338" y="85" width="18" height="6" rx="3" fill="#1f2a30" opacity=".5" />
        <rect x="232" y="106" width="128" height="152" fill="url(#tvsky)" />
        <rect x="232" y="176" width="128" height="2" fill="#a9967a" />
        <rect x="295" y="106" width="2" height="152" fill="#a9967a" />
        <path d="M296 64 q10 8 0 18 q-10 8 0 16" stroke="#e08a2b" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9" />
        <path d="M270 118 q22 -4 40 0 q22 4 44 0" stroke="#6a9a4c" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".85" />
        <path d="M262 138 q22 -4 40 0 q22 4 44 0" stroke="#6a9a4c" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".6" />
        <rect x="220" y="272" width="152" height="20" rx="10" fill="url(#tvamber)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="296" y="286" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">TRICKLE VENT</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Most new windows must vent themselves</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Even where the old frame never had one fitted</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Approved Document F, Volume 1 (2021 ed.), in force from 15 June 2022</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-settlement-boundary": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="sbsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="sbroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="sbwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e7dcc4" /><stop offset="1" stopColor="#cdbf9c" />
          </linearGradient>
          <linearGradient id="sbgrassL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="sbgrassR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5f8f56" /><stop offset="1" stopColor="#436b3c" />
          </linearGradient>
          <linearGradient id="sbtree" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5f9a55" /><stop offset="1" stopColor="#3f6f3a" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#sbsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Which side are you on?</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh parish has two settlement boundaries</text>

        {/* left: Cranleigh built-up area, open gate = normally acceptable */}
        <rect x="20" y="250" width="172" height="30" fill="url(#sbgrassL)" />
        <path d="M40 210 L64 186 L88 210 Z" fill="url(#sbroof)" />
        <rect x="46" y="210" width="36" height="40" fill="url(#sbwall)" />
        <rect x="54" y="220" width="10" height="12" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="1.5" />
        <rect x="70" y="234" width="10" height="16" fill="#6a4034" />

        <path d="M100 220 L128 192 L156 220 Z" fill="url(#sbroof)" />
        <rect x="108" y="220" width="40" height="30" fill="url(#sbwall)" />
        <rect x="116" y="228" width="10" height="12" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="1.5" />
        <rect x="134" y="228" width="10" height="12" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="1.5" />

        <g transform="translate(30,150)">
          <rect x="0" y="0" width="4" height="34" fill="#8b98a0" />
          <path d="M4 4 l30 -10 v28 l-30 10" fill="none" stroke="#e08a2b" strokeWidth="3" strokeLinejoin="round" />
        </g>

        <rect x="30" y="192" width="86" height="18" rx="9" fill="url(#sbroof)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="73" y="205" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30" textAnchor="middle">CRANLEIGH — built-up</text>

        {/* right: Rowly, Green Belt, closed gate + padlock = restricted */}
        <rect x="208" y="250" width="172" height="30" fill="url(#sbgrassR)" />
        <ellipse cx="250" cy="230" rx="26" ry="30" fill="url(#sbtree)" />
        <rect x="247" y="256" width="6" height="14" fill="#5a4530" />
        <ellipse cx="300" cy="218" rx="22" ry="26" fill="url(#sbtree)" />
        <rect x="297" y="240" width="6" height="14" fill="#5a4530" />
        <ellipse cx="345" cy="234" rx="24" ry="28" fill="url(#sbtree)" />
        <rect x="342" y="258" width="6" height="14" fill="#5a4530" />
        <path d="M215 246 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0" stroke="#3f6f3a" strokeWidth="2" fill="none" opacity=".6" />

        <g transform="translate(340,150)">
          <rect x="0" y="0" width="4" height="34" fill="#8b98a0" />
          <rect x="4" y="6" width="30" height="4" fill="#8b98a0" />
          <rect x="4" y="20" width="30" height="4" fill="#8b98a0" />
          <rect x="30" y="0" width="4" height="34" fill="#8b98a0" />
          <rect x="10" y="10" width="14" height="12" rx="2" fill="#e08a2b" stroke="#c4741f" strokeWidth="1.5" />
          <path d="M14 10 v-4 a3 3 0 0 1 6 0 v4" fill="none" stroke="#c4741f" strokeWidth="2" />
        </g>

        <rect x="242" y="192" width="106" height="18" rx="9" fill="#4c6b3c" stroke="#3a5330" strokeWidth="1.5" />
        <text x="295" y="205" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#eef4ea" textAnchor="middle">ROWLY — Green Belt</text>

        {/* dashed boundary line down the centre */}
        <path d="M200 78 v190" stroke="#1f2a30" strokeWidth="2.5" strokeDasharray="7 6" opacity=".6" />
        <rect x="146" y="86" width="108" height="20" rx="10" fill="#1f2a30" />
        <text x="200" y="100" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#e08a2b" textAnchor="middle" letterSpacing="0.5">SETTLEMENT BOUNDARY</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">One parish, two very different rules</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Outside the line, land counts as rural whatever the name</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Waverley BC Settlement Boundaries Topic Paper, Nov 2020</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-conservation-area-consent": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="cvroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="cvbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="cvtimber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8bd92" /><stop offset="1" stopColor="#b3966a" />
          </linearGradient>
          <linearGradient id="cvgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="cvamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#cvsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Inside the line, ask first</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh Conservation Area — designated 1973</text>

        {/* dashed conservation area boundary loop */}
        <path d="M18 96 q0 -14 14 -14 h336 q14 0 14 14 v168 q0 14 -14 14 h-336 q-14 0 -14 -14 z" fill="none" stroke="#1f2a30" strokeWidth="2.5" strokeDasharray="7 6" opacity=".55" />

        {/* terrace, three buildings */}
        <path d="M40 176 L78 138 L116 176 Z" fill="url(#cvroof)" />
        <rect x="48" y="176" width="60" height="80" fill="url(#cvbrick)" />
        <rect x="58" y="188" width="16" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="82" y="188" width="16" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="66" y="228" width="20" height="28" fill="#40525a" />

        {/* small rear outbuilding, threatened by demolition */}
        <rect x="112" y="216" width="30" height="40" fill="#b9a988" stroke="#8f7550" strokeWidth="1.5" />
        <path d="M112 216 L127 200 L142 216 Z" fill="#9d8362" />
        <path d="M160 150 l-24 44" stroke="#7c8890" strokeWidth="2" />
        <circle cx="132" cy="204" r="13" fill="#5d6a72" stroke="#3f4a50" strokeWidth="1.5" />
        <circle cx="160" cy="150" r="4" fill="#3f4a50" />
        <rect x="96" y="196" width="72" height="18" rx="9" fill="url(#cvamber)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="132" y="209" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30" textAnchor="middle">115m³ = consent</text>

        {/* centre building, timber framed */}
        <path d="M172 168 L212 126 L252 168 Z" fill="url(#cvroof)" />
        <rect x="180" y="168" width="64" height="88" fill="#e7dcc4" />
        <path d="M180 168 h64 M212 168 v88" stroke="url(#cvtimber)" strokeWidth="6" />
        <rect x="192" y="182" width="16" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="216" y="182" width="16" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="200" y="226" width="24" height="30" fill="#40525a" />

        {/* right building, flank wall flagged for cladding */}
        <path d="M256 176 L296 132 L336 176 Z" fill="url(#cvroof)" />
        <rect x="264" y="176" width="76" height="80" fill="url(#cvbrick)" />
        <rect x="274" y="188" width="18" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="302" y="188" width="18" height="18" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="286" y="228" width="22" height="28" fill="#40525a" />
        <g transform="translate(342,196)">
          <rect x="0" y="0" width="8" height="30" rx="2" fill="#c9d2d6" />
          <rect x="-10" y="-6" width="28" height="12" rx="4" fill="url(#cvamber)" />
          <path d="M4 30 v14" stroke="#8b98a0" strokeWidth="2.5" />
        </g>
        <rect x="292" y="240" width="88" height="18" rx="9" fill="url(#cvamber)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="336" y="253" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30" textAnchor="middle">cladding needs consent</text>

        <rect x="18" y="256" width="364" height="22" fill="url(#cvgrass)" />

        {/* low front garden wall, height marked */}
        <rect x="18" y="278" width="364" height="22" fill="#b7a888" stroke="#8f7550" strokeWidth="1.5" />
        <path d="M40 262 v16" stroke="#1f2a30" strokeWidth="2" strokeDasharray="2 3" />
        <path d="M35 246 l5 -6 l5 6 z" fill="#1f2a30" opacity=".6" />
        <text x="40" y="242" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#1f2a30" textAnchor="middle">1m by the road</text>

        {/* boundary tag pinned on the loop */}
        <rect x="150" y="72" width="132" height="20" rx="10" fill="url(#cvamber)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="216" y="86" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">CONSERVATION AREA</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">More needs asking inside the line</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Demolition, boundary walls and some cladding all need consent here</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Planning Portal; Cranleigh Conservation Area Appraisal, Waverley BC</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "part-l-extension-insulation": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="plsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="plroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="plbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="plgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="plamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#plsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Two walls, one standard</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Approved Document L — new work vs old</text>

        {/* existing house, pitched roof */}
        <path d="M52 148 L110 88 L168 148 Z" fill="url(#plroof)" />
        <rect x="60" y="148" width="108" height="128" fill="url(#plbrick)" />
        <rect x="74" y="168" width="22" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />

        {/* torn cutaway in the existing wall: single brick skin, heat escaping */}
        <path d="M128 188 L166 184 L163 202 L166 218 L162 232 L166 248 L163 264 L166 276 L128 276 Z" fill="#a86648" />
        <path d="M133 200 h26 M133 216 h26 M133 232 h26 M133 248 h26 M133 264 h26" stroke="#7c4a34" strokeWidth="1" opacity=".6" />
        <path d="M124 202 q-11 -5 -20 3 q-9 8 -19 2" stroke="#6fa8cf" strokeWidth="2" fill="none" opacity=".85" strokeLinecap="round" />
        <path d="M124 226 q-11 -5 -20 3 q-9 8 -19 2" stroke="#6fa8cf" strokeWidth="2" fill="none" opacity=".85" strokeLinecap="round" />
        <path d="M124 250 q-11 -5 -20 3 q-9 8 -19 2" stroke="#6fa8cf" strokeWidth="2" fill="none" opacity=".85" strokeLinecap="round" />
        <text x="147" y="178" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">existing wall</text>

        {/* join between old and new */}
        <path d="M168 140 v136" stroke="#1f2a30" strokeWidth="2" strokeDasharray="5 4" opacity=".5" />

        {/* extension, lean-to roof */}
        <path d="M168 140 L340 196 L340 206 L168 150 Z" fill="url(#plroof)" />
        <rect x="176" y="200" width="156" height="76" fill="url(#plbrick)" />

        {/* torn cutaway in the extension wall: full layered build-up */}
        <rect x="200" y="216" width="14" height="54" fill="#9d6044" />
        <rect x="214" y="216" width="46" height="54" fill="url(#plamber)" />
        <path d="M216 220 l10 -10 M216 232 l14 -14 M216 244 l14 -14 M216 256 l14 -14 M216 266 l10 -10" stroke="#c4741f" strokeWidth="1.5" opacity=".55" />
        <rect x="260" y="216" width="20" height="54" fill="#aeb8bd" />
        <rect x="280" y="216" width="8" height="54" fill="#f4f0e6" />
        <path d="M292 228 q11 -5 19 4 q9 8 19 -3" stroke="#e08a2b" strokeWidth="2" fill="none" opacity=".85" strokeLinecap="round" />
        <path d="M292 250 q11 -5 19 4 q9 8 19 -3" stroke="#e08a2b" strokeWidth="2" fill="none" opacity=".85" strokeLinecap="round" />
        <text x="255" y="188" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">new wall</text>
        <rect x="210" y="192" width="90" height="18" rx="9" fill="url(#plamber)" stroke="#c4741f" strokeWidth="1.5" />
        <text x="255" y="205" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">0.18 W/m²K</text>

        <rect x="24" y="276" width="352" height="24" fill="url(#plgrass)" />

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">The new wall must out-perform the old</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Approved Document L sets its own standard for new work</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Approved Document L, Volume 1: Dwellings (2021 ed., 2023 amendments)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-neighbourhood-plan-householders": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="npsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cee2ef" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="nproof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b98a0" /><stop offset="1" stopColor="#6a7880" />
          </linearGradient>
          <linearGradient id="npamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="npgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="nppaper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf6ec" /><stop offset="1" stopColor="#f0e6d2" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#npsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">One line, new limits</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh Neighbourhood Plan — made 15 July 2024</text>

        {/* skyline: four houses under the prevailing roofline, one breaking it */}
        <rect x="24" y="270" width="352" height="30" fill="url(#npgrass)" />

        <path d="M24 152 L58 116 L92 152 Z" fill="url(#nproof)" />
        <rect x="32" y="152" width="52" height="118" fill="#dfe5e8" />
        <rect x="42" y="164" width="14" height="16" fill="#aebcc2" />
        <rect x="62" y="164" width="14" height="16" fill="#aebcc2" />

        <path d="M96 158 L128 124 L160 158 Z" fill="url(#nproof)" />
        <rect x="104" y="158" width="48" height="112" fill="#dfe5e8" />
        <rect x="112" y="170" width="14" height="16" fill="#aebcc2" />
        <rect x="132" y="170" width="14" height="16" fill="#aebcc2" />

        <path d="M164 150 L198 114 L232 150 Z" fill="url(#nproof)" />
        <rect x="172" y="150" width="52" height="120" fill="#dfe5e8" />
        <rect x="182" y="162" width="14" height="16" fill="#aebcc2" />
        <rect x="202" y="162" width="14" height="16" fill="#aebcc2" />

        <path d="M236 156 L266 122 L296 156 Z" fill="url(#nproof)" />
        <rect x="244" y="156" width="44" height="114" fill="#dfe5e8" />
        <rect x="252" y="168" width="14" height="16" fill="#aebcc2" />

        {/* fifth house, extension in amber breaking the guideline */}
        <path d="M300 158 L328 128 L356 158 Z" fill="url(#nproof)" />
        <rect x="306" y="158" width="44" height="112" fill="#dfe5e8" />
        <rect x="314" y="170" width="14" height="16" fill="#aebcc2" />
        <path d="M330 158 L352 92 L374 158 Z" fill="url(#npamber)" />
        <rect x="336" y="158" width="32" height="52" fill="url(#npamber)" />
        <rect x="346" y="176" width="12" height="14" fill="#fbe3c4" />

        {/* prevailing roofline guide */}
        <path d="M20 118 h384" stroke="#1f2a30" strokeWidth="2" strokeDasharray="6 5" opacity=".55" />
        <text x="24" y="110" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" opacity=".7">the prevailing roofline</text>
        <path d="M352 92 l-10 20 l20 0 z" fill="#e08a2b" opacity=".9" />
        <text x="352" y="86" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#c4741f" textAnchor="middle">evidence needed</text>

        {/* the plan itself, made */}
        <g transform="translate(28,146)">
          <rect x="0" y="0" width="72" height="52" rx="3" fill="url(#nppaper)" stroke="#d8c9a8" strokeWidth="2" />
          <path d="M8 12 h56 M8 22 h56 M8 32 h40" stroke="#b7a67e" strokeWidth="2" opacity=".7" />
          <circle cx="58" cy="38" r="12" fill="url(#npamber)" stroke="#c4741f" strokeWidth="1.5" />
          <text x="58" y="41" fontFamily="Helvetica,Arial,sans-serif" fontSize="7" fontWeight="700" fill="#1f2a30" textAnchor="middle">MADE</text>
        </g>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Exceed the roofline, and you need evidence</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">The Plan now sits in the development plan Waverley uses</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Cranleigh Neighbourhood Development Plan 2021–2032</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "cranleigh-buildings-of-local-merit": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="lmsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="lmamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="lmroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
        </defs>

        <rect width="400" height="400" fill="url(#lmsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Two lists, not one</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh parish — listed, and locally significant</text>

        {/* Street elevation. Two amber (nationally listed), five outlined
            (buildings of local merit) — the ratio the numbers below state. */}
        <g>
          {/* Listed, amber */}
          <path d="M28 150 L58 124 L88 150 Z" fill="url(#lmroof)" />
          <rect x="34" y="150" width="48" height="72" fill="url(#lmamber)" />
          <rect x="52" y="188" width="14" height="34" fill="#6a4034" />
          <rect x="40" y="160" width="12" height="14" fill="#fdf3e2" />
          <rect x="66" y="160" width="12" height="14" fill="#fdf3e2" />

          {/* Local merit, outlined */}
          <path d="M96 158 L122 134 L148 158 Z" fill="none" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="101" y="158" width="42" height="64" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="116" y="192" width="12" height="30" fill="none" stroke="#9fb0b6" strokeWidth="2" />

          <path d="M156 152 L182 128 L208 152 Z" fill="none" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="161" y="152" width="42" height="70" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="176" y="192" width="12" height="30" fill="none" stroke="#9fb0b6" strokeWidth="2" />

          {/* Listed, amber */}
          <path d="M212 146 L242 120 L272 146 Z" fill="url(#lmroof)" />
          <rect x="218" y="146" width="48" height="76" fill="url(#lmamber)" />
          <rect x="236" y="188" width="14" height="34" fill="#6a4034" />
          <rect x="224" y="156" width="12" height="14" fill="#fdf3e2" />
          <rect x="250" y="156" width="12" height="14" fill="#fdf3e2" />

          <path d="M276 158 L302 134 L328 158 Z" fill="none" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="281" y="158" width="42" height="64" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="296" y="192" width="12" height="30" fill="none" stroke="#9fb0b6" strokeWidth="2" />

          <path d="M334 152 L358 130 L382 152 Z" fill="none" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="338" y="152" width="40" height="70" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2" />
          <rect x="352" y="192" width="12" height="30" fill="none" stroke="#9fb0b6" strokeWidth="2" />
        </g>

        <rect x="24" y="222" width="354" height="2" fill="#b7c5cb" />

        {/* Legend */}
        <rect x="24" y="240" width="14" height="14" fill="url(#lmamber)" />
        <text x="46" y="252" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30">81 nationally listed</text>
        <text x="46" y="268" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">80 Grade II, one Grade II* — St Nicolas</text>

        <rect x="222" y="240" width="14" height="14" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2" />
        <text x="244" y="252" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30">174 local merit</text>
        <text x="244" y="268" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#5d7078">Not listed. Still weighed.</text>

        <text x="24" y="330" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Your house can be heritage without being listed</text>
        <text x="24" y="354" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Check listing, local merit and conservation area first</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Cranleigh Neighbourhood Plan; Waverley Borough Council</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "building-control-completion-certificate": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="ccsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe3ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="ccbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="ccroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="ccgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="ccpaper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf6ec" /><stop offset="1" stopColor="#f0e6d2" />
          </linearGradient>
          <linearGradient id="ccseal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#ccsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">The certificate that matters</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Building Regulations 2010 — completion sign-off</text>

        {/* house */}
        <path d="M40 200 L110 140 L180 200 Z" fill="url(#ccroof)" />
        <rect x="52" y="200" width="116" height="76" fill="url(#ccbrick)" />
        <path d="M52 214 h116 M52 228 h116 M52 242 h116 M52 256 h116" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="64" y="210" width="28" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="120" y="210" width="28" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="94" y="250" width="24" height="26" fill="#40525a" />
        <rect x="24" y="276" width="352" height="24" fill="url(#ccgrass)" />

        {/* inspector's clipboard */}
        <g transform="translate(228,108)">
          <rect x="0" y="0" width="66" height="86" rx="4" fill="#e7edf1" stroke="#c3ccd1" strokeWidth="2" />
          <rect x="20" y="-8" width="26" height="14" rx="3" fill="#8b98a0" />
          <path d="M10 22 h46 M10 38 h46 M10 54 h32" stroke="#5d7078" strokeWidth="2" opacity=".6" />
          <path d="M8 22 l7 7 l-7 7" stroke="#4c9a5b" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(-2,44)" />
        </g>

        {/* dashed line: inspection leads to certificate */}
        <path d="M240 196 q-10 18 -10 30" stroke="#e08a2b" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="1 7" />

        {/* certificate scroll with amber wax seal */}
        <g transform="translate(210,228)">
          <rect x="0" y="0" width="150" height="56" rx="4" fill="url(#ccpaper)" stroke="#d8c9a8" strokeWidth="2" />
          <path d="M10 16 h130 M10 28 h130 M10 40 h92" stroke="#b7a67e" strokeWidth="2" opacity=".7" />
          <circle cx="128" cy="42" r="17" fill="url(#ccseal)" stroke="#c4741f" strokeWidth="2" />
          <path d="M120 42 l5 5 l10 -12" stroke="#1f2a30" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Eight weeks is the statutory deadline</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Notify within 5 days of finishing — the clock starts there</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: The Building Regulations 2010, regulation 17</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "extension-value-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="evsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cee2ef" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="evbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="evroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="evext" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <linearGradient id="evgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#evsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Does it add value?</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh extensions — national data, local planning</text>

        {/* garden with Green Belt boundary */}
        <rect x="0" y="252" width="400" height="48" fill="url(#evgrass)" />
        <path d="M0 264 h180 M228 264 h172" stroke="#1f2a30" strokeWidth="2" strokeDasharray="7 5" opacity=".55" />
        <rect x="180" y="256" width="4" height="16" fill="#6a4034" />
        <rect x="224" y="256" width="4" height="16" fill="#6a4034" />
        <text x="202" y="250" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#4c6b3c" textAnchor="middle" letterSpacing="0.5">GREEN BELT</text>

        {/* original house */}
        <path d="M46 170 L108 116 L170 170 Z" fill="url(#evroof)" />
        <rect x="58" y="170" width="100" height="82" fill="url(#evbrick)" />
        <path d="M58 186 h100 M58 202 h100 M58 218 h100 M58 234 h100" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="70" y="182" width="28" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="118" y="182" width="28" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="92" y="222" width="24" height="30" fill="#40525a" />

        {/* extension, amber to mark the added value */}
        <rect x="158" y="204" width="66" height="48" fill="url(#evext)" />
        <path d="M158 204 L191 178 L224 204 Z" fill="#c4741f" />
        <rect x="172" y="216" width="24" height="24" fill="#fbe3c4" stroke="#f6cf9a" strokeWidth="2" />
        <path d="M158 252 h66" stroke="#a8652a" strokeWidth="2" />

        {/* value tag rising from the extension */}
        <path d="M205 178 q6 -34 24 -50" stroke="#e08a2b" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 7" />
        <path d="M224 104 l28 -8 l7 26 l-16 12 l-19 -8 z" fill="#e08a2b" />
        <text x="238" y="120" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30" textAnchor="middle">+24%</text>
        <text x="238" y="132" fontFamily="Helvetica,Arial,sans-serif" fontSize="8" fill="#3a2a12" textAnchor="middle">nationally*</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">National data says up to 24%*</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Outside the settlement boundary, Waverley judges it as countryside</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">*Nationwide research on home improvements, 2025</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "party-wall-notice-timing": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="pwsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d3e4ee" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="pwbrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c3805c" /><stop offset="1" stopColor="#9d5f42" />
          </linearGradient>
          <linearGradient id="pwroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="pwwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#pwsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Before you can start</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Party Wall etc. Act 1996 — notice periods</text>

        {/* the pair of houses, sharing one wall */}
        <path d="M40 150 L118 96 L196 150 Z" fill="url(#pwroof)" />
        <path d="M204 150 L282 96 L360 150 Z" fill="url(#pwroof)" />
        <rect x="52" y="150" width="144" height="86" fill="url(#pwbrick)" />
        <rect x="204" y="150" width="144" height="86" fill="url(#pwbrick)" />
        <path d="M52 164 h144 M52 180 h144 M52 196 h144 M52 212 h144 M52 228 h144" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <path d="M204 164 h144 M204 180 h144 M204 196 h144 M204 212 h144 M204 228 h144" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="74" y="170" width="34" height="30" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="140" y="170" width="34" height="30" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="226" y="170" width="34" height="30" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="292" y="170" width="34" height="30" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="86" y="210" width="24" height="26" fill="#40525a" />
        <rect x="290" y="210" width="24" height="26" fill="#40525a" />

        {/* the party wall itself */}
        <rect x="196" y="90" width="8" height="146" fill="url(#pwwall)" />
        <path d="M200 78 v14" stroke="#e08a2b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="200" cy="72" r="5" fill="#e08a2b" />
        <text x="200" y="252" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#a8652a" textAnchor="middle">the party wall</text>
        <rect x="24" y="236" width="352" height="6" fill="#b9c8ce" />

        {/* countdown strip */}
        <rect x="24" y="258" width="352" height="30" rx="4" fill="#ffffff" stroke="#c3d0d5" strokeWidth="1.5" />
        <rect x="24" y="258" width="176" height="30" rx="4" fill="#e08a2b" opacity=".16" />
        <path d="M200 258 v30 M288 258 v30" stroke="#c3d0d5" strokeWidth="1.5" />
        <text x="112" y="271" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">2 months</text>
        <text x="112" y="283" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">existing party wall</text>
        <text x="244" y="271" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">1 month</text>
        <text x="244" y="283" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">excavation</text>
        <text x="332" y="271" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">14 days</text>
        <text x="332" y="283" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fill="#5d7078" textAnchor="middle">to reply</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Serve it early, or it moves your start date</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Silence counts as a dispute. A notice lapses after a year.</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: GOV.UK Party Wall etc. Act 1996 explanatory booklet</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "loft-conversions-cranleigh-roof-types": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="lwsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe2ee" /><stop offset="1" stopColor="#f0f5f7" />
          </linearGradient>
          <linearGradient id="lwtile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7d8f97" /><stop offset="1" stopColor="#5c6d75" />
          </linearGradient>
          <linearGradient id="lwtimber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8bd92" /><stop offset="1" stopColor="#b3966a" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#lwsky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">The roof decides</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh loft conversions — cut roof vs trussed rafters</text>

        {/* left: cut roof, convertible */}
        <path d="M28 214 L110 108 L192 214 Z" fill="#ffffff" opacity=".72" />
        <path d="M28 214 L110 108 L192 214" fill="none" stroke="url(#lwtile)" strokeWidth="11" strokeLinejoin="round" />
        <rect x="56" y="164" width="9" height="9" fill="url(#lwtimber)" stroke="#8f7550" strokeWidth="1.5" />
        <rect x="155" y="164" width="9" height="9" fill="url(#lwtimber)" stroke="#8f7550" strokeWidth="1.5" />
        <rect x="28" y="214" width="164" height="9" fill="url(#lwtimber)" stroke="#8f7550" strokeWidth="1.5" />
        <path d="M110 122 v88" stroke="#7f9aa6" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M110 132 v66" stroke="#e08a2b" strokeWidth="2.5" />
        <path d="M110 128 l-5 8 h10 z M110 202 l-5 -8 h10 z" fill="#e08a2b" />
        <text x="118" y="168" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#a8652a">2.2m</text>
        <circle cx="110" cy="244" r="13" fill="#3f7d54" />
        <path d="M104 244 l4 5 l8 -10" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="110" y="278" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30" textAnchor="middle">Cut roof</text>
        <text x="110" y="292" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#5d7078" textAnchor="middle">pre-1960s — space is open</text>

        {/* right: trussed rafters, blocked */}
        <path d="M208 214 L290 108 L372 214 Z" fill="#ffffff" opacity=".72" />
        <path d="M208 214 L290 108 L372 214" fill="none" stroke="url(#lwtile)" strokeWidth="11" strokeLinejoin="round" />
        <rect x="208" y="214" width="164" height="9" fill="url(#lwtimber)" stroke="#8f7550" strokeWidth="1.5" />
        <path d="M290 112 L238 214 M290 112 L342 214 M252 186 L290 214 M328 186 L290 214" stroke="url(#lwtimber)" strokeWidth="8" strokeLinecap="round" />
        <path d="M290 112 L238 214 M290 112 L342 214 M252 186 L290 214 M328 186 L290 214" stroke="#8f7550" strokeWidth="1" opacity=".6" fill="none" />
        <circle cx="290" cy="244" r="13" fill="#b04434" />
        <path d="M284 238 l12 12 M296 238 l-12 12" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <text x="290" y="278" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#1f2a30" textAnchor="middle">Trussed rafters</text>
        <text x="290" y="292" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#5d7078" textAnchor="middle">later builds — members in the way</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Measure ridge to ceiling joist first</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">2.2m is the minimum; 2.4m is comfortable after finishes.</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: Planning Portal loft conversion guidance</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "extending-1930s-semi-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="cosky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cee2ef" /><stop offset="1" stopColor="#eff4f7" />
          </linearGradient>
          <linearGradient id="cobrick" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="cotile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#cosky)" />
        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">How far back can you go?</text>
        <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">1930s semi, Cranleigh — single-storey rear extension</text>

        {/* garden */}
        <rect x="24" y="232" width="352" height="18" fill="#7ba05f" />
        <rect x="24" y="250" width="352" height="10" fill="#5f8149" />

        {/* the original house */}
        <path d="M24 128 L86 84 L148 128 Z" fill="url(#cotile)" />
        <rect x="34" y="128" width="104" height="104" fill="url(#cobrick)" />
        <path d="M34 146 h104 M34 164 h104 M34 182 h104 M34 200 h104 M34 218 h104" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="46" y="140" width="30" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="96" y="140" width="30" height="26" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="102" y="92" width="14" height="30" fill="#8a5138" />
        <text x="86" y="222" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fill="#f2e2d8" textAnchor="middle">original house</text>

        {/* original rear wall datum */}
        <path d="M138 76 v170" stroke="#1f2a30" strokeWidth="2" strokeDasharray="5 4" />
        <text x="138" y="70" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#1f2a30" textAnchor="middle">original rear wall</text>

        {/* first 3m — permitted development */}
        <rect x="138" y="170" width="90" height="62" fill="url(#cobrick)" />
        <path d="M138 186 h90 M138 202 h90 M138 218 h90" stroke="#8a5138" strokeWidth="1" opacity=".45" />
        <rect x="134" y="164" width="98" height="8" fill="#6a4034" />
        <rect x="160" y="186" width="46" height="34" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />

        {/* 3m to 6m — prior approval */}
        <rect x="228" y="170" width="90" height="62" fill="#e08a2b" opacity=".14" />
        <rect x="228" y="170" width="90" height="62" fill="none" stroke="#e08a2b" strokeWidth="2.5" strokeDasharray="7 5" />
        <text x="273" y="196" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#a8652a" textAnchor="middle">prior</text>
        <text x="273" y="210" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#a8652a" textAnchor="middle">approval</text>

        {/* dimensions */}
        <path d="M138 272 h90 M228 272 h90" stroke="#1f2a30" strokeWidth="1.5" />
        <path d="M138 266 v12 M228 266 v12 M318 266 v12" stroke="#1f2a30" strokeWidth="1.5" />
        <text x="183" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">3m</text>
        <text x="273" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#a8652a" textAnchor="middle">to 6m</text>

        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">3m as of right. To 6m, neighbours get a say.</text>
        <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">No start until Waverley decides, or 42 days pass.</text>
        <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Source: GOV.UK householder permitted development guidance</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "bathroom-fitting-cost-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="cbwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe7ea"/><stop offset="1" stopColor="#c3d0d5"/>
        </linearGradient>
        <linearGradient id="cbstud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdb896"/><stop offset="1" stopColor="#a98f68"/>
        </linearGradient>
        <radialGradient id="cbglow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e08a2b" stopOpacity=".35"/><stop offset="1" stopColor="#e08a2b" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="#eef2f4"/>
      <rect y="300" width="400" height="100" fill="#1f2a30"/>
      <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">What moves the price</text>
      <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">Cranleigh bathroom fittings — Checkatrade, 2026</text>
      <rect x="24" y="72" width="162" height="196" fill="url(#cbwall)"/>
      <path d="M24 104 h162 M24 136 h162 M24 168 h162 M24 200 h162 M24 232 h162 M24 264 h162" stroke="#b7c5cb" strokeWidth="1"/>
      <path d="M65 72 v196 M106 72 v196 M147 72 v196" stroke="#b7c5cb" strokeWidth="1"/>
      <rect x="98" y="80" width="18" height="46" rx="3" fill="#dfe7ea" stroke="#9fb0b6" strokeWidth="1.5"/>
      <circle cx="107" cy="92" r="3" fill="#9fb0b6"/>
      <path d="M107 95 v14" stroke="#9fb0b6" strokeWidth="2"/>
      <path d="M34 240 q0 -22 22 -22 h96 q22 0 22 22 v18 h-140 z" fill="#ffffff" stroke="#9fb0b6" strokeWidth="2"/>
      <rect x="34" y="258" width="140" height="10" fill="#dfe7ea" stroke="#9fb0b6" strokeWidth="1.5"/>
      <rect x="30" y="266" width="8" height="10" rx="2" fill="#c3d0d5"/>
      <rect x="166" y="266" width="8" height="10" rx="2" fill="#c3d0d5"/>
      <path d="M186 72 L200 96 L189 118 L200 146 L188 172 L200 198 L189 224 L200 250 L188 268 L186 268 Z" fill="#f6f8f9"/>
      <path d="M186 72 L200 96 L189 118 L200 146 L188 172 L200 198 L189 224 L200 250 L188 268" fill="none" stroke="#b7c5cb" strokeWidth="1.5"/>
      <rect x="200" y="72" width="176" height="196" fill="url(#cbstud)"/>
      <rect x="228" y="72" width="10" height="196" fill="#8f7550" opacity=".6"/>
      <rect x="330" y="72" width="10" height="196" fill="#8f7550" opacity=".6"/>
      <circle cx="284" cy="180" r="70" fill="url(#cbglow)"/>
      <path d="M280 78 q10 20 -6 38 q-16 18 4 34 q18 14 -4 36 q-18 18 6 40 q14 16 -8 34 q-14 12 2 30" fill="none" stroke="#6b4a30" strokeWidth="9" strokeLinecap="round"/>
      <path d="M280 78 q10 20 -6 38 q-16 18 4 34 q18 14 -4 36 q-18 18 6 40 q14 16 -8 34 q-14 12 2 30" fill="none" stroke="#b0703f" strokeWidth="5" strokeLinecap="round"/>
      <circle cx="270" cy="128" r="5" fill="#5a3a24"/>
      <circle cx="292" cy="176" r="4" fill="#5a3a24"/>
      <circle cx="266" cy="230" r="4.5" fill="#5a3a24"/>
      <path d="M270 240 q-4 10 2 16" fill="none" stroke="#7a97a3" strokeWidth="2" opacity=".7"/>
      <path d="M296 270 l30 -4 l4 16 l-14 10 l-16 -6 z" fill="#e08a2b"/>
      <circle cx="308" cy="272" r="2.6" fill="#1f2a30"/>
      <text x="311" y="285" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#1f2a30" textAnchor="middle">+£</text>
      <path d="M280 254 q10 8 16 16" fill="none" stroke="#e08a2b" strokeWidth="2"/>
      <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">The pipe behind the wall, not the suite</text>
      <text x="24" y="352" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Full refit, materials included: £5,500–£14,000+</text>
      <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">Checkatrade 2026 cost guide, not a fixed quote</text>
      <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
    </svg>
  ),
  "bat-surveys-timing-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
      <defs>
        <radialGradient id="bnight" cx="50%" cy="45%" r="65%">
          <stop offset="0" stopColor="#2b3a44"/><stop offset="1" stopColor="#141d23"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#bnight)"/>
      <circle cx="52" cy="52" r="1.6" fill="#e8e4dc" opacity=".7"/>
      <circle cx="352" cy="70" r="1.4" fill="#e8e4dc" opacity=".6"/>
      <circle cx="330" cy="330" r="1.5" fill="#e8e4dc" opacity=".5"/>
      <circle cx="66" cy="342" r="1.3" fill="#e8e4dc" opacity=".55"/>
      <text x="200" y="40" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#e8e4dc" textAnchor="middle">Bat activity surveys</text>
      <path d="M 202.25 120.03 L 203.66 66.05 A 140 140 0 0 1 266.80 82.97 L 241.04 130.42 A 86 86 0 0 0 202.25 120.03 Z" fill="#31424b"/><text x="229.2" y="96.9" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(15 229.2 96.9)">Jan</text><path d="M 244.93 132.67 L 273.15 86.63 A 140 140 0 0 1 319.37 132.85 L 273.33 161.07 A 86 86 0 0 0 244.93 132.67 Z" fill="#31424b"/><text x="279.9" y="126.1" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(45 279.9 126.1)">Feb</text><path d="M 275.58 164.96 L 323.03 139.20 A 140 140 0 0 1 339.95 202.34 L 285.97 203.75 A 86 86 0 0 0 275.58 164.96 Z" fill="#31424b"/><text x="309.1" y="176.8" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(75 309.1 176.8)">Mar</text><path d="M 285.97 208.25 L 339.95 209.66 A 140 140 0 0 1 323.03 272.80 L 275.58 247.04 A 86 86 0 0 0 285.97 208.25 Z" fill="#31424b"/><text x="309.1" y="235.2" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(105 309.1 235.2)">Apr</text><path d="M 273.33 250.93 L 319.37 279.15 A 140 140 0 0 1 273.15 325.37 L 244.93 279.33 A 86 86 0 0 0 273.33 250.93 Z" fill="#e08a2b"/><text x="279.9" y="285.9" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#3a2a12" textAnchor="middle" dominantBaseline="central" transform="rotate(135 279.9 285.9)">May</text><path d="M 241.04 281.58 L 266.80 329.03 A 140 140 0 0 1 203.66 345.95 L 202.25 291.97 A 86 86 0 0 0 241.04 281.58 Z" fill="#e08a2b"/><text x="229.2" y="315.1" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#3a2a12" textAnchor="middle" dominantBaseline="central" transform="rotate(165 229.2 315.1)">Jun</text><path d="M 197.75 291.97 L 196.34 345.95 A 140 140 0 0 1 133.20 329.03 L 158.96 281.58 A 86 86 0 0 0 197.75 291.97 Z" fill="#e08a2b"/><text x="170.8" y="315.1" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#3a2a12" textAnchor="middle" dominantBaseline="central" transform="rotate(195 170.8 315.1)">Jul</text><path d="M 155.07 279.33 L 126.85 325.37 A 140 140 0 0 1 80.63 279.15 L 126.67 250.93 A 86 86 0 0 0 155.07 279.33 Z" fill="#e08a2b"/><text x="120.1" y="285.9" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#3a2a12" textAnchor="middle" dominantBaseline="central" transform="rotate(225 120.1 285.9)">Aug</text><path d="M 124.42 247.04 L 76.97 272.80 A 140 140 0 0 1 60.05 209.66 L 114.03 208.25 A 86 86 0 0 0 124.42 247.04 Z" fill="#31424b"/><text x="90.9" y="235.2" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(255 90.9 235.2)">Sep</text><path d="M 114.03 203.75 L 60.05 202.34 A 140 140 0 0 1 76.97 139.20 L 124.42 164.96 A 86 86 0 0 0 114.03 203.75 Z" fill="#31424b"/><text x="90.9" y="176.8" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(285 90.9 176.8)">Oct</text><path d="M 126.67 161.07 L 80.63 132.85 A 140 140 0 0 1 126.85 86.63 L 155.07 132.67 A 86 86 0 0 0 126.67 161.07 Z" fill="#31424b"/><text x="120.1" y="126.1" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(315 120.1 126.1)">Nov</text><path d="M 158.96 130.42 L 133.20 82.97 A 140 140 0 0 1 196.34 66.05 L 197.75 120.03 A 86 86 0 0 0 158.96 130.42 Z" fill="#31424b"/><text x="170.8" y="96.9" fontFamily="Helvetica,Arial,sans-serif" fontSize="12.5" fontWeight="700" fill="#8fa0a8" textAnchor="middle" dominantBaseline="central" transform="rotate(345 170.8 96.9)">Dec</text>
      <circle cx="200" cy="206" r="76" fill="#0f1619"/>
      <path d="M200 196 l7 -9 l3 11 l16 -10 q18 -10 34 2 q-16 2 -24 12 q-9 12 -25 12 l-11 6 l-11 -6 q-16 0 -25 -12 q-8 -10 -24 -12 q16 -12 34 -2 l16 10 l3 -11 z" fill="#e08a2b"/>
      <text x="200" y="252" fontFamily="Helvetica,Arial,sans-serif" fontSize="26" fontWeight="700" fill="#e8e4dc" textAnchor="middle">MAY–AUG</text>
      <text x="200" y="270" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8" textAnchor="middle">the only window</text>
      <text x="200" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#8fa0a8" textAnchor="middle">Preliminary roost assessment: any time of year</text>
      <text x="376" y="394" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
    </svg>
  ),
  "tiles-are-not-waterproof": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="wtile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe7ea"/><stop offset="1" stopColor="#c3d0d5"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="#eef2f4"/>
      <rect y="286" width="400" height="114" fill="#1f2a30"/>
      <text x="24" y="36" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#1f2a30">Tiles are not waterproof</text>
      <text x="24" y="56" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#5d7078">What has to sit behind them — BS 5385-1</text>
      <rect x="150" y="70" width="34" height="216" fill="#8d99a0"/>
      <rect x="184" y="70" width="16" height="216" fill="#e08a2b"/>
      <rect x="200" y="70" width="10" height="216" fill="#a9b6bb"/>
      <rect x="210" y="70" width="26" height="216" fill="url(#wtile)"/>
      <path d="M210 104 h26 M210 138 h26 M210 172 h26 M210 206 h26 M210 240 h26" stroke="#9fb0b6" strokeWidth="1.5"/>
      <path d="M196 92 q6 9 0 13 q-6 -4 0 -13 z" fill="#8fd4f0" opacity=".9"/><path d="M232 74 q6 9 0 13 q-6 -4 0 -13 z" fill="#8fd4f0" opacity=".9"/><path d="M266 96 q6 9 0 13 q-6 -4 0 -13 z" fill="#8fd4f0" opacity=".9"/>
      <path d="M300 78 l-52 0" stroke="#5d7078" strokeWidth="1.4"/>
      <text x="306" y="82" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#1f2a30">Tile</text>
      <path d="M300 108 l-96 0" stroke="#5d7078" strokeWidth="1.4"/>
      <text x="306" y="112" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#1f2a30">Adhesive</text>
      <path d="M300 138 l-108 0" stroke="#e08a2b" strokeWidth="2"/>
      <text x="306" y="142" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#c4741f">Tanking</text>
      <text x="306" y="157" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#c4741f">membrane</text>
      <path d="M300 186 l-134 0" stroke="#5d7078" strokeWidth="1.4"/>
      <text x="306" y="190" fontFamily="Helvetica,Arial,sans-serif" fontSize="11.5" fill="#1f2a30">Substrate</text>
      <path d="M132 214 L132 286" stroke="#e08a2b" strokeWidth="2.5"/>
      <path d="M126 214 h12 M126 286 h12" stroke="#e08a2b" strokeWidth="2.5"/>
      <text x="120" y="254" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#c4741f" textAnchor="end">150mm</text>
      <text x="24" y="316" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fill="#e8e4dc">Minimum upstand above finished floor</text>
      <text x="24" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fill="#e8e4dc">Wet room floor fall</text>
      <text x="376" y="342" fontFamily="Helvetica,Arial,sans-serif" fontSize="17" fontWeight="700" fill="#e08a2b" textAnchor="end">1:80 min</text>
      <text x="24" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#8fa0a8">A standard, not a statutory regulation</text>
      <text x="376" y="376" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
    </svg>
  ),
  "building-on-weald-clay-cranleigh-footings": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="wcskyL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe0f0" /><stop offset="1" stopColor="#eef7fb" />
          </linearGradient>
          <linearGradient id="wcskyR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7f95a3" /><stop offset="1" stopColor="#c3d2da" />
          </linearGradient>
          <linearGradient id="wcgrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8bbf68" /><stop offset="1" stopColor="#6a9a4c" />
          </linearGradient>
          <linearGradient id="wcclayDry" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c99a5e" /><stop offset="1" stopColor="#8a5f38" />
          </linearGradient>
          <linearGradient id="wcclayWet" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a6a5a" /><stop offset="1" stopColor="#453b33" />
          </linearGradient>
          <linearGradient id="wcroof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5a49" /><stop offset="1" stopColor="#6a4034" />
          </linearGradient>
          <linearGradient id="wcbrickOld" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c58462" /><stop offset="1" stopColor="#9d6044" />
          </linearGradient>
          <linearGradient id="wcbrickNew" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e0d3bd" /><stop offset="1" stopColor="#bfae90" />
          </linearGradient>
          <linearGradient id="wcamber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
        </defs>

        <rect width="200" height="150" fill="url(#wcskyL)" />
        <rect x="200" width="200" height="150" fill="url(#wcskyR)" />
        <circle cx="58" cy="46" r="21" fill="#ffe9a8" opacity=".9" />
        <path d="M58 13 v-10 M58 89 v10 M25 46 h-10 M101 46 h10 M35 23 l-8 -8 M81 23 l8 -8 M35 69 l-8 8 M81 69 l8 8" stroke="#ffd97a" strokeWidth="3" strokeLinecap="round" opacity=".85" />

        <ellipse cx="330" cy="44" rx="46" ry="20" fill="#9aa8ae" />
        <ellipse cx="300" cy="52" rx="30" ry="15" fill="#8996a0" />
        <path d="M300 72 l-8 18 M318 72 l-8 22 M336 72 l-8 18 M354 72 l-8 22" stroke="#bcd6e6" strokeWidth="3" strokeLinecap="round" opacity=".8" />

        <rect y="150" width="400" height="10" fill="url(#wcgrass)" />

        <rect y="160" width="200" height="140" fill="url(#wcclayDry)" />
        <rect x="200" y="160" width="200" height="140" fill="url(#wcclayWet)" />

        <path d="M20 188 l16 14 l-6 20 l18 10" stroke="#5f3f22" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".55" />
        <path d="M56 208 l14 10 l-4 18" stroke="#5f3f22" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".5" />
        <path d="M22 250 l20 8 l10 18" stroke="#5f3f22" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".5" />
        <path d="M64 268 l16 -6 l8 16" stroke="#5f3f22" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".45" />

        <path d="M318 170 q14 6 4 16 q-12 8 2 18 q14 8 0 18" stroke="#c9d8de" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".5" />
        <path d="M356 188 q12 6 2 16 q-10 8 2 18" stroke="#c9d8de" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".45" />
        <path d="M340 238 q12 6 2 16" stroke="#c9d8de" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity=".4" />

        <path d="M140 160 L210 95 L280 160 Z" fill="url(#wcroof)" />
        <rect x="150" y="160" width="60" height="58" fill="url(#wcbrickOld)" />
        <rect x="210" y="160" width="70" height="66" fill="url(#wcbrickNew)" stroke="#a89a7c" strokeWidth="1.5" />
        <rect x="163" y="172" width="16" height="16" fill="#dfe9ee" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="228" y="176" width="34" height="34" fill="#bcd8e6" stroke="#f4f7f8" strokeWidth="2" />
        <rect x="186" y="196" width="18" height="22" fill="#40525a" />

        <rect x="150" y="218" width="60" height="36" fill="#5b4530" />
        <text x="180" y="240" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#f0dcc0" textAnchor="middle">OLD</text>

        <rect x="210" y="226" width="70" height="64" fill="#453728" />
        <text x="245" y="260" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#f0dcc0" textAnchor="middle">NEW</text>

        <path d="M210 254 H230 V290" fill="none" stroke="url(#wcamber)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 7" />
        <text x="296" y="248" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#ffd79a">STEPPED</text>
        <text x="296" y="267" fontFamily="Helvetica,Arial,sans-serif" fontSize="13" fontWeight="700" fill="#ffd79a">JOINT</text>

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="332" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Old footings, new footings, one moving clay</text>
        <text x="24" y="356" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Weald Clay shrinks and swells with the seasons — the join is where cracks start</text>
        <text x="24" y="378" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fill="#6f8088">Source: NHBC Standards Ch. 4.1–4.4; BRE Digest 240; BGS shrink–swell mapping</text>
        <text x="376" y="390" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
  "trees-and-foundation-depth-cranleigh": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a9fd4"/><stop offset="1" stopColor="#9fd3ea"/>
        </linearGradient>
        <linearGradient id="tsoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b4530"/><stop offset="1" stopColor="#3a2b1d"/>
        </linearGradient>
      </defs>
      <rect width="400" height="236" fill="url(#tsky)"/>
      <circle cx="326" cy="58" r="22" fill="#ffe9a8" opacity=".85"/>
      <ellipse cx="92" cy="70" rx="42" ry="15" fill="#ffffff" opacity=".55"/>
      <ellipse cx="120" cy="62" rx="28" ry="12" fill="#ffffff" opacity=".45"/>
      <rect y="228" width="400" height="14" fill="#6ab04a"/>
      <rect y="242" width="400" height="158" fill="url(#tsoil)"/>
      <path d="M150 250 Q 90 296 41 301" stroke="#c9b79a" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 92 326 44 356" stroke="#c9b79a" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 105 353 68 405" stroke="#c9b79a" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 136 349 124 398" stroke="#c9b79a" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 191 339 225 380" stroke="#c9b79a" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 222 332 280 367" stroke="#c9b79a" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 225 303 286 313" stroke="#c9b79a" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".9"/><path d="M150 250 Q 215 277 269 267" stroke="#c9b79a" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9"/>
      <rect x="144" y="196" width="13" height="58" fill="#7a5b3a"/>
      <circle cx="150" cy="168" r="46" fill="#3f8f37"/>
      <circle cx="118" cy="186" r="30" fill="#4aa33f"/>
      <circle cx="182" cy="186" r="30" fill="#4aa33f"/>
      <circle cx="150" cy="140" r="30" fill="#57b449"/>
      <rect x="286" y="150" width="96" height="78" fill="#efe9df"/>
      <path d="M280 152 L334 118 L388 152 Z" fill="#b4442f"/>
      <rect x="304" y="180" width="22" height="24" fill="#8fc4dd"/>
      <rect x="344" y="180" width="22" height="24" fill="#8fc4dd"/>
      <rect x="286" y="242" width="96" height="86" fill="#9a9a95"/>
      <path d="M286 242 h96" stroke="#e08a2b" strokeWidth="3"/>
      <path d="M272 242 L272 328" stroke="#e08a2b" strokeWidth="2.5"/>
      <path d="M266 242 h12 M266 328 h12" stroke="#e08a2b" strokeWidth="2.5"/>
      <text x="260" y="288" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#ffd79a" textAnchor="end">0.9m</text>
      <text x="260" y="308" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#ffd79a" textAnchor="end">to 3.0m</text>
      <rect y="336" width="400" height="64" fill="#1f2a30" opacity=".92"/>
      <text x="24" y="360" fontFamily="Helvetica,Arial,sans-serif" fontSize="15" fontWeight="700" fill="#e8e4dc">Roots drink the clay. Clay shrinks.</text>
      <text x="24" y="380" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fill="#8fa0a8">Depth set by species and soil — NHBC ch. 4.2</text>
      <text x="376" y="380" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
    </svg>
  ),
  "overheating-glazed-extension-part-o": (
      <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="povoSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bcdcee" /><stop offset="1" stopColor="#e3eef4" />
          </linearGradient>
          <linearGradient id="povoGlassHot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dcebf0" stopOpacity=".92" /><stop offset="1" stopColor="#aac4cc" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="povoGlassCool" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bcd8de" stopOpacity=".92" /><stop offset="1" stopColor="#7fa6b0" stopOpacity=".92" />
          </linearGradient>
          <linearGradient id="povoHotGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2572a" stopOpacity=".5" /><stop offset="1" stopColor="#f2572a" stopOpacity=".05" />
          </linearGradient>
          <linearGradient id="povoCoolGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fb3d6" stopOpacity=".35" /><stop offset="1" stopColor="#6fb3d6" stopOpacity=".05" />
          </linearGradient>
          <linearGradient id="povoAmber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f0a94a" /><stop offset="1" stopColor="#e08a2b" />
          </linearGradient>
          <radialGradient id="povoSun" cx=".4" cy=".35" r=".65">
            <stop offset="0" stopColor="#fff3cf" /><stop offset="1" stopColor="#f7c177" />
          </radialGradient>
        </defs>

        <rect width="400" height="40" fill="url(#povoSky)" />
        <text x="200" y="22" fontFamily="Helvetica,Arial,sans-serif" fontSize="12" fontWeight="700" fill="#1f2a30" textAnchor="middle">No building check stops a glazed room overheating</text>

        <rect y="40" width="400" height="260" fill="url(#povoSky)" />
        <rect y="270" width="400" height="30" fill="#8fc77c" opacity=".55" />
        <path d="M30 288 q4 -10 0 -18 M70 290 q4 -11 0 -19 M330 289 q4 -10 0 -18 M368 290 q4 -11 0 -19" stroke="#4f8a3f" strokeWidth="2" fill="none" opacity=".5" strokeLinecap="round" />

        <path d="M200 52 V300" stroke="#8a97a0" strokeWidth="1.2" strokeDasharray="4 4" opacity=".6" />
        <text x="99" y="66" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fontWeight="700" fill="#44535a" textAnchor="middle">UNSHADED, FIXED GLASS</text>
        <text x="281" y="66" fontFamily="Helvetica,Arial,sans-serif" fontSize="8.6" fontWeight="700" fill="#44535a" textAnchor="middle">SHADED &amp; VENTILATED</text>

        {/* sun, shared */}
        <circle cx="200" cy="58" r="15" fill="url(#povoSun)" />

        {/* left: unshaded lean-to glass roof, direct sun */}
        <rect x="36" y="120" width="10" height="180" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.3" />
        <rect x="167" y="205" width="10" height="95" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.3" />
        <polygon points="41,120 172,205 172,211 41,126" fill="url(#povoGlassHot)" stroke="#5d6568" strokeWidth="1.2" />
        <polygon points="41,126 172,211 172,300 41,300" fill="url(#povoHotGlow)" />
        <path d="M190 66 L67,137 M190 66 L106.5,162.5 M190 66 L145.8,188" stroke="#f7c177" strokeWidth="1.6" opacity=".8" />

        {/* left thermometer, inside the taller back-wall end of the room */}
        <rect x="86" y="175" width="8" height="105" rx="4" fill="#eef1f2" stroke="#44535a" strokeWidth="1.3" />
        <circle cx="90" cy="288" r="9" fill="#eef1f2" stroke="#44535a" strokeWidth="1.3" />
        <rect x="87" y="205" width="6" height="73" fill="#c23b2e" />
        <circle cx="90" cy="288" r="7" fill="#c23b2e" />
        <text x="90" y="168" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#c23b2e" textAnchor="middle">≈32°C</text>

        {/* right: shaded, ventilated, solar-control glass */}
        <rect x="217" y="120" width="10" height="180" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.3" />
        <rect x="348" y="205" width="10" height="95" fill="#e3d3ad" stroke="#8a6b22" strokeWidth="1.3" />
        <polygon points="222,120 353,205 353,211 222,126" fill="url(#povoGlassCool)" stroke="#5d6568" strokeWidth="1.2" />
        <polygon points="222,126 353,211 353,300 222,300" fill="url(#povoCoolGlow)" />

        {/* external louvre blocking the sun before it reaches the glass */}
        <path d="M235 108 L258 100 M263 111 L286 103 M291 114 L314 106 M319 117 L342 109" stroke="url(#povoAmber)" strokeWidth="4" strokeLinecap="round" />
        <path d="M210 66 L246,104 M210 66 L274,107 M210 66 L302,110 M210 66 L330,113" stroke="#f7c177" strokeWidth="1.6" opacity=".8" />
        <path d="M258 100 L270,88 M314 106 L326,94" stroke="#fff3cf" strokeWidth="1.5" opacity=".75" />

        {/* opening rooflight vent */}
        <rect x="299" y="168" width="16" height="10" rx="1.5" fill="#fdf1de" stroke="#e08a2b" strokeWidth="1.2" />
        <path d="M303 175 l4 -4 l4 4" stroke="#a8652a" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="307" y="186" fontFamily="Helvetica,Arial,sans-serif" fontSize="6" fontWeight="700" fill="#a8652a" textAnchor="middle">VENT OPEN</text>

        {/* right thermometer, same position as left, cooler reading */}
        <rect x="271" y="175" width="8" height="105" rx="4" fill="#eef1f2" stroke="#44535a" strokeWidth="1.3" />
        <circle cx="275" cy="288" r="9" fill="#eef1f2" stroke="#44535a" strokeWidth="1.3" />
        <rect x="272" y="238" width="6" height="40" fill="url(#povoAmber)" />
        <circle cx="275" cy="288" r="7" fill="url(#povoAmber)" />
        <text x="275" y="168" fontFamily="Helvetica,Arial,sans-serif" fontSize="9" fontWeight="700" fill="#a8652a" textAnchor="middle">≈24°C</text>

        {/* the regulatory stamp — neither side is actually checked by building control */}
        <circle cx="200" cy="93" r="24" fill="#fdf1de" opacity=".95" stroke="#e08a2b" strokeWidth="2" strokeDasharray="3 2" />
        <text x="200" y="91" fontFamily="Helvetica,Arial,sans-serif" fontSize="11" fontWeight="700" fill="#a8652a" textAnchor="middle">PART O</text>
        <text x="200" y="101" fontFamily="Helvetica,Arial,sans-serif" fontSize="5.6" fontWeight="700" fill="#44535a" textAnchor="middle">NEW HOMES ONLY</text>
        <path d="M180 86 L220,94" stroke="#b23a2e" strokeWidth="2" opacity=".85" />

        <rect y="300" width="400" height="100" fill="#1f2a30" />
        <text x="24" y="326" fontFamily="Helvetica,Arial,sans-serif" fontSize="14" fontWeight="700" fill="#e8e4dc">Nobody checks this room for heat — you design it out, or you don&apos;t</text>
        <text x="24" y="349" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.8" fill="#8fa0a8">Part O (overheating) covers new homes only — not an extension or conservatory on an existing house</text>
        <text x="24" y="368" fontFamily="Helvetica,Arial,sans-serif" fontSize="10.3" fill="#8fa0a8">Part L&apos;s 25% glazing rule still applies — solar-control glass and a vent keep the room usable</text>
        <text x="24" y="386" fontFamily="Helvetica,Arial,sans-serif" fontSize="9.8" fill="#8fa0a8">Source: gov.uk Approved Document O overheating FAQ; Approved Document L (extensions)</text>
        <text x="376" y="392" fontFamily="Helvetica,Arial,sans-serif" fontSize="10" fontWeight="700" fill="#e08a2b" letterSpacing="1.3" textAnchor="end">PAUL MARTYN</text>
      </svg>
  ),
};
