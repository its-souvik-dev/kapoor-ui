export default function About() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Heading */}
        <div>
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Seamless Global
            <br />
            <span className="flex items-center gap-4 mt-2">
              <span className="w-16 h-1.5 bg-orange-500"></span>
              Logistics Solutions
            </span>
          </h2>
        </div>

        {/* Right Side - Description */}
        <div className="space-y-6">
          <p className="text-lg md:text-xl leading-relaxed text-gray-800">
            Kapoor Diesels began with the conviction that every delivery matters. From 
            humble beginnings, we've grown into a trusted leader in logistics, driven by a 
            commitment to responsibility, excellence, and being a{" "}
            <span className="font-bold">sustainable & specialised logistics solutions partner.</span>
          </p>

          {/* CTA Button */}
          <div>
            <button
              className="bg-orange-500 hover:bg-orange-600 transition-all text-white font-semibold 
                         px-8 py-4 rounded-full shadow-md text-sm inline-flex items-center gap-2"
            >
              KNOW OUR STORY
              <span className="text-xl">↗</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}