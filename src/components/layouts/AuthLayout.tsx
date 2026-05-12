import { Outlet } from "react-router";

export const AuthLayout = () => {
    return (
        <div className="bg-zinc-900">
            <Outlet />
        </div>
    )
}