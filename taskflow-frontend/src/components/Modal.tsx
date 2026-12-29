import type { ReactNode } from "react";

interface ModalProps {
    isOpen: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

function Modal({
    isOpen,
    title,
    onClose,
    children
}: ModalProps) {

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6"
            >

                <div className="flex items-center justify-between mb-6">

                    <h2 className="text-xl font-semibold">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        aria-label="Close dialog"
                        className="text-slate-500 hover:text-black"
                    >
                        ✕
                    </button>

                </div>

                {children}

            </div>

        </div>
    );
}

export default Modal;