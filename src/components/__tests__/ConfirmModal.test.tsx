import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ConfirmModal } from '../ConfirmModal';

// ConfirmModal uses Modal which only renders when opened via ref or when Modal gets isOpen.
// ConfirmModal does not pass isOpen to Modal - it uses internal state via ref.
// So we need to open the modal via ref for the content to be visible.
// Alternatively we could add an isOpen prop to ConfirmModal for testing - but that would change the API.
// Looking at ConfirmModal again: <Modal ref={ref} title={title} onClose={onCancel} size="sm">
// So the Modal is uncontrolled (isOpen undefined), meaning internal state. We have to use ref to open it.
import { useRef } from 'react';

const Wrapper = ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel?: () => void }) => {
    const ref = useRef<any>(null);
    return (
        <>
            <button type="button" onClick={() => ref.current?.open()}>Abrir</button>
            <ConfirmModal
                ref={ref}
                description="Tem certeza que deseja excluir?"
                onConfirm={onConfirm}
                onCancel={onCancel}
            />
        </>
    );
};

describe('ConfirmModal', () => {
    it('should render modal content when opened via ref', async () => {
        const onConfirm = vi.fn();
        render(<Wrapper onConfirm={onConfirm} />);
        expect(screen.queryByText(/tem certeza/i)).not.toBeInTheDocument();

        await userEvent.click(screen.getByRole('button', { name: /abrir/i }));

        expect(screen.getByText(/tem certeza que deseja excluir/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /confirmar/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /cancelar/i })).toBeInTheDocument();
    });

    it('should use default title when not provided', async () => {
        render(<Wrapper onConfirm={vi.fn()} />);
        await userEvent.click(screen.getByRole('button', { name: /abrir/i }));
        expect(screen.getByText('Confirmar ação')).toBeInTheDocument();
    });

    it('should call onConfirm when Confirmar is clicked', async () => {
        const onConfirm = vi.fn();
        render(<Wrapper onConfirm={onConfirm} />);
        await userEvent.click(screen.getByRole('button', { name: /abrir/i }));
        await userEvent.click(screen.getByRole('button', { name: /confirmar/i }));
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('should call onCancel when Cancelar is clicked', async () => {
        const onCancel = vi.fn();
        render(<Wrapper onConfirm={vi.fn()} onCancel={onCancel} />);
        await userEvent.click(screen.getByRole('button', { name: /abrir/i }));
        await userEvent.click(screen.getByRole('button', { name: /cancelar/i }));
        expect(onCancel).toHaveBeenCalled();
    });
});
