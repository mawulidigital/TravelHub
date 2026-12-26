import ArticleCard from "@/components/ArticleCard";

export default function TravelInspiration() {
  const articles = [
    {
      title: "Discover the Beauty of Ghana",
      description:
        "Explore Ghana's beautiful beaches, historical landmarks, culture and unforgettable experiences.",
      image: "/images/destination-1.jpg",
      category: "Destinations",
    },
    {
      title: "How to Plan Your First International Trip",
      description:
        "Learn how to prepare for your journey, organise your documents and make your travel experience easier.",
      image: "/images/destination-2.jpg",
      category: "Travel Tips",
    },
    {
      title: "Finding the Perfect Place to Stay",
      description:
        "Discover important things to consider when choosing accommodation for your next adventure.",
      image: "/images/hotel-1.jpg",
      category: "Accommodation",
    },
  ];

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <p className="mb-3 font-semibold uppercase tracking-widest text-secondary">
            Explore and Get Inspired
          </p>

          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Travel Inspiration
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Get travel ideas, useful tips and inspiration to help
            you plan your next unforgettable journey.
          </p>

        </div>

        {/* Article Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

          {articles.map((article) => (
            <ArticleCard
              key={article.title}
              title={article.title}
              description={article.description}
              image={article.image}
              category={article.category}
            />
          ))}

        </div>

      </div>
    </section>
  );
}