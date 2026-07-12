import Image from "next/image";

interface LiveExampleProps {
  imageSrc: string;
  customerName: string;
  templateUsed: string;
}

export function LiveExampleCard({ imageSrc, customerName, templateUsed }: LiveExampleProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 transition-colors hover:bg-white/10 flex flex-col cursor-pointer">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10">
        <Image
          src={imageSrc}
          alt={`Website by ${customerName}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col gap-1.5">
        <h3 className="text-[17px] font-semibold text-white tracking-tight">{customerName}</h3>
        <p className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
          TEMPLATE USED: <span className="text-white">{templateUsed}</span>
        </p>
      </div>
    </div>
  );
}
