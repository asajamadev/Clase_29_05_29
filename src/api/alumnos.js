const STORAGE_KEY = "control-alumnos"

const SEED = {
  alumnos: [
    { id: 1, nombre: "María García", email: "maria@email.com", telefono: "555-0101", disciplinas: ["yoga", "biodecodificacion"], fechaRegistro: "2025-01-15", activo: true },
    { id: 2, nombre: "Carlos López", email: "carlos@email.com", telefono: "555-0102", disciplinas: ["biomagnetismo"], fechaRegistro: "2025-02-20", activo: true },
    { id: 3, nombre: "Ana Martínez", email: "ana@email.com", telefono: "555-0103", disciplinas: ["yoga", "biomagnetismo"], fechaRegistro: "2025-03-10", activo: true },
  ],
  asistencia: [
    { id: 1, alumnoId: 1, fecha: "2025-05-26", presente: true },
    { id: 2, alumnoId: 2, fecha: "2025-05-26", presente: true },
    { id: 3, alumnoId: 3, fecha: "2025-05-26", presente: false },
    { id: 4, alumnoId: 1, fecha: "2025-05-27", presente: true },
    { id: 5, alumnoId: 2, fecha: "2025-05-27", presente: false },
  ],
  pagos: [
    { id: 1, alumnoId: 1, fecha: "2025-05-01", monto: 500, mes: "Mayo", anio: 2025, pagado: true },
    { id: 2, alumnoId: 2, fecha: "2025-05-01", monto: 400, mes: "Mayo", anio: 2025, pagado: true },
    { id: 3, alumnoId: 3, fecha: "2025-05-01", monto: 600, mes: "Mayo", anio: 2025, pagado: false },
  ],
}

function read() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) return JSON.parse(raw)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED))
  return SEED
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

let nextId = 4

function delay(ms = 80) {
  return new Promise((r) => setTimeout(r, ms))
}

export async function getAlumnos() {
  await delay()
  return read().alumnos
}

export async function getAlumno(id) {
  await delay()
  const al = read().alumnos.find((a) => a.id === id)
  if (!al) throw new Error("Alumno no encontrado")
  return al
}

export async function createAlumno(alumno) {
  await delay()
  const data = read()
  const nuevo = { ...alumno, id: nextId++ }
  data.alumnos.push(nuevo)
  write(data)
  return nuevo
}

export async function updateAlumno(id, datos) {
  await delay()
  const data = read()
  const idx = data.alumnos.findIndex((a) => a.id === id)
  if (idx === -1) throw new Error("Alumno no encontrado")
  data.alumnos[idx] = { ...data.alumnos[idx], ...datos }
  write(data)
  return data.alumnos[idx]
}

export async function deleteAlumno(id) {
  await delay()
  const data = read()
  data.alumnos = data.alumnos.filter((a) => a.id !== id)
  write(data)
}

export async function getAsistencia() {
  await delay()
  return read().asistencia
}

export async function saveAsistencia(registro) {
  await delay()
  const data = read()
  const found = data.asistencia.find(
    (r) => r.alumnoId === registro.alumnoId && r.fecha === registro.fecha
  )
  if (found) {
    found.presente = registro.presente
    write(data)
    return found
  }
  const nuevo = { ...registro, id: nextId++ }
  data.asistencia.push(nuevo)
  write(data)
  return nuevo
}

export async function getPagos() {
  await delay()
  return read().pagos
}

export async function savePago(pago) {
  await delay()
  const data = read()
  const nuevo = { ...pago, id: nextId++ }
  data.pagos.push(nuevo)
  write(data)
  return nuevo
}
