export default function Header() {
    return (
        <header className="bg-white px-6 py-4 shadow-sm max-sm:px-5">
            <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6">
                <nav className="flex items-center gap-7 text-sm font-semibold text-[#46515c] max-sm:gap-4">
                    <a className="transition hover:text-[#ef5b3f]" href="#catalog">Каталог</a>
                </nav>
            </div>
        </header>
    );
}