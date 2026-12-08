import { Icon } from './Icons';
import styles from './IotDiagram.module.css';

/**
 * Professional MTB IoT Smart Elevator Monitoring visualization.
 * Central technology hub with four connected feature cards in a responsive layout.
 * Uses React components with CSS Grid/Flexbox for clean, maintainable layout.
 */

interface FeatureCardProps {
  title: string;
  description: string;
  iconName: 'gauge' | 'bell' | 'calendar' | 'pulse';
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const features: FeatureCardProps[] = [
  { title: 'Performance', description: 'Real-time tracking', iconName: 'gauge', position: 'top-left' },
  { title: 'Fault Alerts', description: 'Instant notifications', iconName: 'bell', position: 'top-right' },
  { title: 'Maintenance', description: 'Schedule visibility', iconName: 'calendar', position: 'bottom-left' },
  { title: 'Equipment Health', description: 'Operational status', iconName: 'pulse', position: 'bottom-right' },
];

function FeatureCard({ title, description, iconName, position }: FeatureCardProps) {
  return (
    <article className={`${styles.card} ${styles[position]}`}>
      <div className={styles.cardInner}>
        <div className={styles.iconWrapper}>
          <Icon name={iconName} size={24} className={styles.icon} />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.statusIndicator} aria-label="Online status" />
      </div>
    </article>
  );
}

function Connector({ from, to }: { from: string; to: string }) {
  const paths: Record<string, string> = {
    'top-left': 'M 50% 0 C 50% -30%, 130% 50%, 100% 50%',
    'top-right': 'M 50% 0 C 50% -30%, -30% 50%, 0% 50%',
    'bottom-left': 'M 50% 100% C 50% 130%, 130% 50%, 100% 50%',
    'bottom-right': 'M 50% 100% C 50% 130%, -30% 50%, 0% 50%',
  };

  return (
    <svg className={styles.connector} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path
        d={paths[from]}
        fill="none"
        stroke="var(--line)"
        strokeWidth={1.5}
        strokeLinecap="round"
        className={styles.connectorLine}
      />
      <circle
        cx={from.includes('left') ? 100 : 0}
        cy={from.includes('top') ? 0 : 100}
        r={3}
        fill="var(--accent)"
        className={styles.connectorNode}
      />
      <circle
        cx={to.includes('left') ? 0 : 100}
        cy={to.includes('top') ? 100 : 0}
        r={3}
        fill="var(--accent)"
        className={styles.connectorNode}
      />
    </svg>
  );
}

export default function IotDiagram() {
  return (
    <div className={styles.visualization} role="img" aria-label="MTB IoT smart-monitoring platform diagram">
      <div className={styles.backgroundPattern} aria-hidden="true" />
      
      <div className={styles.cardRow}>
        <FeatureCard {...features[0]} />
        <FeatureCard {...features[1]} />
      </div>

      <div className={styles.hubWrapper}>
        <div className={styles.hub}>
          <div className={styles.hubOuterRing} aria-hidden="true" />
          <div className={styles.hubMiddleRing} aria-hidden="true" />
          <div className={styles.hubInner}>
            <Icon name="elevator" size={36} className={styles.hubIcon} />
          </div>
        </div>
        <div className={styles.hubLabels}>
          <span className={styles.hubTitle}>MTB IoT</span>
          <span className={styles.hubSubtitle}>Smart Monitoring</span>
        </div>
      </div>

      <div className={styles.cardRow}>
        <FeatureCard {...features[2]} />
        <FeatureCard {...features[3]} />
      </div>

      <div className={styles.connectorsLayer} aria-hidden="true">
        <Connector from="top-left" to="center-left" />
        <Connector from="top-right" to="center-right" />
        <Connector from="bottom-left" to="center-left" />
        <Connector from="bottom-right" to="center-right" />
      </div>
    </div>
  );
}
