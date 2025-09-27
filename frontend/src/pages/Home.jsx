import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, TrendingUp, Users, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';

const Home = () => {
  const features = [
    {
      icon: Activity,
      title: 'Track Symptoms',
      description: 'Log your health symptoms with detailed information and severity levels.'
    },
    {
      icon: Shield,
      title: 'Smart Suggestions',
      description: 'Get personalized health recommendations based on your symptoms.'
    },
    {
      icon: TrendingUp,
      title: 'Monitor Progress',
      description: 'Track your health trends and monitor symptom patterns over time.'
    },
    {
      icon: Users,
      title: 'Secure & Private',
      description: 'Your health data is encrypted and stored securely with complete privacy.'
    }
  ];

  const benefits = [
    'Easy-to-use symptom logging interface',
    'AI-powered health recommendations',
    'Comprehensive health tracking dashboard',
    'Secure and private data storage',
    'Mobile-responsive design',
    'Real-time health insights'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-health-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Take Control of Your
              <span className="text-primary-600"> Health</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Track your symptoms, get personalized health recommendations, and monitor your wellness journey with our comprehensive health tracking platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary text-lg px-8 py-3 inline-flex items-center space-x-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/login"
                className="btn-secondary text-lg px-8 py-3"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Health Tracking
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform provides comprehensive tools to help you understand and manage your health better.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-200">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Health Tracker?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform is designed with your health and privacy in mind. We provide powerful tools to help you track, understand, and improve your wellness.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-health-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-center">
                <Activity className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Start Your Health Journey
                </h3>
                <p className="text-gray-600 mb-6">
                  Join thousands of users who are already tracking their health and making informed decisions about their wellness.
                </p>
                <Link
                  to="/register"
                  className="btn-primary w-full text-center"
                >
                  Create Your Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Start tracking your symptoms today and get personalized health recommendations to improve your wellness.
          </p>
          <Link
            to="/register"
            className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center space-x-2"
          >
            <span>Get Started Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Activity className="h-8 w-8 text-primary-400" />
              <span className="text-2xl font-bold">HealthTracker</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering you to take control of your health and wellness journey.
            </p>
            <p className="text-sm text-gray-500">
              © 2024 Health Tracker. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
