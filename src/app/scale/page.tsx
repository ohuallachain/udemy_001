import HeroImage from '@/components/HeroImage';
import ScaleImage from 'public/scale.jpg';

export default function Scale() {
  return (
    <div>
      <HeroImage
        imgSrc={ScaleImage}
        alt="moody factory line"
        heroText="Scale your business"
      />
    </div>
  );
}
