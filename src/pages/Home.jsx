import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <>

      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold">
          Home Page
        </h1>

      </main>

      <Footer />

    </>
  );
}

export default Home;