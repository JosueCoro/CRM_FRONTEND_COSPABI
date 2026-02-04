import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import apiClient from '@/api/apiClient';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ usuario: '', password: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Petición al backend
            const { data } = await apiClient.post('/api/auth/login/admin', {
                usuario: formData.usuario,
                contraseña: formData.password
            });
            // Map backend response to store User interfce
            const user = {
                id: 0, // Backend doesn't return ID yet
                username: data.usuario,
                nombreCompleto: data.usuario, // Backend doesn't return full name
                role: data.rol,
                permissions: data.permisos
            };
            login(data.token, user, 'admin');
            toast.success('Bienvenido al Portal Administrativo');
            navigate('/dashboard');
        } catch (error: any) {
            console.error(error);
            // For demo purposes if API fails, user might want to see UI. 
            // strict:
            toast.error('Credenciales inválidas o error de conexión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100">
                <div className="text-center space-y-2">
                    <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-primary mb-4 transform rotate-3">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Administración COSPABI</h1>
                    <p className="text-gray-500">Ingresa tus credenciales para continuar</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input
                        label="Usuario"
                        placeholder="admin"
                        value={formData.usuario}
                        onChange={(e) => setFormData({ ...formData, usuario: e.target.value })}
                        required
                        autoComplete="username"
                    />
                    <Input
                        label="Contraseña"
                        type="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                        autoComplete="current-password"
                    />
                    <Button type="submit" className="w-full text-base" isLoading={loading}>
                        Ingresar al Sistema
                    </Button>
                </form>
            </div>
        </div>
    );
}
