const STORAGE_KEY = "app-medicao-engenharia-naval-v8";
const SYNC_CONFIG_KEY = "progresso-academico-sync-config";
const DEFAULT_SYNC_CONFIG = {
  url: "https://zecpfnxpeeejdnhkcwdt.supabase.co",
  anonKey: "sb_publishable_lJpsJu-6vS9t9EW98yYt3g_fncBDMf7",
};

const CURRICULUM_FIX_VERSION = 5;
const OFFICIAL_OPTATIVE_PERIOD = 9;
const CURRICULUM_ID_RENAMES = {
  esteme063: "estenv016",
};
const CURRICULUM_FIXES = {
  estbas009: { equivalence: "ESN0309" },
  estbas016: { prereqs: ["estbas013"] },
  estenv002: { prereqs: [] },
  esteme002: { prereqs: ["estbas013"] },
  estemt010: { prereqs: [] },
  estenv007: { idealPeriod: 5, prereqs: ["estenv001"] },
  esteci002: { idealPeriod: 3, prereqs: ["estbas007"] },
  esteme004: { equivalence: "ESTTME340" },
  esteme008: { idealPeriod: 5, prereqs: ["esteme004"], equivalence: "ESTTME410" },
  estenv016: { name: "Processos de Soldagem", code: "ESTENV016", idealPeriod: 7, prereqs: ["estenv002"], equivalence: "ESTEME063" },
  estenv112: { idealPeriod: OFFICIAL_OPTATIVE_PERIOD, prereqs: ["estenv013"] },
  estenv100: { idealPeriod: OFFICIAL_OPTATIVE_PERIOD, prereqs: ["estenv013"] },
};
const HISTORY_2026_08_SUBJECT_UPDATES = {
  estbas001: { status: "done", completedPeriod: 2, grade: 9.5 },
  estbas002: { status: "done", completedPeriod: 4, grade: 8.75 },
  estbas003: { status: "done", completedPeriod: 1, grade: 9 },
  estbas004: { status: "done", completedPeriod: 1, grade: 8 },
  estbas005: { status: "done", completedPeriod: 1, grade: 8.75 },
  estbas006: { status: "done", completedPeriod: 1, grade: 6.73 },
  estbas007: { status: "done", completedPeriod: 1, grade: 9.63 },
  estbas009: { status: "done", completedPeriod: 5, grade: 7.5 },
  estbas010: { status: "done", completedPeriod: 2, grade: 9 },
  estbas011: { status: "done", completedPeriod: 4, grade: 9 },
  estbas012: { status: "done", completedPeriod: 5, grade: 9.6 },
  estbas013: { status: "done", completedPeriod: 2, grade: 8 },
  estbas015: { status: "done", completedPeriod: 4, grade: 7.67 },
  estbas016: { status: "done", completedPeriod: 3, grade: 6.6 },
  estbas017: { status: "done", completedPeriod: 4, grade: 9.25 },
  estbas018: { status: "done", completedPeriod: 4, grade: 8 },
  estbas020: { status: "doing", completedPeriod: null, grade: null },
  estbas014: { status: "doing", completedPeriod: null, grade: null },
  estbas049: { status: "doing", completedPeriod: null, grade: null },
  esteci002: { status: "done", completedPeriod: 2, grade: 6 },
  estecp001: { status: "done", completedPeriod: 1, grade: 6.27 },
  estecp002: { status: "done", completedPeriod: 2, grade: 9.25 },
  esteel055: { status: "done", completedPeriod: 5, grade: 8.5 },
  esteme002: { status: "done", completedPeriod: 3, grade: 8 },
  esteme003: { status: "done", completedPeriod: 4, grade: 7.75 },
  esteme004: { status: "done", completedPeriod: 3, grade: 7.67 },
  esteme008: { status: "done", completedPeriod: 4, grade: 7 },
  esteme018: { status: "done", completedPeriod: 5, grade: 8.2 },
  estemt010: { status: "done", completedPeriod: 5, grade: 6.8 },
  estenv001: { status: "done", completedPeriod: 3, grade: 7.8 },
  estenv002: { status: "done", completedPeriod: 3, grade: 7.6 },
  estenv003: { status: "pending", completedPeriod: null, grade: null },
  estenv005: { status: "pending", completedPeriod: null, grade: null },
  estenv006: { status: "done", completedPeriod: 5, grade: 6.2 },
  estenv007: { status: "done", completedPeriod: 5, grade: 8.8 },
  estenv009: { status: "doing", completedPeriod: null, grade: null },
  estenv011: { status: "doing", completedPeriod: null, grade: null },
  estenv012: { status: "doing", completedPeriod: null, grade: null },
  estenv013: { status: "done", completedPeriod: 4, grade: 10 },
  estenv015: { status: "doing", completedPeriod: null, grade: null },
  estenv016: { status: "done", completedPeriod: 4, grade: 9.1 },
  estenv024: { status: "done", completedPeriod: 5, grade: 8.3 },
  estenv112: { status: "done", completedPeriod: 5, grade: 7.4, credits: 4 },
  optativa1: { status: "done", completedPeriod: 5, grade: 7.4 },
  optativa2: { status: "pending", completedPeriod: null, grade: null },
  optativa3: { status: "pending", completedPeriod: null, grade: null },
  optativa4: { status: "pending", completedPeriod: null, grade: null },
};
const HISTORY_2026_08_SCHEDULE = ["estbas020", "estenv015", "estenv012", "estbas014", "estbas049", "estenv009", "estenv011"];
const STATUS_RANK = {
  pending: 0,
  planned: 1,
  doing: 2,
  done: 3,
};

const TCC1_PREREQS = [
  "estbas001",
  "estbas002",
  "estbas003",
  "estbas004",
  "estbas005",
  "estbas006",
  "estbas007",
  "estecp001",
  "estbas008",
  "estbas009",
  "estbas010",
  "estbas011",
  "estbas012",
  "estbas013",
  "estbas017",
  "estecp002",
  "estbas015",
  "estbas016",
  "esteme002",
  "estbas014",
  "esteci002",
  "estbas049",
  "estenv001",
  "estenv002",
  "estbas018",
  "estbas019",
  "estbas020",
  "esteme004",
  "estenv003",
  "esteme003",
  "esteel055",
  "estenv004",
  "esteme008",
  "estemt010",
  "esteme018",
  "estenv005",
  "estenv006",
  "estenv007",
  "estenv024",
  "estenv009",
  "estenv010",
  "estenv011",
  "estenv012",
  "estenv013",
  "estenv014",
  "estenv015",
];

const INTERNSHIP1_PREREQS = [
  ...TCC1_PREREQS,
  "estenv017",
  "estenv018",
  "estenv019",
  "estenv020",
  "estenv021",
  "estenv022",
  "estenv023",
];

const defaultState = {
  settings: {
    startDate: "2024-01",
    currentPeriod: 5,
    capacity: 6,
    requiredCredits: 294,
    monthsPerPeriod: 6,
    semesterLabel: "2026/1",
  },
  schedule: [
    sch("estenv024"),
    sch("estemt010"),
    sch("estenv112"),
    sch("esteme018"),
    sch("estenv005"),
    sch("estenv006"),
    sch("esteel055"),
    sch("estenv007"),
    sch("estenv003"),
  ],
  optativeChoices: {
    optativa1: "estenv112",
    optativa2: "",
    optativa3: "",
    optativa4: "",
  },
  termReport: {
    esteel055: { ap1: 8.5, ap2: 8.5, pf: "", baseAbsences: 4 },
    estenv003: { ap1: "", ap2: "", pf: "", baseAbsences: 0 },
    esteme018: { ap1: 9.4, ap2: "", pf: "", baseAbsences: 0 },
    estemt010: { ap1: "", ap2: "", pf: "", baseAbsences: 0 },
    estenv005: { ap1: "", ap2: "", pf: "", baseAbsences: 0 },
    estenv006: { ap1: 3.9, ap2: "", pf: "", baseAbsences: 0 },
    estenv007: { ap1: 4.0, ap2: "", pf: "", baseAbsences: 0 },
    estenv024: { ap1: "", ap2: "", pf: "", baseAbsences: 0 },
    estenv112: { ap1: 5.6, ap2: "", pf: "", baseAbsences: 0 },
  },
  absenceLog: [],
  subjects: [
    s("estbas001", "Álgebra Linear I", "ESTBAS001", 1, 4, [], "done", 2, 9.5),
    s("estbas002", "Cálculo I", "ESTBAS002", 1, 6, [], "done", 4, 8.75),
    s("estbas003", "Introdução à Engenharia", "ESTBAS003", 1, 2, [], "done", 1, 9),
    s("estbas004", "Introdução às Ciências do Ambiente", "ESTBAS004", 1, 2, [], "done", 1, 8),
    s("estbas005", "Química Geral", "ESTBAS005", 1, 4, [], "done", 1, 8.75),
    s("estbas006", "Comunicação e Expressão", "ESTBAS006", 1, 4, [], "done", 1, 6.73),
    s("estbas007", "Física I", "ESTBAS007", 1, 4, [], "done", 1, 9.63),
    s("estecp001", "Linguagem de Programação I", "ESTECP001", 1, 4, [], "done", 1, 6.27),
    s("estbas008", "Álgebra Linear II", "ESTBAS008", 2, 4, ["estbas001"]),
    s("estbas009", "Cálculo II", "ESTBAS009", 2, 5, ["estbas002"], "done", 5, 7.5, "ESN0309"),
    s("estbas010", "Desenho Básico", "ESTBAS010", 2, 3, [], "done", 2, 9),
    s("estbas011", "Introdução à Administração", "ESTBAS011", 2, 3, [], "done", 4, 9),
    s("estbas012", "Probabilidade e Estatística", "ESTBAS012", 2, 4, ["estbas002"], "done", 5, 9.6),
    s("estbas013", "Física II", "ESTBAS013", 2, 4, ["estbas007"], "done", 2, 8),
    s("estbas017", "Introdução à Economia", "ESTBAS017", 2, 3, [], "done", 4, 9.25),
    s("estecp002", "Linguagem de Programação II", "ESTECP002", 2, 4, ["estecp001"], "done", 2, 9.25),
    s("estbas014", "Cálculo III", "ESTBAS014", 3, 5, ["estbas009"]),
    s("estbas015", "Física III", "ESTBAS015", 3, 4, ["estbas013"], "done", 4, 7.67),
    s("estbas016", "Laboratório de Física I", "ESTBAS016", 3, 1, ["estbas013"], "done", 3, 6.6),
    s("estbas049", "Cálculo Numérico", "ESTBAS049", 3, 4, ["estbas009"], "pending", null, null, "ESN0509"),
    s("estenv001", "Fundamentos de Engenharia Naval", "ESTENV001", 3, 3, ["estbas003"], "done", 3, 7.8),
    s("estenv002", "Ciência e Engenharia dos Materiais", "ESTENV002", 3, 4, [], "done", 3, 7.6),
    s("esteme002", "Introdução à Manufatura Mecânica", "ESTEME002", 3, 4, ["estbas013"], "done", 3, 8),
    s("esteme008", "Termodinâmica", "ESTEME008", 5, 6, ["esteme004"], "done", 4, 7, "ESTTME410"),
    s("esteel055", "Eletricidade Geral", "ESTEEL055", 4, 4, ["estbas015"], "doing"),
    s("estbas018", "Física IV", "ESTBAS018", 4, 4, ["estbas015"], "done", 4, 8),
    s("estbas019", "Cálculo IV", "ESTBAS019", 4, 4, ["estbas014"]),
    s("estbas020", "Laboratório de Física II", "ESTBAS020", 4, 1, ["estbas016"]),
    s("esteci002", "Mecânica I", "ESTECI002", 3, 4, ["estbas007"], "done", 2, 6),
    s("esteme003", "Mecânica II", "ESTEME003", 4, 4, ["esteci002"], "done", 4, 7.75),
    s("esteme004", "Mecânica dos Fluidos", "ESTEME004", 4, 4, ["esteci002"], "done", 3, 7.67, "ESTTME340"),
    s("estenv003", "Mecânica dos Sólidos para Engenharia Naval", "ESTENV003", 4, 4, ["estbas009"], "doing", null, null, "ESTEME001"),
    s("estenv004", "Pesquisa Operacional", "ESTENV004", 4, 3, ["estbas049"]),
    s("estenv005", "Desenho Assistido por Computador", "ESTENV005", 5, 4, ["estbas010"], "doing"),
    s("estenv006", "Hidrodinâmica I", "ESTENV006", 5, 3, ["esteme004"], "doing"),
    s("estenv007", "Arquitetura Naval I", "ESTENV007", 5, 5, ["estenv001"], "doing"),
    s("estenv024", "Engenharia Econômica", "ESTENV024", 5, 3, ["estbas017"], "doing", null, null, "ESTENV008"),
    s("esteme018", "Elementos de Máquinas", "ESTEME018", 5, 4, ["esteme003"], "doing"),
    s("estemt010", "Gestão de Projetos", "ESTEMT010", 5, 4, [], "doing"),
    s("estenv112", "Regulamentação Marítima Internacional", "ESTENV112", 9, 3, ["estenv013"], "doing", null, null, "", "optative", true),
    s("estenv101", "Normas de Autoridades Marítimas", "ESTENV101", 9, 3, ["estenv010"], "pending", null, null, "", "optative", true),
    s("estenv102", "Língua Brasileira de Sinais", "ESTENV102", 9, 3, [], "pending", null, null, "", "optative", true),
    s("estenv103", "Sistema de Posicionamento Dinâmico e Instrumentação de Bordo", "ESTENV103", 9, 3, ["estenv009"], "pending", null, null, "", "optative", true),
    s("estenv104", "Corrosão e Proteção", "ESTENV104", 9, 3, ["estenv019"], "pending", null, null, "", "optative", true),
    s("estenv105", "Ensaios Não Destrutivos na Construção Naval", "ESTENV105", 9, 3, ["estenv022"], "pending", null, null, "", "optative", true),
    s("estenv106", "Manutenção e Reparo Naval", "ESTENV106", 9, 3, ["estenv010"], "pending", null, null, "", "optative", true),
    s("estenv107", "Embarcações de Alta Velocidade", "ESTENV107", 9, 3, ["estenv022"], "pending", null, null, "", "optative", true),
    s("estenv108", "Refrigeração e Climatização em Navios", "ESTENV108", 9, 3, ["estenv015"], "pending", null, null, "", "optative", true),
    s("estenv109", "Metrologia", "ESTENV109", 9, 3, [], "pending", null, null, "", "optative", true),
    s("estenv110", "Motores Estacionários e Navais", "ESTENV110", 9, 3, ["estenv009"], "pending", null, null, "", "optative", true),
    s("estenv111", "Tecnologia de Soldagem de Materiais Utilizados em Embarcações Marítimas", "ESTENV111", 9, 3, ["estenv019"], "pending", null, null, "", "optative", true),
    s("estenv113", "Dragagem", "ESTENV113", 9, 3, ["estenv019"], "pending", null, null, "", "optative", true),
    s("estenv114", "Tubulações Industriais", "ESTENV114", 9, 3, ["estenv021"], "pending", null, null, "", "optative", true),
    s("estenv115", "Refrigeração Industrial", "ESTENV115", 9, 3, ["estenv021"], "pending", null, null, "", "optative", true),
    s("estenv116", "Sistemas de Gestão Ambiental", "ESTENV116", 9, 3, ["estemt010"], "pending", null, null, "", "optative", true),
    s("estenv117", "Economia e Finanças Marítimas", "ESTENV117", 9, 3, ["estenv024"], "pending", null, null, "", "optative", true),
    s("estenv118", "Tópicos Avançados em Estruturas Navais", "ESTENV118", 9, 3, ["estenv022"], "pending", null, null, "", "optative", true),
    s("estenv119", "Empreendedorismo", "ESTENV119", 9, 3, ["estenv017"], "pending", null, null, "", "optative", true),
    s("estenv009", "Dinâmica de Sistemas Navais", "ESTENV009", 6, 6, ["esteme003"]),
    s("estenv010", "Arquitetura Naval II", "ESTENV010", 6, 4, ["estenv007", "estenv006"]),
    s("estenv011", "Hidrodinâmica II", "ESTENV011", 6, 4, ["estenv006"]),
    s("estenv012", "Máquinas Marítimas I", "ESTENV012", 6, 4, ["esteme018"]),
    s("estenv013", "Prática Profissional e Ética", "ESTENV013", 6, 2, ["estenv001"], "done", 4, 10),
    s("estenv014", "Resistência Estrutural I", "ESTENV014", 6, 4, ["estenv003"]),
    s("estenv015", "Transferência de Calor", "ESTENV015", 6, 4, ["esteme008"], "pending", null, null, "ESTEME013"),
    s("estenv100", "Segurança do Trabalho", "ESTENV100", 9, 3, ["estenv013"], "planned", null, null, "", "optative", true),
    s("estenv017", "Administração da Produção", "ESTENV017", 7, 3, ["estenv024"], "pending", null, null, "ESTBAS024"),
    s("estenv018", "Controle e Automação Naval", "ESTENV018", 7, 4, ["estbas019"]),
    s("estenv019", "Hidrovias", "ESTENV019", 7, 3, ["estenv006"]),
    s("estenv020", "Métodos Computacionais Aplicados à Engenharia Naval I", "ESTENV020", 7, 4, ["estenv003"]),
    s("estenv021", "Máquinas Marítimas II", "ESTENV021", 7, 4, ["estenv012"]),
    s("estenv022", "Resistência Estrutural II", "ESTENV022", 7, 4, ["estenv014"]),
    s("estenv023", "Logística e Transporte", "ESTENV023", 7, 4, ["estenv024"]),
    s("estenv025", "Portos", "ESTENV025", 8, 4, ["estenv019"]),
    s("estenv027", "Métodos Computacionais Aplicados à Engenharia Naval II", "ESTENV027", 8, 4, ["estenv020"]),
    s("estenv028", "Máquinas Marítimas III", "ESTENV028", 8, 4, ["estenv021"]),
    s("estenv029", "Processos Estocásticos", "ESTENV029", 8, 4, ["estbas012", "estenv020"]),
    s("estenv030", "Construção Naval", "ESTENV030", 8, 4, ["estenv017", "estenv024"]),
    s("estenv036", "Projeto Naval I", "ESTENV036", 8, 6, ["estenv010"], "pending", null, null, "ESTENV026"),
    s("estenv031", "Trabalho de Conclusão de Curso I - Engenharia Naval", "ESTENV031", 9, 2, TCC1_PREREQS),
    s("estenv033", "Estágio Supervisionado em Engenharia Naval I", "ESTENV033", 9, 15, INTERNSHIP1_PREREQS),
    s("estenv037", "Projeto Naval II", "ESTENV037", 9, 6, ["estenv036"], "pending", null, null, "ESTENV032"),
    s("estenv034", "Trabalho de Conclusão de Curso II - Engenharia Naval", "ESTENV034", 10, 2, ["estenv031"]),
    s("estenv035", "Estágio Supervisionado em Engenharia Naval II", "ESTENV035", 10, 15, ["estenv033"]),
    s("estenv016", "Processos de Soldagem", "ESTENV016", 7, 5, ["estenv002"], "done", 4, 9.1, "ESTEME063"),
    s("optativa1", "Optativa I", "OPT1", 5, 3, [], "doing", null, null, "", "optative"),
    s("optativa2", "Optativa II", "OPT2", 7, 3, [], "pending", null, null, "", "optative"),
    s("optativa3", "Optativa III", "OPT3", 8, 3, [], "pending", null, null, "", "optative"),
    s("optativa4", "Optativa IV", "OPT4", 8, 3, [], "pending", null, null, "", "optative"),
  ],
};

function s(id, name, code, idealPeriod, credits, prereqs = [], status = "pending", completedPeriod = null, grade = null, equivalence = "", category = "required", selectableOptative = false) {
  return { id, name, code, idealPeriod, credits, prereqs, status, completedPeriod, grade, equivalence, category, selectableOptative };
}

function sch(subjectId, days = "", time = "", room = "", note = "Matriculado no semestre vigente") {
  return { subjectId, days, time, room, note };
}

function isOptativeSlot(subject) {
  const id = typeof subject === "string" ? subject : subject?.id;
  return Boolean(id?.startsWith("optativa"));
}

let syncClient = null;
let syncUser = null;
let syncTimer = null;
let syncEnabled = false;
const hasStoredState = Boolean(localStorage.getItem(STORAGE_KEY));
let state = loadState();
migrateState({ save: hasStoredState });
let flowSelectedId = "estenv007";

const els = {
  startDate: document.querySelector("#startDate"),
  currentPeriod: document.querySelector("#currentPeriod"),
  capacity: document.querySelector("#capacity"),
  requiredCredits: document.querySelector("#requiredCredits"),
  monthsPerPeriod: document.querySelector("#monthsPerPeriod"),
  completionPct: document.querySelector("#completionPct"),
  progressFill: document.querySelector("#progressFill"),
  completionBasis: document.querySelector("#completionBasis"),
  creditsDone: document.querySelector("#creditsDone"),
  creditsRemaining: document.querySelector("#creditsRemaining"),
  subjectsDone: document.querySelector("#subjectsDone"),
  subjectsBreakdown: document.querySelector("#subjectsBreakdown"),
  pendingCount: document.querySelector("#pendingCount"),
  doneSubjectCount: document.querySelector("#doneSubjectCount"),
  doingSubjectCount: document.querySelector("#doingSubjectCount"),
  plannedSubjectCount: document.querySelector("#plannedSubjectCount"),
  pendingSubjectCount: document.querySelector("#pendingSubjectCount"),
  courseCoef: document.querySelector("#courseCoef"),
  graduationDate: document.querySelector("#graduationDate"),
  graduationPeriod: document.querySelector("#graduationPeriod"),
  lateCount: document.querySelector("#lateCount"),
  openCount: document.querySelector("#openCount"),
  openList: document.querySelector("#openList"),
  lateBadge: document.querySelector("#lateBadge"),
  lateList: document.querySelector("#lateList"),
  semesterLabel: document.querySelector("#semesterLabel"),
  semesterTitle: document.querySelector("#semesterTitle"),
  semesterSummary: document.querySelector("#semesterSummary"),
  planNextBtn: document.querySelector("#planNextBtn"),
  finishTermBtn: document.querySelector("#finishTermBtn"),
  subjectGrid: document.querySelector("#subjectGrid"),
  optativeSlots: document.querySelector("#optativeSlots"),
  flowchartView: document.querySelector("#flowchartView"),
  flowchartGrid: document.querySelector("#flowchartGrid"),
  flowDetails: document.querySelector("#flowDetails"),
  flowSearchInput: document.querySelector("#flowSearchInput"),
  flowStatusFilter: document.querySelector("#flowStatusFilter"),
  scheduleCount: document.querySelector("#scheduleCount"),
  scheduleGrid: document.querySelector("#scheduleGrid"),
  nextPlanCount: document.querySelector("#nextPlanCount"),
  nextPlanList: document.querySelector("#nextPlanList"),
  nextCandidateList: document.querySelector("#nextCandidateList"),
  gradesCoef: document.querySelector("#gradesCoef"),
  gradedCount: document.querySelector("#gradedCount"),
  gradedCredits: document.querySelector("#gradedCredits"),
  gradeRowsCount: document.querySelector("#gradeRowsCount"),
  gradesTableBody: document.querySelector("#gradesTableBody"),
  termAverage: document.querySelector("#termAverage"),
  termAbsences: document.querySelector("#termAbsences"),
  lowestFrequency: document.querySelector("#lowestFrequency"),
  reportTableBody: document.querySelector("#reportTableBody"),
  absenceCount: document.querySelector("#absenceCount"),
  absenceLogCount: document.querySelector("#absenceLogCount"),
  absenceLog: document.querySelector("#absenceLog"),
  absenceForm: document.querySelector("#absenceForm"),
  absenceDate: document.querySelector("#absenceDate"),
  absenceSubject: document.querySelector("#absenceSubject"),
  absenceClasses: document.querySelector("#absenceClasses"),
  absenceNote: document.querySelector("#absenceNote"),
  searchInput: document.querySelector("#searchInput"),
  statusFilter: document.querySelector("#statusFilter"),
  addSubjectBtn: document.querySelector("#addSubjectBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  importInput: document.querySelector("#importInput"),
  resetBtn: document.querySelector("#resetBtn"),
  syncBtn: document.querySelector("#syncBtn"),
  syncDialog: document.querySelector("#syncDialog"),
  syncForm: document.querySelector("#syncForm"),
  syncStatus: document.querySelector("#syncStatus"),
  closeSyncBtn: document.querySelector("#closeSyncBtn"),
  supabaseUrl: document.querySelector("#supabaseUrl"),
  supabaseAnonKey: document.querySelector("#supabaseAnonKey"),
  syncEmail: document.querySelector("#syncEmail"),
  syncPassword: document.querySelector("#syncPassword"),
  saveSyncConfigBtn: document.querySelector("#saveSyncConfigBtn"),
  signUpBtn: document.querySelector("#signUpBtn"),
  signInBtn: document.querySelector("#signInBtn"),
  signOutBtn: document.querySelector("#signOutBtn"),
  syncNowBtn: document.querySelector("#syncNowBtn"),
  dialog: document.querySelector("#subjectDialog"),
  form: document.querySelector("#subjectForm"),
  dialogTitle: document.querySelector("#dialogTitle"),
  subjectId: document.querySelector("#subjectId"),
  subjectName: document.querySelector("#subjectName"),
  subjectCode: document.querySelector("#subjectCode"),
  subjectPeriod: document.querySelector("#subjectPeriod"),
  subjectCredits: document.querySelector("#subjectCredits"),
  subjectStatus: document.querySelector("#subjectStatus"),
  subjectPrereqs: document.querySelector("#subjectPrereqs"),
  deleteSubjectBtn: document.querySelector("#deleteSubjectBtn"),
  closeDialogBtn: document.querySelector("#closeDialogBtn"),
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(defaultState);
  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(defaultState);
  }
}

function applyHistory202608Update() {
  state.settings = {
    ...state.settings,
    currentPeriod: 6,
    semesterLabel: "2026/2",
    requiredCredits: 294,
  };
  state.optativeChoices = {
    ...state.optativeChoices,
    optativa1: "estenv112",
  };
  state.schedule = HISTORY_2026_08_SCHEDULE.map((subjectId) => sch(subjectId));
  state.termReport = Object.fromEntries(
    HISTORY_2026_08_SCHEDULE.map((subjectId) => [subjectId, { ap1: "", ap2: "", pf: "", baseAbsences: 0 }])
  );
  state.absenceLog = [];
  state.subjects.forEach((subject) => {
    const update = HISTORY_2026_08_SUBJECT_UPDATES[subject.id];
    if (update) Object.assign(subject, update);
  });
}

function migrateState({ silent = false, save = true } = {}) {
  let changed = false;
  state.meta ||= {};
  state.settings = { ...defaultState.settings, ...state.settings };
  state.schedule ||= structuredClone(defaultState.schedule);
  state.optativeChoices = { ...defaultState.optativeChoices, ...state.optativeChoices };
  state.termReport = { ...structuredClone(defaultState.termReport), ...state.termReport };
  state.absenceLog ||= [];
  if ((state.meta.curriculumFixVersion || 0) < CURRICULUM_FIX_VERSION) {
    changed = true;
    const renameId = (id) => CURRICULUM_ID_RENAMES[id] || id;
    state.subjects.forEach((subject) => {
      subject.id = renameId(subject.id);
      subject.prereqs = (subject.prereqs || []).map(renameId);
    });
    state.schedule = state.schedule.map((entry) => ({ ...entry, subjectId: renameId(entry.subjectId) }));
    state.absenceLog = state.absenceLog.map((entry) => ({ ...entry, subjectId: renameId(entry.subjectId) }));
    state.optativeChoices = Object.fromEntries(Object.entries(state.optativeChoices).map(([slot, value]) => [slot, renameId(value)]));
    state.termReport = Object.fromEntries(
      Object.entries(state.termReport).map(([subjectId, report]) => [renameId(subjectId), report])
    );
    state.subjects.forEach((subject) => {
      if (subject.selectableOptative) subject.idealPeriod = OFFICIAL_OPTATIVE_PERIOD;
      const fix = CURRICULUM_FIXES[subject.id];
      if (fix) Object.assign(subject, fix);
    });
    Object.entries(state.optativeChoices).forEach(([slotId, chosenId]) => {
      const slotSubject = state.subjects.find((subject) => subject.id === slotId);
      const chosen = state.subjects.find((subject) => subject.id === chosenId);
      if (slotSubject && chosen) {
        const source = (STATUS_RANK[chosen.status] || 0) > (STATUS_RANK[slotSubject.status] || 0) ? chosen : slotSubject;
        const merged = {
          status: source.status,
          grade: source.grade ?? slotSubject.grade ?? chosen.grade ?? null,
          completedPeriod: source.completedPeriod ?? slotSubject.completedPeriod ?? chosen.completedPeriod ?? null,
        };
        Object.assign(slotSubject, merged);
        Object.assign(chosen, merged);
      }
    });
    applyHistory202608Update();
    state.meta.curriculumFixVersion = CURRICULUM_FIX_VERSION;
  }
  const cleanedSubjects = state.subjects.map((subject) => {
    const { chance, priority, ...cleanSubject } = subject;
    if (chance !== undefined || priority !== undefined) changed = true;
    return { grade: null, equivalence: "", category: "required", selectableOptative: false, ...cleanSubject };
  });
  state.subjects = cleanedSubjects;
  if (!changed || !save) return;
  if (silent) persistLocalOnly();
  else persist();
}

function persist() {
  state.meta = { ...state.meta, updatedAt: new Date().toISOString() };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  queueCloudSave();
}

function persistLocalOnly() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function parseDecimal(value) {
  if (value === "" || value === null || value === undefined) return "";
  const normalized = String(value).replace(",", ".").trim();
  if (!normalized) return "";
  const number = Number(normalized);
  if (!Number.isFinite(number)) return null;
  return Math.max(0, Math.min(10, number));
}

function parseWhole(value) {
  if (value === "" || value === null || value === undefined) return "";
  const number = Number(String(value).replace(",", "."));
  if (!Number.isFinite(number)) return null;
  return Math.max(0, Math.round(number));
}

function escapeAttribute(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function loadSyncConfig() {
  try {
    return { ...DEFAULT_SYNC_CONFIG, ...(JSON.parse(localStorage.getItem(SYNC_CONFIG_KEY)) || {}) };
  } catch {
    return { ...DEFAULT_SYNC_CONFIG };
  }
}

function setSyncStatus(message) {
  if (els.syncStatus) els.syncStatus.textContent = message;
}

function queueCloudSave() {
  if (!syncEnabled || !syncClient || !syncUser) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => pushCloudState(), 900);
}

async function pushCloudState() {
  if (!syncEnabled || !syncClient || !syncUser) return;
  const updatedAt = state.meta?.updatedAt || new Date().toISOString();
  const { error } = await syncClient.from("academic_progress").upsert({
    user_id: syncUser.id,
    data: state,
    updated_at: updatedAt,
  });
  setSyncStatus(error ? error.message : `Sincronizado em ${new Date().toLocaleTimeString("pt-BR")}.`);
}

async function syncNow() {
  if (!syncClient || !syncUser) {
    setSyncStatus("Entre na conta para sincronizar.");
    return;
  }
  const pulled = await pullCloudState();
  if (!pulled) await pushCloudState();
}

function registerPwa() {
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function saveSyncConfig() {
  const config = {
    url: els.supabaseUrl.value.trim(),
    anonKey: els.supabaseAnonKey.value.trim(),
  };
  localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(config));
  setupSyncClient();
  setSyncStatus("Configuração salva.");
}

async function setupSyncClient() {
  const config = loadSyncConfig();
  els.supabaseUrl.value = config.url || "";
  els.supabaseAnonKey.value = config.anonKey || "";
  if (!config.url || !config.anonKey || !window.supabase) {
    syncClient = null;
    syncUser = null;
    syncEnabled = false;
    setSyncStatus("Modo local. Configure o Supabase para sincronizar.");
    return;
  }
  syncClient = window.supabase.createClient(config.url, config.anonKey);
  syncClient.auth.onAuthStateChange((_event, session) => {
    syncUser = session?.user || null;
    syncEnabled = Boolean(syncUser);
  });
  const { data, error } = await syncClient.auth.getSession();
  if (error) {
    setSyncStatus(error.message);
    return;
  }
  syncUser = data.session?.user || null;
  syncEnabled = Boolean(syncUser);
  setSyncStatus(syncUser ? `Conectado: ${syncUser.email}` : "Configuração pronta. Entre com sua conta.");
  if (syncUser) await syncNow();
}

async function signUp() {
  if (!syncClient) await setupSyncClient();
  if (!syncClient) return setSyncStatus("Salve a URL e a anon key do Supabase primeiro.");
  const email = els.syncEmail.value.trim();
  const password = els.syncPassword.value;
  const { data, error } = await syncClient.auth.signUp({ email, password });
  if (error) return setSyncStatus(error.message);
  syncUser = data.user;
  syncEnabled = Boolean(syncUser);
  setSyncStatus("Conta criada. Se o Supabase pedir confirmação, confirme no e-mail antes de entrar.");
}

async function signIn() {
  if (!syncClient) await setupSyncClient();
  if (!syncClient) return setSyncStatus("Salve a URL e a anon key do Supabase primeiro.");
  const email = els.syncEmail.value.trim();
  const password = els.syncPassword.value;
  const { data, error } = await syncClient.auth.signInWithPassword({ email, password });
  if (error) return setSyncStatus(error.message);
  syncUser = data.user;
  syncEnabled = true;
  setSyncStatus(`Conectado: ${syncUser.email}`);
  await syncNow();
}

async function signOut() {
  if (syncClient) await syncClient.auth.signOut();
  syncUser = null;
  syncEnabled = false;
  setSyncStatus("Você saiu. O app continua em modo local.");
}

async function pullCloudState() {
  if (!syncEnabled || !syncClient || !syncUser) return false;
  const { data, error } = await syncClient
    .from("academic_progress")
    .select("data, updated_at")
    .eq("user_id", syncUser.id)
    .maybeSingle();
  if (error) {
    setSyncStatus(error.message);
    return false;
  }
  if (!data?.data) return false;
  const localTime = Date.parse(state.meta?.updatedAt || 0);
  const remoteTime = Date.parse(data.updated_at || data.data.meta?.updatedAt || 0);
  if (remoteTime > localTime) {
    state = data.data;
    migrateState({ silent: true });
    render();
    setSyncStatus("Dados baixados da nuvem.");
    return true;
  }
  return false;
}

function subjectMap() {
  return new Map(state.subjects.map((subject) => [subject.id, subject]));
}

function prereqsDone(subject) {
  const byId = subjectMap();
  return effectivePrereqs(subject).every((id) => byId.get(id)?.status === "done");
}

function totalCatalogCredits() {
  return forecastSubjects().reduce((sum, subject) => sum + effectiveCredits(subject), 0);
}

function openingPeriod(subject, cache = new Map()) {
  if (cache.has(subject.id)) return cache.get(subject.id);
  const byId = subjectMap();
  if (subject.status === "done") return subject.completedPeriod || effectiveIdealPeriod(subject);
  if (subject.status === "doing") return Number(state.settings.currentPeriod);
  const prereqPeriods = effectivePrereqs(subject).map((id) => {
    const prereq = byId.get(id);
    if (!prereq) return 0;
    if (prereq.status === "done") return prereq.completedPeriod || prereq.idealPeriod;
    if (prereq.status === "doing") return state.settings.currentPeriod;
    return Math.max(prereq.idealPeriod, openingPeriod(prereq, cache));
  });
  const earliest = Math.max(effectiveIdealPeriod(subject), Number(state.settings.currentPeriod), 1 + Math.max(0, ...prereqPeriods));
  const opens = nextOfferedPeriod(subject, earliest);
  cache.set(subject.id, opens);
  return opens;
}

function statusFor(subject) {
  if (subject.status === "done") return { key: "done", label: "Concluída" };
  if (subject.status === "doing") return { key: "doing", label: "Em curso" };
  if (subject.status === "planned") return { key: "planned", label: "Planejada" };
  if (prereqsDone(subject)) return { key: "open", label: "Liberada" };
  return { key: "blocked", label: "Bloqueada" };
}

function isLate(subject) {
  return subject.status !== "done" && subject.idealPeriod < Number(state.settings.currentPeriod);
}

function formatPeriodDate(period) {
  const [year, month] = state.settings.startDate.split("-").map(Number);
  const date = new Date(year, month - 1 + (period - 1) * Number(state.settings.monthsPerPeriod), 1);
  return date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

function nextSemesterLabel(label = state.settings.semesterLabel) {
  const [yearText, termText] = String(label || "").split("/");
  const year = Number(yearText) || new Date().getFullYear();
  const term = Number(termText) || 1;
  return term === 1 ? `${year}/2` : `${year + 1}/1`;
}

function reportNumber(report, field) {
  const parsed = parseDecimal(report[field]);
  return parsed === "" || parsed === null ? null : parsed;
}

function chosenOptative(slotId) {
  const chosenId = state.optativeChoices?.[slotId];
  return chosenId ? subjectMap().get(chosenId) : null;
}

function effectiveCredits(subject) {
  const chosen = subject.id.startsWith("optativa") ? chosenOptative(subject.id) : null;
  return Number(chosen?.credits || subject.credits || 0);
}

function effectivePrereqs(subject) {
  const chosen = subject.id.startsWith("optativa") ? chosenOptative(subject.id) : null;
  return chosen?.prereqs || subject.prereqs || [];
}

function effectiveIdealPeriod(subject) {
  const chosen = subject.id.startsWith("optativa") ? chosenOptative(subject.id) : null;
  return Number(chosen?.idealPeriod || subject.idealPeriod);
}

function isOfferedInPeriod(subject, period) {
  const ideal = effectiveIdealPeriod(subject);
  return period % 2 === ideal % 2;
}

function nextOfferedPeriod(subject, minPeriod) {
  let period = Math.max(1, Math.ceil(minPeriod));
  if (!isOfferedInPeriod(subject, period)) period += 1;
  return period;
}

function forecastSubjects() {
  return state.subjects.filter((subject) => !subject.selectableOptative);
}

function buildForecastPlan() {
  const currentPeriod = Number(state.settings.currentPeriod);
  const capacity = Math.max(1, Number(state.settings.capacity) || 6);
  const subjects = forecastSubjects();
  const byId = new Map(subjects.map((subject) => [subject.id, subject]));
  const doneAt = new Map();
  const plan = [];

  subjects.forEach((subject) => {
    if (subject.status === "done") doneAt.set(subject.id, subject.completedPeriod || effectiveIdealPeriod(subject));
    if (subject.status === "doing") doneAt.set(subject.id, currentPeriod);
  });

  let guard = 0;
  while (doneAt.size < subjects.length && guard < 40) {
    guard += 1;
    const period = currentPeriod + guard;
    const candidates = subjects
      .filter((subject) => !doneAt.has(subject.id))
      .filter((subject) => isOfferedInPeriod(subject, period))
      .filter((subject) =>
        effectivePrereqs(subject).every((id) => {
          if (!byId.has(id)) return true;
          return doneAt.has(id) && doneAt.get(id) < period;
        })
      )
      .sort((a, b) => forecastPriority(a, period) - forecastPriority(b, period));

    const selected = candidates.slice(0, capacity);
    selected.forEach((subject) => doneAt.set(subject.id, period));
    plan.push({ period, subjects: selected.map((subject) => subject.id) });
  }

  return {
    graduationPeriod: Math.max(currentPeriod, ...doneAt.values()),
    plan,
    unresolved: subjects.filter((subject) => !doneAt.has(subject.id)).map((subject) => subject.id),
  };
}

function forecastPriority(subject, period) {
  const latePenalty = subject.idealPeriod < period ? -100 : 0;
  const plannedPenalty = subject.status === "planned" ? -30 : 0;
  const blockerPenalty = -dependentsOf(subject.id).length * 2;
  return latePenalty + plannedPenalty + blockerPenalty + effectiveIdealPeriod(subject);
}

function forecastGraduationPeriod() {
  return buildForecastPlan().graduationPeriod;
}

function coefficient() {
  const graded = forecastSubjects().filter((subject) => {
    const grade = parseDecimal(subject.grade);
    return grade !== "" && grade !== null && Number.isFinite(grade);
  });
  const credits = graded.reduce((sum, subject) => sum + effectiveCredits(subject), 0);
  const weighted = graded.reduce((sum, subject) => sum + parseDecimal(subject.grade) * effectiveCredits(subject), 0);
  return {
    value: credits ? weighted / credits : null,
    count: graded.length,
    credits,
  };
}

function render() {
  renderSettings();
  const totalCredits = Number(state.settings.requiredCredits) || totalCatalogCredits();
  const trackSubjects = forecastSubjects();
  const doneCredits = trackSubjects
    .filter((subject) => subject.status === "done")
    .reduce((sum, subject) => sum + effectiveCredits(subject), 0);
  const doingCredits = trackSubjects
    .filter((subject) => subject.status === "doing")
    .reduce((sum, subject) => sum + effectiveCredits(subject), 0);
  const plannedCredits = trackSubjects
    .filter((subject) => subject.status === "planned")
    .reduce((sum, subject) => sum + effectiveCredits(subject), 0);
  const remainingCredits = Math.max(0, totalCredits - doneCredits);
  const subjectStats = {
    total: trackSubjects.length,
    done: trackSubjects.filter((subject) => subject.status === "done").length,
    doing: trackSubjects.filter((subject) => subject.status === "doing").length,
    planned: trackSubjects.filter((subject) => subject.status === "planned").length,
    pending: trackSubjects.filter((subject) => subject.status !== "done").length,
  };
  const pct = totalCredits ? Math.min(100, Math.round((doneCredits / totalCredits) * 100)) : 0;
  const openSubjects = state.subjects.filter(
    (subject) => subject.status !== "done" && prereqsDone(subject) && isOfferedInPeriod(subject, Number(state.settings.currentPeriod))
  );
  const lateSubjects = state.subjects.filter(isLate);
  const cr = coefficient();
  const forecast = buildForecastPlan();
  const graduationPeriod = forecast.graduationPeriod;
  const periodsRemaining = Math.max(0, graduationPeriod - Number(state.settings.currentPeriod));

  els.completionPct.textContent = `${pct}%`;
  els.progressFill.style.width = `${pct}%`;
  els.completionBasis.textContent = `${doneCredits} de ${totalCredits} créditos adquiridos`;
  els.creditsDone.textContent = `${doneCredits} / ${totalCredits}`;
  els.creditsRemaining.textContent = `${remainingCredits} créditos para integralizar · ${doingCredits} em curso agora`;
  els.subjectsDone.textContent = `${subjectStats.done} / ${subjectStats.total}`;
  els.subjectsBreakdown.textContent = `${subjectStats.doing} em curso · ${subjectStats.pending} ainda não concluídas`;
  els.pendingCount.textContent = subjectStats.pending;
  els.doneSubjectCount.textContent = subjectStats.done;
  els.doingSubjectCount.textContent = subjectStats.doing;
  els.plannedSubjectCount.textContent = subjectStats.planned;
  els.pendingSubjectCount.textContent = subjectStats.pending;
  els.courseCoef.textContent = cr.value === null ? "-" : cr.value.toFixed(3);
  els.graduationDate.textContent = formatPeriodDate(graduationPeriod);
  els.graduationPeriod.textContent = `${graduationPeriod}º período estimado · ${periodsRemaining} período${periodsRemaining === 1 ? "" : "s"} restante${periodsRemaining === 1 ? "" : "s"}`;
  els.lateCount.textContent = lateSubjects.length;
  els.openCount.textContent = openSubjects.length;
  els.lateBadge.textContent = lateSubjects.length;
  els.semesterLabel.textContent = state.settings.semesterLabel;
  els.semesterTitle.textContent = `${state.settings.currentPeriod}º período em andamento`;
  els.semesterSummary.textContent = `${subjectStats.doing} em curso (${doingCredits} cr) · ${subjectStats.planned} planejadas (${plannedCredits} cr) · previsão por créditos, oferta par/ímpar e pré-requisitos`;

  renderCompactList(els.openList, openSubjects, (subject) => `Abre no ${openingPeriod(subject)}º período`);
  renderCompactList(els.lateList, lateSubjects, (subject) => `Atrasada desde o ${subject.idealPeriod}º período`);
  renderSubjects();
  renderOptatives();
  renderSchedule();
  renderReport();
  renderGrades();
  if (window.lucide) window.lucide.createIcons();
  document.dispatchEvent(new Event("academic:render"));
}

function renderSettings() {
  els.startDate.value = state.settings.startDate;
  els.currentPeriod.value = state.settings.currentPeriod;
  els.capacity.value = state.settings.capacity;
  els.requiredCredits.value = state.settings.requiredCredits || totalCatalogCredits();
  els.monthsPerPeriod.value = state.settings.monthsPerPeriod;
}

function renderCompactList(container, subjects, meta) {
  if (!subjects.length) {
    container.innerHTML = `<div class="empty">Nenhuma matéria nesta lista.</div>`;
    return;
  }
  container.innerHTML = subjects
    .slice()
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name))
    .map((subject) => `<div class="compact-item"><strong>${escapeAttribute(subject.name)}</strong><span>${meta(subject)}</span></div>`)
    .join("");
}

function renderSubjects() {
  const filtered = getFilteredSubjects();
  if (!filtered.length) {
    els.subjectGrid.innerHTML = `<div class="empty">Nenhuma matéria encontrada.</div>`;
    els.flowchartGrid.innerHTML = `<div class="empty">Nenhuma matéria encontrada.</div>`;
    return;
  }

  els.subjectGrid.innerHTML = filtered.filter((subject) => !subject.selectableOptative && !subject.id.startsWith("optativa")).map((subject) => subjectCard(subject, subjectMap())).join("");
  renderFlowchart(getFlowSubjects());
}

function renderOptatives() {
  const byId = subjectMap();
  const options = state.subjects
    .filter((subject) => subject.selectableOptative)
    .sort((a, b) => a.name.localeCompare(b.name));
  const slots = [
    ["optativa1", "Optativa I"],
    ["optativa2", "Optativa II"],
    ["optativa3", "Optativa III"],
    ["optativa4", "Optativa IV"],
  ];
  els.optativeSlots.innerHTML = slots
    .map(([slotId, label]) => {
      const selectedId = state.optativeChoices[slotId] || "";
      const selected = byId.get(selectedId);
      const slotSubject = byId.get(slotId);
      const slotStatus = selected?.status || slotSubject?.status || "pending";
      const slotGrade = selected?.grade ?? slotSubject?.grade ?? "";
      return `
        <article class="optative-slot" data-optative-card="${slotId}">
          <h3>${label}</h3>
          <label>
            Disciplina cursada
            <select data-optative-slot="${slotId}">
              <option value="">Escolher matéria</option>
              ${options.map((subject) => `<option value="${escapeAttribute(subject.id)}" ${subject.id === selectedId ? "selected" : ""}>${escapeAttribute(subject.name)}</option>`).join("")}
            </select>
          </label>
          <span>${selected ? `${escapeAttribute(selected.code)} · optativa normalmente do 9º/10º` : "Ainda sem escolha"}</span>
          <div class="optative-slot-actions">
            <button class="${slotStatus === "pending" ? "active" : ""}" type="button" data-optative-status="pending">Pendente</button>
            <button class="${slotStatus === "planned" ? "active" : ""}" type="button" data-optative-status="planned">Plano</button>
            <button class="${slotStatus === "doing" ? "active" : ""}" type="button" data-optative-status="doing">Curso</button>
            <button class="${slotStatus === "done" ? "active" : ""}" type="button" data-optative-status="done">Feita</button>
          </div>
          <label>
            Nota
            <input data-optative-grade="${slotId}" type="number" min="0" max="10" step="0.01" value="${slotGrade}" placeholder="0-10" />
          </label>
        </article>
      `;
    })
    .join("");
}

function syncOptativeChoice(slotId, updates = {}) {
  const slotSubject = state.subjects.find((subject) => subject.id === slotId);
  const chosenId = state.optativeChoices?.[slotId];
  const chosen = state.subjects.find((subject) => subject.id === chosenId);
  [slotSubject, chosen].filter(Boolean).forEach((subject) => Object.assign(subject, updates));
}

function syncOptativeSlotsFromChoices() {
  Object.entries(state.optativeChoices || {}).forEach(([slotId, chosenId]) => {
    const slotSubject = state.subjects.find((subject) => subject.id === slotId);
    const chosen = state.subjects.find((subject) => subject.id === chosenId);
    if (!slotSubject || !chosen) return;
    slotSubject.status = chosen.status;
    slotSubject.grade = chosen.grade ?? null;
    slotSubject.completedPeriod = chosen.completedPeriod ?? null;
  });
}

function getFilteredSubjects() {
  const query = els.searchInput.value.trim().toLowerCase();
  const filter = els.statusFilter.value;
  const byId = subjectMap();
  return state.subjects
    .filter((subject) => {
      const status = statusFor(subject).key;
      const prereqText = subject.prereqs.map((id) => byId.get(id)?.name || id).join(" ");
      const matchesQuery = [subject.name, subject.code, prereqText].join(" ").toLowerCase().includes(query);
      const matchesFilter = filter === "all" || status === filter || (filter === "late" && isLate(subject));
      return matchesQuery && matchesFilter;
    })
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name));
}

function renderFlowchart(subjects) {
  const byPeriod = new Map();
  subjects.forEach((subject) => {
    const period = Number(subject.idealPeriod);
    if (!byPeriod.has(period)) byPeriod.set(period, []);
    byPeriod.get(period).push(subject);
  });

  const periods = Array.from({ length: 10 }, (_, index) => index + 1);
  els.flowchartGrid.innerHTML = periods
    .map((period) => {
      const periodSubjects = (byPeriod.get(period) || []).sort((a, b) => a.name.localeCompare(b.name));
      const nodes = periodSubjects.map(flowNode).join("");
      return `<section class="period-column"><div class="period-title">${period}º</div>${nodes}</section>`;
    })
    .join("");

  renderFlowDetails();
}

function getFlowSubjects() {
  const query = els.flowSearchInput.value.trim().toLowerCase();
  const filter = els.flowStatusFilter.value;
  return state.subjects
    .filter((subject) => !subject.selectableOptative && !subject.id.startsWith("optativa"))
    .filter((subject) => {
      const status = statusFor(subject).key;
      const matchesQuery = !query || [subject.name, subject.code].join(" ").toLowerCase().includes(query);
      const matchesFilter = filter === "all" || status === filter || (filter === "late" && isLate(subject));
      return matchesQuery && matchesFilter;
    })
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name));
}

function dependentsOf(subjectId) {
  return state.subjects.filter((subject) => subject.prereqs.includes(subjectId));
}

function flowRelatedSet() {
  const related = new Set();
  if (!flowSelectedId) return related;
  const selected = subjectMap().get(flowSelectedId);
  if (!selected) return related;
  related.add(flowSelectedId);
  selected.prereqs.forEach((id) => related.add(id));
  dependentsOf(flowSelectedId).forEach((subject) => related.add(subject.id));
  return related;
}

function renderFlowDetails() {
  const byId = subjectMap();
  const selected = byId.get(flowSelectedId) || state.subjects[0];
  if (!selected) {
    els.flowDetails.innerHTML = `<div class="empty">Nenhuma matéria encontrada.</div>`;
    return;
  }
  flowSelectedId = selected.id;
  const status = statusFor(selected);
  const prereqs = selected.prereqs.map((id) => byId.get(id)).filter(Boolean);
  const dependents = dependentsOf(selected.id);
  const prereqContent = selected.prereqs.length > 12
    ? `<p class="flow-muted">${selected.prereqs.length} pré-requisitos oficiais. Use a lista de matérias para conferir todos.</p>`
    : flowDetailsButtons(prereqs, "Sem pré-requisitos");
  const missing = prereqs.filter((subject) => subject.status !== "done");
  els.flowDetails.innerHTML = `
    <div>
      <h2>${escapeAttribute(selected.name)}</h2>
      <span class="status-pill status-${status.key}">${status.label}</span>
    </div>
    <p class="flow-muted">${escapeAttribute(selected.code)} · ${selected.credits} créditos · ${selected.idealPeriod}º período</p>
    ${selected.equivalence ? `<p class="flow-muted">Equivalência: ${escapeAttribute(selected.equivalence)}</p>` : ""}
    <div>
      <h2>Leitura rápida</h2>
      <div class="flow-path">
        <div class="flow-path-item">${missing.length ? `${missing.length} requisito(s) ainda pendente(s)` : "Requisitos diretos resolvidos"}</div>
        <div class="flow-path-item">${dependents.length ? `Libera ${dependents.length} matéria(s) cadastrada(s)` : "Não abre novas matérias obrigatórias"}</div>
      </div>
    </div>
    <div>
      <h2>Pré-requisitos</h2>
      <div class="flow-details-list">
        ${prereqContent}
      </div>
    </div>
    <div>
      <h2>Libera depois</h2>
      <div class="flow-details-list">
        ${flowDetailsButtons(dependents, "Não libera outra matéria cadastrada")}
      </div>
    </div>
  `;
}

function flowDetailsButtons(subjects, emptyText) {
  if (!subjects.length) return `<p class="flow-muted">${emptyText}</p>`;
  return subjects
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name))
    .map((subject) => `<button type="button" data-flow-jump="${escapeAttribute(subject.id)}">${escapeAttribute(subject.name)}</button>`)
    .join("");
}

function flowNode(subject) {
  const status = statusFor(subject);
  const late = isLate(subject) ? " late" : "";
  const selectedSubject = subjectMap().get(flowSelectedId);
  const selected = subject.id === flowSelectedId ? " selected" : "";
  const prereq = selectedSubject?.prereqs.includes(subject.id) ? " prereq" : "";
  const dependent = dependentsOf(flowSelectedId).some((item) => item.id === subject.id) ? " dependent" : "";
  const unrelated = flowSelectedId && !selected && !prereq && !dependent ? " unrelated" : "";
  const blockedCount = subject.prereqs.filter((id) => subjectMap().get(id)?.status !== "done").length;
  const role = selected ? "Selecionada" : prereq ? "Pré-requisito" : dependent ? "Próxima" : isLate(subject) ? "Atrasada" : status.label;
  const badge = subject.prereqs.length ? `${blockedCount}/${subject.prereqs.length} faltando` : "sem requisito";
  return `
    <article class="flow-node status-${status.key}${late}${selected}${prereq}${dependent}${unrelated}" data-flow-id="${escapeAttribute(subject.id)}" title="${escapeAttribute(subject.name)}">
      <em>${role}</em>
      <strong>${escapeAttribute(subject.name)}</strong>
      <span>${escapeAttribute(subject.code)} · ${subject.credits} cr</span>
      <small>${badge}</small>
    </article>
  `;
}

function subjectCard(subject, byId) {
  const status = statusFor(subject);
  const prereqs = subject.prereqs.length ? subject.prereqs.map((id) => byId.get(id)?.name || id).join(", ") : "Sem pré-requisitos";
  const effectiveOpening = openingPeriod(subject);
  const offeringText = isOfferedInPeriod(subject, Number(state.settings.currentPeriod)) ? "abre em períodos como o atual" : `próxima oferta ${effectiveOpening}º`;
  const lateText = isLate(subject) ? `<span>Atrasada desde o ${subject.idealPeriod}º período</span>` : "";
  const parsedGrade = parseDecimal(subject.grade);
  const gradeText = parsedGrade !== null && parsedGrade !== "" && Number.isFinite(parsedGrade) ? `<span>Nota: ${parsedGrade.toFixed(2)}</span>` : "";
  const equivalenceText = subject.equivalence ? `<span>Equivalência: ${escapeAttribute(subject.equivalence)}</span>` : "";

  return `
    <article class="subject-card" data-id="${escapeAttribute(subject.id)}">
      <header>
        <div>
          <h3 class="subject-title">${escapeAttribute(subject.name)}</h3>
          <span class="subject-code">${escapeAttribute(subject.code)}</span>
        </div>
        <span class="status-pill status-${status.key}">${status.label}</span>
      </header>
      <div class="subject-meta">
        <span>Período ideal: ${subject.idealPeriod}º</span>
        <span>Abre no: ${effectiveOpening}º período (${formatPeriodDate(effectiveOpening)})</span>
        <span>Oferta: ${offeringText}</span>
        <span>Créditos: ${subject.credits}</span>
        ${equivalenceText}
        ${gradeText}
        ${lateText}
      </div>
      <div class="prereq-list"><strong>Pré-requisitos:</strong> ${prereqs}</div>
      <div class="card-actions">
        <button class="${subject.status === "pending" ? "active" : ""}" data-action="status" data-status="pending">Pendente</button>
        <button class="${subject.status === "planned" ? "active" : ""}" data-action="status" data-status="planned">Plano</button>
        <button class="${subject.status === "doing" ? "active" : ""}" data-action="status" data-status="doing">Curso</button>
        <button class="${subject.status === "done" ? "active" : ""}" data-action="status" data-status="done">Feita</button>
        <button data-action="edit" title="Editar"><i data-lucide="pencil"></i></button>
      </div>
    </article>
  `;
}

function renderSchedule() {
  const byId = subjectMap();
  const doingIds = state.subjects.filter((subject) => subject.status === "doing" && !isOptativeSlot(subject)).map((subject) => subject.id);
  doingIds.forEach((id) => {
    if (!state.schedule.some((item) => item.subjectId === id)) state.schedule.push(sch(id));
  });
  state.schedule = state.schedule.filter((item) => byId.has(item.subjectId) && !isOptativeSlot(item.subjectId));
  els.scheduleCount.textContent = state.schedule.length;
  els.scheduleGrid.innerHTML = state.schedule
    .map((item) => {
      const subject = byId.get(item.subjectId);
      return `
        <article class="schedule-card" data-subject-id="${escapeAttribute(item.subjectId)}">
          <strong>${escapeAttribute(subject.name)}</strong>
          <span>${escapeAttribute(subject.code)} · ${state.settings.semesterLabel}</span>
          <div class="schedule-fields">
            <label>Dia(s)<input data-field="days" value="${escapeAttribute(item.days || "")}" placeholder="Ex.: seg/qua" /></label>
            <label>Horário<input data-field="time" value="${escapeAttribute(item.time || "")}" placeholder="Ex.: 13:00-14:40" /></label>
            <label>Sala<input data-field="room" value="${escapeAttribute(item.room || "")}" placeholder="Ex.: C23" /></label>
            <label>Obs.<input data-field="note" value="${escapeAttribute(item.note || "")}" /></label>
          </div>
        </article>
      `;
    })
    .join("");
  renderNextPlanner();
}

function nextSemesterCandidates() {
  const nextPeriod = Number(state.settings.currentPeriod) + 1;
  return state.subjects
    .filter((subject) => !subject.selectableOptative && !subject.id.startsWith("optativa"))
    .filter((subject) => subject.status === "pending")
    .filter((subject) => prereqsDone(subject) && isOfferedInPeriod(subject, nextPeriod))
    .sort((a, b) => {
      const lateA = a.idealPeriod < nextPeriod ? -1 : 0;
      const lateB = b.idealPeriod < nextPeriod ? -1 : 0;
      return lateA - lateB || a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name);
    });
}

function renderNextPlanner() {
  const planned = state.subjects
    .filter((subject) => subject.status === "planned" && !isOptativeSlot(subject))
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name));
  const candidates = nextSemesterCandidates();
  els.nextPlanCount.textContent = planned.length;
  els.nextPlanList.innerHTML = planned.length
    ? planned.map((subject) => plannerItem(subject, "remove-plan")).join("")
    : `<div class="empty">Nenhuma matéria planejada ainda.</div>`;
  els.nextCandidateList.innerHTML = candidates.length
    ? candidates.slice(0, 14).map((subject) => plannerItem(subject, "add-plan")).join("")
    : `<div class="empty">Nenhuma matéria liberada para o próximo período com as regras atuais.</div>`;
}

function plannerItem(subject, action) {
  const buttonText = action === "add-plan" ? "Planejar" : "Remover";
  const buttonClass = action === "add-plan" ? "secondary-button" : "ghost-danger";
  return `
    <article class="planner-item" data-subject-id="${escapeAttribute(subject.id)}">
      <div>
        <strong>${escapeAttribute(subject.name)}</strong>
        <span>${escapeAttribute(subject.code)} · ${subject.credits} cr · ideal ${subject.idealPeriod}º</span>
      </div>
      <button class="${buttonClass}" type="button" data-planner-action="${action}">${buttonText}</button>
    </article>
  `;
}

function termSubjects() {
  const ids = new Set([
    ...state.schedule.filter((item) => !isOptativeSlot(item.subjectId)).map((item) => item.subjectId),
    ...state.subjects.filter((subject) => subject.status === "doing" && !isOptativeSlot(subject)).map((subject) => subject.id),
  ]);
  return [...ids].map((id) => subjectMap().get(id)).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name));
}

function reportFor(subjectId) {
  if (!state.termReport[subjectId]) state.termReport[subjectId] = { ap1: "", ap2: "", pf: "", baseAbsences: 0, withdrawn: false, withdrawalReason: "" };
  state.termReport[subjectId] = { withdrawn: false, withdrawalReason: "", ...state.termReport[subjectId] };
  return state.termReport[subjectId];
}

function loggedAbsences(subjectId) {
  return state.absenceLog
    .filter((entry) => entry.subjectId === subjectId)
    .reduce((sum, entry) => sum + Number(entry.classes || 0), 0);
}

function totalAbsences(subjectId) {
  return Number(reportFor(subjectId).baseAbsences || 0) + loggedAbsences(subjectId);
}

function currentAverage(report) {
  const grades = [report.ap1, report.ap2]
    .filter((value) => value !== "" && value !== null && value !== undefined)
    .map((value) => parseDecimal(value))
    .filter((value) => Number.isFinite(value));
  if (!grades.length) return null;
  return grades.reduce((sum, value) => sum + value, 0) / grades.length;
}

function reportGrades(report) {
  const ap1 = reportNumber(report, "ap1");
  const ap2 = reportNumber(report, "ap2");
  const pf = reportNumber(report, "pf");
  return { ap1, ap2, pf };
}

function directAverage(report) {
  const { ap1, ap2 } = reportGrades(report);
  if (ap1 === null || ap2 === null) return currentAverage(report);
  return (ap1 + ap2) / 2;
}

function finalAverage(report) {
  const { ap1, ap2, pf } = reportGrades(report);
  const direct = directAverage(report);
  if (direct === null) return null;
  if (direct >= 8) return direct;
  if (ap1 === null || ap2 === null || pf === null) return direct;
  return (ap1 + ap2 + pf) / 3;
}

function neededFinalExamGrade(report) {
  const { ap1, ap2 } = reportGrades(report);
  if (ap1 === null || ap2 === null) return null;
  const direct = (ap1 + ap2) / 2;
  if (direct >= 8) return 0;
  return Math.max(0, 18 - ap1 - ap2);
}

function isFinalExamUnlocked(report) {
  const { ap1, ap2 } = reportGrades(report);
  return ap1 !== null && ap2 !== null && (ap1 + ap2) / 2 < 8;
}

function frequency(subject, absences) {
  const workload = Math.max(1, Number(subject.credits) * 15);
  return Math.max(0, 100 - (absences / workload) * 100);
}

function reportSituation(subject, report, absences) {
  if (report.withdrawn) return "Em repouso";
  const freq = frequency(subject, absences);
  if (freq < 75) return "Reprovado por falta";
  const { ap1, ap2, pf } = reportGrades(report);
  const direct = directAverage(report);
  if (direct === null || ap1 === null || ap2 === null) return subject.status === "doing" ? "Matriculado" : statusFor(subject).label;
  if (direct >= 8) return "Aprovado direto";
  const needed = neededFinalExamGrade(report);
  if (pf === null) return needed > 10 ? "PF insuficiente" : `Precisa PF ${needed.toFixed(1)}`;
  return finalAverage(report) >= 6 ? "Aprovado com PF" : "Reprovado por nota";
}

function isReportApproved(subject) {
  const report = reportFor(subject.id);
  if (report.withdrawn) return false;
  if (frequency(subject, totalAbsences(subject.id)) < 75) return false;
  const { ap1, ap2, pf } = reportGrades(report);
  if (ap1 === null || ap2 === null) return false;
  if ((ap1 + ap2) / 2 >= 8) return true;
  if (pf === null) return false;
  return (ap1 + ap2 + pf) / 3 >= 6;
}

function renderReport() {
  const subjects = termSubjects();
  subjects.forEach((subject) => reportFor(subject.id));
  els.absenceSubject.innerHTML = subjects.map((subject) => `<option value="${escapeAttribute(subject.id)}">${escapeAttribute(subject.name)}</option>`).join("");

  const rows = subjects.map((subject) => {
    const report = reportFor(subject.id);
    const absences = totalAbsences(subject.id);
    const freq = frequency(subject, absences);
    const avg = report.withdrawn ? null : finalAverage(report);
    return { subject, report, absences, freq, avg, situation: reportSituation(subject, report, absences) };
  });

  const activeRows = rows.filter((row) => !row.report.withdrawn);
  const graded = activeRows.filter((row) => row.avg !== null);
  const termAvg = graded.length ? graded.reduce((sum, row) => sum + row.avg, 0) / graded.length : null;
  const totalAbs = activeRows.reduce((sum, row) => sum + row.absences, 0);
  const lowest = activeRows.length ? Math.min(...activeRows.map((row) => row.freq)) : null;
  els.termAverage.textContent = termAvg === null ? "-" : termAvg.toFixed(2);
  els.termAbsences.textContent = totalAbs;
  els.lowestFrequency.textContent = lowest === null ? "-" : `${lowest.toFixed(1)}%`;
  els.absenceCount.textContent = totalAbs;

  els.reportTableBody.innerHTML = rows
    .map(({ subject, report, absences, freq, avg, situation }) => {
      const isWithdrawn = Boolean(report.withdrawn);
      const pfUnlocked = !isWithdrawn && isFinalExamUnlocked(report);
      const disabled = isWithdrawn ? "disabled" : "";
      return `
        <tr data-report-subject="${escapeAttribute(subject.id)}" class="${isWithdrawn ? "report-row-resting" : ""}">
          <td>${escapeAttribute(subject.code)}</td>
          <td>
            <strong>${escapeAttribute(subject.name)}</strong>
            ${isWithdrawn ? `<span class="resting-note">Em repouso por desistência${report.withdrawalReason ? `: ${escapeAttribute(report.withdrawalReason)}` : ""}</span>` : ""}
            <div class="report-rest-controls">
              <label class="resting-toggle">
                <input data-report-withdrawn type="checkbox" ${isWithdrawn ? "checked" : ""} />
                <span>Desisti</span>
              </label>
              <input class="withdrawal-reason-input" data-report-withdrawal-reason type="text" value="${escapeAttribute(report.withdrawalReason)}" placeholder="Motivo breve" ${isWithdrawn ? "" : "disabled"} />
            </div>
          </td>
          <td><input data-report-field="ap1" type="text" inputmode="decimal" value="${report.ap1 ?? ""}" placeholder="0-10" ${disabled} /></td>
          <td><input data-report-field="ap2" type="text" inputmode="decimal" value="${report.ap2 ?? ""}" placeholder="0-10" ${disabled} /></td>
          <td><input data-report-field="pf" type="text" inputmode="decimal" value="${pfUnlocked ? report.pf ?? "" : ""}" placeholder="${pfUnlocked ? "0-10" : "bloqueada"}" ${pfUnlocked ? "" : "disabled"} /></td>
          <td><input data-report-field="baseAbsences" type="text" inputmode="numeric" value="${report.baseAbsences ?? 0}" ${disabled} /></td>
          <td>${isWithdrawn ? "-" : `${freq.toFixed(1)}%`}</td>
          <td>${situation}</td>
          <td>
            <button class="icon-button danger report-remove-button" type="button" data-remove-report-subject="${escapeAttribute(subject.id)}" title="Remover do boletim">
              <i data-lucide="x"></i>
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  els.absenceLogCount.textContent = state.absenceLog.length;
  els.absenceLog.innerHTML = state.absenceLog.length
    ? state.absenceLog
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((entry) => {
          const subject = subjectMap().get(entry.subjectId);
          return `
            <article class="absence-item" data-absence-id="${escapeAttribute(entry.id)}">
              <div>
                <strong>${escapeAttribute(subject?.name || "Disciplina removida")}</strong>
                <span>${new Date(`${entry.date}T00:00:00`).toLocaleDateString("pt-BR")} · ${entry.classes} aula(s)</span>
                ${entry.note ? `<span>${escapeAttribute(entry.note)}</span>` : ""}
              </div>
              <button class="icon-button danger" type="button" data-remove-absence="${escapeAttribute(entry.id)}" title="Remover falta">
                <i data-lucide="trash-2"></i>
              </button>
            </article>
          `;
        })
        .join("")
    : `<div class="empty">Nenhuma falta registrada por data.</div>`;
}

function renderGrades() {
  const cr = coefficient();
  els.gradesCoef.textContent = cr.value === null ? "-" : cr.value.toFixed(3);
  els.gradedCount.textContent = cr.count;
  els.gradedCredits.textContent = cr.credits;
  els.gradeRowsCount.textContent = state.subjects.length;
  els.gradesTableBody.innerHTML = state.subjects
    .slice()
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name))
    .map((subject) => {
      const status = statusFor(subject);
      return `
        <tr data-subject-id="${escapeAttribute(subject.id)}">
          <td><strong>${escapeAttribute(subject.name)}</strong><br><span class="subject-code">${escapeAttribute(subject.code)}</span></td>
          <td><span class="status-pill status-${status.key}">${status.label}</span></td>
          <td>${subject.credits}</td>
          <td><input class="grade-input" type="text" inputmode="decimal" value="${escapeAttribute(subject.grade ?? "")}" placeholder="0-10" /></td>
        </tr>
      `;
    })
    .join("");
}

function updateSetting(event) {
  const { id, value } = event.target;
  state.settings[id] = id === "startDate" ? value : Number(value);
  persist();
  render();
}

function setSubjectStatus(id, status) {
  const subject = state.subjects.find((item) => item.id === id);
  subject.status = status;
  subject.completedPeriod = status === "done" ? Number(state.settings.currentPeriod) : null;
  persist();
  render();
}

function removeFromCurrentReport(subjectId) {
  const subject = state.subjects.find((item) => item.id === subjectId);
  if (!subject) return;
  const confirmed = confirm(`Remover ${subject.name} do boletim deste semestre?\n\nAs notas e faltas registradas para ela neste boletim serão apagadas. A disciplina continua na grade do curso.`);
  if (!confirmed) return;

  state.schedule = state.schedule.filter((item) => item.subjectId !== subjectId);
  state.absenceLog = state.absenceLog.filter((entry) => entry.subjectId !== subjectId);
  delete state.termReport[subjectId];

  const slotId = Object.entries(state.optativeChoices).find(([, chosenId]) => chosenId === subjectId)?.[0];
  if (slotId) {
    syncOptativeChoice(slotId, { status: "pending", completedPeriod: null });
  }

  if (subject.status === "doing") {
    subject.status = "pending";
    subject.completedPeriod = null;
  }

  persist();
  render();
}

function openSubjectDialog(subject = null) {
  fillPrereqOptions(subject?.id);
  els.dialogTitle.textContent = subject ? "Editar matéria" : "Nova matéria";
  els.subjectId.value = subject?.id || "";
  els.subjectName.value = subject?.name || "";
  els.subjectCode.value = subject?.code || "";
  els.subjectPeriod.value = subject?.idealPeriod || Number(state.settings.currentPeriod);
  els.subjectCredits.value = subject?.credits || 4;
  els.subjectStatus.value = subject?.status || "pending";
  [...els.subjectPrereqs.options].forEach((option) => {
    option.selected = subject?.prereqs.includes(option.value) || false;
  });
  els.deleteSubjectBtn.hidden = !subject;
  els.dialog.showModal();
  if (window.lucide) window.lucide.createIcons();
}

function fillPrereqOptions(excludeId = null) {
  els.subjectPrereqs.innerHTML = state.subjects
    .filter((subject) => subject.id !== excludeId)
    .sort((a, b) => a.idealPeriod - b.idealPeriod || a.name.localeCompare(b.name))
    .map((subject) => `<option value="${subject.id}">${subject.code} - ${subject.name}</option>`)
    .join("");
}

function saveSubject(event) {
  event.preventDefault();
  const id = els.subjectId.value || crypto.randomUUID();
  const existing = state.subjects.find((subject) => subject.id === id);
  const status = els.subjectStatus.value;
  const next = {
    id,
    name: els.subjectName.value.trim(),
    code: els.subjectCode.value.trim(),
    idealPeriod: Number(els.subjectPeriod.value),
    credits: Number(els.subjectCredits.value),
    prereqs: [...els.subjectPrereqs.selectedOptions].map((option) => option.value),
    status,
    completedPeriod: status === "done" ? existing?.completedPeriod || Number(state.settings.currentPeriod) : null,
    grade: existing?.grade ?? null,
  };

  if (existing) Object.assign(existing, next);
  else state.subjects.push(next);

  if (status === "doing") {
    if (!state.schedule.some((item) => item.subjectId === id)) state.schedule.push(sch(id));
    reportFor(id);
  } else {
    state.schedule = state.schedule.filter((item) => item.subjectId !== id);
    if (status !== "done") delete state.termReport[id];
  }

  persist();
  els.dialog.close();
  render();
}

function deleteSubject() {
  const id = els.subjectId.value;
  state.subjects = state.subjects
    .filter((subject) => subject.id !== id)
    .map((subject) => ({ ...subject, prereqs: subject.prereqs.filter((prereq) => prereq !== id) }));
  state.schedule = state.schedule.filter((item) => item.subjectId !== id);
  persist();
  els.dialog.close();
  render();
}

function setMainTab(tab) {
  document.querySelectorAll(".app-view").forEach((view) => {
    view.classList.toggle("active", view.dataset.view === tab);
  });
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tab);
  });
}

function openNextPlanning() {
  setMainTab("schedule");
  requestAnimationFrame(() => document.querySelector(".planner-panel")?.scrollIntoView({ block: "start", behavior: "smooth" }));
}

function finalizeCurrentTerm() {
  const doing = state.subjects.filter((subject) => subject.status === "doing" && !isOptativeSlot(subject));
  if (!doing.length) {
    alert("Não há matérias marcadas como em curso neste semestre.");
    return;
  }
  const label = state.settings.semesterLabel;
  const confirmed = confirm(`Finalizar ${label}?\n\nMatérias com média final 6,0 ou maior entram como concluídas. As demais voltam para pendente. Matérias planejadas passam a ser o novo semestre em curso.`);
  if (!confirmed) return;

  doing.forEach((subject) => {
    const report = reportFor(subject.id);
    const avg = finalAverage(report);
    if (report.withdrawn) {
      subject.status = "pending";
      subject.completedPeriod = null;
    } else if (isReportApproved(subject)) {
      subject.status = "done";
      subject.completedPeriod = Number(state.settings.currentPeriod);
      subject.grade = avg === null ? null : Number(avg.toFixed(2));
    } else {
      subject.status = "pending";
      subject.completedPeriod = null;
    }
  });

  state.subjects
    .filter((subject) => subject.status === "planned" && !isOptativeSlot(subject))
    .forEach((subject) => {
      subject.status = "doing";
      subject.completedPeriod = null;
      if (!state.schedule.some((item) => item.subjectId === subject.id)) state.schedule.push(sch(subject.id, "", "", "", `Planejada para ${nextSemesterLabel(label)}`));
    });

  syncOptativeSlotsFromChoices();

  state.schedule = state.schedule.filter((item) => !isOptativeSlot(item.subjectId) && state.subjects.find((subject) => subject.id === item.subjectId)?.status === "doing");
  state.termReport = {};
  state.absenceLog = [];
  state.settings.currentPeriod = Number(state.settings.currentPeriod) + 1;
  state.settings.semesterLabel = nextSemesterLabel(label);
  persist();
  render();
  setMainTab("dashboard");
}

function selectFlowSubject(subjectId) {
  flowSelectedId = subjectId;
  renderFlowchart(getFlowSubjects());
  requestAnimationFrame(() => {
    const node = els.flowchartGrid.querySelector(`[data-flow-id="${subjectId}"]`);
    node?.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "app-medicao-engenharia-naval.json";
  link.click();
  URL.revokeObjectURL(url);
}

function validateImport(data) {
  if (!data || typeof data !== "object" || !data.settings || !Array.isArray(data.subjects) || data.subjects.length > 1000) throw new Error("Formato inválido");
  const ids = new Set();
  for (const subject of data.subjects) {
    if (!subject || typeof subject.id !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(subject.id) || ids.has(subject.id) || typeof subject.name !== "string" || subject.name.length > 300 || typeof subject.code !== "string" || !Number.isFinite(subject.credits) || subject.credits < 1 || subject.credits > 100 || !Number.isInteger(subject.idealPeriod) || subject.idealPeriod < 1 || subject.idealPeriod > 30 || !["pending","planned","doing","done"].includes(subject.status) || !Array.isArray(subject.prereqs)) throw new Error("Disciplina inválida");
    ids.add(subject.id);
  }
  for (const subject of data.subjects) if (subject.prereqs.some(id => !ids.has(id) || id === subject.id)) throw new Error("Pré-requisito inválido");
  const visiting = new Set(), visited = new Set(), byId = new Map(data.subjects.map(s=>[s.id,s]));
  function visit(id) { if (visiting.has(id)) throw new Error("Ciclo de pré-requisitos"); if (visited.has(id)) return; visiting.add(id); byId.get(id).prereqs.forEach(visit); visiting.delete(id); visited.add(id); }
  data.subjects.forEach(s=>visit(s.id));
  if (data.tasks !== undefined && (!Array.isArray(data.tasks) || data.tasks.length > 10000 || data.tasks.some(t=>!t || typeof t.id !== "string" || typeof t.title !== "string" || t.title.length > 500 || (t.due && !/^\d{4}-\d{2}-\d{2}$/.test(t.due))))) throw new Error("Entregas inválidas");
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      validateImport(parsed);
      state = parsed;
      migrateState();
      render();
    } catch {
      alert("Não foi possível importar este arquivo JSON.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function resetData() {
  if (!confirm("Restaurar a base e apagar os dados salvos neste navegador?")) return;
  state = structuredClone(defaultState);
  migrateState({ save: false });
  persist();
  render();
}

[els.startDate, els.currentPeriod, els.capacity, els.requiredCredits, els.monthsPerPeriod].forEach((input) => {
  input.addEventListener("change", updateSetting);
});
els.searchInput.addEventListener("input", renderSubjects);
els.statusFilter.addEventListener("change", renderSubjects);
els.flowSearchInput.addEventListener("input", () => renderFlowchart(getFlowSubjects()));
els.flowStatusFilter.addEventListener("change", () => renderFlowchart(getFlowSubjects()));
els.addSubjectBtn.addEventListener("click", () => openSubjectDialog());
els.form.addEventListener("submit", saveSubject);
els.closeDialogBtn.addEventListener("click", () => els.dialog.close());
els.deleteSubjectBtn.addEventListener("click", deleteSubject);
els.exportBtn.addEventListener("click", exportData);
els.importInput.addEventListener("change", importData);
els.resetBtn.addEventListener("click", resetData);
els.planNextBtn.addEventListener("click", openNextPlanning);
els.finishTermBtn.addEventListener("click", finalizeCurrentTerm);
els.syncBtn.addEventListener("click", () => {
  const config = loadSyncConfig();
  els.supabaseUrl.value = config.url || "";
  els.supabaseAnonKey.value = config.anonKey || "";
  els.syncDialog.showModal();
  setupSyncClient();
  if (window.lucide) window.lucide.createIcons();
});
els.closeSyncBtn.addEventListener("click", () => els.syncDialog.close());
els.saveSyncConfigBtn.addEventListener("click", saveSyncConfig);
els.signUpBtn.addEventListener("click", signUp);
els.signInBtn.addEventListener("click", signIn);
els.signOutBtn.addEventListener("click", signOut);
els.syncNowBtn.addEventListener("click", syncNow);

document.querySelectorAll(".nav-button").forEach((button) => {
  button.addEventListener("click", () => setMainTab(button.dataset.tab));
});

els.subjectGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const card = event.target.closest(".subject-card");
  const subject = state.subjects.find((item) => item.id === card.dataset.id);
  if (button.dataset.action === "status") setSubjectStatus(subject.id, button.dataset.status);
  if (button.dataset.action === "edit") openSubjectDialog(subject);
});

els.scheduleGrid.addEventListener("input", (event) => {
  const input = event.target.closest("input[data-field]");
  if (!input) return;
  const card = event.target.closest("[data-subject-id]");
  const item = state.schedule.find((entry) => entry.subjectId === card.dataset.subjectId);
  item[input.dataset.field] = input.value;
  persist();
});

els.reportTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-report-subject]");
  if (!button) return;
  removeFromCurrentReport(button.dataset.removeReportSubject);
});

els.reportTableBody.addEventListener("input", (event) => {
  const reasonInput = event.target.closest("[data-report-withdrawal-reason]");
  if (reasonInput) {
    const row = event.target.closest("[data-report-subject]");
    const report = reportFor(row.dataset.reportSubject);
    report.withdrawalReason = reasonInput.value;
    const note = row.querySelector(".resting-note");
    if (note) {
      note.textContent = `Em repouso por desistência${report.withdrawalReason ? `: ${report.withdrawalReason}` : ""}`;
    }
    persist();
    return;
  }

  const input = event.target.closest("[data-report-field]");
  if (!input) return;
  const row = event.target.closest("[data-report-subject]");
  const report = reportFor(row.dataset.reportSubject);
  const field = input.dataset.reportField;
  report[field] = input.value;
  persist();
});

els.reportTableBody.addEventListener("change", (event) => {
  const withdrawnToggle = event.target.closest("[data-report-withdrawn]");
  if (withdrawnToggle) {
    const row = event.target.closest("[data-report-subject]");
    const report = reportFor(row.dataset.reportSubject);
    report.withdrawn = withdrawnToggle.checked;
    if (report.withdrawn) {
      report.pf = "";
    }
    persist();
    renderReport();
    return;
  }

  const reasonInput = event.target.closest("[data-report-withdrawal-reason]");
  if (reasonInput) {
    const row = event.target.closest("[data-report-subject]");
    const report = reportFor(row.dataset.reportSubject);
    report.withdrawalReason = reasonInput.value.trim();
    persist();
    renderReport();
    return;
  }

  const input = event.target.closest("[data-report-field]");
  if (!input) return;
  const row = event.target.closest("[data-report-subject]");
  const report = reportFor(row.dataset.reportSubject);
  const field = input.dataset.reportField;
  const parsed = field === "baseAbsences" ? parseWhole(input.value) : parseDecimal(input.value);
  report[field] = parsed === null ? "" : parsed;
  if (field !== "pf" && !isFinalExamUnlocked(report)) {
    report.pf = "";
  }
  persist();
  renderReport();
});

els.absenceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.absenceLog.push({
    id: crypto.randomUUID(),
    date: els.absenceDate.value,
    subjectId: els.absenceSubject.value,
    classes: Number(els.absenceClasses.value),
    note: els.absenceNote.value.trim(),
  });
  els.absenceNote.value = "";
  persist();
  renderReport();
  if (window.lucide) window.lucide.createIcons();
});

els.absenceLog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-absence]");
  if (!button) return;
  state.absenceLog = state.absenceLog.filter((entry) => entry.id !== button.dataset.removeAbsence);
  persist();
  renderReport();
  if (window.lucide) window.lucide.createIcons();
});

els.optativeSlots.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-optative-slot]");
  if (select) {
    const slotId = select.dataset.optativeSlot;
    state.optativeChoices[slotId] = select.value;
    const slotSubject = state.subjects.find((subject) => subject.id === slotId);
    const chosen = state.subjects.find((subject) => subject.id === select.value);
    if (slotSubject) {
      slotSubject.status = chosen?.status || slotSubject.status || "pending";
      slotSubject.grade = chosen?.grade ?? slotSubject.grade ?? null;
      slotSubject.completedPeriod = chosen?.completedPeriod ?? slotSubject.completedPeriod ?? null;
    }
    if (chosen && slotSubject) {
      chosen.status = slotSubject.status;
      chosen.grade = slotSubject.grade;
      chosen.completedPeriod = slotSubject.completedPeriod;
    }
    persist();
    render();
  }
});

els.optativeSlots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-optative-status]");
  if (!button) return;
  const card = event.target.closest("[data-optative-card]");
  const status = button.dataset.optativeStatus;
  syncOptativeChoice(card.dataset.optativeCard, {
    status,
    completedPeriod: status === "done" ? Number(state.settings.currentPeriod) : null,
  });
  persist();
  render();
});

els.optativeSlots.addEventListener("input", (event) => {
  const input = event.target.closest("[data-optative-grade]");
  if (!input) return;
  syncOptativeChoice(input.dataset.optativeGrade, { grade: input.value });
  persist();
});

els.optativeSlots.addEventListener("change", (event) => {
  const input = event.target.closest("[data-optative-grade]");
  if (!input) return;
  const parsed = parseDecimal(input.value);
  syncOptativeChoice(input.dataset.optativeGrade, { grade: parsed === "" ? null : parsed });
  persist();
  renderGrades();
  const cr = coefficient();
  els.courseCoef.textContent = cr.value === null ? "-" : cr.value.toFixed(3);
});

[els.nextPlanList, els.nextCandidateList].forEach((container) => {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("[data-planner-action]");
    if (!button) return;
    const card = event.target.closest("[data-subject-id]");
    const subject = state.subjects.find((item) => item.id === card.dataset.subjectId);
    if (!subject) return;
    subject.status = button.dataset.plannerAction === "add-plan" ? "planned" : "pending";
    subject.completedPeriod = null;
    persist();
    render();
  });
});

els.flowchartGrid.addEventListener("click", (event) => {
  const node = event.target.closest("[data-flow-id]");
  if (!node) return;
  selectFlowSubject(node.dataset.flowId);
});

els.flowDetails.addEventListener("click", (event) => {
  const button = event.target.closest("[data-flow-jump]");
  if (!button) return;
  selectFlowSubject(button.dataset.flowJump);
});

els.gradesTableBody.addEventListener("input", (event) => {
  const input = event.target.closest(".grade-input");
  if (!input) return;
  const row = event.target.closest("[data-subject-id]");
  const subject = state.subjects.find((item) => item.id === row.dataset.subjectId);
  subject.grade = input.value;
  persist();
});

els.gradesTableBody.addEventListener("change", (event) => {
  const input = event.target.closest(".grade-input");
  if (!input) return;
  const row = event.target.closest("[data-subject-id]");
  const subject = state.subjects.find((item) => item.id === row.dataset.subjectId);
  const parsed = parseDecimal(input.value);
  subject.grade = parsed === "" ? null : parsed;
  input.value = subject.grade ?? "";
  persist();
  const cr = coefficient();
  els.courseCoef.textContent = cr.value === null ? "-" : cr.value.toFixed(3);
  els.gradesCoef.textContent = cr.value === null ? "-" : cr.value.toFixed(3);
  els.gradedCount.textContent = cr.count;
  els.gradedCredits.textContent = cr.credits;
});

registerPwa();
setupSyncClient();
render();
