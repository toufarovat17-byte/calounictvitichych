type Props = {
  src: string;
  alt: string;
  ratio?: "square" | "portrait" | "landscape" | "wide";
  className?: string;
  loading?: "lazy" | "eager";
};

const ratios = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
};

export function Photo({
  src,
  alt,
  ratio = "landscape",
  className = "",
  loading = "lazy",
}: Props) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-border bg-secondary ${ratios[ratio]} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
