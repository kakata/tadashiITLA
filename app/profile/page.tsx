export default function ProfilePage() {
    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Mi Perfil</h1>

            <div style={{ background: 'var(--background-paper)', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Plan Actual</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>Free</span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>(Límite: 50 preguntas/simulación)</span>
                </div>
                <button className="btn btn-accent" style={{ marginTop: '15px' }}>Mejorar a Pro</button>
            </div>

            <div style={{ background: 'var(--background-paper)', padding: '20px', borderRadius: '8px', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>Mis Cargas (PDFs)</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Normalización_BD.pdf</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>12/12/2024</span>
                    </li>
                    <li style={{ padding: '10px 0', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Apuntes_Web.pdf</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>10/12/2024</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
