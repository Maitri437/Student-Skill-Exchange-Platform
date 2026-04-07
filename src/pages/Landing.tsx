import { Link } from 'react-router-dom';
import { Users, Award, TrendingUp, ArrowRight, CheckCircle, BookOpen } from 'lucide-react';

export function Landing() {
  const features = [
    {
      icon: Users,
      title: 'Connect with Peers',
      description: 'Find students with complementary skills and build meaningful learning partnerships.',
    },
    {
      icon: BookOpen,
      title: 'Share Your Knowledge',
      description: 'Teach what you know best and help others while reinforcing your own expertise.',
    },
    {
      icon: Award,
      title: 'Learn New Skills',
      description: 'Discover skills you want to learn from experienced peers in your community.',
    },
    {
      icon: TrendingUp,
      title: 'Track Progress',
      description: 'Monitor your skill exchanges and watch your knowledge base grow over time.',
    },
  ];

  const benefits = [
    'Free skill exchange platform for students',
    'Secure authentication and data protection',
    'Easy-to-use interface designed for students',
    'Connect with students from your university',
    'Build your academic network',
    'Learn at your own pace',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
          <div className="text-center">
            
            {/* Professional Hero Image Replacement */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* Decorative glow effect behind the image */}
                <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-20 rounded-full"></div>
                <img 
                  src="/hero-image.png" 
                  alt="SkillSwap Professional Learning" 
                  className="relative w-full max-w-xl h-auto object-contain drop-shadow-2xl rounded-2xl transform transition-transform hover:scale-105 duration-500"
                />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Share Skills,
              <span className="block bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Build Community
              </span>
            </h1>

            {/* Subtext Description */}
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              SkillSwap connects students who want to learn with those who want to teach.
              Exchange knowledge, grow together, and build lasting academic connections.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all border-2 border-gray-200 hover:border-gray-300 shadow-md flex items-center justify-center"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start exchanging skills in three simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Create Your Profile</h3>
              <p className="text-gray-600 leading-relaxed">
                Sign up and add the skills you can teach and the skills you want to learn
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Find Your Match</h3>
              <p className="text-gray-600 leading-relaxed">
                Browse through student profiles and discover peers with complementary skills
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl text-white text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Start Exchanging</h3>
              <p className="text-gray-600 leading-relaxed">
                Send exchange requests and begin your collaborative learning journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features List Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Features Built for Students</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to connect, learn, and grow
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-blue-100"
              >
                <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits and Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose SkillSwap?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join hundreds of students who are already exchanging skills and building
                stronger academic communities. SkillSwap makes peer-to-peer learning simple,
                secure, and effective.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <div className="bg-white rounded-xl p-6 shadow-lg mb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Sarah Johnson</div>
                    <div className="text-sm text-gray-500">Computer Science</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "SkillSwap helped me learn web development from a senior student while I
                  taught them data structures. It's a win-win!"
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Michael Chen</div>
                    <div className="text-sm text-gray-500">Business Administration</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "Found amazing peers to exchange language skills with. The platform is
                  intuitive and makes connecting easy!"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join SkillSwap today and discover the power of peer-to-peer learning
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
          >
            <span>Create Free Account</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}