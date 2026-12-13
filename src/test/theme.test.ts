import { describe, expect, it } from 'vitest';
import { oppositeTheme, resolveTheme } from '../lib/theme';
describe('portfolio theme', () => {
  it('uses the browser preference by default', () => {
    expect(resolveTheme(null, true)).toBe('dark');
    expect(resolveTheme(null, false)).toBe('light');
  });
  it('respects a visitor override', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
  it('switches between light and dark', () => {
    expect(oppositeTheme('light')).toBe('dark');
    expect(oppositeTheme('dark')).toBe('light');
  });
});
