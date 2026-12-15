import Header from "./assets/Header.jsx";
import ProductCard from "./assets/ProductCard.jsx";
import Footer from "./assets/Footer.jsx";

export default function App() {

    const products = [
        {
            id: 1,
            name: "Ноутбук ",
            image: "/images/laptop.jpg",
            price: 65000,
            category: "Ноутбуки",
            inStock: true
        },
        {
            id: 2,
            name: "Монитор ",
            image: "/images/monitor.jpg",
            price: 18000,
            category: "Мониторы",
            inStock: false
        },
        {
            id: 3,
            name: "Мышка ",
            image: "/images/mouse.jpg",
            price: 4500,
            category: "Аксессуары",
            inStock: true
        },
        {
            id: 4,
            name: "Клавиатура ",
            image: "/images/keyboard.jpg",
            price: 7500,
            category: "Клавиатуры",
            inStock: true
        },
        {
            id: 5,
            name: "Наушники ",
            image: "/images/headphones.jpg",
            price: 5500,
            category: "Наушники",
            inStock: false
        },
        {
            id: 6,
            name: "Ноут",
            image: "/images/lenovo.jpg",
            price: 58000,
            category: "Ноутбуки",
            inStock: true
        },
    ];

    return (
        <>
            <Header />

            <main className="max-w-[1200px] mx-auto p-[25px] max-sm:p-[15px]">
                <h1 className="mb-[25px]">Каталог товаров</h1>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[20px] max-sm:grid-cols-1">
                    {products.map(product => (
                        <ProductCard
                            key={product.id}
                            {...product}
                        />
                    ))}
                </div>

            </main>

            <Footer />
        </>
    );
}