import styles from './dashboard.module.css';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: string;
    trend?: string;
}

const StatCard = ({ title, value, icon, trend }: StatCardProps) => {
    return (
        <div className={styles.statCard}>
            <div className={styles.statHeader}>
                <span className={styles.statTitle}>{title}</span>
                {icon && <span className={styles.statIcon}>{icon}</span>}
            </div>
            <div className={styles.statValue}>{value}</div>
            {trend && <div className={styles.statTrend}>{trend}</div>}
        </div>
    );
};

export default StatCard;
