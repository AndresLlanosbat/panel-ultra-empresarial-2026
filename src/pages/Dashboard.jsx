
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getDashboardMetrics } from "../services/api";

export default function Dashboard() {
  const [metrics, setMetrics] = useState({ cursos: 0, usuarios: 0, activos: 0 });

  useEffect(() => {
    getDashboardMetrics()
      .then(res => setMetrics(res.data))
      .catch(() => {
        setMetrics({ cursos: 12, usuarios: 230, activos: 8 });
      });
  }, []);

  const data = [
    { name: "Ene", cursos: 4 },
    { name: "Feb", cursos: 9 },
    { name: "Mar", cursos: 5 },
    { name: "Abr", cursos: 10 },
    { name: "May", cursos: 8 }
  ];

  return (
    <div className="p-10 space-y-10">
      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Cursos" value={metrics.cursos} />
        <Card title="Usuarios" value={metrics.usuarios} />
        <Card title="Activos" value={metrics.activos} />
      </div>

      <div className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/40 
                      p-6 rounded-3xl shadow-xl">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="cursos" fill="#6366f1" radius={[10,10,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="backdrop-blur-xl bg-white/40 dark:bg-gray-800/40 
                    p-6 rounded-3xl shadow-xl text-center">
      <h3 className="text-lg text-white">{title}</h3>
      <h2 className="text-4xl font-bold text-white">{value}</h2>
    </div>
  );
}
