export const startofDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return new Date(date);
}

export const endofDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T23:59:59');
    return new Date(date);
}