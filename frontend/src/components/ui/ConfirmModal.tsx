"use client";

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmVariant?: 'primary' | 'danger';
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmModal({
    isOpen,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    confirmVariant = 'primary',
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    if (!isOpen) return null;

    const confirmButtonClass = confirmVariant === 'danger'
        ? 'bg-red-600 hover:bg-red-700 text-white'
        : 'bg-primary hover:bg-primary/90 text-white';

    return (
        <div className="relative z-50" role="dialog" aria-modal="true">
            <div className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onCancel}></div>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto pointer-events-none">
                <div className="flex min-h-full items-center justify-center p-4">
                    <div className="relative transform overflow-hidden rounded-xl bg-white dark:bg-zinc-900 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-zinc-100 dark:border-zinc-800 pointer-events-auto">
                        <div className="p-6">
                            <div className="flex items-start gap-4">
                                <div className={`flex-shrink-0 size-10 rounded-full flex items-center justify-center ${confirmVariant === 'danger'
                                        ? 'bg-red-100 dark:bg-red-900/30'
                                        : 'bg-primary/10'
                                    }`}>
                                    <span className={`material-symbols-outlined ${confirmVariant === 'danger'
                                            ? 'text-red-600 dark:text-red-400'
                                            : 'text-primary'
                                        }`}>
                                        {confirmVariant === 'danger' ? 'warning' : 'help'}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                                        {message}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-zinc-100 dark:border-zinc-800">
                            <button
                                onClick={onConfirm}
                                className={`inline-flex justify-center rounded-lg px-4 py-2 text-sm font-semibold shadow-sm ${confirmButtonClass}`}
                            >
                                {confirmText}
                            </button>
                            <button
                                onClick={onCancel}
                                className="inline-flex justify-center rounded-lg bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                            >
                                {cancelText}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
