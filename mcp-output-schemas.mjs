import { z } from 'zod';
export const comparisonOutputs = { assess_ai_app_flow_evidence: z.record(z.string(), z.json()) };
