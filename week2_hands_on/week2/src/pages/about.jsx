import { Link } from "react-router-dom";

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    bio: "Book enthusiast with 10+ years in digital publishing",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Sarah Miller",
    role: "Lead Developer",
    bio: "Full-stack developer passionate about building intuitive reading experiences",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b786d4d9?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "David Chen",
    role: "Content Curator",
    bio: "Former librarian specializing in literary collections",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Maria Garcia",
    role: "UI/UX Designer",
    bio: "Creating beautiful interfaces for book lovers",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
];

const features = [
  {
    title: "Vast Collection",
    description:
      "Access millions of books from classic literature to modern bestsellers",
  },
  {
    title: "Personalized Recommendations",
    description: "AI-powered suggestions based on your reading preferences",
  },
  {
    title: "Digital Library",
    description: "Save, organize, and track your reading progress",
  },
  {
    title: "Community Reviews",
    description: "Share insights and discover what others are reading",
  },
  {
    title: "Learning Resources",
    description: "Study guides, author biographies, and literary analysis",
  },
  {
    title: "Global Access",
    description: "Available in multiple languages and accessible worldwide",
  },
];

const stats = [
  { label: "Books in Collection", value: "2.5M+" },
  { label: "Active Readers", value: "500K+" },
  { label: "Daily Reads", value: "50K+" },
  { label: "Countries", value: "150+" },
];
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Sparkles icon using emoji */}
            <div className="text-5xl mb-6">✨</div>
            <h1 className="text-5xl font-bold text-white mb-6">
              Welcome to <span className="text-yellow-300">BookHub</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Your ultimate digital companion for discovering, organizing, and
              enjoying books from around the world. We're on a mission to make
              reading more accessible and enjoyable for everyone.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/"
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Start Reading
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover features designed to enhance your reading experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl mb-4">
                  {index === 0 && "📚"}
                  {index === 1 && "💖"}
                  {index === 2 && "📖"}
                  {index === 3 && "👥"}
                  {index === 4 && "🎓"}
                  {index === 5 && "🌍"}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            To connect readers with the books they love and foster a global
            community of passionate readers, while preserving literary heritage
            for future generations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Reading community"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose BookHub?
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">
                  ✓
                </div>
                <p className="ml-3 text-lg text-gray-600">
                  <span className="font-semibold">Free Access:</span> No
                  subscription fees for basic features
                </p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">
                  ✓
                </div>
                <p className="ml-3 text-lg text-gray-600">
                  <span className="font-semibold">Ad-Free Experience:</span>{" "}
                  Focus on reading without distractions
                </p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">
                  ✓
                </div>
                <p className="ml-3 text-lg text-gray-600">
                  <span className="font-semibold">Privacy First:</span> We never
                  sell your reading data
                </p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 text-green-500 mt-1">
                  ✓
                </div>
                <p className="ml-3 text-lg text-gray-600">
                  <span className="font-semibold">Accessibility:</span> Designed
                  for all readers, including screen readers
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to making reading better for
              everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Community First
            </h3>
            <p className="text-gray-600">
              We believe in building a supportive reading community where
              everyone can share their love for books.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="text-4xl mb-4">🔓</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Open Access
            </h3>
            <p className="text-gray-600">
              Knowledge should be accessible to all. We work with publishers to
              make content available to everyone.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Innovation
            </h3>
            <p className="text-gray-600">
              Continuously improving the reading experience through technology
              and user feedback.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Reading Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of readers who have already discovered their next
            favorite book.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Sign Up Free
            </Link>
            <Link
              to="/books"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              Browse Books
            </Link>
          </div>
          <p className="mt-8 text-blue-100">
            No credit card required • Free forever plan available
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">
              © {new Date().getFullYear()} BookHub. All rights reserved.
            </p>
            <p className="text-sm">
              Built with ❤️ for book lovers everywhere |
              <Link to="/privacy" className="ml-2 hover:text-white">
                Privacy Policy
              </Link>{" "}
              •
              <Link to="/terms" className="ml-2 hover:text-white">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
