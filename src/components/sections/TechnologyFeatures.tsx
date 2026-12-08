import { Icon } from '../svg/Icons';
import styles from './TechnologyFeatures.module.css';

interface TechnologyFeatureProps {
  number: string;
  title: string;
  description: string;
  iconName: 'gauge' | 'bell' | 'calendar' | 'pulse';
}

const featuresData: TechnologyFeatureProps[] = [
  {
    number: '01',
    title: 'Performance Monitoring',
    description: 'Real-time visibility into elevator performance.',
    iconName: 'gauge',
  },
  {
    number: '02',
    title: 'Fault Alerts',
    description: 'Instant notifications of abnormal conditions.',
    iconName: 'bell',
  },
  {
    number: '03',
    title: 'Maintenance Intelligence',
    description: 'Better visibility into service schedules.',
    iconName: 'calendar',
  },
  {
    number: '04',
    title: 'Equipment Health',
    description: 'Operational health monitoring.',
    iconName: 'pulse',
  },
];

export default function TechnologyFeatures() {
  return (
    <div className={styles.featuresWrapper}>
      {featuresData.map((feature) => (
        <article key={feature.number} className={styles.featureBlock}>
          <div className={styles.featureHeader}>
            <span className={styles.featureNumber}>{feature.number}</span>
            <div className={styles.iconWrapper}>
              <Icon name={feature.iconName} size={20} className={styles.icon} />
            </div>
          </div>
          <h3 className={styles.featureTitle}>{feature.title}</h3>
          <p className={styles.featureDescription}>{feature.description}</p>
        </article>
      ))}
    </div>
  );
}