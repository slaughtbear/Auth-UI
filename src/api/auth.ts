const backendUrl = import.meta.env.VITE_BACKEND_URL;
const baseUrl = "api/v1/auth";


export interface RegisterPayload {
    username: string;
    email: string;
    full_name: string;
    password: string;
}


export const registerUser = async (data: RegisterPayload) => {
    try {
        const response = await fetch(`${backendUrl}/${baseUrl}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.detail || 'Error al registrar el usuario');
        }

        return await response.json();
    } catch (error) {
        console.error('Error en la petición registerUser:', error);
        throw error;
    }
};

export interface LoginPayload {
    username: string;
    password: string;
}

export const loginUser = async (data: LoginPayload) => {
    try {
        const formData = new URLSearchParams();
        formData.append('username', data.username);
        formData.append('password', data.password);

        const response = await fetch(`${backendUrl}/api/v1/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.detail || 'Error al iniciar sesión');
        }

        return await response.json();
    } catch (error) {
        console.error('Error en la petición loginUser:', error);
        throw error;
    }
};