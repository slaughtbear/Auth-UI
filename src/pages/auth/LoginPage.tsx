import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { loginUser } from "../../api/auth";

export const LoginPage = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const response = await loginUser(formData);
            console.log(response);

            // TODO: Aquí debería guardar el token.

            navigate("/dashboard");
        } catch (err: any) {
            setError(err.message || "Usuario o contraseña incorrectos");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">Inicia sesión con tu cuenta</h2>

            <div className="mt-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded-md text-center">
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="username" className="block text-sm/6 font-medium text-gray-100">Nombre de usuario</label>
                        <div className="mt-2">
                            <input
                                id="username"
                                type="text"
                                name="username"
                                required
                                autoComplete="username"
                                value={formData.username}
                                onChange={handleChange}
                                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">Contraseña</label>
                            <div className="text-sm">
                                <a href="#" className="font-semibold text-emerald-500 transition duration-300 ease-in-out hover:text-emerald-300">¿Olvidaste tu contraseña?</a>
                            </div>
                        </div>
                        <div className="mt-2">
                            <input
                                id="password"
                                type="password"
                                name="password"
                                required
                                autoComplete="current-password"
                                value={formData.password}
                                onChange={handleChange}
                                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full justify-center rounded-md bg-emerald-500 px-3 py-1.5 text-sm/6 font-semibold text-white transition duration-300 ease-in-out hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
                        </button>
                    </div>
                </form>

                <p className="mt-10 text-center text-sm/6 text-gray-400">
                    ¿No tienes una cuenta?
                    <Link to="/auth/register" className="font-semibold ml-1 text-emerald-500 transition duration-300 ease-in-out hover:text-emerald-300">Regístrate</Link>
                </p>
            </div>
        </>
    );
}
