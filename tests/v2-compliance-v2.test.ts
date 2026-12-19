import { describe, it, expect } from 'vitest';
import { runBidCaPrecheckV2 } from '../src/v2-compliance-v2.js';

describe('dsh-bid-ca-precheck v2 compliance', () => {
  it('blocks CA certificate expiring before bid deadline', () => {
    const res = runBidCaPrecheckV2(
      { docId: 'CA-1', text: 'CA key check', fields: { certValidUntil: '2026-06-10', bidDeadline: '2026-06-15' } },
      undefined,
      { asOfDate: '2026-06-01' },
    );
    expect(res.offlineOnlyEnforced).toBe(true);
    expect(res.passedDeterministicGate).toBe(false);
    expect(res.deterministicFindings[0]?.ruleId).toBe('BID-CA-EXPIRY-01');
  });
});
