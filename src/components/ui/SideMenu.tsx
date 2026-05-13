import { FaUsers, FaUserGear, FaArrowRightFromBracket } from "react-icons/fa6";

export const SideMenu = () => {
    return (
        <div className="flex h-screen w-16 flex-col justify-between border-e border-neutral-800 bg-neutral-950">
            <div>
                <div className="inline-flex size-16 items-center justify-center">
                    <span className="grid size-10 place-content-center rounded-lg bg-neutral-700 text-xs text-white">
                        AI
                    </span>
                </div>

                <div className="border-t border-neutral-800">
                    <div className="px-2">


                        <ul className="space-y-1 border-t border-neutral-800 pt-4">
                            <li>
                                <a href="#" className="group relative flex justify-center rounded-sm px-2 py-1.5 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300">
                                    <FaUsers className="size-5 opacity-75" />

                                    <span className="invisible absolute inset-s-full top-1/2 ms-4 -translate-y-1/2 rounded-sm bg-neutral-700 px-2 py-1.5 text-xs font-medium text-white group-hover:visible">
                                        Usuarios
                                    </span>
                                </a>
                            </li>

                            <li>
                                <a href="#" className="group relative flex justify-center rounded-sm px-2 py-1.5 text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300">
                                    <FaUserGear className="size-5 opacity-75" />

                                    <span className="invisible absolute inset-s-full top-1/2 ms-4 -translate-y-1/2 rounded-sm bg-neutral-700 px-2 py-1.5 text-xs font-medium text-white group-hover:visible">
                                        Cuenta
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="sticky inset-x-0 bottom-0 border-t border-neutral-700 bg-neutral-800 p-2">
                <a href="#" className="group relative flex w-full justify-center rounded-lg px-2 py-1.5 text-sm text-white hover:bg-neutral-700">
                    <FaArrowRightFromBracket className="size-5 opacity-75" />

                    <span className="invisible absolute inset-s-full top-1/2 ms-4 -translate-y-1/2 rounded-sm bg-neutral-700 px-2 py-1.5 text-xs font-medium text-white group-hover:visible">
                        Salir
                    </span>
                </a>
            </div>
        </div>
    )
}