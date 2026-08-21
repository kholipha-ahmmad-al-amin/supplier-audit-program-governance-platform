const allowedScopes = new Set(['full_scope', 'targeted', 'follow_up']);

export class SupplierAuditProgramGovernance {
  constructor() { this.audits = new Map(); this.events = []; }
  createAudit({ auditId, supplierId, scope, createdBy }) {
    if (!auditId || !supplierId || !createdBy) throw new Error('auditId, supplierId, and createdBy are required');
    if (!allowedScopes.has(scope)) throw new Error('unsupported audit scope');
    if (this.audits.has(auditId)) throw new Error('audit already exists');
    const audit = { auditId, supplierId, scope, createdBy, status: 'planned', scheduledBy: null, executedBy: null, closureNote: null };
    this.audits.set(auditId, audit); this.#record('audit.created', auditId, { supplierId, scope, createdBy }); return { ...audit };
  }
  scheduleAudit({ auditId, scheduledBy }) {
    const audit = this.#requireAudit(auditId); if (!scheduledBy) throw new Error('scheduledBy is required'); if (audit.status !== 'planned') throw new Error('only planned audits can be scheduled');
    audit.status = 'scheduled'; audit.scheduledBy = scheduledBy; this.#record('audit.scheduled', auditId, { scheduledBy }); return { ...audit };
  }
  executeAudit({ auditId, executedBy, outcome }) {
    const audit = this.#requireAudit(auditId); if (!executedBy || !outcome) throw new Error('executedBy and outcome are required'); if (audit.status !== 'scheduled') throw new Error('only scheduled audits can be executed');
    audit.status = 'executed'; audit.executedBy = executedBy; audit.outcome = outcome; this.#record('audit.executed', auditId, { executedBy, outcome }); return { ...audit };
  }
  closeAudit({ auditId, closureNote, closedBy }) {
    const audit = this.#requireAudit(auditId); if (!closureNote || !closedBy) throw new Error('closureNote and closedBy are required'); if (audit.status !== 'executed') throw new Error('only executed audits can be closed');
    audit.status = 'closed'; audit.closureNote = closureNote; audit.closedBy = closedBy; this.#record('audit.closed', auditId, { closedBy }); return { ...audit };
  }
  getSupplierAudits(supplierId) { return [...this.audits.values()].filter((item) => item.supplierId === supplierId).map((item) => ({ ...item })); }
  getAuditEvents() { return this.events.map((event) => ({ ...event, details: { ...event.details } })); }
  #requireAudit(auditId) { const audit = this.audits.get(auditId); if (!audit) throw new Error('audit not found'); return audit; }
  #record(type, entityId, details) { this.events.push({ eventId: `evt_${this.events.length + 1}`, type, entityId, details, occurredAt: new Date().toISOString() }); }
}
