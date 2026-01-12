import React from 'react'
import image from './../assets/image.png'
const Footer = () => {
  return (
    <footer className="bg-[#111] border-t-2 border-gray-400 mt-20 py-12 px-4 sm:px-6 lg:px-7">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-8">
        {/* Logo/Brand */}
        <div className=" md:text-left">
          <img src={image} alt="" className='w-25' />
          <p className="text-gray-400 text-sm">Showcasing best movies out there.</p>
        </div>
        
        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-center md:text-left">Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors duration-200">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200">Gallery</a></li>
            <li><a href="#" className="hover:text-white transition-colors duration-200">About</a></li>
          </ul>
        </div>
        
        {/* Social/Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4 text-center md:text-left">Connect</h4>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-200">📘 GitHub</a>
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-200">💼 LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white hover:scale-110 transition-all duration-200">📧 Email</a>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-gray-800 pt-6 text-center text-gray-500 text-xs">
        © 2026 Your Name. Built with React & Tailwind. All rights reserved.
      </div>
    </div>
  </footer>
  
  )
}

export default Footer