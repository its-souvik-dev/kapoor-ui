import About from "./components/About";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Service from "./components/Service";
import Status from "./components/Status";

export default function Home() {
  return (
    <>
      {/* Header stays fixed at top */}
      <Header />
      
      {/* Main content starts below header */}
      <main className="pt-4"> 
        <div className="flex justify-center">
          <Hero />
        </div>
        <About />
        <Service />
        <Status />
      </main>
    </>
  );
}