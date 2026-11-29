'use client';

import React from 'react';
import RealMap from '@/components/RealMap';

export default function ContactFinal() {
  return (
    <div
      className="demo02-canvas section-padding"
      style={{
        backgroundColor: '#ffffff',
        minHeight: '85vh',
        paddingTop: '2.5rem',
        paddingBottom: '6rem',
      }}
    >
      <div className="container">
        {/* Title */}
        <div style={{ marginBottom: '40px' }}>
          <h1
            style={{
              fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
              fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
              fontWeight: 700,
              color: '#111111',
              letterSpacing: '0.01em',
              margin: '0 0 0.5rem 0',
            }}
          >
            Let’s Talk Design!
          </h1>
          <p
            style={{
              fontFamily: "var(--font-mono, 'Space Mono', monospace)",
              fontSize: '0.82rem',
              color: '#666666',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Let’s create meaningful spaces together.
          </p>
        </div>

        {/* Contact Grid Panels */}
        <div className="demo02-contact-grid">
          {/* Left Column: Direct Inquiries Panel */}
          <div className="demo02-contact-panel">
            <div className="demo02-panel-head">
              <span className="demo02-red-mark">■</span>
              <span>EMAIL</span>
            </div>

            <div className="demo02-panel-content">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '26px' }}>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono, 'Space Mono', monospace)",
                      fontSize: '0.72rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#941B1B',
                      fontWeight: 700,
                      marginBottom: '6px',
                    }}
                  >
                    GENERAL ENQUIRIES:
                  </div>
                  <a
                    href="mailto:studiode.pthindia@gmail.com"
                    className="demo02-contact-email"
                    style={{
                      fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
                      fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
                      fontWeight: 700,
                      wordBreak: 'break-word',
                    }}
                  >
                    studiode.pthindia@gmail.com
                  </a>
                  <p
                    style={{
                      fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
                      fontSize: '0.88rem',
                      color: '#555555',
                      lineHeight: 1.6,
                      margin: '8px 0 0 0',
                    }}
                  >
                    We welcome enquiries regarding urban design initiatives, architectural or interior design projects and collaborative opportunities.
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono, 'Space Mono', monospace)",
                      fontSize: '0.72rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#941B1B',
                      fontWeight: 700,
                      marginBottom: '6px',
                    }}
                  >
                    CAREERS & ACADEMIC INTERNSHIPS:
                  </div>
                  <a
                    href="mailto:careersatstudiode.pth@gmail.com"
                    className="demo02-contact-email"
                    style={{
                      fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
                      fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
                      fontWeight: 700,
                      wordBreak: 'break-word',
                    }}
                  >
                    careersatstudiode.pth@gmail.com
                  </a>
                  <p
                    style={{
                      fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
                      fontSize: '0.88rem',
                      color: '#555555',
                      lineHeight: 1.6,
                      margin: '8px 0 0 0',
                    }}
                  >
                    Portfolios (PDF under 10MB) for architects, urban designers and architectural interns.
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono, 'Space Mono', monospace)",
                      fontSize: '0.72rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#941B1B',
                      fontWeight: 700,
                      marginBottom: '6px',
                    }}
                  >
                    VENDORS & SUPPLIERS:
                  </div>
                  <a
                    href="mailto:connectatstudiode.pth@gmail.com"
                    className="demo02-contact-email"
                    style={{
                      fontFamily: "var(--font-typewriter, 'Courier Prime', monospace)",
                      fontSize: 'clamp(1.05rem, 1.8vw, 1.35rem)',
                      fontWeight: 700,
                      wordBreak: 'break-word',
                    }}
                  >
                    connectatstudiode.pth@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Map Panel */}
          <div className="demo02-contact-panel">
            <div className="demo02-panel-head">
              <span className="demo02-red-mark">■</span>
              <span>LOCATION</span>
            </div>

            <div className="demo02-panel-content" style={{ padding: '16px' }}>
              <RealMap variant="catalogue" height="380px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
