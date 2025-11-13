import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { fetchProjectMetrics, ProjectMetrics } from './api';
import { GraficoDeBarras } from './GraficoDeBarras';

export function MetricsChart() {
  const [data, setData] = useState<ProjectMetrics[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjectMetrics().then((metrics) => {
      setData(metrics);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Cargando gráficos...</div>;

  return (
    <div style={{ padding: '20px' }}>
      {/* Gráfico de Barras - Tareas Completadas */}
      <GraficoDeBarras 
        titulo="Tareas Completadas por Proyecto"
        datos={data}
        dataKey="tareasCompletadas"
        nombre="Tareas Completadas"
        fill="#8884d8"
      />

      {/* Gráfico de Líneas - Bugs Reportados */}
      <div>
        <h2>Bugs Reportados por Proyecto</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombre" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="bugsReportados" 
              stroke="#ff7300" 
              name="Bugs Reportados"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
