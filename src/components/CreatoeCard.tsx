interface CreatorCardProps {
  name: string;
  role: string;
  image: string;
}

const CreatorCard = ({ name, role, image }: CreatorCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto object-cover"
      />
      <h3 className="text-lg font-semibold text-gray-800 mt-4">{name}</h3>
      <p className="text-gray-500 text-sm">{role}</p>
    </div>
  );
};

export default CreatorCard;
