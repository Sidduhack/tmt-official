import React from 'react';
import Form from '../components/ui/Form';
import { Mail, Phone, MapPin, BrandLinkedin, BrandTwitter, BrandGithub } from 'tabler-icons-react';

const Contact: React.FC = () => {
  const handleSubmit = async (data: Record<string, string>) => {
    // Handle form submission
    console.log('Form submitted:', data);
    // In production: send to API
    return new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-surface rounded-xl p-8">
            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
            <Form onSubmit={handleSubmit} />
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-semibold mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-primary" />
                  <a href="mailto:contact@tmtofficial.com" className="hover:text-primary transition-colors">
                    contact@tmtofficial.com
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone
