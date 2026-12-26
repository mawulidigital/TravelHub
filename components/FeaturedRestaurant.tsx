import RestaurantCard from "@/components/RestaurantCard";

export default function FeaturedRestaurants() {
  const restaurants = [
    {
      name: "Ocean View Restaurant",
      location: "Accra, Ghana",
      image: "/images/restaurant-1.jpg",
      cuisine: "International",
      rating: 4.8,
    },
  ];

  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-secondary">
            Taste the World
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Featured Restaurants
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover amazing restaurants and explore delicious
            experiences wherever your journey takes you.
          </p>
        </div>

        {/* Restaurant Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.name}
              name={restaurant.name}
              location={restaurant.location}
              image={restaurant.image}
              cuisine={restaurant.cuisine}
              rating={restaurant.rating}
            />
          ))}
        </div>

      </div>
    </section>
  );
}