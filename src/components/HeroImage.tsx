import Image, { StaticImageData } from 'next/image';

type HeroImageProps = {
  imgSrc: StaticImageData;
  alt: string;
  heroText: string;
};
export default function HeroImage({ imgSrc, alt, heroText }: HeroImageProps) {
  return (
    <div>
      <div className="absolute w-full h-[600px] inset-0 -z-10">
        <Image src={imgSrc} fill className="object-cover" alt={alt} />
      </div>

      <div className="flex justify-center items-center py-50">
        <h2 className="text-6xl font-semibold text-white uppercase">
          {heroText}
        </h2>
      </div>
    </div>
  );
}
