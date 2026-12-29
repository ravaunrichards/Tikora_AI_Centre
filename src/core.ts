export type AutonomyLevel =
  | "manual"
  | "per_action_approval"
  | "sensitive_action_approval"
  | "scoped_autonomy"
  | "scheduled";

export type TaskStatus =
  | "queued"
  | "running"
  | "awaiting_approval"
  | "succeeded"
  | "failed"
  | "cancelled";

export interface CapabilityGrant {
  subjectId: string;
  capability: string;
  resourceScope: string[];
  expiresAt: number;
  revokedAt?: number;
}

export interface AgentTask {
  id: string;
  ownerId: string;
  status: TaskStatus;
  autonomy: AutonomyLevel;
  createdAt: number;
  updatedAt: number;
}

const TERMINAL = new Set<TaskStatus>(["succeeded", "failed", "cancelled"]);
const TRANSITIONS: Record<TaskStatus, ReadonlySet<TaskStatus>> = {
  queued: new Set(["running", "cancelled"]),
  running: new Set(["awaiting_approval", "succeeded", "failed", "cancelled"]),
  awaiting_approval: new Set(["running", "cancelled"]),
  succeeded: new Set(),
  failed: new Set(),
  cancelled: new Set()
};

export function canUseCapability(
  grant: CapabilityGrant,
  subjectId: string,
  capability: string,
  resource: string,
  now = Date.now()
): boolean {
  return grant.subjectId === subjectId
    && grant.capability === capability
    && grant.resourceScope.includes(resource)
    && grant.expiresAt > now
    && (grant.revokedAt === undefined || grant.revokedAt > now);
}

export function transitionTask(
  task: AgentTask,
  next: TaskStatus,
  now = Date.now()
): AgentTask {
  if (TERMINAL.has(task.status) || !TRANSITIONS[task.status].has(next)) {
    throw new Error(`Invalid task transition: ${task.status} -> ${next}`);
  }
  if (now < task.updatedAt) throw new Error("Task timestamps must be monotonic");
  return { ...task, status: next, updatedAt: now };
}

export function requiresApproval(
  autonomy: AutonomyLevel,
  action: "read" | "reversible_write" | "sensitive" | "irreversible"
): boolean {
  if (action === "read") return false;
  if (action === "irreversible" || action === "sensitive") return true;
  return autonomy === "manual" || autonomy === "per_action_approval";
}
