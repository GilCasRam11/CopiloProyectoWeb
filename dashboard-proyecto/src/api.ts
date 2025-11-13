export interface ProjectMetrics {
  nombre: string;
  tareasCompletadas: number;
  bugsReportados: number;
  horasRegistradas: number;
}

export async function fetchProjectMetrics(): Promise<ProjectMetrics[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          nombre: "Dashboard Frontend",
          tareasCompletadas: 24,
          bugsReportados: 3,
          horasRegistradas: 120,
        },
        {
          nombre: "API Backend",
          tareasCompletadas: 18,
          bugsReportados: 5,
          horasRegistradas: 95,
        },
        {
          nombre: "Mobile App",
          tareasCompletadas: 12,
          bugsReportados: 2,
          horasRegistradas: 80,
        },
        {
          nombre: "Database Optimization",
          tareasCompletadas: 8,
          bugsReportados: 1,
          horasRegistradas: 40,
        },
      ]);
    }, 1000);
  });
}