'use client';

import { figma } from './v4';
import { FontSnippet, WebsiteGuide } from './v4-guide';
import './brand.css';

const fileNamingConvention = '{type}-{size}-{color}.svg';

export default function BrandGuideContent() {
  return (
    <div className="brand-guide-content">
      <WebsiteGuide />

      {/* ============================================ */}
      {/* SECTION 3: GEOMETRIC ELEMENTS */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/star-small-brand-blue.svg" alt="" role="presentation" />
        <h2 id="geometric-elements">Geometric Elements</h2>
      </div>

      <p>
        Use the master artwork for decorative stars, circles, rings and waves. Its original seven-color set
        is a subset of the website palette. The library contains{' '}
        <strong>124 geometric assets</strong> (plus 2 logo files) in 7 brand colors at 4 sizes. This site serves a
        38-asset subset from <code>public/brand/</code>; the samples below come from that subset.
      </p>

      <h3 id="stars">Stars</h3>

      <p>
        Four-pointed stars represent discovery, achievement, and the expansive nature of decentralized
        infrastructure. Scatter 3-5 stars in a star composition at mixed sizes. Never center them symmetrically.
      </p>

      <div className="elements-gallery">
        <div className="element-card">
          <img src="/brand/star-small-brand-blue.svg" alt="Brand Blue star" />
          <div className="element-name">
            star-small
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-terracotta.svg" alt="Terracotta star" />
          <div className="element-name">
            star-small
            <br />
            terracotta
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-apricot.svg" alt="Apricot star" />
          <div className="element-name">
            star-small
            <br />
            apricot
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-off-white.svg" alt="Off-White star" />
          <div className="element-name">
            star-small
            <br />
            off-white
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-medium-blue.svg" alt="Medium Blue star" />
          <div className="element-name">
            star-small
            <br />
            medium-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-sky.svg" alt="Sky star" />
          <div className="element-name">
            star-small
            <br />
            sky
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-small-dark-blue.svg" alt="Dark Blue star" />
          <div className="element-name">
            star-small
            <br />
            dark-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-medium-brand-blue.svg" alt="Medium Brand Blue star" />
          <div className="element-name">
            star-medium
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-medium-terracotta.svg" alt="Medium Terracotta star" />
          <div className="element-name">
            star-medium
            <br />
            terracotta
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-medium-apricot.svg" alt="Medium Apricot star" />
          <div className="element-name">
            star-medium
            <br />
            apricot
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-large-brand-blue.svg" alt="Large Brand Blue star" />
          <div className="element-name">
            star-large
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/star-xl-brand-blue.svg" alt="XL Brand Blue star" />
          <div className="element-name">
            star-xl
            <br />
            brand-blue
          </div>
        </div>
      </div>

      <h3 id="circles">Circles</h3>

      <p>
        Solid filled circles represent completeness, ROI, and unity. Use for bullet markers, data points, and small
        decorative fills.
      </p>

      <div className="elements-gallery">
        <div className="element-card">
          <img src="/brand/circle-small-brand-blue.svg" alt="Brand Blue circle" />
          <div className="element-name">
            circle-small
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-small-sky.svg" alt="Sky circle" />
          <div className="element-name">
            circle-small
            <br />
            sky
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-small-apricot.svg" alt="Apricot circle" />
          <div className="element-name">
            circle-small
            <br />
            apricot
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-medium-brand-blue.svg" alt="Medium Brand Blue circle" />
          <div className="element-name">
            circle-medium
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-medium-sky.svg" alt="Medium Sky circle" />
          <div className="element-name">
            circle-medium
            <br />
            sky
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-large-brand-blue.svg" alt="Large Brand Blue circle" />
          <div className="element-name">
            circle-large
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/circle-xl-brand-blue.svg" alt="XL Brand Blue circle" />
          <div className="element-name">
            circle-xl
            <br />
            brand-blue
          </div>
        </div>
      </div>

      <h3 id="rings">Rings</h3>

      <p>
        Open rings (stroke-only circles) represent networks, connections, and decentralized infrastructure. Use for
        corner decorations and network visualizations.
      </p>

      <div className="elements-gallery">
        <div className="element-card">
          <img src="/brand/ring-small-brand-blue.svg" alt="Small Brand Blue ring" />
          <div className="element-name">
            ring-small
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-small-apricot.svg" alt="Small Apricot ring" />
          <div className="element-name">
            ring-small
            <br />
            apricot
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-medium-brand-blue.svg" alt="Medium Brand Blue ring" />
          <div className="element-name">
            ring-medium
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-medium-medium-blue.svg" alt="Medium Medium Blue ring" />
          <div className="element-name">
            ring-medium
            <br />
            medium-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-large-brand-blue.svg" alt="Large Brand Blue ring" />
          <div className="element-name">
            ring-large
            <br />
            brand-blue
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-large-terracotta.svg" alt="Large Terracotta ring" />
          <div className="element-name">
            ring-large
            <br />
            terracotta
          </div>
        </div>
        <div className="element-card">
          <img src="/brand/ring-xl-brand-blue.svg" alt="XL Brand Blue ring" />
          <div className="element-name">
            ring-xl
            <br />
            brand-blue
          </div>
        </div>
      </div>

      <h3 id="waves">Waves</h3>

      <p>
        Full-width wave shapes serve as section dividers, footer decorations, and background textures. The master
        library has every wave at solid, 10%, 20%, and 30% opacity in all 7 brand colors.
      </p>

      <div className="wave-gallery">
        <div className="wave-card">
          <img src="/brand/wave-brand-blue.svg" alt="Brand Blue wave (solid)" />
          <div className="wave-label">wave-brand-blue.svg (solid) -- footer backgrounds, hero transitions</div>
        </div>
        <div className="wave-card">
          <img src="/brand/wave-brand-blue-10.svg" alt="Brand Blue wave (10%)" />
          <div className="wave-label">wave-brand-blue-10.svg (10% opacity) -- subtle section dividers</div>
        </div>
        <div className="wave-card">
          <img src="/brand/wave-brand-blue-20.svg" alt="Brand Blue wave (20%)" />
          <div className="wave-label">wave-brand-blue-20.svg (20% opacity) -- medium emphasis dividers</div>
        </div>
        <div className="wave-card dark-bg">
          <img src="/brand/wave-off-white-10.svg" alt="Off-White wave (10%)" />
          <div className="wave-label">wave-off-white-10.svg (10% opacity on Dark Blue) -- dark mode dividers</div>
        </div>
        <div className="wave-card dark-bg">
          <img src="/brand/wave-off-white.svg" alt="Off-White wave (solid)" />
          <div className="wave-label">
            wave-off-white.svg (solid on Dark Blue) -- dark mode section transitions
          </div>
        </div>
      </div>

      <h3 id="decorative-compositions">Decorative Compositions</h3>

      <p>
        Pre-composed groups of stars, circles, and rings for use as hero decorations and section accents. Three
        color temperature variants: brand (blue-dominant), cool (blue + sky), and warm (terracotta + apricot).
        The brand and warm variants both contain Terracotta, so in product UI use the cool variant only.
      </p>

      <div className="composition-grid">
        <div className="composition-card">
          <img src="/brand/decorative-medium-brand.svg" alt="Brand decorative composition" />
          <div className="comp-name">decorative-medium-brand</div>
        </div>
        <div className="composition-card">
          <img src="/brand/decorative-medium-cool.svg" alt="Cool decorative composition" />
          <div className="comp-name">decorative-medium-cool</div>
        </div>
        <div className="composition-card">
          <img src="/brand/decorative-medium-warm.svg" alt="Warm decorative composition" />
          <div className="comp-name">decorative-medium-warm</div>
        </div>
        <div className="composition-card">
          <img src="/brand/decorative-large-brand.svg" alt="Large brand decorative composition" />
          <div className="comp-name">decorative-large-brand</div>
        </div>
      </div>

      <h3 id="element-usage-rules">Element Usage Rules</h3>

      <table>
        <thead>
          <tr>
            <th>Rule</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Max 2 element types</strong>
            </td>
            <td>Never use more than 2 geometric types (e.g., stars + rings) in a single composition</td>
          </tr>
          <tr>
            <td>
              <strong>Asymmetric placement</strong>
            </td>
            <td>Stars must be scattered asymmetrically. Never center or arrange them in a grid</td>
          </tr>
          <tr>
            <td>
              <strong>3-5 stars in a star composition</strong>
            </td>
            <td>Mix sizes (S + M, or S + L). Never use all the same size</td>
          </tr>
          <tr>
            <td>
              <strong>Rings in corners</strong>
            </td>
            <td>Rings work best as corner decorations, partially cropped by the frame</td>
          </tr>
          <tr>
            <td>
              <strong>Waves as dividers</strong>
            </td>
            <td>Waves always span the full width. Use 10% opacity for subtle, solid for strong</td>
          </tr>
          <tr>
            <td>
              <strong>Circles as accents</strong>
            </td>
            <td>Small circles for bullet points and data markers. Never as primary decoration</td>
          </tr>
          <tr>
            <td>
              <strong>Terracotta shapes</strong>
            </td>
            <td>
              Terracotta stars, rings, waves, and the brand / warm compositions are for marketing materials (site,
              decks, social, print, campaigns) only. Product UI (app, dashboard, docs UI) never uses Terracotta
              decoratively
            </td>
          </tr>
          <tr>
            <td>
              <strong>Opacity range</strong>
            </td>
            <td>Decorative elements at 6-30% opacity on light backgrounds. 8-20% on dark backgrounds</td>
          </tr>
        </tbody>
      </table>

      <hr />

      {/* ============================================ */}
      {/* SECTION 4: LOGO USAGE */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/ring-medium-brand-blue.svg" alt="" role="presentation" />
        <h2 id="logo-usage">Logo Usage</h2>
      </div>

      <p>
        The AF logo exists in two forms: the <strong>logomark</strong> (&quot;AF&quot; monogram) and the{' '}
        <strong>wordmark</strong> (full &quot;Alternate Futures&quot; text). When we say &quot;the logo&quot;, we
        mean the full wordmark. The source SVGs (<code>/logo.svg</code>, <code>/wordmark.svg</code>) fill with{' '}
        <code>var(--fill-0, #000000)</code>. Black is only a fallback, not a logo color, so always set the fill to
        the approved logo color for the background (see Approved Backgrounds below).
      </p>

      <h3 id="logo-variants">Logo Variants</h3>

      <div className="logo-grid">
        <div className="logo-card" style={{ background: '#F9F5EE' }}>
          <span className="logo-art logo-art-mark logo-on-light" role="img" aria-label="AF logomark in Brand Blue on Cream" />
          <div className="logo-label">Logomark on Cream</div>
        </div>
        <div className="logo-card" style={{ background: '#000AFF' }}>
          <span className="logo-art logo-art-mark logo-on-dark" role="img" aria-label="AF logomark in white on Brand Blue" />
          <div className="logo-label logo-label-on-dark">Logomark on Brand Blue</div>
        </div>
        <div className="logo-card" style={{ background: '#0000AF' }}>
          <span className="logo-art logo-art-mark logo-on-dark" role="img" aria-label="AF logomark in white on Dark Blue" />
          <div className="logo-label logo-label-on-dark">Logomark on Dark Blue</div>
        </div>
      </div>

      <div className="logo-grid logo-grid-wordmark" role="region" aria-label="Full wordmarks at 280 pixels" tabIndex={0}>
        <div className="logo-card" style={{ background: '#F9F5EE' }}>
          <span className="logo-art logo-art-wordmark logo-on-light" role="img" aria-label="Alternate Futures wordmark in Brand Blue on Cream" />
          <div className="logo-label">Full Wordmark on Cream (280px)</div>
        </div>
        <div className="logo-card" style={{ background: '#000AFF' }}>
          <span className="logo-art logo-art-wordmark logo-on-dark" role="img" aria-label="Alternate Futures wordmark in white on Brand Blue" />
          <div className="logo-label logo-label-on-dark">Full Wordmark on Brand Blue (280px)</div>
        </div>
        <div className="logo-card" style={{ background: '#0A0A0A' }}>
          <span className="logo-art logo-art-wordmark logo-on-dark" role="img" aria-label="Alternate Futures wordmark in white on near-black" />
          <div className="logo-label logo-label-on-dark">Full Wordmark on Dark (280px)</div>
        </div>
        <div className="logo-card logo-card-white">
          <span className="logo-art logo-art-wordmark logo-on-light" role="img" aria-label="Alternate Futures wordmark in Brand Blue on white" />
          <div className="logo-label">Full Wordmark on White, co-branding only (280px)</div>
        </div>
      </div>

      <h3 id="clear-space">Clear Space</h3>

      <p>
        The minimum clear space around the logo is equal to the height of the &quot;F&quot; in the logomark. No text,
        images, or other design elements should intrude into this space.
      </p>

      <div className="clearspace-demo">
        <div className="clearspace-box">
          <span className="cs-label cs-top">1x height of &quot;F&quot;</span>
          <span className="cs-label cs-right">1x</span>
          <span className="cs-label cs-bottom">1x</span>
          <span className="cs-label cs-left">1x</span>
          <span className="logo-art logo-art-mark logo-on-light logo-art-clearspace" role="img" aria-label="AF logomark with clear space" />
        </div>
      </div>

      <h3 id="minimum-size">Minimum Size</h3>

      <p>
        <strong>The logo is at least 280px wide.</strong> Wherever the full wordmark is &quot;the logo&quot; (site
        headers, decks, documents, social cards, partner pages), render it at 280px wide or larger. Never squish it to
        fit a smaller slot.
      </p>

      <p>
        <strong>Where 280px won&apos;t fit, use the AF logomark instead.</strong> Navigation bars, favicons, avatars,
        app chrome, and other tight spaces get the logomark, not a shrunken wordmark.
      </p>

      <p>
        <strong>Legibility floors.</strong> These are technical limits, not targets. Below them, the letterforms
        become illegible:
      </p>

      <ul>
        <li>
          <strong>Logomark:</strong> never below 24px wide (digital), 10mm (print)
        </li>
        <li>
          <strong>Wordmark:</strong> never below 120px wide (digital), 40mm (print)
        </li>
      </ul>

      <h3 id="approved-backgrounds">Approved Backgrounds</h3>

      <p>The logo may be placed on:</p>

      <table>
        <thead>
          <tr>
            <th>Background</th>
            <th>Logo Color</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Cream <code>#F9F5EE</code>
            </td>
            <td>
              Brand Blue <code>#000AFF</code>
            </td>
            <td>Default / primary usage</td>
          </tr>
          <tr>
            <td>
              White <code>#FFFFFF</code>
            </td>
            <td>
              Brand Blue <code>#000AFF</code>
            </td>
            <td>Acceptable for partner co-branding. Never as a page background</td>
          </tr>
          <tr>
            <td>
              Brand Blue <code>#000AFF</code>
            </td>
            <td>
              White <code>#FFFFFF</code>
            </td>
            <td>Hero sections, branded materials</td>
          </tr>
          <tr>
            <td>
              Dark Blue <code>#0000AF</code>
            </td>
            <td>
              White <code>#FFFFFF</code>
            </td>
            <td>Dark mode, footer</td>
          </tr>
          <tr>
            <td>
              Black <code>#0A0A0A</code>
            </td>
            <td>
              White <code>#FFFFFF</code>
            </td>
            <td>Dark mode only</td>
          </tr>
        </tbody>
      </table>

      <div className="brand-callout brand-callout-danger">
        <div className="brand-callout-title">Logo Prohibitions</div>
        <ul>
          <li>Never apply drop shadows, glows, outlines, or bevels to the logo</li>
          <li>Never rotate, skew, stretch, or compress the logo</li>
          <li>Never place the logo on busy photographic backgrounds</li>
          <li>Never change the logo colors to non-brand colors</li>
          <li>Never rearrange or separate the &quot;A&quot; and &quot;F&quot; letterforms</li>
          <li>
            Never use the old <code>#0026FF</code> color in the logo
          </li>
        </ul>
      </div>

      <hr />

      {/* ============================================ */}
      {/* SECTION 5: BRAND VOICE & TONE */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/star-small-apricot.svg" alt="" role="presentation" />
        <h2 id="brand-voice">Brand Voice &amp; Tone</h2>
      </div>

      <p>
        The AF brand voice is how we sound in every written communication -- docs, blog posts, social media, support
        conversations, and investor materials. It should feel like a conversation with a technically brilliant
        friend who respects your time.
      </p>

      <h3 id="voice-traits">Voice Traits</h3>

      <div className="voice-grid">
        <div className="voice-card">
          <div className="voice-trait">Technical but Accessible</div>
          <div className="voice-desc">
            We write for developers but never assume everyone has the same background. Explain concepts when they
            first appear. Provide runnable examples, not just theory.
          </div>
        </div>
        <div className="voice-card">
          <div className="voice-trait">Confident, Not Arrogant</div>
          <div className="voice-desc">
            We are proud of what we have built but honest about what is still in progress. &quot;We are building the
            future of cloud&quot; -- not &quot;we are better than everyone.&quot;
          </div>
        </div>
        <div className="voice-card">
          <div className="voice-trait">Honest About Limitations</div>
          <div className="voice-desc">
            If a feature is in beta, say so. If there is a known issue, document it. Developers trust transparent
            platforms. They abandon ones that hide problems.
          </div>
        </div>
        <div className="voice-card">
          <div className="voice-trait">Developer-to-Developer</div>
          <div className="voice-desc">
            Write as one builder to another. Skip the corporate voice. Use &quot;you&quot; and &quot;we.&quot; Show
            the actual terminal output. Include error messages and how to fix them.
          </div>
        </div>
        <div className="voice-card">
          <div className="voice-trait">Warm, Not Corporate</div>
          <div className="voice-desc">
            Our cream backgrounds and apricot accents are not decorative -- they signal that this platform welcomes
            you. The voice should match: helpful, patient, and human.
          </div>
        </div>
        <div className="voice-card">
          <div className="voice-trait">Precise and Scannable</div>
          <div className="voice-desc">
            Developers scan, then read. Lead with the answer. Use bullet points for lists. Put commands in code
            blocks. Make every paragraph earn its place.
          </div>
        </div>
      </div>

      <h3 id="tone-spectrum">Tone Spectrum</h3>

      <p>The same voice can shift tone depending on context:</p>

      <table>
        <thead>
          <tr>
            <th>Context</th>
            <th>Tone</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Documentation</strong>
            </td>
            <td>Instructional, precise, neutral</td>
            <td>
              &quot;Run <code>acc services deploy</code> to deploy your service. The CLI follows the deployment and
              prints your service URL when it is live.&quot;
            </td>
          </tr>
          <tr>
            <td>
              <strong>Blog posts</strong>
            </td>
            <td>Conversational, informative</td>
            <td>
              &quot;We shipped a big update this week -- here is what changed and why it matters for your
              workflow.&quot;
            </td>
          </tr>
          <tr>
            <td>
              <strong>Error messages</strong>
            </td>
            <td>Helpful, never blaming</td>
            <td>
              &quot;Deployment failed: the build command exited with code 1. Check your package.json
              scripts.&quot;
            </td>
          </tr>
          <tr>
            <td>
              <strong>Social media</strong>
            </td>
            <td>Energetic, concise</td>
            <td>
              &quot;Where do you want your next deployment to run? Compare your options in Alternate Clouds.&quot;
            </td>
          </tr>
          <tr>
            <td>
              <strong>Investor materials</strong>
            </td>
            <td>Confident, sourced</td>
            <td>
              &quot;[Metric] went from [X] to [Y] between [date] and [date] (source: [system of record]).&quot;{' '}
              <em>(Illustrative. Never invent or overstate figures for buyers or investors.)</em>
            </td>
          </tr>
          <tr>
            <td>
              <strong>Community/Discord</strong>
            </td>
            <td>Casual, supportive</td>
            <td>
              &quot;Good question! That is a known issue in v0.9.2 -- here is the workaround until the fix
              ships.&quot;
            </td>
          </tr>
        </tbody>
      </table>

      <h3 id="terminology">Terminology</h3>

      <p>
        Always use these standard terms. The company is <strong>Alternate Futures</strong> (then &quot;AF&quot;). The
        product is <strong>Alternate Clouds</strong> on first or formal mention, then &quot;Clouds&quot;.
      </p>

      <table>
        <thead>
          <tr>
            <th>Term</th>
            <th>Usage</th>
            <th>Avoid</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Alternate Futures</strong>
            </td>
            <td>Full company name (first mention in any document)</td>
            <td>&quot;Alt Futures&quot;, &quot;AltFut&quot;, &quot;A.F.&quot;</td>
          </tr>
          <tr>
            <td>
              <strong>AF</strong>
            </td>
            <td>Acceptable abbreviation after first mention</td>
            <td>Any other abbreviation</td>
          </tr>
          <tr>
            <td>
              <strong>Alternate Clouds</strong>
            </td>
            <td>Full product name (first or formal mention)</td>
            <td>&quot;AF Cloud&quot; or &quot;Alternate Cloud&quot;</td>
          </tr>
          <tr>
            <td>
              <strong>Clouds</strong>
            </td>
            <td>Product name after first mention</td>
            <td>&quot;the AF cloud&quot;</td>
          </tr>
          <tr>
            <td>
              <code>acc</code>
            </td>
            <td>
              The Clouds CLI, published on npm as <code>@alternatefutures/acc</code> (e.g.{' '}
              <code>acc services deploy</code>)
            </td>
            <td>
              <code>af</code> (old binary name), <code>@alternatefutures/cli</code> (abandoned package)
            </td>
          </tr>
          <tr>
            <td>
              <strong>Market-capture claims</strong>
            </td>
            <td>Banned phrase. Never use, in any context</td>
            <td>&quot;AF captured the vacuum&quot; (unsupported market-capture claim)</td>
          </tr>
          <tr>
            <td>
              <strong>deploy</strong>
            </td>
            <td>Lowercase verb for the deployment action</td>
            <td>&quot;push&quot;, &quot;ship&quot;, &quot;launch&quot; (in technical docs)</td>
          </tr>
          <tr>
            <td>
              <strong>site</strong>
            </td>
            <td>A static website deployment</td>
            <td>&quot;app&quot; (when referring to static hosting)</td>
          </tr>
          <tr>
            <td>
              <strong>function</strong>
            </td>
            <td>A serverless cloud function</td>
            <td>&quot;lambda&quot;, &quot;endpoint&quot;</td>
          </tr>
          <tr>
            <td>
              <strong>agent</strong>
            </td>
            <td>An AI agent deployment</td>
            <td>&quot;bot&quot;, &quot;model&quot; (when referring to hosted agents)</td>
          </tr>
          <tr>
            <td>
              <strong>hybrid-cloud AI infrastructure</strong>
            </td>
            <td>Lead description for the website</td>
            <td>Use &quot;decentralized&quot; only when describing a specific decentralized component.</td>
          </tr>
        </tbody>
      </table>

      <hr />

      {/* ============================================ */}
      {/* SECTION 6: DO / DON'T */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/ring-medium-brand-blue.svg" alt="" role="presentation" />
        <h2 id="dos-and-donts">Do&apos;s and Don&apos;ts</h2>
      </div>

      <h3 id="color-usage">Color Usage</h3>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use Brand Blue <code>#000AFF</code> as the primary accent on every page and composition. It is the
            anchor of the visual system.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Use <code>#0026FF</code>, <code>#0000FF</code>, or any other blue as a substitute. <code>#0026FF</code>{' '}
            sits at hue 231, 7 degrees off Brand Blue&apos;s 238. The shift is visible and off-brand.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Layer Off White <code>#F9F5EE</code> sections and cards on Page <code>#FAF8F5</code>.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Use pure white <code>#FFFFFF</code> as a page background. It looks sterile and clashes with the warm
            palette. White is only for card surfaces on Cream, text on dark surfaces, and as a co-branding logo
            background.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use Terracotta for a stat or short heading on a light website card. On product interfaces, reserve it for alerts.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Use Terracotta for body text, primary buttons, or active states, anywhere. In product UI (app,
            dashboard, docs UI) never use it decoratively. There, it is the alert color only.
          </div>
        </div>
      </div>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use Ink <code>#2B2B41</code> for light-mode paragraphs and Dark Blue for headings.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Use low-contrast pastels for small text on Off White.
          </div>
        </div>
      </div>

      <h3 id="typography-1">Typography</h3>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use Instrument Serif Regular for website display titles, product titles and editorial questions.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Use Instrument Serif for paragraphs, buttons, form controls or navigation.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use JetBrains Mono for all code. Enable ligatures (<code>font-feature-settings: &apos;liga&apos; 1,
            &apos;calt&apos; 1</code>) for enhanced readability.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Fall back to system monospace fonts like Menlo, Monaco, or Courier. JetBrains Mono is part of the brand
            experience.
          </div>
        </div>
      </div>

      <h3 id="geometric-elements-1">Geometric Elements</h3>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Scatter stars asymmetrically at mixed sizes (3-5 per composition). The organic randomness creates visual
            energy.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Arrange geometric elements in a grid, line them up symmetrically, or center them. That kills the
            dynamic, organic quality of the brand.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use max 2 geometric element types per composition (e.g., stars + rings, or waves + circles). Restraint
            creates elegance.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Mix stars, circles, rings, and waves all at once. More than 2 types creates visual noise, not visual
            identity.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Use only SVGs from the approved asset library (<code>/brand/</code> directory). These are
            precision-crafted to the brand specifications.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Create custom geometric elements, use emoji as visual substitutes, or source shapes from icon libraries.
            The brand shapes are not generic.
          </div>
        </div>
      </div>

      <h3 id="voice-and-content">Voice and Content</h3>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Position Akash, IPFS, Filecoin, Arweave, and ICP as valued infrastructure partners. Their strength is our
            strength.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Criticize, compare negatively, or dismiss any decentralized infrastructure partner. We are building on
            top of their work.
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Acknowledge beta status, known issues, and work-in-progress features explicitly. Developers trust
            transparency.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Overstate capabilities, claim production-readiness before it is true, or use superlatives like &quot;the
            best&quot; or &quot;the most powerful.&quot;
          </div>
        </div>
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Show real CLI output, actual error messages, and working code examples. Developers verify claims by
            trying them.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Present a concept rendering as evidence of a deployed product.
          </div>
        </div>
      </div>

      <h3 id="photography-and-imagery">Photography and Imagery</h3>

      <div className="dodont-grid">
        <div className="dodont-card do-card">
          <div className="dodont-label">DO</div>
          <div className="dodont-text">
            Choose a photograph when the place or object matters. Use an illustration to explain a relationship or process.
          </div>
        </div>
        <div className="dodont-card dont-card">
          <div className="dodont-label">DON&apos;T</div>
          <div className="dodont-text">
            Add a stock image or decorative diagram that repeats the headline without adding information.
          </div>
        </div>
      </div>

      <hr />

      {/* ============================================ */}
      {/* SECTION 7: DARK MODE */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/star-small-medium-blue.svg" alt="" role="presentation" />
        <h2 id="dark-mode">Dark Mode</h2>
      </div>

      <p>
        Dark mode is not an inversion -- it is an adaptation. The brand guidelines specify Dark Blue{' '}
        <code>#0000AF</code> as the immersive background color. For extended reading (documentation), we use
        near-black <code>#0A0A0A</code> for reduced eye strain, reserving Dark Blue for footer, hero, and emphasis
        sections.
      </p>

      <h3 id="dark-mode-palette">Dark Mode Palette</h3>

      <table>
        <thead>
          <tr>
            <th>Role</th>
            <th>Light Mode</th>
            <th>Dark Mode</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Page background</td>
            <td>
              Page <code>#FAF8F5</code>
            </td>
            <td>
              Near-black <code>#0A0A0A</code>
            </td>
          </tr>
          <tr>
            <td>Card/surface background</td>
            <td>
              Off White <code>#F9F5EE</code>
            </td>
            <td>
              Dark surface <code>#141414</code>
            </td>
          </tr>
          <tr>
            <td>Primary interactive</td>
            <td>
              Brand Blue <code>#000AFF</code>
            </td>
            <td>
              Medium Blue <code>#A5B2FF</code>
            </td>
          </tr>
          <tr>
            <td>Primary hover</td>
            <td>
              <code>#0008CC</code>
            </td>
            <td>
              <code>#B8C3FF</code>
            </td>
          </tr>
          <tr>
            <td>Alert (warnings, urgency, cost)</td>
            <td>
              Terracotta <code>#BE4200</code>
            </td>
            <td>
              Apricot <code>#FFC7AA</code> text and borders; Terracotta <code>#BE4200</code> fills
            </td>
          </tr>
          <tr>
            <td>Warm accent (non-alert)</td>
            <td>
              Apricot <code>#FFC7AA</code>
            </td>
            <td>
              Apricot <code>#FFC7AA</code>
            </td>
          </tr>
          <tr>
            <td>Footer / emphasis bg</td>
            <td>
              Brand Blue <code>#000AFF</code>
            </td>
            <td>
              Dark Blue <code>#0000AF</code>
            </td>
          </tr>
          <tr>
            <td>Headings</td>
            <td>
              Dark Blue <code>#0000AF</code>
            </td>
            <td>
              Cream <code>#F9F5EE</code>
            </td>
          </tr>
          <tr>
            <td>Body text</td>
            <td>
              Ink <code>#2B2B41</code>
            </td>
            <td>
              Cream <code>#F9F5EE</code>
            </td>
          </tr>
          <tr>
            <td>Geometric elements</td>
            <td>
              Brand Blue at 6-30% opacity. Terracotta shapes in marketing materials only, never in product UI
            </td>
            <td>
              Off-White or Medium Blue at 8-20% opacity. Terracotta shapes in marketing materials only, never in
              product UI
            </td>
          </tr>
        </tbody>
      </table>

      <h3 id="dark-mode-geometric-elements">Dark Mode Geometric Elements</h3>

      <p>All geometric brand elements need dark mode variants:</p>

      <table>
        <thead>
          <tr>
            <th>Light Mode Asset</th>
            <th>Dark Mode Treatment</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>star-*-brand-blue.svg</code>
            </td>
            <td>
              Use <code>star-*-off-white.svg</code> or <code>filter: brightness(3)</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>ring-*-brand-blue.svg</code>
            </td>
            <td>
              Apply <code>filter: brightness(3) saturate(0.5)</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>wave-brand-blue-*.svg</code>
            </td>
            <td>
              Use <code>wave-off-white-*.svg</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>decorative-*-brand.svg</code>
            </td>
            <td>
              Use <code>decorative-*-cool.svg</code> or apply <code>filter: brightness(2)</code>
            </td>
          </tr>
        </tbody>
      </table>

      <hr />

      {/* ============================================ */}
      {/* SECTION 8: ASSET LIBRARY */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/circle-small-brand-blue.svg" alt="" role="presentation" />
        <h2 id="asset-library">Asset Library</h2>
      </div>

      <h3 id="full-svg-inventory">Full SVG Inventory</h3>

      <p>
        The master brand asset library contains <strong>124 geometric SVGs plus 2 logos (126 files)</strong>,
        organized by type. This docs site ships a <strong>38-asset subset</strong> in <code>public/brand/</code> (14
        stars, 7 circles, 7 rings, 6 waves, 4 decorative groups).
      </p>

      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Count</th>
            <th>Sizes</th>
            <th>Colors</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Stars</strong>
            </td>
            <td>28</td>
            <td>S (24px), M (48px), L (96px), XL (144px)</td>
            <td>7 brand colors</td>
          </tr>
          <tr>
            <td>
              <strong>Circles</strong>
            </td>
            <td>28</td>
            <td>S (24px), M (48px), L (96px), XL (144px)</td>
            <td>7 brand colors</td>
          </tr>
          <tr>
            <td>
              <strong>Rings</strong>
            </td>
            <td>28</td>
            <td>S (24px), M (48px), L (96px), XL (144px)</td>
            <td>7 brand colors</td>
          </tr>
          <tr>
            <td>
              <strong>Waves</strong>
            </td>
            <td>28</td>
            <td>Full-width (1920px)</td>
            <td>7 colors x (solid + 10% + 20% + 30% opacity)</td>
          </tr>
          <tr>
            <td>
              <strong>Decorative Groups</strong>
            </td>
            <td>12</td>
            <td>S, M, L, XL</td>
            <td>brand, cool, warm variants</td>
          </tr>
          <tr>
            <td>
              <strong>Logos</strong>
            </td>
            <td>2</td>
            <td>Logomark (35x32), Wordmark (600x139)</td>
            <td>
              Fill via <code>var(--fill-0)</code> (falls back to black; always set it)
            </td>
          </tr>
          <tr>
            <td>
              <strong>Total</strong>
            </td>
            <td>
              <strong>124 + 2 logos = 126</strong>
            </td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <h3 id="file-naming-convention">File Naming Convention</h3>

      <pre>
        <code>{fileNamingConvention}</code>
      </pre>

      <p>Where:</p>

      <ul>
        <li>
          <strong>type:</strong> <code>star</code>, <code>circle</code>, <code>ring</code>, <code>wave</code>,{' '}
          <code>decorative</code>
        </li>
        <li>
          <strong>size:</strong> <code>small</code>, <code>medium</code>, <code>large</code>, <code>xl</code>
        </li>
        <li>
          <strong>color:</strong> <code>brand-blue</code>, <code>dark-blue</code>, <code>medium-blue</code>,{' '}
          <code>terracotta</code>, <code>apricot</code>, <code>sky</code>, <code>off-white</code>
        </li>
        <li>
          <strong>opacity suffix (waves only):</strong> <code>-10</code>, <code>-20</code>, <code>-30</code> (omit
          for solid)
        </li>
      </ul>

      <p>
        Examples: <code>star-small-brand-blue.svg</code>, <code>wave-terracotta-20.svg</code>,{' '}
        <code>decorative-large-warm.svg</code> (the last two are in the master library only)
      </p>

      <h3 id="source-of-truth">Source of Truth</h3>

      <ul>
        <li>
          <a href={figma + '110-621'}>V4 website</a> and <a href={figma + '142-789'}>color palette</a>
          {' '}by Amy Lynn Taylor, December 2026
        </li>
        <li>
          Master logos and geometric artwork in{' '}
          <a href="https://www.figma.com/design/wmHC1PQgGehvppFrQnJwW0/AF-Branding-2026">AF-Branding-2026</a>
        </li>
        <li>
          <strong>SVG source directory (master library):</strong> <code>admin/docs/pitch-deck/assets/</code>
        </li>
        <li>
          <strong>Docs public assets (38-asset subset):</strong> <code>public/brand/</code>
        </li>
      </ul>

      <hr />

      {/* ============================================ */}
      {/* SECTION 9: QUICK REFERENCE */}
      {/* ============================================ */}

      <div className="section-header">
        <img src="/brand/star-small-brand-blue.svg" alt="" role="presentation" />
        <h2 id="quick-reference">Quick Reference</h2>
      </div>

      <h3 id="brand-compliance-checklist">Brand Compliance Checklist</h3>

      <p>Use this checklist before publishing any external-facing material:</p>

      <ul className="checklist">
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Color</strong> Is Brand Blue present? Does body copy use Ink on light sections?
            Are the exploratory greens confined to approved uses?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Typography</strong> Are website display titles in Instrument Serif Regular, body and controls
            in Instrument Sans, and code in JetBrains Mono?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Illustration</strong> Can readers explain the picture from its labels or alt text at phone width?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Element check:</strong> Geometric elements from approved SVG library only? Max 2 types per
            composition?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Logo check:</strong> Full wordmark at least 280px wide, or the logomark where it won&apos;t fit?
            Correct clear space? Correct color on correct background? No modifications?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Tone check:</strong> Developer-to-developer voice? Technical but accessible? Honest about
            limitations? Every number cited and dated?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Naming check:</strong> &quot;Alternate Clouds&quot; on first mention, then
            &quot;Clouds&quot;? CLI commands use <code>acc</code>?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Partner check:</strong> Akash, IPFS, Filecoin, Arweave, ICP positioned positively?
          </span>
        </li>
        <li>
          <input type="checkbox" disabled />
          <span>
            <strong>Dark mode check:</strong> Medium Blue for primary interactive? Off-white geometric elements?
            Proper contrast ratios?
          </span>
        </li>
      </ul>

      <h3 id="css-import-snippet">Self-hosted web fonts</h3>
      <p>
        Place licensed WOFF2 files in your site’s <code>/fonts/</code> directory and update the paths
        if your filenames differ. Keep the font licenses with the files.
      </p>
      <FontSnippet />

      <h3 id="contact">Contact</h3>

      <p>
        Brand questions and compliance reviews go to <strong>Amy Lynn Taylor</strong>, Founding Product Designer.
      </p>

      <hr />

      <div style={{ textAlign: 'center', padding: '32px 0', opacity: 0.4 }}>
        <img
          src="/brand/star-small-brand-blue.svg"
          alt=""
          role="presentation"
          style={{ display: 'inline-block', width: '12px', margin: '0 8px' }}
        />
        <img
          src="/brand/star-small-brand-blue.svg"
          alt=""
          role="presentation"
          style={{ display: 'inline-block', width: '8px', margin: '0 8px' }}
        />
        <img
          src="/brand/star-small-brand-blue.svg"
          alt=""
          role="presentation"
          style={{ display: 'inline-block', width: '12px', margin: '0 8px' }}
        />
      </div>
    </div>
  );
}
