import styles from './library.module.css';

const FilterBar = () => {
    return (
        <div className={styles.filterBar}>
            <select className={styles.select}>
                <option value="">Todas las Carreras</option>
                <option value="software">Software</option>
                <option value="multimedia">Multimedia</option>
                <option value="security">Ciberseguridad</option>
            </select>

            <select className={styles.select}>
                <option value="">Todas las Materias</option>
                <option value="db2">Base de Datos II</option>
                <option value="web">Programación Web</option>
                <option value="ai">Inteligencia Artificial</option>
            </select>

            <select className={styles.select}>
                <option value="">Todos los Profesores</option>
                <option value="martinez">Prof. Martinez</option>
                <option value="perez">Prof. Perez</option>
            </select>
        </div>
    );
};

export default FilterBar;
