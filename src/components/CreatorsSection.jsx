import React, { useEffect, useState } from "react";

function CreatorsSection() {
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    fetch("/creators.json")
      .then((res) => res.json())
      .then((data) => setCreators(data));
  }, []);

  return (
    <section className="p-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Classes taught by real creators</h2>
        <a href="#" className="text-teal-500">See all</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {creators.map((creator, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-4 text-center">
            <img src={creator.img} alt="creator" className="w-32 h-32 rounded-full mx-auto object-cover mb-4" />
            <h3 className="text-lg font-bold">{creator.name}</h3>
            <p className="text-gray-600">{creator.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CreatorsSection;
