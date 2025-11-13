export default function Hero() {
  return (
    <section
      className="w-full max-w-[1500px] min-h-screen mx-auto px-6 pt-32 pb-16 text-center bg-cover bg-center bg-no-repeat "
      style={{
        backgroundImage: "url('/image/desktop_banner.webp')",
        backgroundColor: 'white', // Fallback color
      }}
    >
      {/* Remove or reduce the dark overlay */}
      {/* <div className="absolute inset-0 bg-black/10 rounded-3xl"></div> */}

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh]">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-black">
          Driving Logistics <br />
          Towards{" "}
          <span className="text-[#7CB342]">Sustainability.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-700 mt-6 font-medium">
          Your partner to create cleaner, stronger supply chains
        </p>

        {/* CTA Button */}
        <div className="mt-10">
          <button
            className="bg-orange-500 hover:bg-orange-600 transition-all text-white font-semibold 
                       px-8 py-4 rounded-full shadow-lg text-sm inline-flex items-center gap-2"
          >
            EXPLORE SOLUTIONS
            <span className="text-xl">↗</span>
          </button>
        </div>
      </div>

      {/* GET IN TOUCH - Right Side Button */}
      {/* <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50">
        <button
          className="bg-orange-500 text-white px-4 py-12 text-sm font-semibold tracking-widest"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
          }}
        >
          GET IN TOUCH
        </button>
      </div> */}
    </section>
  );
}