import { api } from './api';

class AuthService {
    async register(payload: Record<string, string>) {
        const res = await api.post('/auth/register/', payload);
        const data = await res.json();

        if (!res.ok) {
            // Throw so that the React component catch block picks it up
            throw { response: { data } };
        }

        if (data.access) {
            localStorage.setItem('access_token', data.access);
            localStorage.setItem('refresh_token', data.refresh);
            localStorage.setItem('user_role', data.role);
        }

        return data;
    }

    async login(payload: Record<string, string>) {
        const res = await api.post('/auth/login/', payload);
        const data = await res.json();

        if (!res.ok) {
            throw { response: { data } };
        }

        if (data.access) {
            localStorage.setItem('access_token', data.access);
            localStorage.setItem('refresh_token', data.refresh);
            localStorage.setItem('user_role', data.role);
        }

        return data;
    }
}

export default new AuthService();
