import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import CarCards from "../components/CarCards";
import Footer from "../components/Footer";
import cars from "../data/cars.js";
function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Available Cars
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
            />
          ))}

        </div>
      </section>
      <Footer />
    </>
  );
}

export default Home;
