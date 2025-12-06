
export const TodoStatus = {
    COMPLETED: 'Completed',
    NOT_STARTED: 'Not Started',
    IN_PROGRESS: 'In progress'
} as const;

export type TodoStatusT = typeof TodoStatus[keyof typeof TodoStatus];

export const StatusColorMap: Record<TodoStatusT, string> = {
    [TodoStatus.COMPLETED] : 'green',
    [TodoStatus.IN_PROGRESS]: 'Orange',
    [TodoStatus.NOT_STARTED] : 'gray'
} as const;


export type todoT = {
    id: number,
    text: string,
    status: TodoStatusT,
    createdAt: string
}

export type filterOptionT = {
    displayName: string,
    value: string
}