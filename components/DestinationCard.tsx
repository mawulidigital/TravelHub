type DestinationCardProps = {
  name: string;
  country: string;
  image: string;
};

export default function DestinationCard({
  name,
  country,
  image,
}: DestinationCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      <div className="h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-primary">
          {name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {country}
        </p>
      </div>

    </div>
  );
}