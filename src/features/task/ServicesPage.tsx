import { useEffect, useRef, useState } from 'react';
import {
    Plus,
    Clock,
    Tag,
    Trash2
} from 'lucide-react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Skeleton } from '../../components/Skeleton';
import { Modal, type DialogBaseRef } from '../../components/Modal';
import { ConfirmModal } from '../../components/ConfirmModal';
import { TaskForm } from './TaskForm';
import { useTask } from '../../hooks/useTask';

export const ServicesPage = () => {
    const { tasks, isLoading, error, fetchTasks, deleteTask } = useTask();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTask, setSelectedTask] = useState<typeof tasks[number] | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<typeof tasks[number] | null>(null);
    const modalRef = useRef<DialogBaseRef>(null);
    const confirmModalRef = useRef<DialogBaseRef>(null);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const filteredTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-1">Serviços</h1>
                    <p className="text-secondary-500 dark:text-secondary-400 font-medium">Gerencie o catálogo de serviços do seu estabelecimento.</p>
                </div>

                <Button size="sm" className="gap-2" onClick={() => {
                    setSelectedTask(null);
                    modalRef.current?.open();
                }}>
                    <Plus size={18} />
                    Novo Serviço
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full">
                    <Input
                        placeholder="Buscar por nome ou descrição..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-white dark:bg-secondary-900 shadow-sm"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading && tasks.length === 0 ? (
                    Array(6).fill(0).map((_, i) => (
                        <Card key={i} padding="md" className="border-secondary-200 dark:border-secondary-800">
                            <div className="flex justify-between items-start mb-4">
                                <Skeleton className="w-10 h-10 rounded-xl" />
                                <div className="flex items-center gap-1">
                                    <Skeleton className="w-8 h-8 rounded-full" />
                                    <Skeleton className="w-8 h-8 rounded-full" />
                                </div>
                            </div>
                            <div className="mb-4">
                                <Skeleton className="h-6 w-3/4 mb-2" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6 mt-1" />
                            </div>
                            <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-800 transition-colors">
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-5 w-16" />
                            </div>
                        </Card>
                    ))
                ) : (
                    <>
                        {filteredTasks.length > 0 ? (
                            filteredTasks.map(task => (
                                <Card
                                    key={task.id}
                                    padding="md"
                                    className="group border-secondary-200 dark:border-secondary-800 hover:border-primary-400 dark:hover:border-primary-500 bg-white dark:bg-secondary-900 transition-all cursor-pointer"
                                    onClick={() => {
                                        setSelectedTask(task);
                                        modalRef.current?.open();
                                    }}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="p-2.5 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl transition-colors">
                                            <Tag size={20} />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="p-1.5 h-auto rounded-full text-secondary-400 hover:text-red-500"
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    setTaskToDelete(task);
                                                    confirmModalRef.current?.open();
                                                }}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <h3 className="text-lg font-bold text-secondary-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors uppercase truncate">
                                            {task.name}
                                        </h3>
                                        <p className="text-sm text-secondary-500 dark:text-secondary-400 font-medium line-clamp-2 min-h-[40px] transition-colors">
                                            {task.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-800 transition-colors">
                                        <div className="flex items-center gap-2 text-secondary-600 dark:text-secondary-300 font-bold transition-colors">
                                            <Clock size={16} className="text-secondary-400 dark:text-secondary-500 shrink-0" />
                                            <span className="text-sm">{task.durationMinutes} min</span>
                                        </div>
                                        <div className="text-primary-600 dark:text-primary-400 font-black transition-colors">
                                            R$ {(task.priceCents / 100).toFixed(2)}
                                        </div>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-secondary-500 dark:text-secondary-400 font-medium bg-white dark:bg-secondary-900 rounded-2xl border border-dashed border-secondary-300 dark:border-secondary-800 transition-colors">
                                {error ? `Erro: ${error}` : 'Nenhum serviço encontrado.'}
                            </div>
                        )}
                    </>
                )}
            </div>

            <Modal
                ref={modalRef}
                onClose={() => setSelectedTask(null)}
                title={selectedTask ? 'Editar Serviço' : 'Novo Serviço'}
            >
                <TaskForm
                    task={selectedTask}
                    onSuccess={() => {
                        modalRef.current?.close();
                        setSelectedTask(null);
                        fetchTasks();
                    }}
                />
            </Modal>
            <ConfirmModal
                ref={confirmModalRef}
                title="Excluir serviço"
                description={taskToDelete ? `Tem certeza que deseja excluir "${taskToDelete.name}"? Essa ação não pode ser desfeita.` : 'Tem certeza que deseja excluir este serviço?'}
                confirmLabel="Excluir"
                onCancel={() => {
                    confirmModalRef.current?.close();
                    setTaskToDelete(null);
                }}
                onConfirm={async () => {
                    if (!taskToDelete) return;
                    await deleteTask(taskToDelete.id);
                    confirmModalRef.current?.close();
                    setTaskToDelete(null);
                }}
            />
        </div>
    );
};
