type ArticleCardProps = {
  title: string;
  description: string;
  image: string;
  category: string;
};

export default function ArticleCard({
  title,
  description,
  image,
  category,
}: ArticleCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl">

      {/* Article Image */}
      <div className="h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Article Information */}
      <div className="p-6">

        <span className="rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-secondary">
          {category}
        </span>

        <h3 className="mt-4 text-xl font-bold text-primary">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          {description}
        </p>

        <button className="mt-5 font-semibold text-secondary transition hover:text-teal-800">
          Read More →
        </button>

      </div>

    </article>
  );
}