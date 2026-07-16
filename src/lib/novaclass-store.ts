// Novaclass Store — Tipos y persistencia en localStorage
// Portado desde Novaclass/src/types.ts

export interface Student {
  id: string;
  paterno: string;
  materno: string;
  nombres: string;
  school: string;
  gradeGroup: string;
  joinedAt: string;
}

export interface LoginData {
  school: string;
  gradeGroup: string;
  paterno: string;
  materno: string;
  nombres: string;
}

export interface TeacherLoginData {
  school: string;
  schoolCode: string;
  fullName: string;
}

export interface RegisteredSchool {
  id: string;
  name: string;
  code: string;
  createdAt: string;
}

export interface TeacherSchedule {
  id: string;
  day: string;
  hour: string;
  subject: string;
  gradeGroup: string;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: "student" | "teacher" | "registrar" | "classmate";
  content: string;
  timestamp: string;
  gradeGroup: string;
  school: string;
}

// ── Keys de localStorage ──────────────────────────────────────────
export const STORAGE_KEYS = {
  SCHOOLS:         "nc_registered_schools_v5",
  STUDENT_SESSION: "nc_student_session_v4",
  TEACHER_SESSION: "nc_teacher_session",
  CHATS:           "nc_school_chats_v4",
  studentsKey: (school: string, group: string) =>
    `nc_students_az:${school.trim().toLowerCase()}:${group.trim().toLowerCase()}`,
  schedulesKey: (school: string) =>
    `nc_teacher_schedules:${school.toLowerCase().trim()}`,
};

// ── Datos semilla ─────────────────────────────────────────────────
export const DEFAULT_PRESEEDED_STUDENTS = [
  { paterno: "Alatorre",   materno: "Salgado",  nombres: "Sofía" },
  { paterno: "Beltrán",    materno: "Gómez",    nombres: "Mateo" },
  { paterno: "Castro",     materno: "Vargas",   nombres: "Isabella" },
  { paterno: "Díaz",       materno: "Morales",  nombres: "Valentina" },
  { paterno: "Espinoza",   materno: "Ruiz",     nombres: "Santiago" },
  { paterno: "Flores",     materno: "Mendoza",  nombres: "Camila" },
  { paterno: "Gutiérrez",  materno: "Sáenz",    nombres: "Daniel" },
  { paterno: "Jiménez",    materno: "Peña",     nombres: "Leonardo" },
  { paterno: "Martínez",   materno: "Navarro",  nombres: "Lucía" },
  { paterno: "Núñez",      materno: "Ortega",   nombres: "Diego" },
  { paterno: "Ortiz",      materno: "López",    nombres: "Regina" },
  { paterno: "Quiroz",     materno: "Chávez",   nombres: "Sebastián" },
];

export const DEFAULT_SCHOOLS: RegisteredSchool[] = [
  { id: "s1", name: "Escuela Primaria Leyes de Reforma",   code: "EPLR-12/45", createdAt: new Date().toISOString() },
  { id: "s2", name: "Escuela Secundaria Técnica No. 1",    code: "EST1-88/90", createdAt: new Date().toISOString() },
  { id: "s3", name: "Colegio Herbart de México",           code: "CHM-23/04",  createdAt: new Date().toISOString() },
  { id: "s4", name: "Escuela Primaria Ignacio Zaragoza",   code: "EPIZ-19/33", createdAt: new Date().toISOString() },
  { id: "s5", name: "Instituto Patria Benito Juárez",      code: "IPBJ-13/01", createdAt: new Date().toISOString() },
  { id: "s6", name: "Centro Escolar Niños Héroes",         code: "CENH-54/10", createdAt: new Date().toISOString() },
];

export const DEFAULT_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "m1", senderName: "Sofía Alatorre", senderRole: "classmate",
    content: "¡Hola a todos! Qué bueno que ya tenemos este muro para platicar de las tareas.",
    timestamp: "Hace 10 min", school: "Instituto Patria Benito Juárez", gradeGroup: "5º A",
  },
  {
    id: "m2", senderName: "Mateo Beltrán", senderRole: "classmate",
    content: "Sí! El profe ya acomodó el horario de Matemáticas para el lunes a las 8:00 AM.",
    timestamp: "Hace 8 min", school: "Instituto Patria Benito Juárez", gradeGroup: "5º A",
  },
  {
    id: "m3", senderName: "Mtra. Alejandra Solís", senderRole: "teacher",
    content: "Bienvenidos al ciclo escolar. Si falta algún compañero en la lista, avísenme.",
    timestamp: "Hace 5 min", school: "Instituto Patria Benito Juárez", gradeGroup: "5º A",
  },
];

export const DEFAULT_SCHEDULES: TeacherSchedule[] = [
  { id: "sc1", day: "Lunes",      hour: "08:00 - 09:00", subject: "Matemáticas",      gradeGroup: "5º A" },
  { id: "sc2", day: "Lunes",      hour: "09:00 - 10:00", subject: "Español",           gradeGroup: "5º A" },
  { id: "sc3", day: "Martes",     hour: "10:00 - 11:00", subject: "Ciencias Naturales", gradeGroup: "5º A" },
  { id: "sc4", day: "Miércoles",  hour: "11:30 - 12:30", subject: "Historia",           gradeGroup: "5º A" },
  { id: "sc5", day: "Viernes",    hour: "12:30 - 13:30", subject: "Educación Física",   gradeGroup: "5º A" },
];

export const POPULAR_SCHOOLS = [
  "Escuela Primaria Leyes de Reforma",
  "Escuela Secundaria Técnica No. 1",
  "Colegio Herbart de México",
  "Escuela Primaria Ignacio Zaragoza",
  "Instituto Patria Benito Juárez",
  "Centro Escolar Niños Héroes",
];

export const POPULAR_GROUPS = [
  "1º A","1º B","2º A","2º B","3º A","3º B",
  "4º A","4º B","5º A","5º B","6º A","6º B",
];

export const DAYS    = ["Lunes","Martes","Miércoles","Jueves","Viernes"];
export const HOURS   = ["08:00 - 09:00","09:00 - 10:00","10:00 - 11:00","11:00 - 11:30 (Recreo)","11:30 - 12:30","12:30 - 13:30"];
export const SUBJECTS = ["Matemáticas","Español","Geografía","Ciencias Naturales","Historia","Educación Física","Inglés","Formación Cívica"];

// ── Helpers ───────────────────────────────────────────────────────
export function generateSchoolCode(name: string): string {
  const clean = name.trim();
  if (!clean) return "SCH-00/01";
  const ignore = ["de","la","el","los","en","con","y","del","e","u","o","a","no","no."];
  const words = clean.split(/\s+/).filter(w => !ignore.includes(w.toLowerCase()));
  let initials = words.map(w => w[0]?.toUpperCase() || "").join("");
  if (initials.length < 3) initials = clean.substring(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (initials.length < 2) initials = "ESC";
  const s1 = Math.floor(Math.random() * 89 + 10);
  const s2 = Math.floor(Math.random() * 89 + 10);
  return `${initials}-${s1}/${s2}`;
}

export function subjectColor(subject: string): string {
  const map: Record<string, string> = {
    "Matemáticas":       "bg-sky-900/40   border-sky-700/40  text-sky-300",
    "Español":           "bg-rose-900/40  border-rose-700/40 text-rose-300",
    "Ciencias Naturales":"bg-emerald-900/40 border-emerald-700/40 text-emerald-300",
    "Historia":          "bg-purple-900/40 border-purple-700/40 text-purple-300",
    "Geografía":         "bg-amber-900/40 border-amber-700/40 text-amber-300",
    "Educación Física":  "bg-orange-900/40 border-orange-700/40 text-orange-300",
    "Inglés":            "bg-indigo-900/40 border-indigo-700/40 text-indigo-300",
  };
  return map[subject] || "bg-white/5 border-white/10 text-white/60";
}
