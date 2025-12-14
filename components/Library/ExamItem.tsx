import Link from 'next/link';
import styles from './library.module.css';

interface ExamItemProps {
    id: string;
    title: string;
    subject: string;
    professor: string;
    questions: number;
    author: string;
}

const ExamItem = ({ id, title, subject, professor, questions, author }: ExamItemProps) => {
    return (
        <div className={styles.examItem}>
            <div className={styles.examContent}>
                <h3 className={styles.examTitle}>{title}</h3>
                <div className={styles.examMeta}>
                    <span className={styles.badge}>{subject}</span>
                    <span className={styles.badgeOutline}>{professor}</span>
                </div>
                <div className={styles.examFooter}>
                    <span>{questions} preguntas</span>
                    <span>Por: {author}</span>
                </div>
            </div>
            <div className={styles.examActions}>
                <Link href={`/simulation/${id}`} className="btn btn-primary">
                    Simular
                </Link>
            </div>
        </div>
    );
};

export default ExamItem;
