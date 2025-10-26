import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const products = [
  "Industrial Heaters",
  "Refractories High Alu. Bricks",
  "Castable Motors",
  "Ceramic Fibre",
  "S.S. Anchor",
  "Ceramic pipe bush",
  "Beads",
  "Muffle"
];

const Products = () => {
  return (
    <section id="products" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Products & Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive range of ceramic refractory solutions for all your industrial requirements
          </p>
        </div>

        <Card className="max-w-3xl mx-auto shadow-lg">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((product, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{product}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Products;
