interface Props {
  title: string;
}

export default function SectionTitle({
  title,
}: Props) {
  return (
    <div className="text-center">
      <h2 className="text-5xl font-semibold text-[#E8A640]">
        {title}
      </h2>

      <div className="flex justify-center items-center gap-3 mt-4">
        <div className="w-48 h-[2px] bg-[#D9B26B]" />
        <span className="text-[#D9B26B]">✦ ✦ ✦</span>
        <div className="w-48 h-[2px] bg-[#D9B26B]" />
      </div>
    </div>
  );
}