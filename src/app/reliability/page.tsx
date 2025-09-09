import HeroImage from '@/components/HeroImage';
import ReliabilityImage from 'public/reliability.jpg';

export default function Reliability() {
  return (
    <div>
      <HeroImage
        imgSrc={ReliabilityImage}
        alt="man welding"
        heroText="you can Rely on us"
      />
    </div>
  );
}
