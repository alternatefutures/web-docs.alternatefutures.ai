'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { accents, blues, figma, fontCSS, greens, heroSky, hexToHsl, hexToRgb, neutrals, shadow, sky, tokens, typeScale, type Swatch } from './v4';

function CopyButton({ value, label, short = false }: { value: string; label: string; short?: boolean }) {
  const [result, setResult] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setResult('copied');
    } catch {
      setResult('error');
    }
    timer.current = setTimeout(() => setResult('idle'), 3500);
  }

  return (
    <div className="v4-action">
      <button type="button" className="v4-copy" onClick={copy} aria-label={`Copy ${label}`}>
        {result === 'copied' ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />}
        {result === 'copied' ? 'Copied' : short ? 'Copy' : `Copy ${label}`}
      </button>
      <span role="status" className={result === 'error' ? 'v4-error' : 'sr-only'}>
        {result === 'copied' && `Copied ${label}`}
        {result === 'error' && 'Select the text and copy it manually.'}
      </span>
    </div>
  );
}

function Swatches({ colors }: { colors: Swatch[] }) {
  return (
    <div className="v4-swatches">
      {colors.map(({ key, name, hex, use }) => (
        <div key={key} className="v4-swatch">
          <div className="v4-swatch-color" style={{ background: hex }} />
          <div className="v4-swatch-info">
            <strong>{name}</strong>
            <div className="v4-swatch-value">
              <code>{hex}</code>
              <CopyButton value={hex} label={`${name} hex ${hex}`} short />
            </div>
            <span>{use}</span>
            <details className="v4-models">
              <summary>RGB and HSL</summary>
              <div>RGB {hexToRgb(hex)}</div>
              <div>HSL {hexToHsl(hex)}</div>
            </details>
          </div>
        </div>
      ))}
    </div>
  );
}

function Snippet({ label, value }: { label: string; value: string }) {
  return (
    <div className="v4-snippet">
      <CopyButton value={value} label={label} />
      <pre tabIndex={0} aria-label={label}><code>{value}</code></pre>
    </div>
  );
}

export function FontSnippet() {
  return <Snippet label="font CSS" value={fontCSS} />;
}

export function WebsiteGuide() {
  return (
    <>
      <header className="v4-masthead" style={{ background: heroSky }}>
        <span className="v4-label">Alternate Futures</span>
        <h1>Brand guide</h1>
        <p>Color, type and illustration for the website and Dispatches from the future.</p>
        <img className="v4-wave" src="/brand/wave-brand-blue-10.svg" alt="" />
      </header>
      <nav className="v4-index" aria-label="Brand guide sections">
        <a href="#color-palette">Color</a>
        <a href="#typography">Type</a>
        <a href="#editorial-illustration">Illustration</a>
        <a href="#geometric-elements">Shapes</a>
        <a href="#logo-usage">Logos</a>
        <a href="#brand-voice">Voice</a>
        <a href="#dark-mode">Dark mode</a>
        <a href="#asset-library">Assets</a>
        <a href="#quick-reference">Checklist</a>
      </nav>

      <div className="section-header"><h2 id="color-palette">Color palette</h2></div>
      <p>
        Use the <a href={figma + '142-789'}>V4 palette</a> for public pages and illustrations.
        Begin with a light ground and Ink for reading. Give Brand Blue a clear job, such as the link
        you want a reader to follow. Use the copy buttons to take a hex value or the <a href="#css-variables-reference">CSS variables</a>.
      </p>
      <h3 id="primary-colors">Blues</h3>
      <Swatches colors={blues} />
      <h3 id="secondary-colors">Neutrals</h3>
      <Swatches colors={neutrals} />
      <h3 id="accents">Accents</h3>
      <Swatches colors={accents} />

      <h3 id="hero-sky">Hero sky</h3>
      <p>
        The sky at the top of this guide uses four stops and a warm glow low on the left.
        The solid Sky swatch above belongs to the <a href={figma + '110-684'}>product lineup</a>.
      </p>
      <Swatches colors={sky} />
      <CopyButton value={heroSky} label="sky gradient" />

      <h3 id="color-combinations">Color combinations</h3>
      <div className="v4-pairings">
        <div style={{ background: '#000AFF', color: '#FFFFFF' }}>White on Brand Blue</div>
        <div style={{ background: '#0000AF', color: '#FFC7AA' }}>Apricot on Dark Blue</div>
        <div style={{ background: '#C8E0E4', color: '#0000AF' }}>Dark Blue on Sky</div>
        <div style={{ background: '#F9F5EE', color: '#2B2B41' }}>Ink on Off White</div>
      </div>
      <p>
        Put Medium Blue captions on Dark Blue. Use Terracotta for a short label on Off White.
        Keep long passages in Ink on a light background. In dashboards and documentation controls,
        reserve Terracotta for warnings.
      </p>

      <h3 id="effects">Card shadow</h3>
      <p>
        On dark sections, use <code>#00001F</code> at 45% opacity beneath a card or headline cutout.
        Keep the logo flat.
      </p>
      <Snippet label="shadow CSS" value={`box-shadow: ${shadow};`} />
      <details className="v4-exploration">
        <summary>Green explorations · pending approval</summary>
        <p>
          Figma marks the Community Compute greens and grass samples as exploratory. Keep them in their
          original scenes until the design team approves wider use. They are excluded from the CSS below.
        </p>
        <Swatches colors={greens} />
      </details>
      <h3 id="css-variables-reference">CSS variables</h3>
      <Snippet label="website CSS" value={tokens} />

      <div className="section-header"><h2 id="typography">Typography</h2></div>
      <p>
        Use the scale from the <a href={figma + '110-633'}>hero</a>, <a href={figma + '110-683'}>platform
        section</a> and <a href={figma + '110-684'}>product cards</a>. The scale below is for the 1440 px
        desktop design. On a phone, reduce the title size and let it wrap before shrinking any labels.
      </p>
      <div className="v4-specimen">
        <span className="v4-label">The platform</span>
        <div className="v4-display">One control plane for hybrid-cloud AI.</div>
        <p>Choose where to run your services and which providers to use.</p>
      </div>
      <h3 id="instrument-serif-accent">Instrument Serif</h3>
      <p>
        Use the upright regular face for the main idea. Give a hero, section or product title
        its own line. Keep headlines in sentence case and avoid synthetic bold.
      </p>
      <h3 id="instrument-sans-primary">Instrument Sans</h3>
      <p>
        Use regular for paragraphs, semibold for buttons and uppercase section labels,
        and bold for diagram labels. Keep navigation and form controls in Sans.
      </p>
      <h3 id="jetbrains-mono-code">JetBrains Mono</h3>
      <p>
        Use the documentation typeface for code such as <code>acc services list</code>, command
        output and technical values.
      </p>
      <h3 id="type-scale">Desktop type scale</h3>
      <table>
        <thead>
          <tr><th>Role</th><th>Face and weight</th><th>Size (px)</th><th>Line height</th><th>Tracking and case</th></tr>
        </thead>
        <tbody>
          {typeScale.map(([role, face, size, leading, tracking]) => (
            <tr key={role}>
              <th scope="row">{role}</th><td>{face}</td><td>{size}</td><td>{leading}</td><td>{tracking}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="section-header"><h2 id="editorial-illustration">Editorial illustration</h2></div>
      <p>
        Start with the decision the reader needs to understand. If a diagram shows a choice,
        give it a common starting point, name each option and identify who chooses.
        Stack components only when one actually depends on another.
      </p>
      <figure className="v4-example">
        <div className="v4-plate">
          <span className="v4-label">Deployment</span>
          <div className="v4-question">Where should the workload run?</div>
          <div className="v4-branch">
            <strong>Your team chooses</strong>
            <div className="v4-options">
              <span>On your hardware</span>
              <span>At a cloud provider</span>
            </div>
          </div>
        </div>
        <figcaption>
          A single question leads to two equally weighted options. The labels explain the choice
          even when you remove the connecting lines.
        </figcaption>
      </figure>
      <ul>
        <li>Give the headline one idea. Use direct labels and keep supporting detail in the article.</li>
        <li>Use a line for a connection and an arrow for direction. Leave decorative shapes out of the reading path.</li>
        <li>Label any illustration of a proposed system as a concept. Show measured results only when you can cite them.</li>
        <li>Keep labels horizontal. Check the graphic at phone width, in grayscale and with motion turned off.</li>
        <li>Write alt text that describes what changes and who makes the decision. Leave decorative images out of the reading order.</li>
      </ul>
      <hr />
    </>
  );
}
