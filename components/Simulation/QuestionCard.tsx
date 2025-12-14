'use client';

import { useState } from 'react';
import MatchQuestion from './MatchQuestion';
import styles from './simulation.module.css';

export interface Question {
    id: string;
    type: 'multiple-choice' | 'match';
    text: string;
    options?: string[]; // For multiple choice
    pairs?: { id: string; left: string; right: string }[]; // For match
    correctAnswer?: string | Record<string, string>;
}

interface QuestionCardProps {
    question: Question;
    onAnswer: (answer: any) => void;
}

const QuestionCard = ({ question, onAnswer }: QuestionCardProps) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);
        onAnswer(option);
    };

    return (
        <div className={styles.questionCard}>
            <h3 className={styles.questionText}>{question.text}</h3>

            {question.type === 'multiple-choice' && question.options && (
                <div className={styles.optionsList}>
                    {question.options.map((option, index) => (
                        <div
                            key={index}
                            className={`${styles.option} ${selectedOption === option ? styles.selected : ''}`}
                            onClick={() => handleOptionClick(option)}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}

            {question.type === 'match' && question.pairs && (
                <MatchQuestion
                    pairs={question.pairs}
                    onAnswer={onAnswer}
                />
            )}
        </div>
    );
};

export default QuestionCard;
