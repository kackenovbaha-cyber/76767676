import Badge from "./Badge.jsx";
import Button from "./Button.jsx";

export default function ProductCard({
    name,
    image,
    price,
    category,
    inStock
}) {
    return (
        <article className="bg-[rgba(0,233,233,0.637)] border border-[#f9fd00fa] rounded-[12px] p-[20px] flex flex-col gap-[12px] transition duration-300 hover:-translate-y-[5px] hover:shadow-[0_8px_20px_rgba(45,100,133,0.08)]">
            <img
                src={image}
                alt={name}
                className="w-full h-[180px] object-contain rounded-[8px] bg-[#ff0000]"
            />
            <span className="text-[#64748b] text-[14px]">
                {category}
            </span>
            <h2 className="text-[20px] m-0">{name}</h2>
            <p className="text-[22px] font-bold m-0">
                {price.toLocaleString()} сом
            </p>
            <Badge
                title={inStock ? "В наличии" : "Нет в наличии"}
                variant={inStock ? "success" : "danger"}
            />
            <Button
                title="Купить"
                variant="primary"
                disabled={!inStock}
                onClick={() => alert(name)}
            />

        </article>
    );
}