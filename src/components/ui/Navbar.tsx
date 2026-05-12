import { GiSandSnake } from "react-icons/gi";
import { Link } from "react-router";

export const Navbar = () => {
    return (
        <header className="bg-neutral-950 border-b border-neutral-800">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="md:flex md:items-center md:gap-12">
                        <Link className="block text-emerald-500 transition duration-300 ease-in-out hover:text-emerald-300" to="/">
                            <GiSandSnake size={40} />
                        </Link>
                    </div>

                    {/* <div className="hidden md:block">
                        <nav aria-label="Global">
                            <ul className="flex items-center gap-6 text-sm">
                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> About </a>
                                </li>

                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> Careers </a>
                                </li>

                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> History </a>
                                </li>

                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> Services </a>
                                </li>

                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> Projects </a>
                                </li>

                                <li>
                                    <a className="text-gray-500 transition hover:text-gray-500/75" href="#"> Blog </a>
                                </li>
                            </ul>
                        </nav>
                    </div> */}

                    <div className="flex items-center gap-4">
                        <div className="sm:flex sm:gap-4">
                            <Link className="rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition duration-300 ease-in-out hover:bg-emerald-700" to="/auth/login">
                                Iniciar sesión
                            </Link>

                            <div className="hidden sm:flex">
                                <Link className="rounded-md bg-neutral-700 px-5 py-2.5 text-sm font-medium text-white transition duration-300 ease-in-out hover:bg-neutral-800" to="/auth/register">
                                    Registrarse
                                </Link>
                            </div>
                        </div>

                        <div className="block md:hidden">
                            <button className="rounded-sm bg-neutral-700 p-2 text-white transition hover:text-white/75">
                                <svg xmlns="http://www.w3.org/2000/svg" className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}