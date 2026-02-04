import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import apiClient from '@/api/apiClient';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';
import { Droplet } from 'lucide-react';

export default function PortalLogin() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ codigo: '', password: '' });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await apiClient.post('/api/auth/login/cliente', {
                usuario: formData.codigo,
                contraseña: formData.password
            });
            // Ensure backend response matches what we store
            const user = {
                id: 0,
                username: data.usuario,
                nombreCompleto: data.usuario,
                role: data.rol,
                permissions: data.permisos
            };
            login(data.token, user, 'cliente');
            toast.success('Bienvenido Socio');
            navigate('/portal/home');
        } catch (error) {
            console.error(error);
            toast.error('Error de acceso. Verifique sus datos.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center p-6 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="bg-primary text-white p-4 rounded-2xl shadow-xl shadow-primary/30 transform transition-transform hover:scale-105">
                        <Droplet size={40} />
                    </div>
                </div>
                <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">
                    Portal de Socios
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Gestiona tus pagos y consumos de agua potable
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-10 px-6 shadow-2xl rounded-3xl ring-1 ring-gray-900/5">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <Input
                            label="Usuario / Código"
                            placeholder="Ej. 102030"
                            value={formData.codigo}
                            onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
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

                        <div>
                            <Button className="w-full text-lg h-12" isLoading={loading}>
                                Ingresar
                            </Button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <a href="#" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>
                </div>

                <p className="mt-8 text-center text-xs text-gray-400">
                    &copy; 2026 Cooperativa de Agua Potable COSPABI
                </p>
            </div>
        </div>
    );
}
