import type {
  Opportunity,
  EntityProfile,
  Project,
  ProjectStage,
  RiskLevel,
  ChecklistItem,
  ChecklistStatus,
  LogEvent,
} from "@/src/types";

/**
 * Computes match score between an opportunity and entity profile
 * Returns an integer between 0 and 100
 */
export function computeMatchScore(
  opportunity: Opportunity,
  profile: EntityProfile
): number {
  let score = 0;

  // Thematic area match: +40 points
  if (profile.thematicAreas.includes(opportunity.thematicArea)) {
    score += 40;
  }

  // Document coverage: 0-30 points
  const requiredDocs = opportunity.requiredDocuments;
  const availableDocs = profile.readinessDocuments.filter(
    (doc) => doc.status === "ok"
  );

  let matchedDocs = 0;
  requiredDocs.forEach((required) => {
    const normalizedRequired = normalizeString(required);
    const hasMatch = availableDocs.some((available) => {
      const normalizedAvailable = normalizeString(available.name);
      return (
        normalizedAvailable.includes(normalizedRequired) ||
        normalizedRequired.includes(normalizedAvailable)
      );
    });
    if (hasMatch) matchedDocs++;
  });

  const docCoverage = requiredDocs.length > 0 ? matchedDocs / requiredDocs.length : 0;
  score += Math.round(docCoverage * 30);

  // Deadline cushion
  const today = new Date();
  const deadline = new Date(opportunity.deadline);
  const daysUntilDeadline = Math.floor(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilDeadline > 30) {
    score += 15;
  } else if (daysUntilDeadline >= 15) {
    score += 8;
  }

  // Effort level
  switch (opportunity.effortLevel) {
    case "baixo":
      score += 15;
      break;
    case "medio":
      score += 8;
      break;
    case "alto":
      score += 0;
      break;
  }

  return Math.min(100, Math.round(score));
}

/**
 * Computes project risk level based on deadline and pending checklist items
 */
export function computeProjectRisk(
  project: Project,
  checklist: ChecklistItem[]
): RiskLevel {
  const today = new Date();
  const deadline = new Date(project.deadline);
  const daysUntilDeadline = Math.floor(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  const pendingRequired = checklist.filter(
    (item) =>
      item.projectId === project.id &&
      item.category === "elaboracao" &&
      item.required === true &&
      item.status !== "concluido"
  ).length;

  // Alto: <10 days AND >3 pending required, OR deadline passed
  if ((daysUntilDeadline < 10 && pendingRequired > 3) || daysUntilDeadline < 0) {
    return "alto";
  }

  // Médio: <20 days OR >2 pending required
  if (daysUntilDeadline < 20 || pendingRequired > 2) {
    return "medio";
  }

  // Baixo: all other cases
  return "baixo";
}

/**
 * Creates a new project from an opportunity
 */
export function createProjectFromOpportunity(
  opportunity: Opportunity,
  profile: EntityProfile,
  overrides?: Partial<Pick<Project, "title" | "description" | "estimatedValue">>
): Project {
  const now = new Date().toISOString();
  const id = `proj-${Date.now()}`;

  const project: Project = {
    id,
    opportunityId: opportunity.id,
    title: overrides?.title ?? opportunity.title,
    description: overrides?.description ?? opportunity.description,
    estimatedValue: overrides?.estimatedValue ?? opportunity.estimatedValue,
    stage: "identificada",
    thematicArea: opportunity.thematicArea,
    deadline: opportunity.deadline,
    tags: opportunity.tags,
    createdAt: now,
    updatedAt: now,
  };

  // Persist to LocalStorage
  const existingProjects = getProjectsFromStorage();
  const updatedProjects = [...existingProjects, project];
  localStorage.setItem("mm_projects", JSON.stringify(updatedProjects));

  // Create initial log event
  const logEvent: LogEvent = {
    id: `log-${Date.now()}`,
    projectId: project.id,
    timestamp: now,
    actor: "Ana Lúcia",
    action: `Projeto criado a partir da oportunidade '${opportunity.title}'`,
    category: "stage_change",
  };

  const existingLogs = getLogsFromStorage(project.id);
  localStorage.setItem(
    `mm_log_${project.id}`,
    JSON.stringify([...existingLogs, logEvent])
  );

  return project;
}

/**
 * Updates a checklist item status
 */
export function updateChecklistItem(
  projectId: string,
  itemId: string,
  status: ChecklistStatus
): void {
  const items = getChecklistFromStorage(projectId);
  const itemIndex = items.findIndex((item) => item.id === itemId);

  if (itemIndex === -1) return;

  const item = items[itemIndex];
  item.status = status;

  if (status === "concluido") {
    item.completedAt = new Date().toISOString();
  } else {
    item.completedAt = undefined;
  }

  items[itemIndex] = item;
  localStorage.setItem(`mm_checklist_${projectId}`, JSON.stringify(items));

  // Create log event
  const logEvent: LogEvent = {
    id: `log-${Date.now()}`,
    projectId,
    timestamp: new Date().toISOString(),
    actor: "Ana Lúcia",
    action: `Item '${item.label}' marcado como ${status}`,
    category: "checklist",
  };

  const existingLogs = getLogsFromStorage(projectId);
  localStorage.setItem(
    `mm_log_${projectId}`,
    JSON.stringify([...existingLogs, logEvent])
  );
}

/**
 * Advances a project to the next stage
 */
export function advanceProjectStage(
  projectId: string,
  targetStage: ProjectStage
): { success: boolean; error?: string } {
  const projects = getProjectsFromStorage();
  const projectIndex = projects.findIndex((p) => p.id === projectId);

  if (projectIndex === -1) {
    return { success: false, error: "Projeto não encontrado." };
  }

  const project = projects[projectIndex];
  const currentStage = project.stage;

  // Validate stage transition
  const stageOrder: ProjectStage[] = [
    "identificada",
    "qualificada",
    "em_elaboracao",
    "submetida",
    "aprovada",
  ];

  const currentIndex = stageOrder.indexOf(currentStage);
  const targetIndex = stageOrder.indexOf(targetStage);

  // Allow transition to reprovada from submetida or aprovada
  if (targetStage === "reprovada") {
    if (currentStage !== "submetida" && currentStage !== "aprovada") {
      return {
        success: false,
        error: "Só é possível reprovar projetos submetidos ou aprovados.",
      };
    }
  } else {
    // Linear progression only
    if (targetIndex !== currentIndex + 1) {
      return {
        success: false,
        error: "Transição de estágio inválida. Siga a ordem: Identificada → Qualificada → Em Elaboração → Submetida → Aprovada.",
      };
    }
  }

  // Update project
  project.stage = targetStage;
  project.updatedAt = new Date().toISOString();
  projects[projectIndex] = project;

  localStorage.setItem("mm_projects", JSON.stringify(projects));

  // Create log event
  const stageLabels: Record<ProjectStage, string> = {
    identificada: "Identificada",
    qualificada: "Qualificada",
    em_elaboracao: "Em Elaboração",
    submetida: "Submetida",
    aprovada: "Aprovada",
    reprovada: "Reprovada",
  };

  const logEvent: LogEvent = {
    id: `log-${Date.now()}`,
    projectId,
    timestamp: new Date().toISOString(),
    actor: "Ana Lúcia",
    action: `Projeto avançado para estágio '${stageLabels[targetStage]}'`,
    category: "stage_change",
  };

  const existingLogs = getLogsFromStorage(projectId);
  localStorage.setItem(
    `mm_log_${projectId}`,
    JSON.stringify([...existingLogs, logEvent])
  );

  return { success: true };
}

// ─────────────────────────────────────────────
// Helper functions
// ─────────────────────────────────────────────

function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getProjectsFromStorage(): Project[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("mm_projects");
  return stored ? JSON.parse(stored) : [];
}

function getChecklistFromStorage(projectId: string): ChecklistItem[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(`mm_checklist_${projectId}`);
  return stored ? JSON.parse(stored) : [];
}

function getLogsFromStorage(projectId: string): LogEvent[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(`mm_log_${projectId}`);
  return stored ? JSON.parse(stored) : [];
}
