import { Users, Award, Target, Heart } from 'lucide-react';

const About = () => {
    const teamMembers = [
        {
            id: 1,
            name: "Rajesh Perera",
            position: "CEO & Founder",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
            bio: "With over 20 years of experience in tea cultivation and factory management."
        },
        {
            id: 2,
            name: "Priya Fernando",
            position: "Head of Operations",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
            bio: "Expert in tea processing and quality control with 15 years experience."
        },
        {
            id: 3,
            name: "Sunil Wickramasinghe",
            position: "Tea Master",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
            bio: "Master tea blender with expertise in premium Ceylon tea varieties."
        },
        {
            id: 4,
            name: "Kamala Dissanayake",
            position: "Quality Control Manager",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
            bio: "Certified tea taster specializing in export quality standards."
        }
    ];

    const stats = [
        { icon: Users, value: "200+", label: "Happy Clients" },
        { icon: Award, value: "25+", label: "Quality Awards" },
        { icon: Target, value: "500K+", label: "Kilos Processed Monthly" },
        { icon: Heart, value: "30+", label: "Years Experience" }
    ];

    const values = [
        {
            title: "Quality Excellence",
            description: "We maintain the highest standards in tea processing, ensuring every batch meets international quality requirements."
        },
        {
            title: "Sustainable Practices",
            description: "Our commitment to environmentally friendly cultivation and processing methods protects our tea gardens for future generations."
        },
        {
            title: "Fair Trade",
            description: "We ensure fair compensation for tea pluckers and maintain ethical business practices throughout our supply chain."
        },
        {
            title: "Innovation",
            description: "We blend traditional Sri Lankan tea-making techniques with modern processing technology for superior products."
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-100">
            {/* Hero Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">About Golden Leaf Tea Factory</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        We are a premier tea processing facility dedicated to producing the finest Ceylon tea.
                        Founded in 1994, we've grown from a small family business to one of Sri Lanka's most
                        trusted tea manufacturers, serving discerning tea lovers worldwide.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                    <stat.icon className="w-8 h-8 text-green-600" />
                                </div>
                                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                <div className="text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        To produce and deliver the finest Ceylon tea while supporting sustainable agriculture,
                        fair trade practices, and the livelihoods of our tea growing communities. We believe
                        great tea comes from great care - from leaf to cup.
                    </p>
                    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
                        <blockquote className="text-2xl font-medium text-gray-800 italic">
                            "Every cup of tea tells a story of tradition, quality, and the dedication of our people."
                        </blockquote>
                        <cite className="block mt-4 text-gray-600">- Rajesh Perera, CEO & Founder</cite>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Values</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                                <p className="text-gray-700 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Meet Our Team</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member) => (
                            <div key={member.id} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                                />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                                <p className="text-green-600 font-medium mb-3">{member.position}</p>
                                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* History Timeline */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Journey</h2>
                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                                1994
                            </div>
                            <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 flex-1 shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Factory Established</h3>
                                <p className="text-gray-700">Golden Leaf Tea Factory was founded with a vision to produce premium Ceylon tea using traditional methods.</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                                2005
                            </div>
                            <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 flex-1 shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">International Expansion</h3>
                                <p className="text-gray-700">Started exporting to Europe and Middle East, earning recognition for exceptional tea quality.</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                                2018
                            </div>
                            <div className="bg-white/70 backdrop-blur-sm rounded-lg p-6 flex-1 shadow-lg">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">Organic Certification</h3>
                                <p className="text-gray-700">Achieved organic certification and launched our premium organic tea collection.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;