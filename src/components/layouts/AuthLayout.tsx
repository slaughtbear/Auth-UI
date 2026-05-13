import { Outlet } from "react-router";
import { Link } from "react-router";
import { GiSandSnake } from "react-icons/gi";

export const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-neutral-900 w-full flex flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <Link to="/">
                    <GiSandSnake className="mx-auto mb-6 h-10 w-auto text-emerald-500 transition duration-300 ease-in-out hover:text-emerald-300" />
                </Link>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <Outlet />
            </div>
        </div>
    )
}