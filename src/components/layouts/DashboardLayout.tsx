import { Outlet } from "react-router";
import * as components from "../";

export const DashboardLayout = () => {
    return (
        <>
            <div className="bg-neutral-900">
                <components.ui.SideMenu />
                <Outlet />
            </div>
        </>
    )
}