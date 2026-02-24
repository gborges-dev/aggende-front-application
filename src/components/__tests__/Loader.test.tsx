import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Loader } from '../Loader';

describe('Loader', () => {
    it('should render loader with default size (md)', () => {
        const { container } = render(<Loader />);
        const spinner = container.querySelector('.animate-spin');
        expect(spinner).toBeInTheDocument();
        expect(spinner).toHaveClass('h-8', 'w-8');
    });

    it('should render with size sm', () => {
        const { container } = render(<Loader size="sm" />);
        const spinner = container.querySelector('.animate-spin');
        expect(spinner).toHaveClass('h-4', 'w-4');
    });

    it('should render with size lg', () => {
        const { container } = render(<Loader size="lg" />);
        const spinner = container.querySelector('.animate-spin');
        expect(spinner).toHaveClass('h-12', 'w-12');
    });

    it('should render with size xl', () => {
        const { container } = render(<Loader size="xl" />);
        const spinner = container.querySelector('.animate-spin');
        expect(spinner).toHaveClass('h-16', 'w-16');
    });

    it('should merge custom className', () => {
        const { container } = render(<Loader className="my-loader" />);
        const wrapper = container.firstChild as HTMLElement;
        expect(wrapper).toHaveClass('my-loader');
    });
});
