import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import productsDisplay from "@/assets/products-display.png";

const features = [
  "High-quality ceramic refractory materials",
  "Customized solutions for industrial needs",
  "Proven durability and reliability",
  "Cost-effective pricing",
  "Expert technical support",
  "Fast delivery across India",
];

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Why Choose Manish Enterprise?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              With decades of experience in the ceramic refractory industry, we deliver exceptional quality products that meet the highest standards of industrial applications.
            </p>
            
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Card className="bg-primary text-primary-foreground border-0">
              <CardContent className="p-6">
                <p className="text-lg font-medium mb-2">Our Mission</p>
                <p className="text-primary-foreground/90">
                  To provide innovative, reliable, and cost-effective ceramic refractory solutions that empower industries to achieve operational excellence and sustainable growth.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src={productsDisplay} 
                alt="Manish Enterprise Products" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
