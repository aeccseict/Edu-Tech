import OfferCard from "../components/offerCard";

export default function Offers() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Latest Offers</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OfferCard
          title="Summer Sale"
          description="Get the best summer collections at discounted prices."
          discount="50% OFF"
        />
        <OfferCard
          title="New Arrivals"
          description="Explore the latest fashion trends from our creators."
          discount="30% OFF"
        />
        <OfferCard
          title="Limited Time Deal"
          description="Hurry up! Special deals for limited customers only."
          discount="20% OFF"
        />
      </div>
    </div>
  );
}
