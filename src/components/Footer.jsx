import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faInstagram,faTwitter,faFacebook} from '@fortawesome/free-brands-svg-icons';

function Footer() {
  return (
    <footer className="bg-black text-white text-center py-6 mt-5">

      <h4 className="text-xl font-bold mb-4">
        BOOK STORE
      </h4>

      

      {/* Social Media Icons */}
      <div className="flex justify-center gap-5 my-5">
        <FontAwesomeIcon
          icon={faInstagram}
          className="text-2xl hover:text-pink-400 cursor-pointer"
        />

        <FontAwesomeIcon
          icon={faTwitter}
          className="text-2xl hover:text-blue-400 cursor-pointer"
        />

        <FontAwesomeIcon
          icon={faFacebook}
          className="text-2xl hover:text-blue-500 cursor-pointer"
        />
      </div>

      <p className="text-sm text-gray-400">
        © 2026 Book Store. All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;