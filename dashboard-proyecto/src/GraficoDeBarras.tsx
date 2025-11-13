import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ProjectMetrics } from './api';

interface GraficoDeBarrasProps {
  titulo: string;
  datos: ProjectMetrics[];
  dataKey: string;
  nombre: string;
  fill?: string;
}

export function GraficoDeBarras({ 
  titulo, 
  datos, 
  dataKey, 
  nombre,
  fill = '#8884d8' 
}: GraficoDeBarrasProps) {
  return (
    <div style={{ marginBottom: '40px' }}>
      <h2>{titulo}</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={datos}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nombre" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={dataKey} fill={fill} name={nombre} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
