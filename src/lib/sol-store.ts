// ═══════════════════════════════════════════════════════════
// SOL Store — Sistema Organizacional de Logro
// Datos mock en localStorage para maqueta funcional
// ═══════════════════════════════════════════════════════════

export interface Alumno {
  id: string;
  nombre: string;
  email: string;
  avatar: string; // emoji
  fechaIngreso: string;
}

export interface Entrega {
  id: string;
  alumnoId: string;
  tareaId: string;
  contenido: string;
  fechaEntrega: string;
  calificacion: number | null;
  sospechaIA: number; // 0-100
  tiempoMinutos: number;
}

export interface Tarea {
  id: string;
  claseId: string;
  titulo: string;
  descripcion: string;
  fechaLimite: string;
  biSlug?: string; // relación con BI
  tipo: "tarea" | "examen";
  entregas: Entrega[];
}

export interface Libro {
  id: string;
  titulo: string;
  autor: string;
  portadaEmoji: string;
  categoria: string;
  lectoPor: number; // # alumnos que lo abrieron
}

export interface ExamenActivo {
  id: string;
  alumnoId: string;
  examenId: string;
  inicio: string;
  intentosSalida: number;
  bloqueado: boolean;
  terminado: boolean;
  respuestas: Record<string, string>;
  calificacion: number | null;
}

export interface ActividadLog {
  id: string;
  alumnoId: string;
  tipo: "entrega" | "examen" | "lectura" | "ingreso";
  descripcion: string;
  fecha: string;
  hora: string;
}

export interface Clase {
  id: string;
  nombre: string;
  codigo: string;
  materia: string;
  color: string;
  alumnos: Alumno[];
  tareas: Tarea[];
  libros: Libro[];
  actividad: ActividadLog[];
  createdAt: string;
}

// ═══════════════════════════════════════════════════════════
// Datos Mock
// ═══════════════════════════════════════════════════════════

const ALUMNOS_MOCK: Alumno[] = [
  { id: "a1", nombre: "María García López", email: "maria.gl@correo.edu", avatar: "👩‍🎓", fechaIngreso: "2026-01-15" },
  { id: "a2", nombre: "Carlos Hernández Ruiz", email: "carlos.hr@correo.edu", avatar: "👨‍🎓", fechaIngreso: "2026-01-15" },
  { id: "a3", nombre: "Ana Martínez Pérez", email: "ana.mp@correo.edu", avatar: "👩‍💻", fechaIngreso: "2026-01-16" },
  { id: "a4", nombre: "Diego Torres Sánchez", email: "diego.ts@correo.edu", avatar: "🧑‍🎓", fechaIngreso: "2026-01-16" },
  { id: "a5", nombre: "Valentina Morales Cruz", email: "vale.mc@correo.edu", avatar: "👩‍🔬", fechaIngreso: "2026-01-17" },
  { id: "a6", nombre: "Andrés Ramírez Flores", email: "andres.rf@correo.edu", avatar: "👨‍💻", fechaIngreso: "2026-01-17" },
  { id: "a7", nombre: "Sofía Jiménez Vargas", email: "sofia.jv@correo.edu", avatar: "👩‍🏫", fechaIngreso: "2026-01-18" },
  { id: "a8", nombre: "Luis Castro Medina", email: "luis.cm@correo.edu", avatar: "🧑‍💼", fechaIngreso: "2026-01-18" },
  { id: "a9", nombre: "Fernanda Díaz Rojas", email: "fer.dr@correo.edu", avatar: "👩‍🎨", fechaIngreso: "2026-02-01" },
  { id: "a10", nombre: "Roberto Vega Luna", email: "roberto.vl@correo.edu", avatar: "👨‍🔧", fechaIngreso: "2026-02-01" },
  { id: "a11", nombre: "Camila Ortiz Blanco", email: "camila.ob@correo.edu", avatar: "👩‍⚕️", fechaIngreso: "2026-02-05" },
  { id: "a12", nombre: "Emilio Navarro Silva", email: "emilio.ns@correo.edu", avatar: "👨‍🎨", fechaIngreso: "2026-02-05" },
];

function generarEntregas(tareaId: string, alumnos: Alumno[]): Entrega[] {
  return alumnos.map((a, i) => {
    const entrego = Math.random() > 0.15; // 85% entregaron
    if (!entrego) return null;
    const hora = Math.floor(Math.random() * 24);
    const minutos = Math.floor(Math.random() * 60);
    const tiempoMin = 10 + Math.floor(Math.random() * 120);
    const sospechaIA = tiempoMin < 15 ? 60 + Math.floor(Math.random() * 35) : Math.floor(Math.random() * 40);
    return {
      id: `ent-${tareaId}-${a.id}`,
      alumnoId: a.id,
      tareaId,
      contenido: "Respuesta del alumno simulada para la maqueta.",
      fechaEntrega: `2026-04-${String(10 + Math.floor(Math.random() * 10)).padStart(2, "0")}T${String(hora).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:00`,
      calificacion: Math.round(50 + Math.random() * 50),
      sospechaIA,
      tiempoMinutos: tiempoMin,
    } as Entrega;
  }).filter(Boolean) as Entrega[];
}

function generarActividad(alumnos: Alumno[]): ActividadLog[] {
  const tipos: ActividadLog["tipo"][] = ["entrega", "examen", "lectura", "ingreso"];
  const descs: Record<ActividadLog["tipo"], string[]> = {
    entrega: ["entregó la tarea de Contabilidad", "subió su ensayo", "completó el ejercicio práctico"],
    examen: ["inició el examen parcial", "terminó el examen final", "intentó salir del examen"],
    lectura: ["leyó 'Principios de Economía'", "consultó el libro de Álgebra", "revisó apuntes compartidos"],
    ingreso: ["se unió a la clase", "inició sesión por primera vez", "regresó después de 3 días"],
  };
  const logs: ActividadLog[] = [];
  for (let i = 0; i < 25; i++) {
    const alumno = alumnos[Math.floor(Math.random() * alumnos.length)];
    const tipo = tipos[Math.floor(Math.random() * tipos.length)];
    const desc = descs[tipo][Math.floor(Math.random() * descs[tipo].length)];
    const dia = 10 + Math.floor(Math.random() * 10);
    const hora = Math.floor(Math.random() * 24);
    const min = Math.floor(Math.random() * 60);
    logs.push({
      id: `log-${i}`,
      alumnoId: alumno.id,
      tipo,
      descripcion: `${alumno.nombre.split(" ")[0]} ${desc}`,
      fecha: `2026-04-${String(dia).padStart(2, "0")}`,
      hora: `${String(hora).padStart(2, "0")}:${String(min).padStart(2, "0")}`,
    });
  }
  return logs.sort((a, b) => b.fecha.localeCompare(a.fecha) || b.hora.localeCompare(a.hora));
}

const LIBROS_MOCK: Libro[] = [
  { id: "lib1", titulo: "Principios de Contabilidad", autor: "Elías Lara Flores", portadaEmoji: "📗", categoria: "Contabilidad", lectoPor: 8 },
  { id: "lib2", titulo: "Fundamentos de Economía", autor: "Paul Samuelson", portadaEmoji: "📘", categoria: "Economía", lectoPor: 5 },
  { id: "lib3", titulo: "Álgebra Lineal", autor: "Stanley Grossman", portadaEmoji: "📙", categoria: "Matemáticas", lectoPor: 11 },
  { id: "lib4", titulo: "Cálculo Diferencial", autor: "James Stewart", portadaEmoji: "📕", categoria: "Matemáticas", lectoPor: 7 },
  { id: "lib5", titulo: "Derecho Mercantil", autor: "Roberto Mantilla", portadaEmoji: "📓", categoria: "Derecho", lectoPor: 3 },
  { id: "lib6", titulo: "Administración Financiera", autor: "Lawrence Gitman", portadaEmoji: "📔", categoria: "Finanzas", lectoPor: 9 },
];

function crearClasesMock(): Clase[] {
  const alumnosClase1 = ALUMNOS_MOCK.slice(0, 8);
  const alumnosClase2 = [...ALUMNOS_MOCK.slice(4, 12)];

  const tareasClase1: Tarea[] = [
    {
      id: "t1",
      claseId: "clase-1",
      titulo: "Ensayo: Principios de Partida Doble",
      descripcion: "Redacta un ensayo de mínimo 500 palabras explicando los principios de la partida doble en contabilidad. Incluye 2 ejemplos prácticos.",
      fechaLimite: "2026-04-25T23:59:00",
      biSlug: "contabilidad",
      tipo: "tarea",
      entregas: generarEntregas("t1", alumnosClase1),
    },
    {
      id: "t2",
      claseId: "clase-1",
      titulo: "Examen Parcial: Activos y Pasivos",
      descripcion: "Examen de 20 preguntas sobre clasificación de activos, pasivos y capital contable.",
      fechaLimite: "2026-04-20T14:00:00",
      biSlug: "contabilidad",
      tipo: "examen",
      entregas: generarEntregas("t2", alumnosClase1),
    },
    {
      id: "t3",
      claseId: "clase-1",
      titulo: "Ejercicio: Balance General",
      descripcion: "Elabora un balance general con los datos proporcionados en clase.",
      fechaLimite: "2026-04-28T23:59:00",
      tipo: "tarea",
      entregas: generarEntregas("t3", alumnosClase1),
    },
  ];

  const tareasClase2: Tarea[] = [
    {
      id: "t4",
      claseId: "clase-2",
      titulo: "Cuestionario: Ecuaciones de Primer Grado",
      descripcion: "Resuelve los 15 ejercicios del cuestionario. Muestra todo el procedimiento.",
      fechaLimite: "2026-04-22T23:59:00",
      biSlug: "algebra",
      tipo: "tarea",
      entregas: generarEntregas("t4", alumnosClase2),
    },
    {
      id: "t5",
      claseId: "clase-2",
      titulo: "Examen: Funciones y Límites",
      descripcion: "Examen teórico-práctico sobre funciones, límites y continuidad.",
      fechaLimite: "2026-04-21T10:00:00",
      biSlug: "calculo",
      tipo: "examen",
      entregas: generarEntregas("t5", alumnosClase2),
    },
  ];

  return [
    {
      id: "clase-1",
      nombre: "Contabilidad Básica",
      codigo: "SOL-CTB01",
      materia: "Contabilidad",
      color: "#006adc",
      alumnos: alumnosClase1,
      tareas: tareasClase1,
      libros: LIBROS_MOCK.slice(0, 3),
      actividad: generarActividad(alumnosClase1),
      createdAt: "2026-01-15T08:00:00",
    },
    {
      id: "clase-2",
      nombre: "Matemáticas Aplicadas",
      codigo: "SOL-MAT02",
      materia: "Matemáticas",
      color: "#00d4ff",
      alumnos: alumnosClase2,
      tareas: tareasClase2,
      libros: LIBROS_MOCK.slice(2, 6),
      actividad: generarActividad(alumnosClase2),
      createdAt: "2026-01-20T08:00:00",
    },
  ];
}

// ═══════════════════════════════════════════════════════════
// API
// ═══════════════════════════════════════════════════════════

const STORAGE_KEY = "sol-clases";

function getStorage(): Clase[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const mock = crearClasesMock();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mock));
    return mock;
  }
  return JSON.parse(raw);
}

function saveStorage(clases: Clase[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clases));
}

export function getClases(): Clase[] {
  return getStorage();
}

export function getClase(id: string): Clase | null {
  return getStorage().find((c) => c.id === id) || null;
}

export function crearClase(nombre: string, materia: string): Clase {
  const clases = getStorage();
  const codigo = "SOL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const nueva: Clase = {
    id: "clase-" + Date.now().toString(36),
    nombre,
    codigo,
    materia,
    color: "#006adc",
    alumnos: [],
    tareas: [],
    libros: [],
    actividad: [],
    createdAt: new Date().toISOString(),
  };
  clases.push(nueva);
  saveStorage(clases);
  return nueva;
}

export function unirseAClase(codigo: string, alumno: Alumno): Clase | null {
  const clases = getStorage();
  const clase = clases.find((c) => c.codigo === codigo);
  if (!clase) return null;
  if (!clase.alumnos.find((a) => a.id === alumno.id)) {
    clase.alumnos.push(alumno);
    saveStorage(clases);
  }
  return clase;
}

export function getEstadisticasAlumno(clase: Clase, alumnoId: string) {
  const totalTareas = clase.tareas.length;
  const entregadas = clase.tareas.filter((t) =>
    t.entregas.some((e) => e.alumnoId === alumnoId)
  ).length;
  const calificaciones = clase.tareas
    .flatMap((t) => t.entregas)
    .filter((e) => e.alumnoId === alumnoId && e.calificacion !== null)
    .map((e) => e.calificacion!);
  const promedio = calificaciones.length > 0
    ? Math.round(calificaciones.reduce((a, b) => a + b, 0) / calificaciones.length)
    : 0;
  const sospechaIAPromedio = clase.tareas
    .flatMap((t) => t.entregas)
    .filter((e) => e.alumnoId === alumnoId)
    .map((e) => e.sospechaIA);
  const iaPromedio = sospechaIAPromedio.length > 0
    ? Math.round(sospechaIAPromedio.reduce((a, b) => a + b, 0) / sospechaIAPromedio.length)
    : 0;

  return { totalTareas, entregadas, promedio, iaPromedio };
}

export function getHorasActividad(clase: Clase): number[] {
  const horas = new Array(24).fill(0);
  clase.tareas.forEach((t) => {
    t.entregas.forEach((e) => {
      const h = new Date(e.fechaEntrega).getHours();
      horas[h]++;
    });
  });
  return horas;
}

export function resetSOL() {
  localStorage.removeItem(STORAGE_KEY);
}
