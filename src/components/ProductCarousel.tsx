import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const productImages = [
  { src: product1, alt: "Ceramic Refractory Balls" },
  { src: product2, alt: "Refractory Ceramic Bricks" },
  { src: product3, alt: "Refractory Ceramic Parts" },
  { src: product4, alt: "Industrial Furnace Application" },
  { src: product5, alt: "Ceramic Fiber Products" },
  { src: product6, alt: "Ceramic Foam Filters" },
];

const ProductCarousel = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Product Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            High-quality ceramic refractory solutions for industrial applications
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel 
            className="w-full" 
            opts={{ align: "start", loop: true }}
            plugins={[
              Autoplay({
                delay: 3000,
              }),
            ]}
          >
            <CarouselContent>
              {productImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-0">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-64 object-cover"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
