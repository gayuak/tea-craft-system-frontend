import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import {useState} from "react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        service: 'general'
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const offices = [
        {
            city: "Kandy Factory",
            address: "Golden Leaf Tea Estate, Peradeniya Road",
            zipCode: "Kandy 20000, Sri Lanka",
            phone: "+94 81 234 5678",
            email: "kandy@goldenleaftea.lk",
            hours: "Mon-Sat: 6AM-6PM IST"
        },
        {
            city: "Nuwara Eliya Processing Unit",
            address: "High Country Tea Gardens, Nanu Oya",
            zipCode: "Nuwara Eliya 22200, Sri Lanka",
            phone: "+94 52 987 6543",
            email: "nuwaraeliya@goldenleaftea.lk",
            hours: "Mon-Sat: 5AM-5PM IST"
        },
        {
            city: "Colombo Sales Office",
            address: "Tea Exporters Building, Fort",
            zipCode: "Colombo 01, Sri Lanka",
            phone: "+94 11 765 4321",
            email: "colombo@goldenleaftea.lk",
            hours: "Mon-Fri: 8AM-5PM IST"
        }
    ];

    const contactMethods = [
        {
            icon: Phone,
            title: "Phone Support",
            description: "Speak directly with our tea experts",
            value: "+94 81 234 5678",
            action: "Call Now"
        },
        {
            icon: Mail,
            title: "Email Us",
            description: "Send us your tea orders and inquiries",
            value: "info@goldenleaftea.lk",
            action: "Send Email"
        },
        {
            icon: MessageCircle,
            title: "WhatsApp",
            description: "Quick communication via WhatsApp",
            value: "+94 77 123 4567",
            action: "Start Chat"
        }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock form submission
        console.log('Form submitted:', formData);
        setIsSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
                service: 'general'
            });
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Contact Golden Leaf Tea</h1>
                    <p className="text-xl text-gray-700 leading-relaxed">
                        We'd love to hear from you. Whether you're interested in our teas, bulk orders, or partnerships,
                        our team is here to help.
                    </p>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        {contactMethods.map((method, index) => (
                            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                    <method.icon className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{method.title}</h3>
                                <p className="text-gray-600 mb-3">{method.description}</p>
                                <p className="text-green-600 font-semibold mb-4">{method.value}</p>
                                <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                    {method.action}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form and Locations */}
            <section className="py-20 px-4 bg-white/30 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 shadow-lg">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>

                            {isSubmitted ? (
                                <div className="text-center py-8">
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                        <Send className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
                                    <p className="text-gray-600">Thank you for contacting us. We'll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="Your full name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Inquiry Type</label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        >
                                            <option value="general">General Inquiry</option>
                                            <option value="bulk-orders">Bulk Orders</option>
                                            <option value="export">Export Inquiries</option>
                                            <option value="factory-tour">Factory Tour</option>
                                            <option value="partnership">Partnership</option>
                                            <option value="quality">Quality Concerns</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="Brief description of your inquiry"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            placeholder="Tell us about your tea requirements, quantities needed, or any other details..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        onClick={handleSubmit}
                                        className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                                    >
                                        <Send className="w-5 h-5" />
                                        <span>Send Message</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Locations */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Locations</h2>
                            <div className="space-y-6">
                                {offices.map((office, index) => (
                                    <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-4">{office.city}</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-start space-x-3">
                                                <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
                                                <div>
                                                    <p className="text-gray-700">{office.address}</p>
                                                    <p className="text-gray-700">{office.zipCode}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Phone className="w-5 h-5 text-green-600" />
                                                <span className="text-gray-700">{office.phone}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Mail className="w-5 h-5 text-green-600" />
                                                <span className="text-gray-700">{office.email}</span>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <Clock className="w-5 h-5 text-green-600" />
                                                <span className="text-gray-700">{office.hours}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">What is your minimum order quantity for bulk purchases?</h3>
                            <p className="text-gray-700">Our minimum order quantity is 100kg for bulk purchases. For smaller quantities, please contact our retail partners.</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Do you offer factory tours?</h3>
                            <p className="text-gray-700">Yes! We offer guided factory tours every weekday at 10 AM and 2 PM. Please book in advance through our contact form or phone.</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">What certifications do your teas have?</h3>
                            <p className="text-gray-700">Our teas are certified organic, fair trade, and meet international food safety standards including HACCP and ISO 22000.</p>
                        </div>
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Can you provide custom tea blends?</h3>
                            <p className="text-gray-700">Absolutely! Our master tea blenders can create custom blends based on your specifications. Please share your requirements with us.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;