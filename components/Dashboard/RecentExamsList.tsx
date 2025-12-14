import Link from 'next/link';
import styles from './dashboard.module.css';

interface Exam {
    id: string;
    title: string;
    subject: string;
    score?: number;
    date: string;
}

interface RecentExamsListProps {
    exams: Exam[];
}

const RecentExamsList = ({ exams }: RecentExamsListProps) => {
    return (
        <div className={styles.recentExams}>
            <h3 className={styles.sectionTitle}>Exámenes Recientes</h3>
            <div className={styles.examList}>
                {exams.length === 0 ? (
                    <p className={styles.emptyState}>No has tomado exámenes aún.</p>
                ) : (
                    exams.map((exam) => (
                        <Link href={`/simulation/${exam.id}`} key={exam.id} className={styles.examItem}>
                            <div className={styles.examInfo}>
                                <span className={styles.examTitle}>{exam.title}</span>
                                <span className={styles.examSubject}>{exam.subject}</span>
                            </div>
                            <div className={styles.examMeta}>
                                <span className={styles.examDate}>{exam.date}</span>
                                {exam.score !== undefined && (
                                    <span className={`${styles.examScore} ${exam.score >= 70 ? styles.pass : styles.fail}`}>
                                        {exam.score}%
                                    </span>
                                )}
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default RecentExamsList;
