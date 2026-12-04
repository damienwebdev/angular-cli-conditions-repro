import { VALUE } from 'cond-pkg';

describe('cond-pkg', () => {
  it('resolves the my-condition export', () => {
    expect(VALUE).toBe('RESOLVED_CUSTOM');
  });
});
