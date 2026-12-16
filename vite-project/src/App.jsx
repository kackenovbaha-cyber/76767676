import Header from "./assets/Header.jsx";
import ProductCard from "./assets/ProductCard.jsx";
import Footer from "./assets/Footer.jsx";

const cars = [
    {
        id: 1,
        name: "Toyota Camry",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
        price: 2950000,
        category: "Седан",
        year: 2022,
        mileage: "42 000",
        fuel: "Бензин",
        transmission: "Автомат",
        inStock: true,
    },
    {
        id: 2,
        name: "Porsche 911 Carrera",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
        price: 8950000,
        category: "Купе",
        year: 2021,
        mileage: "28 000",
        fuel: "Бензин",
        transmission: "Робот",
        inStock: true,
    },
    {
        id: 3,
        name: "BMW 5 Series",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
        price: 3850000,
        category: "Седан",
        year: 2021,
        mileage: "51 000",
        fuel: "Бензин",
        transmission: "Автомат",
        inStock: true,
    },
    {
        id: 4,
        name: "Range Rover Sport",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
        price: 7200000,
        category: "Внедорожник",
        year: 2022,
        mileage: "36 000",
        fuel: "Дизель",
        transmission: "Автомат",
        inStock: true,
    },
    {
        id: 5,
        name: "Mercedes-Benz",
        image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85",
        price: 5400000,
        category: "Седан",
        year: 2023,
        mileage: "19 000",
        fuel: "Бензин",
        transmission: "Автомат",
        inStock: true,
    },
    {
        id: 6,
        name: "Volkswagen Golf",
        image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=85",
        price: 1850000,
        category: "Хэтчбек",
        year: 2020,
        mileage: "64 000",
        fuel: "Бензин",
        transmission: "Механика",
        inStock: true,
    },
];

export default function App() {
    return (
        <>
            <Header />

            <main>
                <section id="catalog" className="mx-auto max-w-[1200px] px-6 py-16 max-sm:px-5 max-sm:py-10">
                    <div className="mb-8 flex items-end justify-between gap-4 max-sm:block">
                        <div>
                            <p className="mb-2 text-sm font-bold uppercase tracking-[0.15em] text-[#ef5b3f]">
                                Подборка
                            </p>
                            <h2 className="m-0 text-3xl font-bold text-[#17212b] max-sm:text-2xl">
                                Автомобили в каталоге
                            </h2>
                        </div>
                        <p className="mb-1 text-sm text-[#687482]">
                            {cars.length} автомобилей
                        </p>
                    </div>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 max-sm:grid-cols-1">
                        {cars.map((car) => (
                            <ProductCard key={car.id} {...car} />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
