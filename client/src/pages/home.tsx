import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/navbar";
import SubscriptionPlans from "@/components/subscription-plans";
import ProductCard from "@/components/product-card";
import { useQuery } from "@tanstack/react-query";
import { Utensils, ShoppingBag, Users, Heart, Search, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { type Vendor, type Product, type CartItem } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const { data: vendors = [] } = useQuery<Vendor[]>({
    queryKey: ['/api/vendors'],
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: cartItems = [] } = useQuery<CartItem[]>({
    queryKey: ['/api/cart'],
  });

  const categories = [
    { id: 'food', name: 'Food', icon: Utensils, description: 'Restaurants & Fast Food' },
    { id: 'groceries', name: 'Groceries', icon: ShoppingBag, description: 'Fresh & Pantry Items' },
    { id: 'snacks', name: 'Snacks', icon: Users, description: 'Treats & Beverages' },
    { id: 'essentials', name: 'Essentials', icon: Heart, description: 'Health & Household' },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredVendors = vendors.slice(0, 4);

  const cartItemCount = cartItems.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-coral-500 to-coral-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Welcome back, {user?.firstName || 'there'}!
                </h1>
                <p className="text-xl text-coral-100 mb-6">
                  Everything at your nest. Order from your favorite places.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center bg-white/10 rounded-lg px-4 py-3 backdrop-blur-sm flex-1">
                    <Search className="text-coral-100 mr-3 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search for restaurants, groceries..."
                      className="bg-transparent placeholder-coral-100 text-white outline-none flex-1"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      data-testid="input-search"
                    />
                  </div>
                  <Link href="/products">
                    <Button className="bg-white text-coral-600 hover:bg-coral-50" data-testid="button-browse">
                      Browse All
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="lg:text-right">
                <img 
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Delicious food delivery spread" 
                  className="rounded-xl shadow-2xl w-full max-w-md mx-auto lg:mx-0" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category Navigation */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(selectedCategory === category.id ? "" : category.id)}
                    className={`text-center p-4 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-coral-100 border-2 border-coral-300'
                        : 'hover:bg-coral-50 border-2 border-transparent'
                    }`}
                    data-testid={`button-category-${category.id}`}
                  >
                    <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <IconComponent className="text-coral-600 w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="browse" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 max-w-md">
              <TabsTrigger value="browse" data-testid="tab-browse">Browse</TabsTrigger>
              <TabsTrigger value="subscription" data-testid="tab-subscription">Subscription</TabsTrigger>
              <TabsTrigger value="orders" data-testid="tab-orders">Orders</TabsTrigger>
            </TabsList>

            <TabsContent value="browse" className="space-y-8">
              {/* Featured Products */}
              {filteredProducts.length > 0 && (
                <section>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedCategory ? `${categories.find(c => c.id === selectedCategory)?.name} Products` : 'Featured Products'}
                    </h2>
                    <Link href="/products">
                      <Button variant="outline" data-testid="button-view-all-products">View All</Button>
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredProducts.slice(0, 8).map((product: any) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>
              )}

              {/* Popular Vendors */}
              <section>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Popular Near You</h2>
                  <Button variant="outline" data-testid="button-view-all-vendors">View All</Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredVendors.map((vendor: any) => (
                    <Card key={vendor.id} className="hover:shadow-xl transition-shadow cursor-pointer" data-testid={`card-vendor-${vendor.id}`}>
                      <div className="aspect-w-16 aspect-h-9">
                        <img 
                          src={vendor.imageUrl || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"} 
                          alt={vendor.name}
                          className="w-full h-48 object-cover rounded-t-lg" 
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{vendor.name}</h3>
                          <div className="flex items-center">
                            <span className="text-yellow-400 mr-1">★</span>
                            <span className="text-sm text-gray-600">{vendor.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2 capitalize">
                          {vendor.category} • {vendor.deliveryTime} min • ${vendor.deliveryFee} delivery
                        </p>
                        <div className="flex items-center">
                          <span className="bg-coral-100 text-coral-800 text-xs px-2 py-1 rounded-full">
                            {user?.subscriptionTier !== 'free' ? 'Free delivery' : `$${vendor.deliveryFee} delivery`}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            </TabsContent>

            <TabsContent value="subscription">
              <SubscriptionPlans />
            </TabsContent>

            <TabsContent value="orders">
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Order History</h2>
                  <p className="text-gray-600">Your recent orders will appear here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Shopping Cart FAB */}
      {cartItemCount > 0 && (
        <Link href="/cart">
          <Button 
            className="fixed bottom-4 right-4 z-40 bg-coral-500 hover:bg-coral-600 w-16 h-16 rounded-full shadow-lg"
            data-testid="button-cart"
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-coral-700 rounded-full text-xs flex items-center justify-center text-white">
              {cartItemCount}
            </span>
          </Button>
        </Link>
      )}
    </div>
  );
}
