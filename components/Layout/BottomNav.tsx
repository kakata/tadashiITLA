import Link from 'next/link';
import styles from './layout.module.css';

const BottomNav = () => {
    return (
        <nav className={styles.bottomNav}>
            <Link href="/" className={styles.navItem}>
                <span>Inicio</span>
            </Link>
            <Link href="/library" className={styles.navItem}>
                <span>Biblio</span>
            </Link>
            <Link href="/create" className={styles.navItem}>
                <span>Simular</span>
            </Link>
            <Link href="/profile" className={styles.navItem}>
                <span>Perfil</span>
            </Link>
        </nav>
    );
};

export default BottomNav;
