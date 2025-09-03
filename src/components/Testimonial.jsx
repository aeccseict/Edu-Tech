import React, { useEffect, useState } from "react";

function Testimonial() {
  const [testimonial, setTestimonial] = useState(null);

  useEffect(() => {
    fetch("/testimonials.json")
      .then((res) => res.json())
      .then((data) => setTestimonial(data[0]));
  }, []);

  if (!testimonial) return null;

  return (
    <section className="bg-blue-50 p-10">
      <h2 className="text-xl font-bold mb-6">What our students have to say</h2>
      <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-6">
        <img src={testimonial.img} alt="student" className="w-32 h-32 rounded-full object-cover" />
        <div>
          <h3 className="text-lg font-bold">{testimonial.name}</h3>
          <p className="text-gray-500">{testimonial.email}</p>
          <p className="text-gray-700 mt-2">{testimonial.message}</p>
          <div className="flex gap-3 mt-3 text-teal-500">
            <i className="fab fa-twitter"></i>
            <i className="fab fa-facebook"></i>
            <i className="fab fa-instagram"></i>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonial;
