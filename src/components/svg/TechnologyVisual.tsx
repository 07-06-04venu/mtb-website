import { technologyImages } from '../../data/images';
import styles from './TechnologyVisual.module.css';

/**
 * Premium MTB IoT Elevator Ecosystem Visual
 * Elevator-centric design with subtle IoT connectivity layer
 * No dashboard aesthetics, no duplicate cards, no giant orange circle
 */
const callouts = [
  {
    key: 'performance',
    label: 'Real-time\nPerformance',
    position: { top: '18%', left: '8%' },
    lineEnd: { x: '22%', y: '28%' },
  },
  {
    key: 'faults',
    label: 'Fault\nDetection',
    position: { top: '18%', right: '8%' },
    lineEnd: { x: '78%', y: '28%' },
  },
  {
    key: 'maintenance',
    label: 'Maintenance\nIntelligence',
    position: { bottom: '18%', left: '8%' },
    lineEnd: { x: '22%', y: '72%' },
  },
  {
    key: 'health',
    label: 'Equipment\nHealth',
    position: { bottom: '18%', right: '8%' },
    lineEnd: { x: '78%', y: '72%' },
  },
];

function Callout({ label, position, lineEnd }: { label: string; position: React.CSSProperties; lineEnd: { x: string; y: string } }) {
  return (
    <div className={styles.callout} style={position}>
      <div className={styles.calloutConnector} style={{ '--end-x': lineEnd.x, '--end-y': lineEnd.y } as React.CSSProperties} />
      <span className={styles.calloutLabel}>{label}</span>
    </div>
  );
}

export default function TechnologyVisual() {
  const { contentImage } = technologyImages;

  return (
    <div className={styles.visualWrapper} role="img" aria-label="MTB IoT connected elevator: real-time performance monitoring, fault detection, maintenance intelligence, and equipment health">
      {/* Background Grid - Subtle architectural grid */}
      <div className={styles.gridOverlay} aria-hidden="true" />

      {/* Main Elevator Visual - Primary Object */}
      <figure className={styles.elevatorWrapper}>
        <img
          src={contentImage}
          alt="Modern MTB elevator cabin with IoT connectivity"
          className={styles.elevatorImage}
          loading="eager"
        />

        {/* Subtle shaft/architectural context */}
        <div className={styles.shaftOverlay} aria-hidden="true" />
      </figure>

      {/* MTB IoT Badge - Compact technology label */}
      <div className={styles.iotBadge} aria-hidden="true">
        <div className={styles.badgeInner}>
          <div className={styles.badgeHeader}>
            <span className={styles.badgeTag}>IoT Connected</span>
            <svg className={styles.badgeSignal} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="18" cy="6" r="2.5" />
              <path d="M18 8.5v3" strokeWidth="1.5" />
            </svg>
          </div>
          <div className={styles.badgeText}>
            <span className={styles.badgeTitle}>MTB IoT</span>
            <span className={styles.badgeSubtitle}>Smart Monitoring</span>
          </div>
        </div>
      </div>

      {/* Data Flow Connection - Elevator to IoT */}
      <div className={styles.dataFlow} aria-hidden="true">
        <svg className={styles.flowSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Curved path from elevator to badge */}
          <path
            className={styles.flowPath}
            d="M 50 50 Q 70 50, 80 30"
            stroke="var(--flow-color)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          {/* Animated data nodes */}
          <circle className={styles.flowNode} cx="58" cy="47" r="3" fill="var(--flow-color)" opacity="0.7" />
          <circle className={styles.flowNode} cx="66" cy="42" r="2.5" fill="var(--flow-color)" opacity="0.5" />
          <circle className={styles.flowNode} cx="74" cy="36" r="2" fill="var(--accent)" opacity="0.8" />
        </svg>
      </div>

      {/* Technical Callout Labels - Around elevator */}
      <div className={styles.calloutsLayer} aria-hidden="true">
        {callouts.map((callout) => (
          <Callout key={callout.key} label={callout.label} position={callout.position} lineEnd={callout.lineEnd} />
        ))}
      </div>

      {/* Status indicator - subtle live pulse */}
      <div className={styles.liveIndicator} aria-label="Live monitoring active">
        <span className={styles.liveDot} aria-hidden="true" />
        <span className={styles.liveText}>Live</span>
      </div>
    </div>
  );
}