import { Link } from "react-router-dom";
import OfferCard from "../components/OfferCard";
import CreatorCard from "../components/CreatorCard";

const Home = () => {
  return (
    <div className="p-6 space-y-10">
      {/* Hot Offers */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">🔥 Hot Offers</h2>
          <Link to="/offers" className="text-blue-600 hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <OfferCard title="50% Off Sarees" description="Special festive sale" />
          <OfferCard title="New Arrivals" description="Trendy collections just launched" />
          <OfferCard title="Free Shipping" description="On orders above $50" />
        </div>
      </section>

      {/* Featured Creators */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">👩‍🎨 Featured Creators</h2>
          <Link to="/creators" className="text-blue-600 hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <CreatorCard name="Aditi Fashion Studio" specialty="Handcrafted Sarees" />
          <CreatorCard name="Royal Trends" specialty="Luxury Wear" />
          <CreatorCard name="Ethnic Glow" specialty="Wedding Collections" />
        </div>
      </section>
    </div>
  );
};

export default Home;
