import React from "react";

function HeroSearch() {
  return (
    <section className="bg-[url('/src/assets/offer1.jpg')] bg-cover bg-center h-[300px] flex items-center justify-center">
      <div className="bg-white/80 rounded-lg shadow-md p-6 flex gap-4">
        <select className="p-2 rounded border"><option>Subject</option></select>
        <select className="p-2 rounded border"><option>Partner</option></select>
        <select className="p-2 rounded border"><option>Program</option></select>
        <select className="p-2 rounded border"><option>Language</option></select>
        <select className="p-2 rounded border"><option>Availability</option></select>
        <select className="p-2 rounded border"><option>Learning Type</option></select>
        <button className="bg-teal-500 text-white px-6 py-2 rounded-md">Search</button>
      </div>
    </section>
  );
}

export default HeroSearch;
