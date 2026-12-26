type HotelCardProps = {
  name: string;
  location: string;
  image: string;
  price: string;
  rating: number;
};

export default function HotelCard({
  name,
  location,
  image,
  price,
  rating,
}: HotelCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      {/* Hotel Image */}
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

      {/* Hotel Information */}
      <div className="p-5">

        <h3 className="text-xl font-bold text-primary">
          {name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          📍 {location}
        </p>

        <div className="mt-5 flex items-center justify-between">

          <p className="font-bold text-secondary">
            {price}
            <span className="text-sm font-normal text-gray-500">
              {" "} / night
            </span>
          </p>

          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
            Explore
          </button>

        </div>

      </div>

    </article>
  );
}