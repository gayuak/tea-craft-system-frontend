import { Leaf, Wind, Thermometer, Package, Warehouse, Shield, ArrowRight, Check, Star } from 'lucide-react';
import {useState} from "react";

const Service = () => {
    const [activeService, setActiveService] = useState(0);

    const mainServices = [
        {
            id: 1,
            icon: Leaf,
            title: "Leaf Collection & Quality Analysis",
            shortDesc: "Real-time tracking and grading of fresh tea leaves.",
            fullDesc: "Our system digitizes the leaf collection process, ensuring traceability and quality from the moment the leaves are plucked. We use sensor technology to analyze freshness, moisture, and quality metrics instantly.",
            features: ["Digital Leaf Weighing", "Quality Scoring", "Supplier Management", "Real-time Dashboards", "Traceability Reports"],
            technologies: ["IoT Sensors", "Mobile Data Entry", "Cloud Database", "NFC/QR Codes", "Analytics Engine"],
            price: "Starting from $3,000",
            timeline: "2-4 weeks"
        },
        {
            id: 2,
            icon: Wind,
            title: "Withering & Rolling Management",
            shortDesc: "Optimize withering and rolling for consistent quality.",
            fullDesc: "Gain precise control over the critical withering and rolling stages. Our solution monitors airflow, temperature, and duration to achieve a consistent wither, and automates rolling parameters for desired leaf style.",
            features: ["Automated Trough Control", "Real-time Monitoring", "Process Alarms", "Historical Data Logging", "Energy Efficiency"],
            technologies: ["PLC Integration", "Environmental Sensors", "HMI Dashboards", "Process Automation", "Cloud Analytics"],
            price: "Starting from $7,500",
            timeline: "4-8 weeks"
        },
        {
            id: 3,
            icon: Thermometer,
            title: "Fermentation & Drying Control",
            shortDesc: "Intelligent control for perfect oxidation and drying.",
            fullDesc: "Leverage AI-powered systems to master fermentation and drying. We monitor temperature, humidity, and time to ensure optimal oxidation and achieve the target moisture content, preserving the tea's unique aroma and flavor.",
            features: ["Smart Fermentation Room", "Automated Dryer Control", "Quality Prediction", "Batch Consistency", "Reduced Fuel Consumption"],
            technologies: ["AI/ML Models", "PID Controllers", "Computer Vision", "Real-time Analytics", "AWS SageMaker"],
            price: "Starting from $12,000",
            timeline: "8-16 weeks"
        },
        {
            id: 4,
            icon: Package,
            title: "Sorting, Grading & Packaging",
            shortDesc: "Automate sorting, grading, and packaging processes.",
            fullDesc: "Streamline your post-production workflow. Our solutions include automated sorting based on leaf size and density, consistent grading, and integrated packaging lines to ensure product integrity and efficiency.",
            features: ["Optical Sorting", "Automated Grading", "Inventory Integration", "Batch Packaging", "Compliance Labeling"],
            technologies: ["Machine Vision", "Conveyor Systems", "ERP Integration", "Barcode Scanners", "Robotics"],
            price: "Starting from $10,000",
            timeline: "6-12 weeks"
        },
        {
            id: 5,
            icon: Warehouse,
            title: "Inventory & Supply Chain",
            shortDesc: "End-to-end inventory and logistics management.",
            fullDesc: "Manage your finished tea inventory and supply chain with precision. Track stock levels, manage orders, and integrate with logistics partners for seamless distribution from factory to consumer.",
            features: ["Real-time Stock Tracking", "Order Management", "Dispatch Automation", "Traceability to Cup", "Sales Analytics"],
            technologies: ["WMS Software", "ERP Integration", "Cloud Platforms", "Logistics APIs", "BI Tools"],
            price: "Starting from $5,500",
            timeline: "3-7 weeks"
        },
        {
            id: 6,
            icon: Shield,
            title: "Quality Assurance & Compliance",
            shortDesc: "Ensure adherence to global food safety standards.",
            fullDesc: "Maintain the highest quality and meet international compliance standards like HACCP and ISO 22000. Our system provides digital record-keeping, audit trails, and certification management.",
            features: ["Digital Checklists", "Compliance Audits", "Certification Tracking", "Corrective Action Reports", "Food Safety Protocols"],
            technologies: ["Compliance Software", "Digital Documentation", "Audit Trail Logs", "Industry Standards", "Cloud Storage"],
            price: "$200-400/hour",
            timeline: "Ongoing"
        }
    ];

    const packages = [
        {
            name: "Essential Plan",
            price: "$4,999",
            description: "Perfect for small estates and bought-leaf factories.",
            features: [
                "Digital Leaf Collection Module",
                "Basic Withering Monitoring",
                "Daily Production Reports",
                "Cloud Dashboard Access",
                "1 Month Support",
                "Basic Inventory Tracking"
            ],
            popular: false
        },
        {
            name: "Professional Plan",
            price: "$14,999",
            description: "Ideal for modern, medium-sized factories.",
            features: [
                "Full Leaf-to-Dispatch Tracking",
                "Automated Process Controls",
                "Quality Assurance Module",
                "Advanced Analytics",
                "ERP Integration",
                "3 Months Support",
                "Staff Training",
                "Energy Monitoring"
            ],
            popular: true
        },
        {
            name: "Enterprise Solution",
            price: "$29,999+",
            description: "Comprehensive solution for large-scale operations.",
            features: [
                "Multi-Factory Management",
                "AI-Powered Quality Control",
                "Full Supply Chain Integration",
                "Custom Compliance Modules",
                "Predictive Maintenance",
                "Dedicated Account Manager",
                "6 Months On-site Support",
                "Full System Automation"
            ],
            popular: false
        }
    ];

    const testimonials = [
        {
            name: "Nalin Perera",
            company: "Green Valley Estates",
            rating: 5,
            text: "Their system revolutionized our leaf collection. We've reduced discrepancies by 90% and improved supplier payments transparency."
        },
        {
            name: "Ravi de Silva",
            company: "Highland Tea Co.",
            rating: 5,
            text: "The fermentation control is a game-changer. Our tea quality has never been more consistent, fetching us a 20% higher price at auction."
        },
        {
            name: "Anusha Fernando",
            company: "Ceylon Sun Teas",
            rating: 5,
            text: "From process automation to compliance, the team delivered a seamless solution. Our factory is more efficient and audit-ready than ever."
        }
    ];

    const processSteps = [
        {
            step: 1,
            title: "Needs Assessment",
            description: "We begin with a thorough on-site survey to understand your factory's unique workflow, challenges, and goals."
        },
        {
            step: 2,
            title: "Solution Design",
            description: "Our team designs a customized plan, detailing hardware, software, and integration points for your factory."
        },
        {
            step: 3,
            title: "Implementation",
            description: "We install sensors, configure software, and integrate the system with your existing machinery with minimal downtime."
        },
        {
            step: 4,
            title: "Calibration & Testing",
            description: "Rigorous testing and calibration ensure all systems are accurate, reliable, and optimized for your specific tea types."
        },
        {
            step: 5,
            title: "Training & Go-Live",
            description: "We provide comprehensive training for your staff to ensure smooth adoption before the system goes live."
        },
        {
            step: 6,
            title: "Support & Optimization",
            description: "We offer ongoing support and system optimization to ensure you continuously get the most value from your investment."
        }
    ];


    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Tea Factory Management Solutions</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        We provide end-to-end solutions to optimize your tea production, enhance quality, and boost efficiency from leaf to cup.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {mainServices.map((service, index) => (
                            <div
                                key={service.id}
                                className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                                onClick={() => setActiveService(index)}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                    <service.icon className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-700 mb-4">{service.shortDesc}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-green-600 font-semibold">{service.price}</span>
                                    <ArrowRight className="w-5 h-5 text-gray-400" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Details */}
            <section className="py-20 bg-white/30 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 shadow-lg">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                {mainServices[activeService].title}
                            </h2>
                            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                                {mainServices[activeService].fullDesc}
                            </p>

                            <div className="mb-6">
                                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features:</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {mainServices[activeService].features.map((feature, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                            <Check className="w-4 h-4 text-green-600" />
                                            <span className="text-gray-700 text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t">
                                <div>
                                  <span className="text-2xl font-bold text-green-600">
                                    {mainServices[activeService].price}
                                  </span>
                                    <p className="text-gray-600 text-sm">
                                        Timeline: {mainServices[activeService].timeline}
                                    </p>
                                </div>
                                <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                    Request a Quote
                                </button>
                            </div>
                        </div>

                        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-8 shadow-lg">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Core Technologies</h3>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {mainServices[activeService].technologies.map((tech, index) => (
                                    <div key={index} className="bg-gray-100 rounded-lg p-3 text-center">
                                        <span className="text-gray-800 font-medium">{tech}</span>
                                    </div>
                                ))}
                            </div>

                            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Why Choose This Service?</h3>
                            <div className="space-y-3">
                                <div className="flex items-start space-x-3">
                                    <Star className="w-5 h-5 text-yellow-500 mt-0.5" />
                                    <p className="text-gray-700">Boosts final tea quality and consistency</p>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Star className="w-5 h-5 text-yellow-500 mt-0.5" />
                                    <p className="text-gray-700">Reduces manual error and production waste</p>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Star className="w-5 h-5 text-yellow-500 mt-0.5" />
                                    <p className="text-gray-700">Provides data-driven insights for decisions</p>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <Star className="w-5 h-5 text-yellow-500 mt-0.5" />
                                    <p className="text-gray-700">Ensures compliance with industry standards</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Solution Packages</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {packages.map((pkg, index) => (
                            <div
                                key={index}
                                className={`bg-white/70 backdrop-blur-sm rounded-xl p-8 shadow-lg relative ${
                                    pkg.popular ? 'border-2 border-green-500 scale-105' : ''
                                }`}
                            >
                                {pkg.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                          Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                                    <p className="text-gray-600 mb-4">{pkg.description}</p>
                                    <div className="text-4xl font-bold text-green-600 mb-2">{pkg.price}</div>
                                </div>

                                <div className="space-y-3 mb-8">
                                    {pkg.features.map((feature, featureIndex) => (
                                        <div key={featureIndex} className="flex items-center space-x-3">
                                            <Check className="w-5 h-5 text-green-600" />
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                                    pkg.popular
                                        ? 'bg-green-600 text-white hover:bg-green-700'
                                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                                }`}>
                                    Choose Package
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-white/30 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Implementation Process</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {processSteps.map((step, index) => (
                            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full font-bold text-lg mb-4">
                                    {step.step}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                                <p className="text-gray-700 leading-relaxed">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">What Our Clients Say</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                                <div className="flex items-center mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                                <div>
                                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                    <p className="text-gray-600 text-sm">{testimonial.company}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4">
                    <h2 className="text-4xl font-bold mb-6">Ready to Modernize Your Factory?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Let's discuss how our solutions can increase your yield, improve quality, and grow your profits.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                            Schedule a Free Consultation
                        </button>
                        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                            Explore Case Studies
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Service;