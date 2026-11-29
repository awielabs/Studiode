'use client';

interface RealMapProps {
  variant?: 'minimal' | 'catalogue' | 'swiss';
  height?: string;
}

export default function RealMap({ variant = 'catalogue', height = '420px' }: RealMapProps) {
  return (
    <div className={`real-map-wrapper real-map-${variant}`}>
      <div className="real-map-frame" style={{ height }}>
        <iframe
          title="Studio De.PTH Practice Location — Mumbai, India"
          src="https://maps.google.com/maps?q=19.190473,72.8305467+(Studio+De.PTH)&t=m&z=16&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="real-map-iframe"
        />
      </div>

      <div className="real-map-meta-strip">
        <div className="map-meta-left">
          <span className="map-badge">
            <span className="map-red-dot">●</span> STUDIO D<span className="brand-e">e</span>.PTH / MUMBAI
          </span>
          <span className="map-coords">19°11&apos;25.7&quot;N 72°49&apos;50.0&quot;E</span>
        </div>
        <a
          href="https://maps.app.goo.gl/CECyRZUcaR8s6r2X8"
          target="_blank"
          rel="noopener noreferrer"
          className="map-external-link"
        >
          OPEN IN GOOGLE MAPS ↗
        </a>
      </div>
    </div>
  );
}
