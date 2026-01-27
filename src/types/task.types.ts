export interface Task {
    id: string;
    name: string;
    description: string;
    duration: number; // in minutes
    price: number;
}

export type CreateTaskDTO = Omit<Task, 'id'>;
export type UpdateTaskDTO = Partial<CreateTaskDTO>;
