import Image from "next/image";

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
}

export default function ProductCard({
  image,
  name,
  price,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="relative h-[220px]">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="font-medium text-sm">{name}</h3>
        <p className="text-[#E6A23C] font-semibold mt-1">
          {price}
        </p>
      </div>
    </div>
  );
}