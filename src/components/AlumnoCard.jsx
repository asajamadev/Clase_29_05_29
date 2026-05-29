import { DISCIPLINA_MAP } from "../constants"

export default function AlumnoCard({ alumno, onEdit, onDelete }) {
  return (
    <tr className="border-b border-slate-100 hover:bg-slate-50">
      <td className="py-3 px-4">
        <p className="font-medium text-slate-800">{alumno.nombre}</p>
        <p className="text-xs text-slate-400">{alumno.email}</p>
      </td>
      <td className="py-3 px-4 text-sm text-slate-600">{alumno.telefono}</td>
      <td className="py-3 px-4">
        <div className="flex flex-wrap gap-1">
          {alumno.disciplinas.map((d) => (
            <span
              key={d}
              className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${DISCIPLINA_MAP[d]?.color || "bg-slate-100 text-slate-700"}`}
            >
              {DISCIPLINA_MAP[d]?.label || d}
            </span>
          ))}
        </div>
      </td>
      <td className="py-3 px-4">
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
            alumno.activo
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {alumno.activo ? "Activo" : "Inactivo"}
        </span>
      </td>
      <td className="py-3 px-4">
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(alumno)}
            className="px-3 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
          >
            Editar
          </button>
          <button
            onClick={() => onDelete(alumno.id)}
            className="px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            Eliminar
          </button>
        </div>
      </td>
    </tr>
  )
}
