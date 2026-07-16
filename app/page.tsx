'use client';

import { useState } from 'react';
import Link from 'next/link';
import { UserPlus, Users, Shield, Coffee, ArrowRight, Star } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-soft sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-hicaa-primary" />
              <span className="text-2xl font-bold text-hicaa-dark">HICAA</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-600 hover:text-hicaa-primary transition-colors">
                Features
              </Link>
              <Link href="#about" className="text-gray-600 hover:text-hicaa-primary transition-colors">
                About
              </Link>
              <Link href="/register" className="btn-primary">
                Register Member
              </Link>
            </div>
            
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
              </div>
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-2">
              <Link href="#features" className="block py-2 text-gray-600 hover:text-hicaa-primary">
                Features
              </Link>
              <Link href="#about" className="block py-2 text-gray-600 hover:text-hicaa-primary">
                About
              </Link>
              <Link href="/register" className="block py-2 btn-primary text-center">
                Register Member
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-hicaa-primary to-hicaa-secondary p-4 rounded-2xl shadow-xl">
                <Coffee className="h-16 w-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-hicaa-dark mb-6">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-hicaa-primary to-hicaa-secondary bg-clip-text text-transparent">
                HICAA
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional member registration system designed for modern businesses. 
              Manage your members with ease, security, and style.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn-primary text-lg px-8 py-4">
                <UserPlus className="inline-block mr-2 h-5 w-5" />
                Register New Member
                <ArrowRight className="inline-block ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-hicaa-dark mb-4">
              Why Choose HICAA?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Modern, secure, and user-friendly member management system
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card fade-in">
              <div className="card-body text-center">
                <div className="bg-hicaa-primary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <UserPlus className="h-8 w-8 text-hicaa-primary" />
                </div>
                <h3 className="text-xl font-semibold text-hicaa-dark mb-3">
                  Easy Registration
                </h3>
                <p className="text-gray-600">
                  Streamlined registration process with comprehensive member information collection
                </p>
              </div>
            </div>
            
            <div className="card fade-in">
              <div className="card-body text-center">
                <div className="bg-hicaa-secondary/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-hicaa-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-hicaa-dark mb-3">
                  Secure & Reliable
                </h3>
                <p className="text-gray-600">
                  Built-in security checks prevent duplicate registrations and ensure data integrity
                </p>
              </div>
            </div>
            
            <div className="card fade-in">
              <div className="card-body text-center">
                <div className="bg-hicaa-accent/10 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-hicaa-accent" />
                </div>
                <h3 className="text-xl font-semibold text-hicaa-dark mb-3">
                  Admin Dashboard
                </h3>
                <p className="text-gray-600">
                  Powerful admin panel with filtering, search, and comprehensive member management
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-hicaa-dark mb-6">
                Professional Member Management
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                HICAA provides a comprehensive solution for managing your members with 
                modern technology and professional design. Our system ensures data security, 
                prevents duplicate registrations, and provides powerful admin tools.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-hicaa-primary" />
                  <span className="text-gray-700">Duplicate prevention system</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-hicaa-primary" />
                  <span className="text-gray-700">Advanced filtering and search</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-hicaa-primary" />
                  <span className="text-gray-700">Modern, responsive design</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-hicaa-primary" />
                  <span className="text-gray-700">Secure data handling</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-hicaa-primary/10 to-hicaa-secondary/10 p-8 rounded-2xl">
              <div className="text-center">
                <Coffee className="h-24 w-24 text-hicaa-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-hicaa-dark mb-2">
                  I'M A MILKTEA - ADDICTED
                </h3>
                <p className="text-gray-600">
                  Join the HICAA community and enjoy premium member benefits
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-hicaa-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Coffee className="h-8 w-8 text-hicaa-primary" />
              <span className="text-2xl font-bold">HICAA</span>
            </div>
            <p className="text-gray-300 mb-4">
              Professional Member Registration System
            </p>
            <p className="text-gray-400 text-sm">
              © 2024 HICAA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
