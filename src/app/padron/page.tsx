"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import {
  School, GraduationCap, Users, LogOut, RotateCcw, Info,
  Layers, ArrowRight, Search, UserCheck, CheckCircle2, BookOpen,
  MessageSquare, Send, Plus, Trash2, Sparkles, Shield, Clock,
  Calendar, Check, Lock, PlusCircle, HelpCircle,
} from "lucide-react";
import {
  Student, LoginData, TeacherLoginData, ChatMessage, RegisteredSchool, TeacherSchedule,
  STORAGE_KEYS, DEFAULT_PRESEEDED_STUDENTS, DEFAULT_SCHOOLS, DEFAULT_CHAT_MESSAGES,
  DEFAULT_SCHEDULES, POPULAR_SCHOOLS, POPULAR_GROUPS, DAYS, HOURS, SUBJECTS,
  generateSchoolCode, subjectColor,
} from "@/lib/novaclass-store";

// ═══════════════════════════════════════════════════════════════════
// NOVACLASS PADRÓN A-Z
// ═══════════════════════════════════════════════════════════════════
export default function PadronPage() {
  const [mode, setMode]             = useState<"escuela" | "registrar_aula">("escuela");
  const [roleTab, setRoleTab]       = useState<"alumno" | "maestro">("alumno");

  // ── Escuelas registradas ─────────────────────────────────────────
  const [registeredSchools, setRegisteredSchools] = useState<RegisteredSchool[]>([]);
  const [newSchoolName, setNewSchoolName]         = useState("");
  const [generatedCode, setGeneratedCode]         = useState<string | null>(null);

  // ── Formulario alumno ────────────────────────────────────────────
  const [school,     setSchool]     = useState("");
  const [gradeGroup, setGradeGroup] = useState("");
  const [paterno,    setPaterno]    = useState("");
  const [materno,    setMaterno]    = useState("");
  const [nombres,    setNombres]    = useState("");

  // ── Formulario maestro ───────────────────────────────────────────
  const [tSchool,     setTSchool]     = useState("");
  const [tSchoolCode, setTSchoolCode] = useState("");
  const [tFullName,   setTFullName]   = useState("");

  // ── Sesiones activas ─────────────────────────────────────────────
  const [currentStudent, setCurrentStudent] = useState<LoginData | null>(null);
  const [currentTeacher, setCurrentTeacher] = useState<TeacherLoginData | null>(null);
  const [activeGroup,    setActiveGroup]    = useState("5º A");

  // ── Alumnos / búsqueda ───────────────────────────────────────────
  const [students,      setStudents]     = useState<Student[]>([]);
  const [newlyAddedId,  setNewlyAddedId] = useState<string | null>(null);
  const [searchTerm,    setSearchTerm]   = useState("");

  // ── Registro manual de alumno (maestro) ─────────────────────────
  const [regPaterno, setRegPaterno] = useState("");
  const [regMaterno, setRegMaterno] = useState("");
  const [regNombres, setRegNombres] = useState("");

  // ── Chat / Muro ──────────────────────────────────────────────────
  const [chatMessages,   setChatMessages]  = useState<ChatMessage[]>([]);
  const [newMessage,     setNewMessage]    = useState("");

  // ── Horarios ─────────────────────────────────────────────────────
  const [schedules,   setSchedules]  = useState<TeacherSchedule[]>([]);
  const [schedDay,    setSchedDay]   = useState("Lunes");
  const [schedHour,   setSchedHour]  = useState("08:00 - 09:00");
  const [schedSubj,   setSchedSubj]  = useState("Matemáticas");
  const [schedGroup,  setSchedGroup] = useState("5º A");

  // ── Dropdowns ────────────────────────────────────────────────────
  const [showSchoolDrop,  setShowSchoolDrop]  = useState(false);
  const [showGroupDrop,   setShowGroupDrop]   = useState(false);
  const [showTSchoolDrop, setShowTSchoolDrop] = useState(false);

  // ── Toast ────────────────────────────────────────────────────────
  const [toast, setToast] = useState<{ text: string; type: "success"|"info"|"warning" } | null>(null);

  const schoolRef  = useRef<HTMLDivElement>(null);
  const groupRef   = useRef<HTMLDivElement>(null);
  const tSchoolRef = useRef<HTMLDivElement>(null);

  // ── Helpers de escuela activa ────────────────────────────────────
  const activeSchoolName = useMemo(
    () => currentTeacher?.school || currentStudent?.school || "",
    [currentTeacher, currentStudent]
  );

  // ── Toast auto-dismiss ───────────────────────────────────────────
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // ── Highlight nuevo alumno ───────────────────────────────────────
  useEffect(() => {
    if (!newlyAddedId) return;
    const t = setTimeout(() => setNewlyAddedId(null), 4000);
    return () => clearTimeout(t);
  }, [newlyAddedId]);

  // ── Click outside dropdowns ──────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (schoolRef.current  && !schoolRef.current.contains(e.target as Node))  setShowSchoolDrop(false);
      if (groupRef.current   && !groupRef.current.contains(e.target as Node))   setShowGroupDrop(false);
      if (tSchoolRef.current && !tSchoolRef.current.contains(e.target as Node)) setShowTSchoolDrop(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Cargar escuelas ──────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SCHOOLS);
    if (saved) {
      try { setRegisteredSchools(JSON.parse(saved)); } catch { setRegisteredSchools(DEFAULT_SCHOOLS); }
    } else {
      setRegisteredSchools(DEFAULT_SCHOOLS);
      localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(DEFAULT_SCHOOLS));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SCHOOLS, JSON.stringify(registeredSchools));
  }, [registeredSchools]);

  // ── Cargar chat ──────────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CHATS);
    if (saved) {
      try { setChatMessages(JSON.parse(saved)); } catch { setChatMessages(DEFAULT_CHAT_MESSAGES); }
    } else {
      setChatMessages(DEFAULT_CHAT_MESSAGES);
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(DEFAULT_CHAT_MESSAGES));
    }
  }, []);

  // ── Cargar horarios ──────────────────────────────────────────────
  useEffect(() => {
    if (!activeSchoolName) return;
    const key   = STORAGE_KEYS.schedulesKey(activeSchoolName);
    const saved = localStorage.getItem(key);
    if (saved) {
      try { setSchedules(JSON.parse(saved)); } catch { setSchedules(DEFAULT_SCHEDULES); }
    } else {
      setSchedules(DEFAULT_SCHEDULES);
      localStorage.setItem(key, JSON.stringify(DEFAULT_SCHEDULES));
    }
  }, [activeSchoolName]);

  // ── Cargar sesión guardada ───────────────────────────────────────
  useEffect(() => {
    const savedStudent = localStorage.getItem(STORAGE_KEYS.STUDENT_SESSION);
    const savedTeacher = localStorage.getItem(STORAGE_KEYS.TEACHER_SESSION);
    if (savedStudent) {
      try {
        const d = JSON.parse(savedStudent) as LoginData;
        setCurrentStudent(d);
        loadStudents(d.school, d.gradeGroup, d);
        setSchool(d.school); setGradeGroup(d.gradeGroup);
      } catch {}
    } else if (savedTeacher) {
      try {
        const d = JSON.parse(savedTeacher) as TeacherLoginData;
        setCurrentTeacher(d);
        loadStudents(d.school, activeGroup);
        setTSchool(d.school); setTSchoolCode(d.schoolCode); setTFullName(d.fullName);
      } catch {}
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Recargar alumnos cuando maestro cambia de grupo ─────────────
  useEffect(() => {
    if (currentTeacher) loadStudents(currentTeacher.school, activeGroup);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGroup, currentTeacher]);

  // ── loadStudents ─────────────────────────────────────────────────
  const loadStudents = useCallback((sch: string, grp: string, self?: LoginData) => {
    const key    = STORAGE_KEYS.studentsKey(sch, grp);
    const stored = localStorage.getItem(key);
    let list: Student[] = [];

    if (stored) {
      try { list = JSON.parse(stored); } catch {}
    } else {
      list = DEFAULT_PRESEEDED_STUDENTS.map((item, idx) => ({
        id: `seeded-${idx}-${Date.now()}`,
        ...item,
        school:     sch,
        gradeGroup: grp,
        joinedAt:   new Date(Date.now() - (12 - idx) * 3600000).toISOString(),
      }));
    }

    if (self) {
      const p = self.paterno.trim().toLowerCase();
      const m = self.materno.trim().toLowerCase();
      const n = self.nombres.trim().toLowerCase();
      const exists = list.some(s =>
        s.paterno.toLowerCase() === p && s.materno.toLowerCase() === m && s.nombres.toLowerCase() === n
      );
      if (!exists) {
        const me: Student = {
          id: `me-${Date.now()}`, paterno: self.paterno.trim(),
          materno: self.materno.trim(), nombres: self.nombres.trim(),
          school: sch, gradeGroup: grp, joinedAt: new Date().toISOString(),
        };
        list.push(me);
        setNewlyAddedId(me.id);
        setToast({ text: `¡Bienvenido! Estás en el padrón del grupo.`, type: "success" });
      }
    }

    localStorage.setItem(key, JSON.stringify(list));
    setStudents(list);
  }, []);

  // ── saveSchedules ────────────────────────────────────────────────
  const saveSchedules = (updated: TeacherSchedule[]) => {
    setSchedules(updated);
    if (activeSchoolName) {
      localStorage.setItem(STORAGE_KEYS.schedulesKey(activeSchoolName), JSON.stringify(updated));
    }
  };

  // ── Ordenar A-Z (norma SEP) ──────────────────────────────────────
  const sortedStudents = useMemo(() =>
    [...students].sort((a, b) => {
      const c1 = a.paterno.localeCompare(b.paterno, "es", { sensitivity: "base" });
      if (c1 !== 0) return c1;
      const c2 = a.materno.localeCompare(b.materno, "es", { sensitivity: "base" });
      if (c2 !== 0) return c2;
      return a.nombres.localeCompare(b.nombres, "es", { sensitivity: "base" });
    }), [students]);

  const filteredStudents = useMemo(() => {
    if (!searchTerm.trim()) return sortedStudents;
    const t = searchTerm.toLowerCase();
    return sortedStudents.filter(s =>
      s.paterno.toLowerCase().includes(t) ||
      s.materno.toLowerCase().includes(t) ||
      s.nombres.toLowerCase().includes(t)
    );
  }, [sortedStudents, searchTerm]);

  const currentStudentInfo = useMemo(() => {
    if (!currentStudent) return null;
    const idx = sortedStudents.findIndex(s =>
      s.paterno.toLowerCase() === currentStudent.paterno.trim().toLowerCase() &&
      s.materno.toLowerCase() === currentStudent.materno.trim().toLowerCase() &&
      s.nombres.toLowerCase() === currentStudent.nombres.trim().toLowerCase()
    );
    if (idx === -1) return null;
    return { student: sortedStudents[idx], listNumber: idx + 1 };
  }, [sortedStudents, currentStudent]);

  const filteredChats = useMemo(() => {
    const sch = currentStudent?.school || currentTeacher?.school || "Instituto Patria Benito Juárez";
    const grp = currentStudent?.gradeGroup || activeGroup;
    return chatMessages.filter(m =>
      m.school.toLowerCase().trim() === sch.toLowerCase().trim() &&
      m.gradeGroup.toLowerCase().trim() === grp.toLowerCase().trim()
    );
  }, [chatMessages, currentStudent, currentTeacher, activeGroup]);

  // ═══════════════════════════════════════════════════════════════════
  // HANDLERS
  // ═══════════════════════════════════════════════════════════════════

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!school.trim() || !gradeGroup.trim() || !paterno.trim() || !materno.trim() || !nombres.trim()) {
      setToast({ text: "Completa todos los campos obligatorios.", type: "warning" }); return;
    }
    const data: LoginData = { school: school.trim(), gradeGroup: gradeGroup.trim(), paterno: paterno.trim(), materno: materno.trim(), nombres: nombres.trim() };
    localStorage.setItem(STORAGE_KEYS.STUDENT_SESSION, JSON.stringify(data));
    localStorage.removeItem(STORAGE_KEYS.TEACHER_SESSION);
    setCurrentTeacher(null);
    setCurrentStudent(data);
    loadStudents(data.school, data.gradeGroup, data);
    setToast({ text: `Bienvenido, ${data.nombres} ${data.paterno}`, type: "success" });
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tSchool.trim() || !tSchoolCode.trim() || !tFullName.trim()) {
      setToast({ text: "Rellena todos los campos.", type: "warning" }); return;
    }
    const found = registeredSchools.find(
      s => s.name.toLowerCase().trim() === tSchool.toLowerCase().trim() &&
           s.code.toLowerCase().trim() === tSchoolCode.toLowerCase().trim()
    );
    const data: TeacherLoginData = { school: tSchool.trim(), schoolCode: tSchoolCode.trim(), fullName: tFullName.trim() };
    localStorage.setItem(STORAGE_KEYS.TEACHER_SESSION, JSON.stringify(data));
    localStorage.removeItem(STORAGE_KEYS.STUDENT_SESSION);
    setCurrentStudent(null);
    setCurrentTeacher(data);
    loadStudents(data.school, activeGroup);
    if (!found) {
      const dup = registeredSchools.some(s => s.name.toLowerCase().trim() === tSchool.toLowerCase().trim());
      if (!dup) {
        const newSch: RegisteredSchool = { id: `custom-${Date.now()}`, name: tSchool.trim(), code: tSchoolCode.trim(), createdAt: new Date().toISOString() };
        setRegisteredSchools(prev => [...prev, newSch]);
      }
    }
    setToast({ text: `Bienvenido profesor ${data.fullName}`, type: "success" });
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.STUDENT_SESSION);
    localStorage.removeItem(STORAGE_KEYS.TEACHER_SESSION);
    setCurrentStudent(null); setCurrentTeacher(null);
    setSchool(""); setGradeGroup(""); setPaterno(""); setMaterno(""); setNombres("");
    setTSchool(""); setTSchoolCode(""); setTFullName("");
    setStudents([]);
    setToast({ text: "Sesión cerrada", type: "info" });
  };

  const handleRegisterSchool = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newSchoolName.trim();
    if (!name) { setToast({ text: "Ingresa el nombre de la escuela", type: "warning" }); return; }
    const exists = registeredSchools.find(s => s.name.toLowerCase() === name.toLowerCase());
    if (exists) { setGeneratedCode(exists.code); setToast({ text: "Escuela ya registrada. Se recuperó su código.", type: "info" }); return; }
    const code = generateSchoolCode(name);
    const updated = [...registeredSchools, { id: `school-${Date.now()}`, name, code, createdAt: new Date().toISOString() }];
    setRegisteredSchools(updated);
    setGeneratedCode(code);
    setNewSchoolName("");
    setToast({ text: `Escuela "${name}" registrada.`, type: "success" });
  };

  const handleDeleteSchool = (id: string, name: string) => {
    if (window.confirm(`¿Eliminar el registro de "${name}"?`)) {
      setRegisteredSchools(prev => prev.filter(s => s.id !== id));
      setToast({ text: `Se eliminó: ${name}`, type: "info" });
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    const senderName = currentTeacher?.fullName || (currentStudent ? `${currentStudent.nombres} ${currentStudent.paterno}` : "Usuario");
    const senderRole: ChatMessage["senderRole"] = currentTeacher ? "teacher" : "student";
    const sch = currentStudent?.school || currentTeacher?.school || "Instituto Patria Benito Juárez";
    const grp = currentStudent?.gradeGroup || activeGroup;
    const msg: ChatMessage = { id: `m-${Date.now()}`, senderName, senderRole, content: newMessage.trim(), timestamp: "Ahora mismo", school: sch, gradeGroup: grp };
    const updated = [...chatMessages, msg];
    setChatMessages(updated);
    localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(updated));
    setNewMessage("");
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const sch = currentTeacher?.school || currentStudent?.school;
    const grp = currentTeacher ? activeGroup : currentStudent?.gradeGroup || "";
    if (!sch || !grp) return;
    if (!regPaterno.trim() || !regMaterno.trim() || !regNombres.trim()) {
      setToast({ text: "Completa apellidos y nombre del alumno.", type: "warning" }); return;
    }
    const p = regPaterno.trim(), m = regMaterno.trim(), n = regNombres.trim();
    if (students.some(s => s.paterno.toLowerCase() === p.toLowerCase() && s.materno.toLowerCase() === m.toLowerCase() && s.nombres.toLowerCase() === n.toLowerCase())) {
      alert(`"${p} ${m}, ${n}" ya está en la lista.`); return;
    }
    const fresh: Student = { id: `manual-${Date.now()}`, paterno: p, materno: m, nombres: n, school: sch, gradeGroup: grp, joinedAt: new Date().toISOString() };
    const updated = [...students, fresh];
    localStorage.setItem(STORAGE_KEYS.studentsKey(sch, grp), JSON.stringify(updated));
    setStudents(updated);
    setNewlyAddedId(fresh.id);
    setRegPaterno(""); setRegMaterno(""); setRegNombres("");
    setToast({ text: `Inscrito: ${n} ${p}`, type: "success" });
  };

  const handleDeleteStudent = (id: string, name: string) => {
    const sch = currentTeacher?.school || currentStudent?.school;
    const grp = currentTeacher ? activeGroup : currentStudent?.gradeGroup || "";
    if (!sch || !grp) return;
    if (currentStudentInfo?.student.id === id) { alert("No puedes darte de baja estando en sesión."); return; }
    if (window.confirm(`¿Dar de baja a "${name}" del grupo?`)) {
      const updated = students.filter(s => s.id !== id);
      localStorage.setItem(STORAGE_KEYS.studentsKey(sch, grp), JSON.stringify(updated));
      setStudents(updated);
      setToast({ text: `Retirado: ${name}`, type: "info" });
    }
  };

  const handleResetClassroom = () => {
    const sch = currentTeacher?.school || currentStudent?.school;
    const grp = currentTeacher ? activeGroup : currentStudent?.gradeGroup || "";
    if (!sch || !grp) return;
    if (window.confirm("¿Restablecer los 12 alumnos de muestra?")) {
      localStorage.removeItem(STORAGE_KEYS.studentsKey(sch, grp));
      loadStudents(sch, grp, currentStudent || undefined);
      setToast({ text: "Lista restablecida.", type: "info" });
    }
  };

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const conflict = schedules.some(s => s.day === schedDay && s.hour === schedHour);
    if (conflict && !window.confirm(`Ya hay clase el ${schedDay} a las ${schedHour}. ¿Agregar de todos modos?`)) return;
    const fresh: TeacherSchedule = { id: `sched-${Date.now()}`, day: schedDay, hour: schedHour, subject: schedSubj, gradeGroup: schedGroup };
    saveSchedules([...schedules, fresh]);
    setToast({ text: `Asignado: ${schedSubj} el ${schedDay}`, type: "success" });
  };

  const handleDeleteSchedule = (id: string, detail: string) => {
    saveSchedules(schedules.filter(s => s.id !== id));
    setToast({ text: `Eliminado: ${detail}`, type: "info" });
  };

  const handleClearSchedules = () => {
    if (window.confirm("¿Vaciar todos tus horarios?")) {
      saveSchedules([]);
      setToast({ text: "Horarios vaciados.", type: "info" });
    }
  };

  const isLoggedIn = !!(currentStudent || currentTeacher);

  // ═══════════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════════
  return (
    <div className="min-h-screen nova-bg text-white font-sans flex flex-col">

      {/* ── TOAST ─────────────────────────────────────────────────── */}
      {toast && (
        <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[500] px-6 py-3 rounded-2xl shadow-2xl border text-sm font-bold flex items-center gap-3 animate-fade-up ${
          toast.type === "success" ? "bg-nova-obsidian border-nova-gold/40 text-nova-gold" :
          toast.type === "warning" ? "bg-nova-obsidian border-yellow-500/40 text-yellow-400" :
          "bg-nova-obsidian border-white/20 text-white/80"
        }`}>
          {toast.type === "success" ? "✦" : toast.type === "warning" ? "⚠" : "◆"} {toast.text}
        </div>
      )}

      {/* ── TOP CONTROL BAR ───────────────────────────────────────── */}
      {!isLoggedIn && (
        <div className="bg-nova-obsidian border-b border-nova-border py-2.5 px-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-nova-gold rounded-full animate-pulse" />
            <span className="font-bold text-white/60">Consola Dirección Escolar</span>
            <span className="text-white/30 font-mono text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10">A-Z Sistema</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setMode("escuela")}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all text-[11px] flex items-center gap-1.5 ${
                mode === "escuela" ? "bg-nova-gold text-black shadow" : "text-white/40 hover:text-white"
              }`}
            >
              <School className="w-3.5 h-3.5" /> Modo Escuela
            </button>
            <button
              onClick={() => setMode("registrar_aula")}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all text-[11px] flex items-center gap-1.5 ${
                mode === "registrar_aula" ? "bg-nova-gold text-black shadow" : "text-white/40 hover:text-white"
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" /> Registrar Aula
            </button>
          </div>
        </div>
      )}

      {/* ── HEADER ────────────────────────────────────────────────── */}
      <header className="bg-nova-obsidian border-b border-nova-border py-4 px-6 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-10 h-10 bg-nova-gold rounded-xl flex items-center justify-center shadow-lg shadow-nova-gold/20">
              <GraduationCap className="w-5 h-5 text-black" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-white">
                  <span className="gold-shimmer">NOVA</span>CLASS
                </span>
                <span className="text-[9px] bg-white/5 border border-nova-border text-nova-gold px-2 py-0.5 rounded font-mono font-bold">PADRÓN A-Z</span>
              </div>
              <span className="text-[11px] text-white/40 font-medium">
                {mode === "registrar_aula" ? "Gestión de Escuelas y Códigos de Acceso" : "Lista Oficial, Horarios y Muro de Comunicación"}
              </span>
            </div>
          </div>

          {isLoggedIn && mode === "escuela" && (
            <div className="flex items-center gap-2 glass-white px-3 py-1.5 rounded-xl border border-nova-border">
              <span className="text-xs font-bold text-white/70">
                {currentTeacher ? `Profesor: ${currentTeacher.fullName}` : `Alumno: ${currentStudent?.nombres}`}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 hover:bg-red-900/30 border border-white/10 hover:border-red-500/30 text-white/50 hover:text-red-400 transition-all text-xs font-bold"
              >
                <LogOut className="w-3.5 h-3.5" /> Salir
              </button>
            </div>
          )}
        </div>
      </header>

      {/* ── MAIN ──────────────────────────────────────────────────── */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

        {/* ══════════ MODO ESCUELA ══════════ */}
        {mode === "escuela" && (
          <>
            {/* LOGIN */}
            {!isLoggedIn && (
              <div className="max-w-xl mx-auto w-full">
                <div className="glass-dark rounded-3xl p-6 sm:p-8 border border-nova-border shadow-2xl">
                  <div className="absolute top-0 left-0 w-full h-0.5 rounded-t-3xl bg-gradient-to-r from-transparent via-nova-gold to-transparent" />

                  <div className="text-center mb-6">
                    <div className="mx-auto w-12 h-12 bg-nova-gold/10 rounded-2xl flex items-center justify-center mb-3 border border-nova-border">
                      <School className="w-6 h-6 text-nova-gold" />
                    </div>
                    <h1 className="text-xl font-black text-white tracking-tight">Ingresar al Salón</h1>
                    <p className="text-xs text-white/40 mt-1">Identifícate para ver tu número de lista o gestionar horarios.</p>
                  </div>

                  {/* Tabs alumno / maestro */}
                  <div className="grid grid-cols-2 bg-white/5 p-1 rounded-2xl mb-6 border border-white/10">
                    {(["alumno","maestro"] as const).map(tab => (
                      <button
                        key={tab}
                        onClick={() => setRoleTab(tab)}
                        className={`py-2 px-3 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 ${
                          roleTab === tab ? "bg-nova-gold text-black shadow" : "text-white/40 hover:text-white"
                        }`}
                      >
                        {tab === "alumno" ? <Users className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
                        {tab === "alumno" ? "Ingreso Alumnos" : "Profesor (Horarios)"}
                      </button>
                    ))}
                  </div>

                  {roleTab === "alumno" ? (
                    /* ALUMNO FORM */
                    <form onSubmit={handleStudentLogin} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Escuela */}
                        <div className="relative" ref={schoolRef}>
                          <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wide mb-1">
                            Escuela <span className="text-nova-gold">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
                              <School className="h-4 w-4" />
                            </div>
                            <input
                              type="text" required value={school}
                              onChange={e => { setSchool(e.target.value); setShowSchoolDrop(true); }}
                              onFocus={() => setShowSchoolDrop(true)}
                              placeholder="Ej. Instituto Patria Benito Juárez"
                              className="nova-input pl-9"
                            />
                          </div>
                          {showSchoolDrop && (
                            <div className="absolute z-50 w-full mt-1 glass-dark rounded-xl shadow-2xl border border-nova-border overflow-hidden text-xs max-h-56 overflow-y-auto">
                              <div className="bg-white/5 px-3 py-1.5 text-white/30 font-bold uppercase tracking-wider text-[9px]">Escuelas Registradas</div>
                              {registeredSchools.map(opt => (
                                <button key={opt.id} type="button"
                                  onClick={() => { setSchool(opt.name); setShowSchoolDrop(false); }}
                                  className="w-full text-left px-3 py-2 hover:bg-nova-gold/10 transition-colors text-white/70 font-semibold flex items-center gap-2 border-b border-white/5 last:border-0"
                                >
                                  <span className="w-1.5 h-1.5 bg-nova-gold rounded-full shrink-0" />
                                  <span className="truncate">{opt.name}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Grado y Grupo */}
                        <div className="relative" ref={groupRef}>
                          <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wide mb-1">
                            Grado y Grupo <span className="text-nova-gold">*</span>
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
                              <Layers className="h-4 w-4" />
                            </div>
                            <input
                              type="text" required value={gradeGroup}
                              onChange={e => { setGradeGroup(e.target.value); setShowGroupDrop(true); }}
                              onFocus={() => setShowGroupDrop(true)}
                              placeholder="Ej. 5º A"
                              className="nova-input pl-9"
                            />
                          </div>
                          {showGroupDrop && (
                            <div className="absolute z-50 w-full mt-1 glass-dark rounded-xl shadow-2xl border border-nova-border overflow-hidden text-xs max-h-48 overflow-y-auto">
                              <div className="bg-white/5 px-3 py-1.5 text-white/30 font-bold uppercase tracking-wider text-[9px]">Grupos</div>
                              <div className="grid grid-cols-3 gap-1.5 p-2">
                                {POPULAR_GROUPS.map(g => (
                                  <button key={g} type="button"
                                    onClick={() => { setGradeGroup(g); setShowGroupDrop(false); }}
                                    className="px-1 py-1.5 rounded-lg text-white/60 hover:bg-nova-gold/10 hover:text-nova-gold font-bold text-[10px] transition-all border border-white/10 text-center"
                                  >
                                    {g}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Identificación */}
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">Identificación del Alumno</span>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-white/50 mb-1">Apellido Paterno <span className="text-nova-gold">*</span></label>
                            <input type="text" required value={paterno} onChange={e => setPaterno(e.target.value)} placeholder="Ej. Alatorre" className="nova-input" />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-white/50 mb-1">Apellido Materno <span className="text-nova-gold">*</span></label>
                            <input type="text" required value={materno} onChange={e => setMaterno(e.target.value)} placeholder="Ej. Salgado" className="nova-input" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-white/50 mb-1">Nombre(s) <span className="text-nova-gold">*</span></label>
                          <input type="text" required value={nombres} onChange={e => setNombres(e.target.value)} placeholder="Ej. Sofía" className="nova-input" />
                        </div>
                      </div>

                      <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                        Ingresar como Estudiante <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  ) : (
                    /* MAESTRO FORM */
                    <form onSubmit={handleTeacherLogin} className="space-y-4">
                      <div>
                        <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wide mb-1">Nombre del Maestro(a) <span className="text-nova-gold">*</span></label>
                        <input type="text" required value={tFullName} onChange={e => setTFullName(e.target.value)} placeholder="Ej. Profa. Alejandra Solís" className="nova-input" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative" ref={tSchoolRef}>
                          <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wide mb-1">Escuela <span className="text-nova-gold">*</span></label>
                          <input type="text" required value={tSchool}
                            onChange={e => { setTSchool(e.target.value); setShowTSchoolDrop(true); }}
                            onFocus={() => setShowTSchoolDrop(true)}
                            placeholder="Ej. Instituto Patria Benito Juárez" className="nova-input"
                          />
                          {showTSchoolDrop && (
                            <div className="absolute z-50 w-full mt-1 glass-dark rounded-xl shadow-2xl border border-nova-border overflow-hidden text-xs max-h-48 overflow-y-auto">
                              <div className="bg-white/5 px-3 py-1.5 text-white/30 font-bold uppercase tracking-wider text-[9px]">Registradas</div>
                              {registeredSchools.map(s => (
                                <button key={s.id} type="button"
                                  onClick={() => { setTSchool(s.name); setShowTSchoolDrop(false); }}
                                  className="w-full text-left px-3 py-2 hover:bg-nova-gold/10 border-b border-white/5 last:border-0 flex items-center gap-2 font-bold text-white/70 text-xs"
                                >
                                  <span className="w-1.5 h-1.5 bg-nova-gold rounded-full shrink-0" />
                                  <span className="truncate">{s.name}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-white/50 uppercase tracking-wide mb-1">Código de la Escuela <span className="text-nova-gold">*</span></label>
                          <input type="text" required value={tSchoolCode} onChange={e => setTSchoolCode(e.target.value)}
                            placeholder="Ej. IPBJ-13/01" className="nova-input font-mono tracking-wide"
                          />
                        </div>
                      </div>
                      <div className="p-3 bg-nova-gold/5 rounded-xl border border-nova-border flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-nova-gold shrink-0 mt-0.5" />
                        <p className="text-[10px] text-white/50 leading-normal">
                          <strong className="text-white/70">Consejo:</strong> Usa el código de tu escuela (ej: <strong className="text-nova-gold">IPBJ-13/01</strong>). Puedes obtenerlo en <strong className="text-nova-gold">Registrar Aula</strong>.
                        </p>
                      </div>
                      <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                        Ingresar a Gestión Docente <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* LOGGED IN VIEW */}
            {isLoggedIn && (
              <div className="space-y-6 w-full animate-fade-up">

                {/* School header card */}
                <div className="glass-dark rounded-3xl p-5 sm:p-6 border border-nova-border flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-nova-gold/10 border border-nova-border rounded-2xl flex items-center justify-center text-nova-gold shrink-0">
                      <School className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-extrabold text-lg sm:text-xl text-white leading-tight">
                        {currentTeacher?.school || currentStudent?.school}
                      </h2>
                      <div className="text-white/40 text-xs mt-1.5 flex flex-wrap items-center gap-2">
                        {currentStudent && (
                          <span className="font-extrabold text-nova-gold bg-nova-gold/10 border border-nova-border px-2.5 py-0.5 rounded-full text-[11px]">
                            Grupo: {currentStudent.gradeGroup}
                          </span>
                        )}
                        {currentTeacher && (
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-white/30">Ver grupo:</span>
                            <select value={activeGroup} onChange={e => setActiveGroup(e.target.value)}
                              className="font-bold text-nova-gold bg-nova-gold/10 border border-nova-border rounded-lg px-2 py-0.5 text-xs outline-none cursor-pointer"
                            >
                              {POPULAR_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                          </div>
                        )}
                        {currentTeacher && (
                          <span className="font-mono text-[10px] font-bold bg-white/5 text-white/50 px-1.5 py-0.5 rounded border border-white/10">
                            {currentTeacher.schoolCode}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {currentStudentInfo && (
                    <div className="bg-nova-gold/10 border border-nova-border rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 bg-nova-gold text-black rounded-xl flex items-center justify-center font-extrabold text-lg shadow-lg shadow-nova-gold/20">
                        #{currentStudentInfo.listNumber}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-nova-gold uppercase tracking-widest block mb-0.5">Tu Número de Lista</span>
                        <div className="text-white text-xs font-bold">
                          {currentStudentInfo.student.paterno} {currentStudentInfo.student.materno}, {currentStudentInfo.student.nombres}
                        </div>
                      </div>
                    </div>
                  )}

                  {currentTeacher && (
                    <div className="bg-white/5 border border-nova-border rounded-2xl p-3 px-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-nova-gold text-black flex items-center justify-center text-xs font-extrabold">M</div>
                      <div>
                        <span className="text-[9px] font-bold text-nova-gold uppercase block">Docente Autorizado</span>
                        <span className="text-white text-xs font-bold block">{currentTeacher.fullName}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── HORARIOS ─────────────────────────────────────────── */}
                <div className="glass-dark rounded-3xl border border-nova-border overflow-hidden p-6 space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-nova-gold">
                        <Clock className="w-5 h-5 shrink-0" />
                        <h3 className="font-extrabold text-base text-white tracking-tight">
                          {currentTeacher ? "Acomodar Horarios de Clase" : "Horario Escolar"}
                        </h3>
                      </div>
                      <p className="text-xs text-white/40 mt-1">
                        {currentTeacher ? "Planifica y distribuye tus horas semanales." : "Consulta la planeación de materias."}
                      </p>
                    </div>
                    {currentTeacher && (
                      <button onClick={handleClearSchedules}
                        className="px-3 py-1.5 rounded-lg border border-white/10 text-white/40 hover:text-red-400 hover:border-red-500/30 text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Vaciar Horarios
                      </button>
                    )}
                  </div>

                  {/* Add schedule form */}
                  {currentTeacher && (
                    <form onSubmit={handleAddSchedule} className="bg-white/5 rounded-2xl p-4 border border-white/10 grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
                      {[
                        { label:"Día", value:schedDay, set:setSchedDay, opts:DAYS },
                        { label:"Hora", value:schedHour, set:setSchedHour, opts:HOURS },
                        { label:"Asignatura", value:schedSubj, set:setSchedSubj, opts:SUBJECTS },
                        { label:"Grupo", value:schedGroup, set:setSchedGroup, opts:POPULAR_GROUPS },
                      ].map(({ label, value, set, opts }) => (
                        <div key={label}>
                          <label className="block text-[10px] font-bold text-white/40 uppercase tracking-wider mb-1">{label}</label>
                          <select value={value} onChange={e => set(e.target.value)}
                            className="nova-select text-xs"
                          >
                            {opts.map(o => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>
                      ))}
                      <button type="submit" className="btn-gold flex items-center justify-center gap-1 h-10 col-span-2 md:col-span-1 text-xs">
                        <Plus className="w-4 h-4" /> Asignar
                      </button>
                    </form>
                  )}

                  {/* Schedule grid */}
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[700px] border-collapse text-xs">
                      <thead>
                        <tr className="bg-white/5 border-b border-white/10">
                          <th className="py-2.5 px-3 text-left font-bold text-white/50 border-r border-white/10 w-32">Horario</th>
                          {DAYS.map(d => (
                            <th key={d} className="py-2.5 px-2 text-center font-bold text-white/60 w-36 border-r border-white/10 last:border-0">{d}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {HOURS.map(hourSlot => {
                          const isRecreo = hourSlot.includes("Recreo");
                          return (
                            <tr key={hourSlot} className={isRecreo ? "bg-nova-gold/5" : ""}>
                              <td className="py-2.5 px-3 font-mono font-bold text-white/40 border-r border-white/10 bg-white/3 text-[10px]">
                                {hourSlot}
                              </td>
                              {DAYS.map(day => {
                                if (isRecreo) return (
                                  <td key={day} className="p-2 py-3 text-center font-bold text-[10px] text-nova-gold/50 border-r border-white/10 last:border-0">
                                    ◆ Recreo
                                  </td>
                                );
                                const matched = schedules.filter(s => s.day === day && s.hour === hourSlot);
                                return (
                                  <td key={day} className="p-1 px-2 border-r border-white/10 last:border-0 align-middle">
                                    <div className="space-y-1">
                                      {matched.map(item => {
                                        const highlight = currentStudent ? item.gradeGroup === currentStudent.gradeGroup : true;
                                        return (
                                          <div key={item.id}
                                            className={`p-1.5 rounded-xl border text-[11px] leading-tight flex flex-col justify-between font-semibold tracking-tight relative group/item transition-all ${subjectColor(item.subject)} ${!highlight ? "opacity-30 hover:opacity-100" : ""}`}
                                          >
                                            <div className="flex justify-between items-start gap-1">
                                              <span>{item.subject}</span>
                                              {currentTeacher && (
                                                <button type="button"
                                                  onClick={() => handleDeleteSchedule(item.id, `${item.subject} (${item.day})`)}
                                                  className="opacity-0 group-hover/item:opacity-100 absolute -top-1.5 -right-1.5 bg-red-600 text-white rounded-full p-0.5 shadow transition-opacity z-10"
                                                >
                                                  <Trash2 className="w-2.5 h-2.5" />
                                                </button>
                                              )}
                                            </div>
                                            <span className="text-[9px] font-mono font-bold uppercase mt-1 bg-black/20 px-1 py-0.5 rounded leading-none w-max">
                                              {item.gradeGroup}
                                            </span>
                                          </div>
                                        );
                                      })}
                                      {matched.length === 0 && (
                                        <div className="text-white/15 text-center py-2 text-[9px]">—</div>
                                      )}
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ── LISTA + MURO ───────────────────────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                  {/* Padrón A-Z */}
                  <div className="lg:col-span-8 flex flex-col gap-6">

                    {/* Search bar */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center glass-dark p-4 rounded-3xl border border-nova-border">
                      <div className="relative flex-grow max-w-sm">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
                          <Search className="h-4 w-4" />
                        </div>
                        <input
                          type="text" placeholder="Buscar alumno..." value={searchTerm}
                          onChange={e => setSearchTerm(e.target.value)}
                          className="nova-input pl-9"
                        />
                      </div>
                      <div className="flex items-center gap-2 bg-nova-gold/10 border border-nova-border px-3 py-1.5 rounded-xl font-bold text-nova-gold text-xs shrink-0">
                        <Users className="w-3.5 h-3.5" /> {students.length} Alumnos
                      </div>
                    </div>

                    {/* Notebook list */}
                    <div className="glass-dark rounded-3xl border border-nova-border overflow-hidden">
                      <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-nova-gold" />
                          <span className="font-extrabold text-white text-xs uppercase tracking-wide">Padrón A-Z · Norma SEP</span>
                        </div>
                        {searchTerm && (
                          <span className="text-[10px] text-nova-gold font-extrabold bg-nova-gold/10 border border-nova-border px-2.5 py-0.5 rounded-full">
                            {filteredStudents.length} encontrados
                          </span>
                        )}
                      </div>

                      <div className="p-4 sm:p-6 relative">
                        <div className="rounded-2xl border border-white/10 bg-black/20 relative overflow-hidden min-h-[460px]">
                          {/* Línea roja margen (cuaderno mexicano) */}
                          <div className="absolute top-0 left-12 w-[1.5px] h-full bg-red-400 opacity-20 z-10" />

                          <div className="py-2">
                            {filteredStudents.length > 0 ? filteredStudents.map(child => {
                              const listNumber  = sortedStudents.findIndex(s => s.id === child.id) + 1;
                              const isSelf      = currentStudent &&
                                child.paterno.toLowerCase() === currentStudent.paterno.trim().toLowerCase() &&
                                child.materno.toLowerCase() === currentStudent.materno.trim().toLowerCase() &&
                                child.nombres.toLowerCase() === currentStudent.nombres.trim().toLowerCase();
                              const isNew       = newlyAddedId === child.id;
                              return (
                                <div key={child.id}
                                  className={`flex items-center relative py-1 border-b border-white/5 hover:bg-white/3 transition-colors ${isSelf ? "bg-nova-gold/5" : ""}`}
                                >
                                  <div className="w-12 flex justify-center text-xs font-mono font-bold z-20 shrink-0">
                                    {isNew ? (
                                      <span className="bg-nova-gold text-black text-[9px] px-1.5 py-0.5 rounded-full font-bold animate-pulse">NUEVO</span>
                                    ) : (
                                      <span className={isSelf ? "text-nova-gold font-black text-sm" : "text-white/30 font-mono"}>{listNumber}</span>
                                    )}
                                  </div>
                                  <div className="flex-1 pl-4 sm:pl-6 pr-4 flex items-center justify-between py-2">
                                    <div className="leading-snug">
                                      <span className={`tracking-wide text-xs sm:text-sm ${isSelf ? "text-white font-bold" : "text-white/70"}`}>
                                        <strong className="uppercase font-extrabold text-white mr-2">{child.paterno} {child.materno},</strong>
                                        <span className="font-semibold text-white/60">{child.nombres}</span>
                                      </span>
                                      {isSelf && (
                                        <span className="ml-2.5 inline-flex items-center gap-1 bg-nova-gold text-black text-[8px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider leading-none">
                                          <UserCheck className="w-2.5 h-2.5" /> Tú
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-[9px] font-mono text-white/20 hidden md:block">
                                        {new Date(child.joinedAt).toLocaleDateString()}
                                      </span>
                                      {currentTeacher && (
                                        <button
                                          onClick={() => handleDeleteStudent(child.id, `${child.paterno} ${child.nombres}`)}
                                          className="p-1 rounded-md text-white/20 hover:text-red-400 hover:bg-red-900/20 transition-all"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            }) : (
                              <div className="flex flex-col items-center justify-center py-24 text-center px-4">
                                <Users className="h-10 w-10 text-white/20 mb-2" />
                                <p className="text-white/30 text-xs font-bold">No se encontraron estudiantes.</p>
                                <button onClick={() => setSearchTerm("")} className="mt-2 text-nova-gold text-xs font-bold hover:underline">Limpiar buscador</button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="bg-white/5 px-6 py-4 border-t border-white/10 flex justify-between items-center text-xs text-white/40">
                        <span className="flex items-center gap-1.5 text-[11px] font-medium">
                          <CheckCircle2 className="h-4 w-4 text-nova-gold shrink-0" /> Guardado localmente.
                        </span>
                        <button onClick={handleResetClassroom}
                          className="flex items-center gap-1.5 text-white/30 hover:text-nova-gold font-bold transition-all uppercase tracking-wider text-[10px]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" /> Restablecer A-Z
                        </button>
                      </div>
                    </div>

                    {/* Inscribir alumno (maestro) */}
                    {currentTeacher && (
                      <div className="glass-dark rounded-3xl p-5 border border-nova-border space-y-3.5">
                        <div className="flex items-center gap-2 text-nova-gold">
                          <Plus className="w-5 h-5 shrink-0" />
                          <h4 className="font-extrabold text-sm text-white tracking-tight">Inscribir Alumno Manualmente</h4>
                        </div>
                        <p className="text-[11px] text-white/40">Se colocará en el índice A-Z automáticamente.</p>
                        <form onSubmit={handleAddStudent} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-white/40 uppercase mb-1">Ap. Paterno *</label>
                            <input type="text" required value={regPaterno} onChange={e => setRegPaterno(e.target.value)} placeholder="Ej. Espinoza" className="nova-input" />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-white/40 uppercase mb-1">Ap. Materno *</label>
                            <input type="text" required value={regMaterno} onChange={e => setRegMaterno(e.target.value)} placeholder="Ej. Ruiz" className="nova-input" />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-white/40 uppercase mb-1">Nombre(s) *</label>
                            <input type="text" required value={regNombres} onChange={e => setRegNombres(e.target.value)} placeholder="Ej. Santiago" className="nova-input" />
                          </div>
                          <div className="sm:col-span-3 flex justify-end pt-1">
                            <button type="submit" className="btn-gold flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5" /> Agregar a Matrícula
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>

                  {/* Sidebar: Muro + Lineamiento */}
                  <div className="lg:col-span-4 space-y-6">

                    {/* Muro de comunicación */}
                    <div className="glass-dark rounded-3xl p-5 border border-nova-border space-y-4">
                      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                        <MessageSquare className="w-5 h-5 text-nova-gold shrink-0" />
                        <div>
                          <h4 className="font-extrabold text-sm tracking-tight text-white">Muro de Comunicación</h4>
                          <span className="text-[10px] text-white/30 font-mono block">Clase Privada</span>
                        </div>
                      </div>

                      <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                        {filteredChats.map(m => {
                          const isTeacher = m.senderRole === "teacher";
                          return (
                            <div key={m.id}
                              className={`p-3 rounded-2xl text-xs space-y-1 border ${
                                isTeacher ? "bg-nova-gold/10 border-nova-border text-white/80" : "bg-white/5 text-white/70 border-white/10"
                              }`}
                            >
                              <div className="flex justify-between items-center text-[10px]">
                                <span className={`font-bold uppercase tracking-wider ${isTeacher ? "text-nova-gold" : "text-white/50"}`}>
                                  {m.senderName} {isTeacher ? "◆ Docente" : "✦ Alumno"}
                                </span>
                                <span className="text-white/30 font-mono">{m.timestamp}</span>
                              </div>
                              <p className="leading-snug">{m.content}</p>
                            </div>
                          );
                        })}
                        {filteredChats.length === 0 && (
                          <div className="text-center py-10 space-y-2">
                            <HelpCircle className="w-7 h-7 text-white/20 mx-auto" />
                            <p className="text-[11px] text-white/30">No hay mensajes en este grupo todavía.</p>
                          </div>
                        )}
                      </div>

                      <form onSubmit={handleSendMessage} className="space-y-2 pt-2 border-t border-white/10">
                        <label className="block text-[9px] font-bold text-white/30 uppercase tracking-wider">Escribir al grupo</label>
                        <div className="flex gap-1.5">
                          <input type="text" required placeholder="Anuncia o pregunta algo..." value={newMessage}
                            onChange={e => setNewMessage(e.target.value)}
                            className="nova-input flex-1 text-xs"
                          />
                          <button type="submit" className="bg-nova-gold hover:bg-nova-gold-light text-black p-2 rounded-xl transition-all shadow-md shrink-0">
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Lineamiento de ordenación */}
                    <div className="glass-dark rounded-3xl p-5 border border-nova-border space-y-3.5">
                      <div className="flex items-center gap-2 text-white">
                        <Info className="w-5 h-5 text-nova-gold shrink-0" />
                        <h4 className="font-extrabold text-xs uppercase tracking-wide">Lineamiento de Ordenación</h4>
                      </div>
                      <p className="text-[11px] text-white/40 leading-normal">Metodología SEP para control de matrículas:</p>
                      <ul className="text-[11px] text-white/50 space-y-1.5 list-disc pl-4 font-medium">
                        <li>Se prioriza el <strong className="text-white/70">Apellido Paterno</strong> de la A a la Z.</li>
                        <li>Ante igualdad, se usa el <strong className="text-white/70">Apellido Materno</strong>.</li>
                        <li>De persistir, se define por <strong className="text-white/70">Nombre(s)</strong>.</li>
                      </ul>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </>
        )}

        {/* ══════════ MODO: REGISTRAR AULA ══════════ */}
        {mode === "registrar_aula" && (
          <div className="space-y-6 w-full max-w-4xl mx-auto animate-fade-up">
            {/* Header */}
            <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 border border-nova-border"
              style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(10,10,10,0.9) 60%)" }}>
              <div className="absolute right-0 bottom-0 opacity-5 translate-x-12 translate-y-12">
                <School className="w-72 h-72 text-nova-gold" />
              </div>
              <div className="relative z-10 space-y-2 max-w-2xl">
                <span className="bg-nova-gold text-black font-extrabold text-[9px] uppercase px-2.5 py-0.5 rounded-full tracking-widest">ADMINISTRADOR</span>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight text-white">Herramienta de Registro de Aula Escolar</h2>
                <p className="text-xs text-white/50 leading-relaxed">
                  Genera la clave única de tu institución. Con el <strong className="text-white/70">Nombre de la Escuela</strong> se genera el <strong className="text-nova-gold">Código de Acceso Docente</strong>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
              {/* Formulario */}
              <div className="md:col-span-2 glass-dark rounded-3xl p-6 border border-nova-border space-y-5">
                <div className="flex items-center gap-2 text-nova-gold">
                  <PlusCircle className="w-5 h-5 shrink-0" />
                  <h3 className="font-extrabold text-sm text-white tracking-tight">Dar de Alta una Escuela</h3>
                </div>
                <form onSubmit={handleRegisterSchool} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">
                      Nombre de la Escuela <span className="text-red-400">*</span>
                    </label>
                    <input type="text" required value={newSchoolName} onChange={e => setNewSchoolName(e.target.value)}
                      placeholder="Ej. CBTIS 13" className="nova-input"
                    />
                  </div>
                  <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
                    Registrar Escuela <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                {generatedCode && (
                  <div className="bg-nova-gold/10 rounded-2xl p-4 border border-nova-border space-y-2 text-center animate-fade-up">
                    <span className="text-[9px] font-bold text-nova-gold uppercase tracking-widest block">Código Generado</span>
                    <div className="text-white font-mono font-black text-lg tracking-wider bg-black/30 rounded-lg p-2 border border-nova-border flex items-center justify-center gap-1 animate-gold-pulse">
                      <Lock className="w-4 h-4 text-nova-gold" /> <span className="text-nova-gold">{generatedCode}</span>
                    </div>
                    <p className="text-[10px] text-white/40 leading-normal font-medium">Comparte este código en privado con el docente.</p>
                  </div>
                )}
              </div>

              {/* Instrucciones + Lista de escuelas */}
              <div className="md:col-span-3 space-y-4">
                {/* Instrucciones */}
                <div className="glass-dark rounded-3xl p-6 border border-nova-border overflow-hidden relative">
                  <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-5">
                    <Sparkles className="w-40 h-40 text-nova-gold" />
                  </div>
                  <div className="relative z-10 space-y-3">
                    <h4 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-nova-gold" />
                      <span className="text-sm font-black">¿Cómo funciona?</span>
                    </h4>
                    <div className="space-y-3 pt-2 text-xs">
                      {[
                        "Registra aquí la escuela (ej: CBTIS 13).",
                        "El sistema genera una clave única (ej: C-13/01).",
                        "Comparte el código en privado con el personal docente.",
                        `El profesor entra al "Modo Escuela" con ese código.`,
                      ].map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-nova-gold text-black font-extrabold flex items-center justify-center text-[11px] shrink-0">{i + 1}</span>
                          <p className="text-white/50 leading-normal">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lista de escuelas registradas */}
                <div className="glass-dark rounded-3xl border border-nova-border overflow-hidden">
                  <div className="bg-white/5 border-b border-white/10 px-5 py-3 flex items-center justify-between">
                    <span className="font-extrabold text-white text-xs uppercase tracking-wide">Escuelas Registradas</span>
                    <span className="text-[10px] text-white/30 font-mono">{registeredSchools.length} registradas</span>
                  </div>
                  <div className="divide-y divide-white/5 max-h-72 overflow-y-auto">
                    {registeredSchools.map(s => (
                      <div key={s.id} className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-white/3 transition-colors group">
                        <div className="min-w-0">
                          <p className="font-bold text-white/80 text-xs truncate">{s.name}</p>
                          <p className="font-mono text-[10px] text-nova-gold/60 font-bold mt-0.5">{s.code}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteSchool(s.id, s.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-white/20 hover:text-red-400 hover:bg-red-900/20 transition-all shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {registeredSchools.length === 0 && (
                      <div className="py-10 text-center text-white/20 text-xs">No hay escuelas registradas.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
