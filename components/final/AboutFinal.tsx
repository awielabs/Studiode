'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface NavItem {
  id: string;
  num: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'the-studio', num: '01', label: 'THE STUDIO' },
  { id: 'the-founders', num: '02', label: 'THE FOUNDERS' },
];

export default function AboutFinal() {
  const [activeSection, setActiveSection] = useState<string>('the-studio');

  useEffect(() => {
    const sectionIds = ['the-studio', 'the-founders'];

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveSection('the-founders');
        return;
      }

      const scrollPos = window.scrollY + 160;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 100;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="demo02-canvas" style={{ backgroundColor: '#ffffff', minHeight: '100vh', paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      <div className="container">
        <div className="about-final-layout">
          {/* Left Sticky Navbar */}
          <div className="about-final-sidebar-wrapper">
            <aside className="about-final-sidebar" aria-label="About Page Sections">
              <div className="about-sidebar-header">
                <span className="about-sidebar-header-icon">S</span>
                <span className="about-sidebar-header-title">SECTIONS</span>
              </div>
              <ul className="about-final-sidebar-list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`about-final-nav-btn ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'true' : undefined}
                        title={`${item.num} ${item.label}`}
                      >
                        <span className="about-final-nav-num">{item.num}</span>
                        <span className="about-final-nav-label">{item.label}</span>
                        {isActive && <span className="about-final-nav-arrow">→</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>

          {/* Right Main Content */}
          <main className="about-final-content">
            {/* 01. THE STUDIO */}
            <section
              id="the-studio"
              className="demo02-dossier-row"
              style={{ borderTop: 'none', paddingTop: 0, marginTop: 0, scrollMarginTop: '110px' }}
            >
              <div className="demo02-dossier-left">
                <span className="demo02-dossier-num" style={{ color: '#941B1B' }}>01</span>
                <span className="demo02-dossier-tag">THE STUDIO</span>
              </div>
              <div className="demo02-dossier-right">
                <p className="demo02-dossier-p" style={{ fontSize: '1.05rem', color: '#222222', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                  Studio De.PTH is a multidisciplinary design practise based in Mumbai. Keeping to its name, Studio De.PTH (Design for People + Transformative Habitats), the practice is rooted in the belief that <strong>FORM FOLLOWS PEOPLE</strong> whether designing a new space or bringing transformations.
                </p>
                <p className="demo02-dossier-p" style={{ fontSize: '0.96rem', color: '#444444', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                  Drawing from the collective experiences of founders while working across public-domain and private-sector projects, the studio is established with a shared vision of creating meaningful, people-oriented spaces. At the heart of the practice lies an understanding that design must respond to the people who inhabit, experience and interact with it.
                </p>
                <p className="demo02-dossier-p" style={{ fontSize: '0.96rem', color: '#444444', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                  Guided by this philosophy, Studio De.PTH is engaged on projects across diverse scales and realms of design, spanning Urban Design, Architecture and Interior Design with both government and private clients.
                </p>
                <p className="demo02-dossier-p" style={{ fontSize: '0.96rem', color: '#444444', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                  Under Urban Design, the studio&apos;s portfolio spans street and junction design, urban parks, open-space development and the revitalisation of underutilised urban spaces through projects undertaken under various bodies or organisations, including MCGM (Municipal Corporation of Greater Mumbai), MHADA, Akola Municipal Corporation, Shrivardhan Nagar Palika, Mira-Bhayandar Municipal Corporation, Panvel Municipal Corporation, Kulgaon Badlapur Municipal Corporation and Rotary Club of Mumbai.
                </p>
                <p className="demo02-dossier-p" style={{ fontSize: '0.96rem', color: '#444444', lineHeight: 1.75, margin: 0 }}>
                  Alongside its urban design practice, the studio undertakes architectural and interior design projects for private clients including bungalows, bespoke residential interiors for apartments and individual residences as well as commercial spaces. Its work in this domain also extends to projects for organisations including ONGC (Oil and Natural Gas Corporation) and MCGM (Municipal Corporation of Greater Mumbai).
                </p>
              </div>
            </section>

            {/* 02. THE FOUNDERS */}
            <section
              id="the-founders"
              className="demo02-dossier-row"
              style={{ borderTop: '1px solid #eeeeee', paddingTop: '3.5rem', scrollMarginTop: '110px' }}
            >
              <div className="demo02-dossier-left">
                <span className="demo02-dossier-num" style={{ color: '#941B1B' }}>02</span>
                <span className="demo02-dossier-tag">THE FOUNDERS</span>
              </div>
              <div className="demo02-dossier-right">
                <div
                  className="final-founders-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '32px',
                    alignItems: 'stretch',
                  }}
                >
                  {/* Founder 1: Shubham Goregaonkar */}
                  <div
                    className="final-founder-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      border: '1px solid #e8e8e8',
                      backgroundColor: '#fafafa',
                      padding: '20px',
                      borderRadius: '2px',
                    }}
                  >
                    <div className="demo02-founder-portrait-box">
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '360px',
                          border: '1px solid #ebebeb',
                          backgroundColor: '#f5f5f5',
                          overflow: 'hidden',
                        }}
                      >
                        <Image
                          src="/images/founder-1.jpg"
                          alt="Shubham Goregaonkar"
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        />
                      </div>
                      <div className="demo02-plate-caption" style={{ padding: '8px 2px 0 2px' }}>
                        <span>FIGURE 1.1 — PRINCIPAL ARCHITECT</span>
                      </div>
                    </div>
                    <div className="demo02-founder-info" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
                      <div className="founder-id-tag">CO-FOUNDER</div>
                      <h3 className="founder-title-text" style={{ margin: '2px 0 2px 0' }}>Shubham Goregaonkar</h3>
                      <div className="founder-role-sub" style={{ marginBottom: '6px' }}>Co-Founder | Principal Architect, Studio De.PTH</div>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        Born and raised in Mumbai, Shubham Goregaonkar is an Architect and Urban Designer with a keen interest in the planning, infrastructure, and technical dimensions of city-making. He brings technical precision and simplicity to his work, specialising in transit-oriented development, junction design, streetscapes, and neighbourhood planning.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        His portfolio reflects a strong engagement with contextually responsive and sustainable design, with an emphasis on creating functional, well-integrated urban environments that respond to their larger surroundings.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        Shubham holds a Bachelor of Architecture from Asmita College of Architecture and a Master’s degree in Urban Design from the Kamla Raheja Vidyanidhi Institute for Architecture (KRVIA), Mumbai.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        Prior to pursuing his postgraduate studies in Urban Design and co-founding Studio De.PTH, he gained professional experience in the public domain while working with an established urban design firm in Pune.
                      </p>
                    </div>
                  </div>

                  {/* Founder 2: Aamna Bhurani */}
                  <div
                    className="final-founder-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      border: '1px solid #e8e8e8',
                      backgroundColor: '#fafafa',
                      padding: '20px',
                      borderRadius: '2px',
                    }}
                  >
                    <div className="demo02-founder-portrait-box">
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '360px',
                          border: '1px solid #ebebeb',
                          backgroundColor: '#f5f5f5',
                          overflow: 'hidden',
                        }}
                      >
                        <Image
                          src="/founders/founder-02.jpg"
                          alt="Aamna Bhurani"
                          fill
                          sizes="(max-width: 768px) 100vw, 420px"
                          style={{ objectFit: 'cover', objectPosition: 'top center' }}
                        />
                      </div>
                      <div className="demo02-plate-caption" style={{ padding: '8px 2px 0 2px' }}>
                        <span>FIGURE 1.2 — PRINCIPAL ARCHITECT</span>
                      </div>
                    </div>
                    <div className="demo02-founder-info" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', flex: 1, gap: '10px' }}>
                      <div className="founder-id-tag">CO-FOUNDER</div>
                      <h3 className="founder-title-text" style={{ margin: '2px 0 2px 0' }}>Aamna Bhurani</h3>
                      <div className="founder-role-sub" style={{ marginBottom: '6px' }}>Co-Founder | Principal Architect, Studio De.PTH</div>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        With a strong belief in a people-centric approach to design, she works at the intersection of urban design and architecture, creating spaces that are sensitive to people, context, and the environment. Her expertise lies in designing streetscapes, vibrant public realms, and urban environments along with a particular interest in last-mile connectivity driven by an interest in the everyday human experience of moving through the city.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        Her approach to private projects is equally rooted in sensitivity and attention to detail. She believes in curating spaces that reflect the individuality and personality of each client while staying true to the design philosophy of the firm.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        She holds a Bachelor of Architecture from BKPS College of Architecture, Pune, and a Master’s degree in Urban Design from the Kamla Raheja Vidyanidhi Institute for Architecture (KRVIA), Mumbai.
                      </p>
                      <p className="demo02-dossier-p" style={{ fontSize: '0.9rem', color: '#444444', lineHeight: 1.65, margin: 0 }}>
                        Prior to pursuing her postgraduate studies and co-founding Studio De.PTH, she gained professional experience in the public domain while working with an established urban design firm in Pune.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
