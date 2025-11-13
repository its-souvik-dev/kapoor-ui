"use client"
import React, { useState } from 'react';

const Service = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      number: "01",
      title: "Automobile Logistics",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
      highlight: "From assembly lines to dealer showrooms, two-wheelers are delivered with precision, as Kapoor Diesels Garage leads with",
      keyPoint: "8% market share",
      description: "in a country where road transport accounts for",
      secondKeyPoint: "60% of freight movement",
      conclusion: "in India. Custom-built fleets,"
    },
    {
      id: 2,
      number: "02",
      title: "FMCG & FMCD Specialised Trucking",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
      highlight: "Specialised refrigerated trucking",
      description: "ensures the safe transport of",
      keyPoint: "FMCG, FMCD,",
      description2: "perishable goods, and pharmaceuticals.",
      secondKeyPoint: "Time-critical transport solutions",
      conclusion: "maintain optimal temperatures, ensuring product quality is safeguarded"
    },
    {
      id: 3,
      number: "03",
      title: "Warehousing & Distribution",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
      highlight: "End-to-end logistics",
      description: "and",
      keyPoint: "3PL services",
      description2: "provide smooth warehousing and distribution with better inventory control. The",
      secondKeyPoint: "hub-and-spoke model",
      conclusion: "ensures quick deliveries, safe storage, and flexible solutions, making operations more efficient"
    },
    {
      id: 4,
      number: "04",
      title: "Express Delivery",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80",
      highlight: "Urgent consignments are handled with strict timelines and precision. Whether for",
      keyPoint: "e-commerce, courier companies,",
      description: "or",
      secondKeyPoint: "last-mile delivery,",
      conclusion: "custom-planned routes ensure deadlines are non-negotiable, with seamless integration through"
    }
  ];

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative bg-white rounded-lg overflow-hidden shadow-md transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl cursor-pointer h-96"
              onMouseEnter={() => setHoveredCard(service.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background Image */}
              <div 
                className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ${
                  hoveredCard === service.id ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                }`}
                style={{
                  backgroundImage: `url(${service.image})`,
                }}
              />
              
              {/* Dark overlay on image */}
              <div 
                className={`absolute inset-0 bg-black transition-opacity duration-700 ${
                  hoveredCard === service.id ? 'opacity-60' : 'opacity-0'
                }`}
              />

              {/* Orange accent bar */}
              <div 
                className={`h-1 bg-orange-500 transition-all duration-500 relative z-10 ${
                  hoveredCard === service.id ? 'w-full' : 'w-1/3'
                }`}
              />
              
              <div className="p-6 relative z-10">
                {/* Number */}
                <div 
                  className={`text-4xl font-bold mb-4 transition-all duration-500 ${
                    hoveredCard === service.id ? 'text-white scale-110' : 'text-gray-800'
                  }`}
                >
                  {service.number}
                </div>

                {/* Title */}
                <h3 
                  className={`text-xl font-bold mb-6 transition-colors duration-500 ${
                    hoveredCard === service.id ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {service.title}
                </h3>

                {/* Orange underline */}
                <div 
                  className={`h-1 bg-orange-500 mb-6 transition-all duration-500 ${
                    hoveredCard === service.id ? 'w-full' : 'w-20'
                  }`}
                />

                {/* Content */}
                <div 
                  className={`text-gray-600 leading-relaxed transition-all duration-500 ${
                    hoveredCard === service.id ? 'text-white' : ''
                  }`}
                >
                  <p className="mb-2">
                    {service.highlight}{' '}
                    {service.keyPoint && (
                      <span className={`font-bold transition-colors duration-500 ${
                        hoveredCard === service.id ? 'text-orange-400' : 'text-gray-900'
                      }`}>{service.keyPoint}</span>
                    )}{' '}
                    {service.description}
                  </p>
                  {service.description2 && (
                    <p className="mb-2">{service.description2}</p>
                  )}
                  {service.secondKeyPoint && (
                    <p className="mb-2">
                      <span className={`font-bold transition-colors duration-500 ${
                        hoveredCard === service.id ? 'text-orange-400' : 'text-gray-900'
                      }`}>{service.secondKeyPoint}</span>{' '}
                      {service.conclusion}
                    </p>
                  )}
                </div>

                {/* Vertical line indicator */}
                <div 
                  className={`absolute right-0 top-0 w-1 bg-orange-500 transition-all duration-500 ${
                    hoveredCard === service.id ? 'h-full opacity-100' : 'h-0 opacity-0'
                  }`}
                />
              </div>

              {/* Gradient overlay */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none transition-opacity duration-500 ${
                  hoveredCard === service.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* GET IN TOUCH button (matching the design) */}
      {/* <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-50">
        <button className="bg-orange-500 text-white px-4 py-8 rounded-l-lg font-semibold hover:bg-orange-600 transition-colors duration-300 shadow-lg writing-mode-vertical">
          GET IN TOUCH
        </button>
      </div> */}

      <style jsx>{`
        .writing-mode-vertical {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
      `}</style>
    </div>
  );
};

export default Service;