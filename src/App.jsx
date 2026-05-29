import { useState } from "react"
import Sidebar from "./components/Sidebar"
import Dashboard from "./components/Dashboard"
import AlumnoList from "./components/AlumnoList"
import Asistencia from "./components/Asistencia"
import Pagos from "./components/Pagos"
import Exportar from "./components/Exportar"

const TABS = {
  dashboard: Dashboard,
  alumnos: AlumnoList,
  asistencia: Asistencia,
  pagos: Pagos,
  exportar: Exportar,
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const Component = TABS[activeTab]

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 overflow-y-auto">
        <Component />
      </main>
    </div>
  )
}
