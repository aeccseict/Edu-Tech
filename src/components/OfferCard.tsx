interface OfferCardProps {
  title: string;
  description: string;
  discount: string;
}

const OfferCard = ({ title, description, discount }: OfferCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6">
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
      <span className="mt-4 inline-block px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium">
        {discount}
      </span>
    </div>
  );
};

export default OfferCard;
