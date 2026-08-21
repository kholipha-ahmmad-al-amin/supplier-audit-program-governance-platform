import express from 'express';
import { SupplierAuditProgramGovernance } from './domain.mjs';
const app = express(); app.use(express.json()); const platform = new SupplierAuditProgramGovernance();
app.get('/health', (_request, response) => response.status(200).json({ status: 'ok', service: 'supplier-audit-program-governance-platform' }));
app.post('/audits', (request, response) => { try { response.status(201).json(platform.createAudit(request.body)); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/audits/:auditId/schedule', (request, response) => { try { response.status(200).json(platform.scheduleAudit({ auditId: request.params.auditId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/audits/:auditId/execute', (request, response) => { try { response.status(200).json(platform.executeAudit({ auditId: request.params.auditId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/audits/:auditId/close', (request, response) => { try { response.status(200).json(platform.closeAudit({ auditId: request.params.auditId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
const port = Number(process.env.PORT || 32100); app.listen(port, '0.0.0.0', () => console.log(`supplier-audit-program-governance-platform listening on ${port}`));
