export interface ComponentProps {
    [key: string]: any;
}

export interface PageProps {
    title: string;
    content: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
}

export interface ApiResponse<T> {
    data: T;
    error?: string;
}