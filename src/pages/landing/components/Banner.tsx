import bannerSvg from "../../../assets/svgs/undraw_data-table.svg";

export const Banner = () => {
    return (
        <section className="bg-neutral-900 lg:grid lg:h-screen lg:place-content-center">
            <div className="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:grid md:grid-cols-2 md:items-center md:gap-4 lg:px-8 lg:py-32">
                <div className="max-w-prose text-left">
                    <h1 className="text-4xl font-bold text-white sm:text-5xl">
                        Gestión de usuarios
                        <strong className="text-emerald-500"> segura y eficiente </strong>
                    </h1>

                    <p className="mt-4 text-base text-pretty text-neutral-400 sm:text-lg/relaxed">
                        Administra el acceso a tu plataforma con nuestro sistema de autenticación basado en JWT y obtén control total sobre tu base de usuarios.
                    </p>

                    <div className="mt-4 flex gap-4 sm:mt-6">
                        <a className="inline-block rounded border border-emerald-600 bg-emerald-600 px-5 py-3 font-medium text-white shadow-xl/20 transition-colors hover:bg-emerald-700" href="#">
                            Ingresar al panel
                        </a>

                        <a className="inline-block rounded border border-neutral-700 px-5 py-3 font-medium text-neutral-300 shadow-xl/20 transition-colors hover:bg-neutral-800 hover:text-white" href="#">
                            Saber más
                        </a>
                    </div>
                </div>

                <img
                    src={bannerSvg}
                    alt="Banner"
                    className="mx-auto hidden max-w-md text-gray-900 md:block"
                />

            </div>
        </section>
    )
}