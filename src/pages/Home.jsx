import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import FAQ from "@/components/home/FAQ";
import HeroSection from "@/components/home/HeroSection";
import ProductSection from "@/components/home/ProductSection";
import Takrorlash from "@/components/home/Takrorlash";


const Home = () => {

  return (
    <div className=" pt-10 pb-20">
      {/* <Takrorlash /> */}

      <HeroSection />

      {/* <Products /> */}
      <ProductSection />

      <About />

      <FAQ />

      <Contact />



      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-lg shadow-md flex flex-col items-center"
          >
            <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
            <Button
              variant="outline"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              View Details
            </Button>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default Home;
