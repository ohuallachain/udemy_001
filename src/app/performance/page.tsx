import performanceImage from 'public/performance.jpg';
import HeroImage from '@/components/HeroImage';

export default function Performance() {
  return (
    <div>
      <HeroImage
        imgSrc={performanceImage}
        alt="welding machine"
        heroText="Perform better"
      />
    </div>
  );
}
