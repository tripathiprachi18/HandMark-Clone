import Image from "next/image";

interface CategoryCardProps {
  name: string;
  image: string;
}

export default function CategoryCard({
  name,
  image,
}: CategoryCardProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 lg:w-28 lg:h-28 overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover hover:scale-105 transition"
        />
      </div>

      <h3 className="mt-3 text-center text-sm md:text-base font-medium">
        {name}
      </h3>
    </div>
  );
}