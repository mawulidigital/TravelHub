import HotelCard from "@/components/HotelCard";

export default function FeaturedHotels() {
  const hotels = [
    {
      name: "Luxury Ocean View Hotel",
      location: "Accra, Ghana",
      image: "/images/hotel-1.jpg",
      price: "GH₵ 850",
      rating: 4.8,
    },
    {
      name: "Mountain View Resort",
      location: "Cape Coast, Ghana",
      image: "/images/hotel-2.jpg",
      price: "GH₵ 650",
      rating: 4.6,
    },
  ];

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-secondary">
            Find Your Perfect Stay
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Featured Hotels
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover comfortable stays and exceptional places to relax
            during your next adventure.
          </p>
        </div>

        {/* Hotel Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.name}
              name={hotel.name}
              location={hotel.location}
              image={hotel.image}
              price={hotel.price}
              rating={hotel.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}