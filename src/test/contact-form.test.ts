import { describe, expect, it } from 'vitest';
import { validateMessage } from '@/components/contact-form';

describe('contact message rules', () => {
  it('accepts a complete message', () => {
    expect(validateMessage('Rahim', 'rahim@example.com', 'Hello, I have a project idea.')).toBeNull();
  });
  it('rejects a missing name, a bad email and a too-short message', () => {
    expect(validateMessage(' ', 'rahim@example.com', 'Hello, I have a project idea.')).toMatch(/name/);
    expect(validateMessage('Rahim', 'not-an-email', 'Hello, I have a project idea.')).toMatch(/email/);
    expect(validateMessage('Rahim', 'rahim@example.com', 'Hi')).toMatch(/at least 10/);
  });
  it('rejects a message over 2000 characters', () => {
    expect(validateMessage('Rahim', 'rahim@example.com', 'a'.repeat(2001))).toMatch(/under 2000/);
  });
});
