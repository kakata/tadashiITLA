'use client';

import { useState } from 'react';
import styles from './simulation.module.css';

interface MatchPair {
    id: string;
    left: string;
    right: string;
}

interface MatchQuestionProps {
    pairs: MatchPair[];
    onAnswer: (matches: Record<string, string>) => void;
}

const MatchQuestion = ({ pairs, onAnswer }: MatchQuestionProps) => {
    const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
    const [matches, setMatches] = useState<Record<string, string>>({});
    const [shuffledRight] = useState(() => [...pairs].sort(() => Math.random() - 0.5));

    const handleLeftClick = (id: string) => {
        if (matches[id]) return; // Already matched
        setSelectedLeft(id);
    };

    const handleRightClick = (id: string) => {
        if (!selectedLeft) return;

        // Check if this right item is already matched
        const isAlreadyMatched = Object.values(matches).includes(id);
        if (isAlreadyMatched) return;

        const newMatches = { ...matches, [selectedLeft]: id };
        setMatches(newMatches);
        setSelectedLeft(null);

        // Notify parent if all matched
        if (Object.keys(newMatches).length === pairs.length) {
            onAnswer(newMatches);
        }
    };

    return (
        <div className={styles.matchContainer}>
            <div className={styles.matchColumn}>
                {pairs.map((pair) => (
                    <div
                        key={pair.id}
                        className={`${styles.matchItem} ${selectedLeft === pair.id ? styles.active : ''} ${matches[pair.id] ? styles.matched : ''}`}
                        onClick={() => handleLeftClick(pair.id)}
                    >
                        {pair.left}
                    </div>
                ))}
            </div>
            <div className={styles.matchColumn}>
                {shuffledRight.map((pair) => {
                    const isMatched = Object.values(matches).includes(pair.id);
                    return (
                        <div
                            key={pair.id}
                            className={`${styles.matchItem} ${isMatched ? styles.matched : ''}`}
                            onClick={() => handleRightClick(pair.id)}
                        >
                            {pair.right}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default MatchQuestion;
