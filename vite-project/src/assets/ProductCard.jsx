import Badge from "./Badge.jsx";
import Button from "./Button.jsx";

export default function ProductCard({
    name,
    image,
    price,
    category,
    year,
    mileage,
    fuel,
    transmission,
    inStock
}) {
    return (
        <article className="flex flex-col gap-4 overflow-hidden rounded-xl border border-[#e5e9ed] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(23,33,43,0.12)]">
            <img
                src={image}
                alt={name}
                loading="lazy"
                className="h-[210px] w-full rounded-lg bg-[#eef1f4] object-cover"
            />
            <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-[#687482]">{category}</span>
                <Badge
                    title={inStock ? "В продаже" : "Зарезервирован"}
                    variant={inStock ? "success" : "warning"}
                />
            </div>
            <div>
                <h2 className="m-0 text-xl font-bold text-[#17212b]">{name}</h2>
                <p className="mb-0 mt-2 text-sm text-[#687482]">
                    {year} год · {mileage} км
                </p>
            </div>
            <div className="flex gap-2 text-xs text-[#46515c]">
                <span className="rounded-md bg-[#f1f3f5] px-2.5 py-1.5">{fuel}</span>
                <span className="rounded-md bg-[#f1f3f5] px-2.5 py-1.5">{transmission}</span>
            </div>
            <p className="m-0 text-2xl font-extrabold text-[#17212b]">
                {price.toLocaleString("ru-RU")} сом
            </p>
            <Button
                title="Подробнее"
                variant="primary"
                disabled={!inStock}
                onClick={() => alert(`Вы выбрали: ${name}`)}
            />
        </article>
    );
}