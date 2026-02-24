import { describe, it, expect } from 'vitest';
import { cn } from '../cn';

describe('cn (classNames utility)', () => {
    it('should merge single class string', () => {
        expect(cn('foo')).toBe('foo');
    });

    it('should merge multiple class strings', () => {
        expect(cn('foo', 'bar')).toBe('foo bar');
    });

    it('should filter out falsy values', () => {
        expect(cn('foo', false, 'bar', null, undefined, 0, 'baz')).toBe('foo bar baz');
    });

    it('should merge tailwind classes and override conflicts', () => {
        expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
    });

    it('should handle conditional classes', () => {
        const isActive = true;
        expect(cn('base', isActive && 'active')).toBe('base active');
        expect(cn('base', false && 'active')).toBe('base');
    });

    it('should handle array of classes', () => {
        expect(cn(['foo', 'bar'])).toBe('foo bar');
    });

    it('should handle empty input', () => {
        expect(cn()).toBe('');
    });
});
