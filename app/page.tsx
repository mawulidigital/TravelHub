import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PopularDestinations  from "@/components/PopularDestination";
import FeaturedHotels from "@/components/FeaturedHotels";
import FeaturedRestaurants from "@/components/FeaturedRestaurant";
import TravelInspiration from "@/components/TravelInspiration";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PopularDestinations />
      <FeaturedHotels />
      <FeaturedRestaurants />
      <TravelInspiration />
    </main>
  );
}