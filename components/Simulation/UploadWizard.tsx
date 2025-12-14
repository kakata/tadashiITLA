'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './simulation.module.css';

const UploadWizard = () => {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [file, setFile] = useState<File | null>(null);
    const [questionCount, setQuestionCount] = useState(20);
    const [isPro, setIsPro] = useState(false); // Mock user plan

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const count = parseInt(e.target.value);
        if (!isPro && count > 50) {
            alert("El plan gratuito está limitado a 50 preguntas. ¿Deseas mejorar a Pro?");
            setQuestionCount(50);
        } else {
            setQuestionCount(count);
        }
    };

    const handleGenerate = () => {
        // Mock generation delay
        setTimeout(() => {
            router.push('/simulation/123');
        }, 1000);
    };

    return (
        <div className={styles.wizardContainer}>
            {step === 1 && (
                <div className={styles.step}>
                    <h2>Paso 1: Sube tu material</h2>
                    <p>Sube tus apuntes o diapositivas (PDF) para generar el examen.</p>
                    <div className={styles.uploadBox}>
                        <input type="file" accept=".pdf" onChange={handleFileChange} />
                        {file && <p>Archivo seleccionado: {file.name}</p>}
                    </div>
                    <button
                        className="btn btn-primary"
                        disabled={!file}
                        onClick={() => setStep(2)}
                    >
                        Siguiente
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className={styles.step}>
                    <h2>Paso 2: Configuración</h2>
                    <div className={styles.formGroup}>
                        <label>Cantidad de Preguntas</label>
                        <input
                            type="number"
                            value={questionCount}
                            onChange={handleCountChange}
                            min="5"
                            max="100"
                        />
                        {!isPro && <small>Máximo 50 en plan Gratuito</small>}
                    </div>

                    <div className={styles.formGroup}>
                        <label>Tipos de Pregunta</label>
                        <div>
                            <label><input type="checkbox" defaultChecked /> Selección Múltiple</label>
                        </div>
                        <div>
                            <label><input type="checkbox" defaultChecked /> Pareo (Match)</label>
                        </div>
                    </div>

                    <button className="btn btn-primary" onClick={handleGenerate}>
                        Generar Simulación
                    </button>
                </div>
            )}
        </div>
    );
};

export default UploadWizard;
