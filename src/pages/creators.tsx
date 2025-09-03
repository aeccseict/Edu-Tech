import CreatorCard from "../components/CreatorCard";

export default function Creators() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Our Top Creators</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <CreatorCard
          name="Aisha Khan"
          role="Fashion Designer"
          image="https://via.placeholder.com/150"
        />
        <CreatorCard
          name="Rahul Mehta"
          role="Content Creator"
          image="https://via.placeholder.com/150"
        />
        <CreatorCard
          name="Sofia D’Souza"
          role="Stylist"
          image="https://via.placeholder.com/150"
        />
      </div>
    </div>
  );
}
