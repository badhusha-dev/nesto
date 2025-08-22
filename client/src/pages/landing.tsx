import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Search, ShoppingBag, Users, Utensils, Heart } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-50 to-coral-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
                <Home className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-gray-900">Nesto</span>
            </div>
            
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="bg-coral-500 hover:bg-coral-600 text-white"
              data-testid="button-login"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Everything at your nest
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Order from restaurants, grocery stores, and local businesses. Fast delivery to your doorstep with our subscription plans.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto mb-12">
              <div className="flex items-center bg-white rounded-lg px-4 py-3 shadow-lg flex-1 w-full">
                <Search className="text-coral-500 mr-3 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Search for restaurants, groceries..." 
                  className="outline-none flex-1 text-gray-700"
                  data-testid="input-search"
                />
              </div>
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="bg-coral-500 hover:bg-coral-600 text-white px-8 py-3 rounded-lg font-semibold"
                data-testid="button-find-now"
              >
                Find Now
              </Button>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Delicious food delivery spread" 
              className="rounded-xl shadow-2xl mx-auto max-w-2xl w-full" 
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What we deliver</h2>
            <p className="text-lg text-gray-600">From meals to essentials, we've got everything you need</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer border-coral-200 hover:border-coral-400">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Utensils className="text-coral-600 w-8 h-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Food</h3>
                <p className="text-sm text-gray-600">Restaurants & Fast Food</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer border-coral-200 hover:border-coral-400">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <ShoppingBag className="text-coral-600 w-8 h-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Groceries</h3>
                <p className="text-sm text-gray-600">Fresh & Pantry Items</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer border-coral-200 hover:border-coral-400">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-coral-600 w-8 h-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Snacks</h3>
                <p className="text-sm text-gray-600">Treats & Beverages</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer border-coral-200 hover:border-coral-400">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-coral-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="text-coral-600 w-8 h-8" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Essentials</h3>
                <p className="text-sm text-gray-600">Health & Household</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why choose Nesto?</h2>
            <p className="text-lg text-gray-600">The best delivery experience for customers and vendors</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 border-coral-200">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-coral-100 rounded-lg mb-4 flex items-center justify-center">
                  <Home className="text-coral-600 w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">One-stop platform</h3>
                <p className="text-gray-600">Food, groceries, and essentials all in one app</p>
              </CardContent>
            </Card>

            <Card className="p-6 border-coral-200">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-coral-100 rounded-lg mb-4 flex items-center justify-center">
                  <Users className="text-coral-600 w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Affordable subscriptions</h3>
                <p className="text-gray-600">Save on delivery with our flexible plans</p>
              </CardContent>
            </Card>

            <Card className="p-6 border-coral-200">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-coral-100 rounded-lg mb-4 flex items-center justify-center">
                  <ShoppingBag className="text-coral-600 w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Local businesses</h3>
                <p className="text-gray-600">Supporting vendors in rural and urban areas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-coral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-xl text-coral-100 mb-8">Join thousands of customers and vendors on Nesto</p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-white text-coral-600 hover:bg-coral-50 px-8 py-4 text-lg font-semibold rounded-lg"
            data-testid="button-join-now"
          >
            Join Nesto Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-coral-500 rounded-lg flex items-center justify-center">
                <Home className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold">Nesto</span>
            </div>
            <p className="text-gray-400 mb-4">Everything at your nest.</p>
            <p className="text-sm text-gray-500">© 2025 Nesto. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
