interface MobileSidebarOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export const MobileSidebarOverlay = ({ isOpen, onClose }: MobileSidebarOverlayProps) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
        />
    );
};
