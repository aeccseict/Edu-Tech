import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 p-10">
      <div className="flex justify-between items-center">
        <h2 className="text-white font-bold text-lg">PEDIA</h2>
        <p>Virtual Class for Zoom</p>
      </div>
      <div className="mt-6">
        <h3 className="text-white mb-3">Subscribe to get our Newsletter</h3>
        <div className="flex gap-2">
          <input type="email" placeholder="Your Email" className="px-4 py-2 rounded-md w-64" />
          <button className="bg-teal-500 text-white px-4 py-2 rounded-md">Subscribe</button>
        </div>
      </div>
      <div className="mt-6 flex gap-6 text-sm">
        <a href="#">Careers</a>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms & Conditions</a>
      </div>
      <p className="mt-6 text-gray-500 text-sm">© Pedia World Inc.</p>
    </footer>
  );
}

export default Footer;
