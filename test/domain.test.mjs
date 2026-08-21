import { describe, expect, it } from 'vitest';
import { SupplierAuditProgramGovernance } from '../domain.mjs';
describe('SupplierAuditProgramGovernance', () => {
  it('runs a supplier audit through execution and closure', () => {
    const platform = new SupplierAuditProgramGovernance();
    platform.createAudit({ auditId: 'audit-01', supplierId: 'supplier-01', scope: 'targeted', createdBy: 'Audit Lead' });
    platform.scheduleAudit({ auditId: 'audit-01', scheduledBy: 'Audit Coordinator' });
    platform.executeAudit({ auditId: 'audit-01', executedBy: 'Lead Auditor', outcome: 'Two findings recorded' });
    const closed = platform.closeAudit({ auditId: 'audit-01', closureNote: 'Corrective action owners assigned', closedBy: 'Audit Lead' });
    expect(closed).toMatchObject({ status: 'closed', scope: 'targeted' }); expect(platform.getSupplierAudits('supplier-01')).toHaveLength(1); expect(platform.getAuditEvents()).toHaveLength(4);
  });
});
