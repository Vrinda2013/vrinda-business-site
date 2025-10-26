import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Send, ArrowLeft, Package, ShoppingCart, Trash2, Plus, ShoppingBag, MessageSquare, Mail, Phone } from "lucide-react";
import { z } from "zod";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import ht1 from "@/assets/high-temperature-ceramic-tubes.jpeg";
import ht2 from "@/assets/images.jpg";
import ht3 from "@/assets/high-temperature-ceramic-fiber-tube2fc09855-5d20-4e2e-bb25-eb711a50bed6.jpg";
import product3 from "@/assets/product-3.jpg";
import ign1 from "@/assets/ignition-rod-500x500.jpg";
import ign2 from "@/assets/p71.jpg";
import product4 from "@/assets/product-4.jpg";
import cp1 from "@/assets/ceramic-tubes.jpg";
import cp2 from "@/assets/ceramic-pipe.jpg";
import cp3 from "@/assets/ceramic-pipes-tubes-190.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import muffle1 from "@/assets/furnaces-ceramic-muffle-500x500.jpg";
import muffle2 from "@/assets/Ceramic-Muffle-Square-Tubes..jpg";
import bead1 from "@/assets/15-mm-high-boiling-point-round-steatite-ceramic-beads-for-industrial-use-047.jpg";
import bead2 from "@/assets/porcelian-ceramic-beads-500x500.jpg";
import heater1 from "@/assets/industrial-ceramic-heater-500x500.jpg";
import heater2 from "@/assets/industrial heater2.jpg";

const orderSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than 15 digits"),
  paymentMethod: z.string().min(1, "Please select a payment method"),
  message: z.string().trim().max(1000, "Message must be less than 1000 characters").optional(),
});

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than 15 digits"),
  message: z.string().trim().max(1000, "Message must be less than 1000 characters").optional(),
});

interface CartItem {
  id: string;
  name: string;
  price?: number;
  image: string;
  quantity: number;
}

interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  specifications: {
    label: string;
    value: string;
  }[];
  price: number;
  image: string | string[];
  category: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Industrial Heaters",
    description: "High-performance industrial heating solutions",
    detailedDescription: "Our industrial heaters are designed for extreme environments and deliver consistent, reliable heat distribution. Built with premium materials to ensure longevity and efficiency, these heaters are perfect for various industrial applications including metal processing, chemical manufacturing, and more.",
    specifications: [
      { label: "Temperature Range", value: "Up to 1600°C" },
      { label: "Power Rating", value: "10-50 kW" },
      { label: "Material", value: "High-grade alloy" },
      { label: "Warranty", value: "2 Years" },
      { label: "Application", value: "Metal Processing, Chemical" },
    ],
    price: 15000,
  // Use both heater images for this product (imported from src/assets)
  image: [heater1, heater2],
    category: "Heating Equipment",
  },
  {
    id: "2",
    name: "High Temp. Ceramic Tube",
    description: "High-temperature ceramic tubes for industrial use",
    detailedDescription: "Our high-temperature ceramic tubes are engineered for demanding industrial applications. Made from advanced ceramic materials, these tubes offer excellent thermal stability, chemical resistance, and electrical insulation properties. Suitable for heating elements, thermocouples, and various industrial processes.",
    specifications: [
      { label: "Max Temperature", value: "1800°C" },
      { label: "Material", value: "Alumina 99.7%" },
      { label: "Diameter", value: "10-100 mm" },
      { label: "Length", value: "Custom (up to 2000 mm)" },
      { label: "Application", value: "Thermocouple, Heating Element" },
    ],
    price: 9500,
    image: [ht1, ht2, ht3],
    category: "Ceramic Components",
  },
  {
    id: "3",
    name: "Ignition Rod & Muffels",
    description: "Ignition rods and muffles for heating applications",
    detailedDescription: "High-quality ignition rods and muffles suitable for industrial heaters and kilns. Built to withstand high temperatures and ensure reliable ignition and thermal performance.",
    specifications: [
      { label: "Material", value: "Ceramic/Alloy" },
      { label: "Temperature Rating", value: "Up to 1400°C" },
      { label: "Length", value: "Varies" },
      { label: "Application", value: "Ignition, Heating Systems" },
      { label: "Package", value: "Single/Set" },
    ],
    price: 12000,
    image: [ign1, ign2],
    category: "Accessories",
  },
  {
    id: "4",
    name: "Ceramic pipe",
    description: "Heat-resistant ceramic pipes for industrial applications",
    detailedDescription: "High-quality ceramic pipes and tubes designed for excellent thermal stability and chemical resistance. Suitable for furnace components, thermocouple protection, and electric heaters.",
    specifications: [
      { label: "Max Temperature", value: "1800°C" },
      { label: "Material", value: "Alumina/Advanced Ceramics" },
      { label: "Diameter", value: "Various" },
      { label: "Length", value: "Custom" },
      { label: "Application", value: "Furnace Components, Tubes" },
    ],
    price: 6500,
    image: [cp1, cp2, cp3],
    category: "Ceramic Components",
  },
  {
    id: "5",
    name: "Muffle",
    description: "Ceramic muffles for high-temperature furnaces",
    detailedDescription: "High-quality ceramic muffles and furnace components designed for extreme temperature resistance and durability. Suitable for use in kilns, furnaces, and other high-heat industrial applications.",
    specifications: [
      { label: "Material", value: "High-grade ceramic" },
      { label: "Temperature Rating", value: "Up to 1600°C" },
      { label: "Typical Size", value: "Varies" },
      { label: "Application", value: "Furnace, Kiln" },
      { label: "Finish", value: "Unglazed/Finished" },
    ],
    price: 3500,
    image: [muffle1, muffle2],
    category: "Accessories",
  },
  {
    id: "6",
    name: "Beads",
    description: "High-quality ceramic beads for industrial use",
    detailedDescription: "Porcelain and steatite ceramic beads suitable for grinding, insulation, and high-temperature applications. Available in multiple sizes and materials to meet industrial requirements.",
    specifications: [
      { label: "Material", value: "Porcelain / Steatite" },
      { label: "Diameter", value: "Various (e.g., 15 mm)" },
      { label: "Temperature Rating", value: "High boiling point" },
      { label: "Application", value: "Grinding, Insulation, High-temp uses" },
      { label: "Package", value: "Bulk / Bags" },
    ],
    price: 9500,
    image: [bead1, bead2],
    category: "Ceramic Components",
  },
];

const Order = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMethod: "",
    message: "",
  });
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showPriceDialog, setShowPriceDialog] = useState(false);
  const [priceInquiryProduct, setPriceInquiryProduct] = useState<Product | null>(null);
  // Thumbnail size control for cart items: allows runtime adjustment
  const [thumbSize, setThumbSize] = useState<'small' | 'medium' | 'large'>('medium');

  // Derive responsive Tailwind classes from the selected size.
  const thumbClass =
    thumbSize === 'small'
      ? 'w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12'
      : thumbSize === 'large'
      ? 'w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16'
      : 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14';


  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
      toast({
        title: "Updated cart",
        description: `${product.name} quantity increased`,
      });
    } else {
      const img = Array.isArray(product.image) ? product.image[0] : product.image;
      setCart([...cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: img,
        quantity: 1,
      }]);
      toast({
        title: "Added to cart",
        description: `${product.name} added to your cart`,
      });
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
    toast({
      title: "Removed from cart",
      description: "Item removed successfully",
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + ((item.price ?? 0) * item.quantity), 0);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (cart.length === 0) {
        toast({
          title: "Cart is empty",
          description: "Please add items to your cart before placing an order",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      const validatedData = orderSchema.parse(formData);
      
      // Build items list without prices (prices are not shown publicly)
      const itemsList = cart
        .map((item, idx) => `%0A${idx + 1}. *${encodeURIComponent(item.name)}* x ${item.quantity}`)
        .join('');

      // We intentionally do not include numeric totals in the outbound message.
      const whatsappMessage = `*New Order*%0A%0A*Customer Details:*%0A*Name:* ${encodeURIComponent(validatedData.name)}%0A*Email:* ${encodeURIComponent(validatedData.email)}%0A*Phone:* ${encodeURIComponent(validatedData.phone)}%0A*Payment Method:* ${encodeURIComponent(validatedData.paymentMethod)}%0A%0A*Order Items:*${itemsList}${validatedData.message ? `%0A%0A*Additional Notes:* ${encodeURIComponent(validatedData.message)}` : ''}`;
      
      window.open(`https://wa.me/919428508692?text=${whatsappMessage}`, '_blank');
      
      toast({
        title: "Success!",
        description: "Opening WhatsApp to complete your order.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        paymentMethod: "",
        message: "",
      });
      setCart([]);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendInquiry = async () => {
    setIsLoading(true);

    try {
      const validatedData = inquirySchema.parse({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });
      
      const whatsappMessage = `*General Inquiry*%0A%0A*Name:* ${encodeURIComponent(validatedData.name)}%0A*Email:* ${encodeURIComponent(validatedData.email)}%0A*Phone:* ${encodeURIComponent(validatedData.phone)}${validatedData.message ? `%0A%0A*Message:* ${encodeURIComponent(validatedData.message)}` : ''}`;
      
      window.open(`https://wa.me/919428508692?text=${whatsappMessage}`, '_blank');
      
      toast({
        title: "Success!",
        description: "Opening WhatsApp to send your inquiry.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        paymentMethod: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handlePriceInquiry = (product: Product, method: 'email' | 'phone') => {
    if (method === 'email') {
      window.location.href = `mailto:ceratech@example.com?subject=Price Inquiry for ${encodeURIComponent(product.name)}&body=Hi, I would like to know the price for ${encodeURIComponent(product.name)}.`;
    } else {
      const message = `Hi, I would like to know the price for *${encodeURIComponent(product.name)}*`;
      window.open(`https://wa.me/919428508692?text=${message}`, '_blank');
    }
    setShowPriceDialog(false);
    setPriceInquiryProduct(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-12">
          <div className="container mx-auto px-4">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <ShoppingBag className="h-6 w-6 text-primary-foreground" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold">Our Products</h1>
              </div>
              <p className="text-xl text-primary-foreground/90">
                Browse our catalog and add items to your cart, or send us a general inquiry
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-12 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {products.map((product) => (
                <Card 
                  key={product.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => { setSelectedProduct(product); setSelectedImageIndex(0); }}
                >
                  <div className="aspect-square overflow-hidden bg-muted">
                        <img 
                          src={Array.isArray(product.image) ? product.image[0] : product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setPriceInquiryProduct(product);
                          setShowPriceDialog(true);
                        }}
                        className="text-2xl font-bold text-accent hover:text-accent/80 transition-colors underline decoration-dotted"
                      >
                        Ask Price
                      </button>
                      <span className="text-sm text-muted-foreground">per unit</span>
                    </div>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }} 
                      className="w-full"
                      variant="default"
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Product Detail Dialog */}
            <Dialog open={selectedProduct !== null} onOpenChange={(open) => !open && setSelectedProduct(null)}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                {selectedProduct && (
                  <div className="space-y-6">
                    <DialogHeader>
                      <DialogTitle className="text-3xl font-bold">{selectedProduct.name}</DialogTitle>
                      <DialogDescription className="text-base">{selectedProduct.description}</DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Product Image */}
                      <div className="space-y-4">
                        <div className="aspect-square w-full overflow-hidden rounded-lg border bg-muted">
                          {/* show selected image (support array or string) */}
                          <img
                            src={Array.isArray(selectedProduct.image) ? selectedProduct.image[selectedImageIndex] : selectedProduct.image}
                            alt={selectedProduct.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Thumbnails when multiple images are available */}
                        {Array.isArray(selectedProduct.image) && (
                          <div className="flex items-center gap-3 overflow-x-auto py-2">
                            {selectedProduct.image.map((img, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setSelectedImageIndex(idx)}
                                aria-pressed={selectedImageIndex === idx}
                                aria-label={`Show image ${idx + 1}`}
                                className={`flex-shrink-0 rounded-md overflow-hidden border transition-shadow duration-150 focus:outline-none ${selectedImageIndex === idx ? 'ring-2 ring-accent border-accent' : 'border-border'}`}
                              >
                                <img src={img} alt={`${selectedProduct.name} ${idx + 1}`} className="w-20 h-20 sm:w-16 sm:h-16 md:w-20 md:h-20 object-cover" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Product Info */}
                      <div className="space-y-6">
                        {/* Price */}
                        <div className="border-b pb-4">
                          <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-accent">Ask Price</span>
                            <span className="text-muted-foreground">per unit</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">Contact us for pricing</p>
                        </div>
                        
                        {/* Category & Availability */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center py-2">
                            <span className="text-sm font-medium text-muted-foreground">Category</span>
                            <span className="text-sm font-semibold">{selectedProduct.category}</span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-sm font-medium text-muted-foreground">Availability</span>
                            <span className="text-sm font-semibold text-green-600">✓ In Stock</span>
                          </div>
                        </div>
                        
                        {/* Add to Cart Button */}
                        <Button 
                          onClick={() => {
                            addToCart(selectedProduct);
                            setSelectedProduct(null);
                          }} 
                          className="w-full"
                          size="lg"
                        >
                          <ShoppingCart className="h-5 w-5 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                    
                    {/* Detailed Description */}
                    <div className="border-t pt-6">
                      <h3 className="font-semibold text-xl mb-3">Product Description</h3>
                      <p className="text-muted-foreground leading-relaxed">{selectedProduct.detailedDescription}</p>
                    </div>
                    
                    {/* Specifications */}
                    <div className="border-t pt-6">
                      <h3 className="font-semibold text-xl mb-4">Technical Specifications</h3>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <div className="space-y-3">
                          {selectedProduct.specifications.map((spec, index) => (
                            <div 
                              key={index} 
                              className="flex justify-between items-center py-2 border-b border-border/50 last:border-0"
                            >
                              <span className="text-sm font-medium text-muted-foreground">{spec.label}</span>
                              <span className="text-sm font-semibold">{spec.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </section>

        {/* Cart & Checkout Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              
              {/* Cart Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-4">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="flex items-center gap-2">
                        <ShoppingCart className="h-5 w-5" />
                        Your Cart ({cart.length})
                      </CardTitle>
                      {/* Runtime control to adjust thumbnail size (small|medium|large) */}
                      <div className="flex items-center gap-2">
                        <label htmlFor="thumbSize" className="text-xs text-muted-foreground mr-1">Thumb</label>
                        <select
                          id="thumbSize"
                          value={thumbSize}
                          onChange={(e) => setThumbSize(e.target.value as 'small' | 'medium' | 'large')}
                          className="text-xs border px-2 py-1 rounded"
                        >
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                        </select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {cart.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                        <p>Your cart is empty</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cart.map((item) => (
                          <div key={item.id} className="flex gap-3 border-b pb-3 last:border-0">
                            <img src={item.image} alt={item.name} className={`${thumbClass} object-cover rounded`} />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{item.name}</p>
                              <p className="text-sm text-muted-foreground">Contact for price</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  -
                                </Button>
                                <span className="text-sm w-8 text-center">{item.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-6 w-6"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  +
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 ml-auto text-destructive"
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        <div className="pt-3 border-t">
                          <div className="flex justify-between items-center font-bold text-lg">
                            <span>Total:</span>
                            <span className="text-primary">Contact for price</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <Card className="shadow-xl">
                  <CardHeader className="border-b">
                    <CardTitle className="text-2xl">Complete Your Order</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Fill in your details to {cart.length > 0 ? "place your order" : "send an inquiry"}
                    </p>
                  </CardHeader>
                  <CardContent className="p-6">
                    <form onSubmit={handlePlaceOrder} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            maxLength={100}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            maxLength={255}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+91 XXXXXXXXXX"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                            maxLength={15}
                          />
                        </div>

                        {cart.length > 0 && (
                          <div className="space-y-2">
                            <Label htmlFor="payment">Payment Method *</Label>
                            <Select
                              value={formData.paymentMethod}
                              onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                              required={cart.length > 0}
                            >
                              <SelectTrigger id="payment">
                                <SelectValue placeholder="Select payment method" />
                              </SelectTrigger>
                              <SelectContent>
                                
                                <SelectItem value="Cash on Delivery">Cash on Delivery</SelectItem>
                                
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Additional Requirements (Optional)</Label>
                        <Textarea
                          id="message"
                          placeholder="Mention any specific requirements, technical specifications, delivery location, or questions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={4}
                          maxLength={1000}
                        />
                        <p className="text-xs text-muted-foreground">{formData.message.length}/1000 characters</p>
                      </div>

                      <div className="border-t pt-6 space-y-3">
                        {cart.length > 0 && (
                          <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                            {isLoading ? "Processing..." : "Place Order via WhatsApp"}
                            <ShoppingBag className="ml-2 h-5 w-5" />
                          </Button>
                        )}
                        
                        <Button 
                          type="button" 
                          size="lg" 
                          variant={cart.length > 0 ? "outline" : "default"}
                          className="w-full" 
                          onClick={handleSendInquiry}
                          disabled={isLoading}
                        >
                          {isLoading ? "Processing..." : "Send General Inquiry"}
                          <MessageSquare className="ml-2 h-5 w-5" />
                        </Button>

                        <p className="text-xs text-muted-foreground text-center">
                          By proceeding, you agree to be contacted via WhatsApp. 
                          We respect your privacy and will only use your information to process your request.
                        </p>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Price Inquiry Dialog */}
      <Dialog open={showPriceDialog} onOpenChange={setShowPriceDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Request Price Information</DialogTitle>
            <DialogDescription>
              {priceInquiryProduct && `How would you like to inquire about ${priceInquiryProduct.name}?`}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Button
              onClick={() => priceInquiryProduct && handlePriceInquiry(priceInquiryProduct, 'email')}
              className="w-full justify-start"
              variant="outline"
            >
              <Mail className="mr-2 h-5 w-5" />
              Send Email Inquiry
            </Button>
            <Button
              onClick={() => priceInquiryProduct && handlePriceInquiry(priceInquiryProduct, 'phone')}
              className="w-full justify-start"
              variant="outline"
            >
              <Phone className="mr-2 h-5 w-5" />
              WhatsApp / Call Us
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Order;
