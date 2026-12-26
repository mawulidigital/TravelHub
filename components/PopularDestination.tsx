import DestinationCard from "@/components/DestinationCard";

export default function PopularDestinations() {

  const destinations = [
    {
      name: "Coastal Escape",
      country: "Discover beautiful beaches",
      image: "/images/destination-1.jpg",
    },
    {
      name: "Mountain Getaway",
      country: "Explore breathtaking landscapes",
      image: "/images/destination-2.jpg",
    },
  ];

  return (
    <section id="explore" className="bg-gray-50 px-6 py-20">

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <p className="mb-3 font-semibold uppercase tracking-widest text-secondary">
            Discover the World
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Popular Destinations
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore amazing places, discover new experiences and find
            inspiration for your next adventure.
          </p>

        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {destinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              name={destination.name}
              country={destination.country}
              image={destination.image}
            />
          ))}

        </div>

      </div>

    </section>
  );
}