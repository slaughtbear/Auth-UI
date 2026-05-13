import { Link } from "react-router";

export const LoginPage = () => {
    return (
        <>
            <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">Inicia sesión con tu cuenta</h2>
            
            <div className="mt-10">
                <form action="#" method="POST" className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm/6 font-medium text-gray-100">Nombre de usuario</label>
                        <div className="mt-2">
                            <input id="username" type="text" name="username" required autoComplete="username" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm/6" />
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
                            <input id="password" type="password" name="password" required autoComplete="current-password" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-emerald-500 sm:text-sm/6" />
                        </div>
                    </div>

                    <div>
                        <button type="submit" className="flex w-full justify-center rounded-md bg-emerald-500 px-3 py-1.5 text-sm/6 font-semibold text-white transition duration-300 ease-in-out hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500">Iniciar sesión</button>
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
