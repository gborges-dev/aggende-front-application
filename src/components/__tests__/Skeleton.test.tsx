import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Skeleton } from '../Skeleton';

describe('Skeleton', () => {
    it('should render with default variant (rectangle)', () => {
        const { container } = render(<Skeleton />);
        const el = container.firstChild as HTMLElement;
        expect(el).toHaveClass('rounded-md', 'animate-pulse');
    });

    it('should render with circle variant', () => {
        const { container } = render(<Skeleton variant="circle" />);
        const el = container.firstChild as HTMLElement;
        expect(el).toHaveClass('rounded-full');
    });

    it('should merge custom className', () => {
        const { container } = render(<Skeleton className="h-10 w-20" />);
        const el = container.firstChild as HTMLElement;
        expect(el).toHaveClass('h-10', 'w-20');
    });
});
