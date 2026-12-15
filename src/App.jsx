import Header from "./assets/Header.jsx";
import ProductCard from "./assets/ProductCard.jsx";
import Footer from "./assets/Footer.jsx";
import laptopImage from "./images/laptop.jpg";
import monitorImage from "./images/monitor.jpg";
import mouseImage from "./images/mouse.jpg";
import keyboardImage from "./images/keyboard.jpg";
import headphonesImage from "./images/headphones.jpg";
import lenovoImage from "./images/lenovo.jpg";

export default function App() {

    const products = [
        {
            id: 1,
            name: " Тун Тун сахур",
            image: laptopImage,
            price: 65000,
            category: "Ноутбуки",
            inStock: true
        },
        {
            id: 2,
            name: "Балерина капучино ",
            image: monitorImage,
            price: 18000,
            category: "Мониторы",
            inStock: false
        },
        {
            id: 3,
            name: "Быр Быр Потопим",
            image: mouseImage,
            price: 4500,
            category: "Аксессуары",
            inStock: true
        },
        {
            id: 4,
            name: "Траролело траляля",
            image: keyboardImage,
            price: 7500,
            category: "Клавиатуры",
            inStock: true
        },
        {
            id: 5,
            name: "шпионино гармонино",
            image: headphonesImage,
            price: 5500,
            category: "Наушники",
            inStock: false
        },
        {
            id: 6,
            name: "Страус в шляпе",
            image: lenovoImage,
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