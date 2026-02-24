import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Modal } from '../Modal';

describe('Modal', () => {
    const originalBodyOverflow = document.body.style.overflow;

    beforeEach(() => {
        document.body.style.overflow = originalBodyOverflow;
    });

    afterEach(() => {
        document.body.style.overflow = originalBodyOverflow;
    });

    it('should not render when isOpen is false', () => {
        render(
            <Modal isOpen={false} title="Título" onClose={() => {}}>
                Conteúdo
            </Modal>
        );
        expect(screen.queryByText('Título')).not.toBeInTheDocument();
        expect(screen.queryByText('Conteúdo')).not.toBeInTheDocument();
    });

    it('should render title and children when isOpen is true', () => {
        render(
            <Modal isOpen={true} title="Título do Modal" onClose={() => {}}>
                <p>Conteúdo do modal</p>
            </Modal>
        );
        expect(screen.getByText('Título do Modal')).toBeInTheDocument();
        expect(screen.getByText('Conteúdo do modal')).toBeInTheDocument();
    });

    it('should call onClose when close button is clicked', async () => {
        const onClose = vi.fn();
        render(
            <Modal isOpen={true} title="Modal" onClose={onClose}>
                Content
            </Modal>
        );
        const closeButton = screen.getByRole('button', { name: '' });
        await userEvent.click(closeButton);
        expect(onClose).toHaveBeenCalled();
    });

    it('should set body overflow hidden when open', () => {
        render(
            <Modal isOpen={true} title="Modal" onClose={() => {}}>
                Content
            </Modal>
        );
        expect(document.body.style.overflow).toBe('hidden');
    });

    it('should apply size class for lg', () => {
        render(
            <Modal isOpen={true} title="Modal" onClose={() => {}} size="lg">
                Content
            </Modal>
        );
        const content = document.querySelector('.max-w-2xl');
        expect(content).toBeInTheDocument();
    });
});
