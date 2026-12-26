type RestaurantCardProps = {
  name: string;
  location: string;
  image: string;
  cuisine: string;
  rating: number;
};

export default function RestaurantCard({
  name,
  location,
  image,
  cuisine,
  rating,
}: RestaurantCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      {/* Restaurant Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />

        <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-2 text-sm font-semibold text-primary">
          ★ {rating}
        </span>
      </div>

      {/* Restaurant Information */}
      <div className="p-5">

        <h3 className="text-xl font-bold text-primary">
          {name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          📍 {location}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-secondary">
            {cuisine}
          </span>

          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
            Explore
          </button>
        </div>

      </div>

    </article>
  );
}