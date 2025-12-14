import FilterBar from "@/components/Library/FilterBar";
import ExamItem from "@/components/Library/ExamItem";
import styles from "@/components/Library/library.module.css";

export default function LibraryPage() {
    const dummyExams = [
        { id: '1', title: 'Parcial 1 - Normalización', subject: 'Base de Datos II', professor: 'Prof. Martinez', questions: 25, author: 'AlexDev' },
        { id: '2', title: 'Quiz HTML/CSS', subject: 'Programación Web', professor: 'Prof. Perez', questions: 15, author: 'MariaCode' },
        { id: '3', title: 'Examen Final 2023', subject: 'Inteligencia Artificial', professor: 'Prof. Rodriguez', questions: 40, author: 'JuanAI' },
        { id: '4', title: 'Prueba de Lógica', subject: 'Algoritmos', professor: 'Prof. Sanchez', questions: 20, author: 'LogicMaster' },
    ];

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Biblioteca Comunitaria</h1>
            <FilterBar />
            <div className={styles.examGrid}>
                {dummyExams.map((exam) => (
                    <ExamItem key={exam.id} {...exam} />
                ))}
            </div>
        </div>
    );
}
