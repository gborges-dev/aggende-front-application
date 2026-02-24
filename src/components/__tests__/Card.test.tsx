import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Card } from '../Card';

describe('Card', () => {
    it('should render children', () => {
        render(<Card>Conteúdo do card</Card>);
        expect(screen.getByText('Conteúdo do card')).toBeInTheDocument();
    });

    it('should have default padding (md)', () => {
        render(<Card data-testid="card">Content</Card>);
        const card = screen.getByTestId('card');
        expect(card).toHaveClass('p-6');
    });

    it('should apply padding none', () => {
        render(<Card padding="none" data-testid="card">Content</Card>);
        expect(screen.getByTestId('card')).toHaveClass('p-0');
    });

    it('should apply padding sm', () => {
        render(<Card padding="sm" data-testid="card">Content</Card>);
        expect(screen.getByTestId('card')).toHaveClass('p-4');
    });

    it('should apply padding lg', () => {
        render(<Card padding="lg" data-testid="card">Content</Card>);
        expect(screen.getByTestId('card')).toHaveClass('p-8');
    });

    it('should merge custom className', () => {
        render(<Card className="custom-card" data-testid="card">Content</Card>);
        expect(screen.getByTestId('card')).toHaveClass('custom-card');
    });

    it('should forward ref', () => {
        const ref = { current: null as HTMLDivElement | null };
        render(<Card ref={ref}>Content</Card>);
        expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
});
