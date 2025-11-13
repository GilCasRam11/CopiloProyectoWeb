import './App.css'
import { MetricsChart } from './MetricsChart'
import { useState, useEffect } from 'react'
import { fetchProjectMetrics, ProjectMetrics } from './api'

function App() {
  const [metrics, setMetrics] = useState<ProjectMetrics[]>([])
  const [loading, setLoading] = useState(true)

  // Hook de ciclo de vida - se ejecuta cuando el componente se inicializa
  useEffect(() => {
    fetchProjectMetrics().then((data) => {
      setMetrics(data)
      setLoading(false)
    })
  }, []) // Array vacío = se ejecuta solo una vez al montar

  return (
    <>
      <div>
        <h1>Dashboard Proyecto</h1>
      </div>
      {loading ? <p>Cargando...</p> : <MetricsChart />}
    </>
  )
}

export default App


