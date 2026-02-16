import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    title: 'Safety Signs',
    description: 'OSHA-compliant safety and warning signs',
    image: 'https://images.unsplash.com/photo-1768391548073-afe6a7255b8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZldHklMjB3YXJuaW5nJTIwc2lnbnMlMjBpbmR1c3RyaWFsfGVufDF8fHx8MTc3MDg4MjU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: 2,
    title: 'Custom Office Signs',
    description: 'Professional branded workplace signage',
    image: 'https://images.unsplash.com/photo-1758691737535-57edd2a11d73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBvZmZpY2UlMjBzaWduYWdlJTIwbW9kZXJufGVufDF8fHx8MTc3MDg4MjU2NXww&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 3,
    title: 'Instructional Boards',
    description: 'Clear operational and procedural signage',
    image: 'https://images.unsplash.com/photo-1758520145175-aa3b593b81af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0cnVjdGlvbmFsJTIwYm9hcmQlMjB3b3JrcGxhY2V8ZW58MXx8fHwxNzcwODgyNTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 4,
    title: 'Hazard Signs',
    description: 'High-visibility warning and caution signs',
    image: 'https://images.unsplash.com/photo-1759803516315-c022bae806bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXphcmQlMjB3YXJuaW5nJTIwc2lnbnMlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzcwODgyNTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Welcome back! Ready for a new bulk order?
            </h1>
            <p className="text-white/90 text-lg mb-6">
              Configure your custom signage with your company logo, select materials, and get instant bulk pricing.
            </p>
            <Link
              to="/store/configurator"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg transition-colors"
            >
              Quick Start
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Category Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
            Browse Sign Categories
          </h2>
          <p className="text-muted-foreground">
            Select a category to start your bulk order
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to="/store/configurator"
              className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {category.popular && (
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm">
                    Popular
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-primary mb-2">
                  {category.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {category.description}
                </p>
                <div className="mt-4 flex items-center text-accent group-hover:gap-2 transition-all">
                  <span className="text-sm font-medium">Start Order</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-3xl font-bold text-primary mb-2">150+</div>
            <div className="text-muted-foreground">Sign Templates</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-3xl font-bold text-primary mb-2">24-48h</div>
            <div className="text-muted-foreground">Production Time</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="text-3xl font-bold text-primary mb-2">Free</div>
            <div className="text-muted-foreground">Bulk Shipping</div>
          </div>
        </div>
      </div>
    </div>
  );
}
