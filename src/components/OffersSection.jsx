import React, { useEffect, useState } from "react";

function OffersSection() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetch("/offers.json")
      .then((res) => res.json())
      .then((data) => setOffers(data));
  }, []);

  return (
    <section className="p-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Top Education offers and deals are listed here</h2>
        <a href="#" className="text-teal-500">See all</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div key={offer.id} className="relative rounded-lg overflow-hidden shadow-md">
            <img src={offer.img} alt="offer" className="w-full h-56 object-cover" />
            <div className="absolute inset-0 bg-black/50 p-4 flex flex-col justify-end">
              <span className="bg-teal-500 text-white px-3 py-1 rounded-md text-lg font-bold w-fit">
                {offer.discount}
              </span>
              <h3 className="text-white text-lg font-semibold mt-2">{offer.title}</h3>
              <p className="text-gray-200 text-sm">{offer.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OffersSection;
