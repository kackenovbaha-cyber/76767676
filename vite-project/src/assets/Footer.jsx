const currentYear = new Date().getFullYear();

export default function Footer() {
    return (
        <footer className="bg-[#101820] px-6 py-7 text-white max-sm:px-5">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
                <p className="m-0 text-lg font-bold">АвтоМаркет</p>
                <p className="m-0 text-sm text-white/65">
                    © {currentYear} Каталог автомобилей
                </p>
            </div>
        </footer>
    );
}