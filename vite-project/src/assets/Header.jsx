export default function Header() {
    return (
        <header className="bg-white px-6 py-4 shadow-sm max-sm:px-5">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6">
                <a href="#" className="flex items-center gap-3 text-[#17212b] no-underline">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ef5b3f] text-sm font-black text-white">
                        AM
                    </span>
                    <span className="text-xl font-extrabold tracking-tight">АвтоМаркет</span>
                </a>
                <nav className="flex items-center gap-7 text-sm font-semibold text-[#46515c] max-sm:gap-4">
                    <a className="transition hover:text-[#ef5b3f]" href="#catalog">Каталог</a>
                    <a className="transition hover:text-[#ef5b3f] max-sm:hidden" href="#about">О нас</a>
                </nav>
            </div>
        </header>
    );
}