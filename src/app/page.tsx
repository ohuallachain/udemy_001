import HeroImage from '@/components/HeroImage';
import HomeImage from 'public/home.jpg';

export default function Home() {
  return (
    <div>
      <HeroImage imgSrc={HomeImage} alt="car factory" heroText="welcome" />
    </div>
  );
}
