export const TodoStatus = {
    'NOT_STARTED': 'Not Started',
    'IN_PROGRESS': 'In Progress',
    'COMPLETED': 'Completed',
} as const;

export type TodoStatusT = typeof TodoStatus[keyof typeof TodoStatus];


export type todoT = {
    id: number,
    createdAt: string,
    text: string,
    status: TodoStatusT
}