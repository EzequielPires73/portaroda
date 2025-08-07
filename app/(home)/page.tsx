import { HeaderHome } from "./(components)/header-home";
import { HeroHome } from "./(components)/hero-home";
import { VehiclesHome } from "./(components)/vehicles-home";
import { PropertiesHome } from "./(components)/properties-home";
import AdvertiseSection from "./(components)/advertise-section";
import FooterHome from "./(components)/footer-home";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeaderHome />
      <main>
        <HeroHome />
        <VehiclesHome />
        <PropertiesHome />
        <AdvertiseSection />
      </main>
      <FooterHome />
    </div>
  );
}
