import StatCard from "@/components/Dashboard/StatCard";
import RecentExamsList from "@/components/Dashboard/RecentExamsList";

export default function Home() {
  const dummyExams = [
    { id: '1', title: 'Parcial 1', subject: 'Base de Datos II', score: 85, date: '12/12/2024' },
    { id: '2', title: 'Quiz 3', subject: 'Programación Web', score: 60, date: '10/12/2024' },
    { id: '3', title: 'Final', subject: 'Inteligencia Artificial', date: '05/12/2024' },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Dashboard</h1>
      <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '30px' }}>
        <StatCard title="Simulaciones" value="12" trend="+3 esta semana" />
        <StatCard title="Promedio" value="78%" trend="Estable" />
        <StatCard title="Racha" value="5 días" />
      </div>

      <RecentExamsList exams={dummyExams} />
    </div>
  );
}
