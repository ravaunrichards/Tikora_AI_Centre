import test from "node:test";
import assert from "node:assert/strict";
import { canUseCapability, transitionTask, requiresApproval } from "../src/core.ts";

test("capability grants are bound to subject, scope, and expiry", () => {
  const grant = { subjectId: "u1", capability: "notes.read", resourceScope: ["n1"], expiresAt: 5000 };
  assert.equal(canUseCapability(grant, "u1", "notes.read", "n1", 1000), true);
  assert.equal(canUseCapability(grant, "u2", "notes.read", "n1", 1000), false);
  assert.equal(canUseCapability(grant, "u1", "notes.read", "n2", 1000), false);
  assert.equal(canUseCapability(grant, "u1", "notes.read", "n1", 5000), false);
  assert.equal(canUseCapability({ ...grant, revokedAt: 9000 }, "u1", "notes.read", "n1", 1000), false);
});

test("task state machine rejects invalid transitions and preserves monotonic time", () => {
  const task = { id: "t1", ownerId: "u1", status: "queued", autonomy: "manual", createdAt: 1, updatedAt: 1 };
  assert.equal(transitionTask(task, "running", 2).status, "running");
  assert.throws(() => transitionTask(task, "succeeded", 2), /Invalid task transition/);
  assert.throws(() => transitionTask(task, "running", 0), /monotonic/);
});

test("sensitive and irreversible actions always require approval", () => {
  assert.equal(requiresApproval("scoped_autonomy", "sensitive"), true);
  assert.equal(requiresApproval("scoped_autonomy", "irreversible"), true);
  assert.equal(requiresApproval("scoped_autonomy", "reversible_write"), false);
  assert.equal(requiresApproval("manual", "reversible_write"), true);
});
