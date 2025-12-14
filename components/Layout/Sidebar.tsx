'use client';

import Link from 'next/link';
import styles from './layout.module.css';
import { useTheme } from '../ThemeProvider';

const Sidebar = () => {
    const { theme, setTheme } = useTheme();
    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <h1>ItlaQuiz</h1>
            </div>
            <nav className={styles.nav}>
                <Link href="/" className={styles.navItem}>
                    <span>Dashboard</span>
                </Link>
                <Link href="/library" className={styles.navItem}>
                    <span>Biblioteca</span>
                </Link>
                <Link href="/create" className={styles.navItem}>
                    <span>Simular</span>
                </Link>
                <Link href="/profile" className={styles.navItem}>
                    <span>Perfil</span>
                </Link>
                <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className={styles.navItem}
                    style={{ marginTop: 'auto', background: 'transparent', border: 'none', cursor: 'pointer', color: 'inherit', textAlign: 'left' }}
                >
                    <span>{theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}</span>
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;
