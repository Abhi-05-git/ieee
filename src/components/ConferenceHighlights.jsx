import React, { useState, useEffect } from 'react';

const ConferenceHighlights = () => {
    const primaryColor = '#01a6c7';
    const [isInView, setIsInView] = useState(false);
    const [animatedItems, setAnimatedItems] = useState([]);

    const highlights = [
        "This Conference is a distinctive effort to explore, enhance and empower multi-disciplinary and multi-institutional research based on AI/ML in Contemporary Biomedical & Healthcare Informatics.",
        "This conference will provide recent developments in the area of AI and its applications in the emerging fields of Engineering & Healthcare which will focuses on identifying challenges and solutions through a multidisciplinary approach, shaping the path for new research dimensions.",
        "The convergence of AI and ML, Big data, data analysis, and high-performance computing provides the capability to solve complex problems leveraging these platforms to create pervasive healthcare systems is the major task of this conference.",
        "A neoteric and latest developments in the area of cognitive computing in engineering, sciences, and healthcare domains.",
        "Focuses on identifying challenges and solutions through an integrated approach, shaping the path for new research dimensions.",
        "Cognitive computing techniques for solving various problems in the field of engineering, sciences and healthcare.",
        "An advanced procedure to address and enhance available methods.",
        "A deeper understanding of current trends in cognitive computing techniques within the domain of engineering, sciences and healthcare.",
        "Future prospect of cognitive computing in engineering and healthcare through best practices.",
        "Intelligent systems based on knowledge / Data engineering.",
        "This conference will provide an open forum to the researchers, academicians, healthcare and industry professionals to share and exchange their ideas which may be helpful to society at large scale in terms of healthcare solutions."
    ];

    // Intersection Observer for animations on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target.id === 'highlights-section') {
                    if (entry.isIntersecting) {
                        setIsInView(true);
                        setAnimatedItems(highlights.map((_, i) => i));
                    } else {
                        setIsInView(false);
                        setAnimatedItems([]);
                    }
                }
            });
        }, observerOptions);

        const highlightsSection = document.getElementById('highlights-section');
        if (highlightsSection) observer.observe(highlightsSection);

        return () => {
            if (highlightsSection) observer.unobserve(highlightsSection);
        };
    }, []);

    return (
        <>
            <style>{`
                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeInScale {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                @keyframes slideOutLeft {
                    from {
                        opacity: 1;
                        transform: translateX(0);
                    }
                    to {
                        opacity: 0;
                        transform: translateX(-40px);
                    }
                }

                @keyframes slideOutUp {
                    from {
                        opacity: 1;
                        transform: translateY(0);
                    }
                    to {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                }

                @keyframes fadeOutScale {
                    from {
                        opacity: 1;
                        transform: scale(1);
                    }
                    to {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                }

                .highlight-item {
                    transition: all 0.3s ease;
                }

                .highlight-item:hover {
                    transform: translateX(10px);
                }

                .highlight-item.active {
                    animation: slideInLeft 0.6s ease-out forwards;
                }

                .highlight-item.inactive {
                    animation: slideOutLeft 0.6s ease-in forwards;
                }

                .section-header.active {
                    animation: slideInUp 0.7s ease-out forwards;
                }

                .section-header.inactive {
                    animation: slideOutUp 0.7s ease-in forwards;
                }

                .bottom-accent.active {
                    animation: fadeInScale 0.8s ease-out 0.6s forwards !important;
                }

                .bottom-accent.inactive {
                    animation: fadeOutScale 0.8s ease-in forwards !important;
                }

                @media (max-width: 768px) {
                    .highlight-item {
                        padding: 12px 10px !important;
                        font-size: 14px !important;
                        margin-bottom: 7px !important;
                    }

                    h2 {
                        font-size: 28px !important;
                    }

                    .highlight-bullet {
                        font-size: 16px !important;
                    }

                    .bottom-accent {
                        padding: 18px 20px !important;
                        font-size: 14px !important;
                    }
                }

                @media (max-width: 480px) {
                    h2 {
                        font-size: 24px !important;
                    }

                    .highlight-item {
                        padding: 11px 8px !important;
                        font-size: 13px !important;
                        margin-bottom: 7px !important;
                        gap: 8px !important;
                    }

                    .highlight-bullet {
                        font-size: 14px !important;
                    }

                    .bottom-accent {
                        padding: 16px 14px !important;
                        font-size: 13px !important;
                    }
                }
            `}</style>

            {/* CONFERENCE HIGHLIGHTS SECTION */}
            <section
                id="highlights-section"
                style={{
                    padding: '50px 20px',
                    backgroundColor: '#F8FBFC',
                    transition: 'all 0.8s ease',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {/* Section Header */}
                    <div
                        className={`section-header ${isInView ? 'active' : 'inactive'}`}
                        style={{
                            textAlign: 'center',
                            marginBottom: '35px',
                            opacity: isInView ? 1 : 0,
                        }}
                    >
                        <h2 style={{
                            fontSize: '38px',
                            fontWeight: '900',
                            color: '#000',
                            margin: '0 0 12px 0',
                            letterSpacing: '-0.8px',
                            transition: 'all 0.6s ease',
                        }}>
                            CONFERENCE HIGHLIGHTS, SCOPE AND EXPECTED OUTCOMES
                        </h2>
                        <div style={{
                            height: '6px',
                            width: '100px',
                            background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 50%, ${primaryColor} 100%)`,
                            margin: '0 auto',
                            borderRadius: '10px',
                            transition: 'width 0.8s ease',
                            boxShadow: `0 4px 12px rgba(1, 166, 199, 0.2)`,
                        }}></div>
                    </div>

                    {/* Highlights List */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '0',
                        maxWidth: '1150px',
                        margin: '0 auto',
                    }}>
                        {highlights.map((highlight, index) => (
                            <div
                                key={index}
                                className={`highlight-item ${animatedItems.includes(index) ? 'active' : 'inactive'}`}
                                style={{
                                    display: 'flex',
                                    gap: '12px',
                                    padding: '13px 12px',
                                    borderLeft: `4px solid ${primaryColor}`,
                                    backgroundColor: '#fff',
                                    marginBottom: '8px',
                                    marginLeft: '0px',
                                    marginRight: '0px',
                                    borderRadius: '8px',
                                    boxShadow: '0 2px 8px rgba(1, 166, 199, 0.1)',
                                    opacity: animatedItems.includes(index) ? 1 : 0,
                                    animation: animatedItems.includes(index)
                                        ? `slideInLeft 0.6s ease-out ${0.04 * index}s forwards`
                                        : 'none',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = `0 8px 20px rgba(1, 166, 199, 0.2)`;
                                    e.currentTarget.style.transform = 'translateX(8px)';
                                    e.currentTarget.style.backgroundColor = `rgba(1, 166, 199, 0.04)`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(1, 166, 199, 0.1)';
                                    e.currentTarget.style.transform = 'translateX(0)';
                                    e.currentTarget.style.backgroundColor = '#fff';
                                }}
                            >
                                {/* Bullet Point */}
                                <div style={{
                                    flexShrink: 0,
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    paddingTop: '3px',
                                }}>
                                    <span
                                        className="highlight-bullet"
                                        style={{
                                            fontSize: '20px',
                                            fontWeight: 'bold',
                                            color: primaryColor,
                                            lineHeight: '1',
                                        }}
                                    >
                                        •
                                    </span>
                                </div>

                                {/* Text Content */}
                                <p style={{
                                    margin: '0',
                                    fontSize: '17px',
                                    lineHeight: '1.65',
                                    color: '#2c3e50',
                                    fontWeight: '400',
                                    letterSpacing: '0.2px',
                                }}>
                                    {highlight}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Accent */}
                    <div
                        className={`bottom-accent ${isInView ? 'active' : 'inactive'}`}
                        style={{
                            marginTop: '20px',
                            textAlign: 'center',
                            padding: '20px 24px',
                            background: `linear-gradient(135deg, rgba(1, 166, 199, 0.08) 0%, rgba(1, 166, 199, 0.04) 100%)`,
                            borderRadius: '12px',
                            borderLeft: `4px solid ${primaryColor}`,
                            borderTop: `1px solid rgba(1, 166, 199, 0.15)`,
                            animation: isInView ? 'fadeInScale 0.8s ease-out 0.6s forwards' : 'fadeOutScale 0.8s ease-in forwards',
                            opacity: isInView ? 1 : 0,
                        }}
                    >
                        <p style={{
                            fontSize: '15px',
                            color: '#2c3e50',
                            margin: '0',
                            lineHeight: '1.75',
                            fontWeight: '500',
                            letterSpacing: '0.3px',
                        }}>
                            These highlights showcase the conference's commitment to fostering <span style={{ color: primaryColor, fontWeight: '600' }}>cutting-edge research</span>,
                            <span style={{ color: primaryColor, fontWeight: '600' }}> collaborative innovation</span>, and <span style={{ color: primaryColor, fontWeight: '600' }}> practical solutions</span> for real-world challenges in healthcare and engineering.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ConferenceHighlights;