import ExamRunner from "@/components/Simulation/ExamRunner";
import { Question } from "@/components/Simulation/QuestionCard";

export default async function SimulationPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    // Mock questions
    const questions: Question[] = [
        {
            id: 'q1',
            type: 'multiple-choice',
            text: '¿Cuál es la primera forma normal (1FN)?',
            options: [
                'Eliminar grupos repetidos',
                'Eliminar dependencias parciales',
                'Eliminar dependencias transitivas',
                'Ninguna de las anteriores'
            ],
            correctAnswer: 'Eliminar grupos repetidos'
        },
        {
            id: 'q2',
            type: 'match',
            text: 'Relaciona cada término con su definición',
            pairs: [
                { id: 'p1', left: 'PK', right: 'Primary Key' },
                { id: 'p2', left: 'FK', right: 'Foreign Key' },
                { id: 'p3', left: 'SQL', right: 'Structured Query Language' }
            ]
        },
        {
            id: 'q3',
            type: 'multiple-choice',
            text: '¿Qué comando se usa para eliminar una tabla?',
            options: ['DELETE', 'DROP', 'REMOVE', 'TRUNCATE'],
            correctAnswer: 'DROP'
        }
    ];

    return (
        <div>
            <h1 style={{ marginBottom: '20px', textAlign: 'center' }}>Simulación en Curso</h1>
            <ExamRunner questions={questions} />
        </div>
    );
}
