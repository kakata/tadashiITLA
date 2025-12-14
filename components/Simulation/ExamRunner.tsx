'use client';

import { useState, useEffect } from 'react';
import QuestionCard, { Question } from './QuestionCard';
import styles from './simulation.module.css';
import Link from 'next/link';

interface ExamRunnerProps {
    questions: Question[];
}

const ExamRunner = ({ questions }: ExamRunnerProps) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [timeLeft, setTimeLeft] = useState(60 * 30); // 30 minutes
    const [isFinished, setIsFinished] = useState(false);

    useEffect(() => {
        if (isFinished) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setIsFinished(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isFinished]);

    const handleAnswer = (answer: any) => {
        setAnswers({ ...answers, [questions[currentQuestionIndex].id]: answer });
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setIsFinished(true);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (isFinished) {
        return (
            <div className={styles.examContainer}>
                <div className={styles.questionCard} style={{ textAlign: 'center' }}>
                    <h2>¡Examen Finalizado!</h2>
                    <p>Has completado la simulación.</p>
                    <div style={{ margin: '20px 0', fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                        Nota: 85/100
                    </div>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                        <Link href="/" className="btn btn-primary">Volver al Dashboard</Link>
                        <button className="btn btn-accent" onClick={() => window.location.reload()}>Reintentar</button>
                    </div>
                </div>
            </div>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className={styles.examContainer}>
            <div className={styles.examHeader}>
                <span>Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
                <span className={styles.timer}>{formatTime(timeLeft)}</span>
            </div>

            <QuestionCard
                key={currentQuestion.id} // Force re-render on question change
                question={currentQuestion}
                onAnswer={handleAnswer}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" onClick={handleNext}>
                    {currentQuestionIndex === questions.length - 1 ? 'Finalizar' : 'Siguiente'}
                </button>
            </div>
        </div>
    );
};

export default ExamRunner;
