import Image from "next/image";

interface StateCardProps {
  name: string;
  image: string;
}

export default function StateCard({
  name,
  image,
}: StateCardProps) {
  return (
    <div className="text-center cursor-pointer">
      <div className="bg-[#EED8B5] rounded-2xl p-1 h-[180px] flex items-center justify-center">
        <Image
          src={image}
          alt={name}
          width={160}
          height={160}
          className="object-contain"
        />
      </div>

      <h3 className="mt-4 text-lg font-medium text-[#4A3428]">
        {name}
      </h3>
    </div>
  );
}