import { Outlet } from "react-router";
import * as components from "../";

export const LandingLayout = () => {
    return (
        <div>
            <components.ui.Navbar />
            <Outlet />
            <components.ui.Footer />
        </div>
    );
}