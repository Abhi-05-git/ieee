import React, { useState, useEffect } from 'react';

const About = () => {
    const [showAboutModal, setShowAboutModal] = useState(false);
    const [showObjectiveModal, setShowObjectiveModal] = useState(false);
    const [isAboutInView, setIsAboutInView] = useState(false);
    const [isObjectiveInView, setIsObjectiveInView] = useState(false);

    const primaryColor = '#01a6c7';

    // Intersection Observer for animations on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target.id === 'about-section') {
                    setIsAboutInView(entry.isIntersecting);
                } else if (entry.target.id === 'objective-section') {
                    setIsObjectiveInView(entry.isIntersecting);
                }
            });
        }, observerOptions);

        const aboutSection = document.getElementById('about-section');
        const objectiveSection = document.getElementById('objective-section');

        if (aboutSection) observer.observe(aboutSection);
        if (objectiveSection) observer.observe(objectiveSection);

        return () => {
            if (aboutSection) observer.unobserve(aboutSection);
            if (objectiveSection) observer.unobserve(objectiveSection);
        };
    }, []);

    const modalStyle = {
        overlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            padding: '20px',
            animation: 'fadeInOverlay 0.3s ease-out',
        },
        modal: {
            backgroundColor: '#fff',
            borderRadius: '20px',
            maxWidth: '700px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            animation: 'slideUpModal 0.4s ease-out',
        },
        header: {
            background: `linear-gradient(135deg, ${primaryColor} 0%, #0088a0 100%)`,
            padding: '30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#fff',
        },
        title: {
            fontSize: '24px',
            fontWeight: '800',
            margin: 0,
        },
        closeBtn: {
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: '32px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'transform 0.3s ease',
            padding: '0',
            lineHeight: '1',
        },
        content: {
            padding: '40px',
            overflowY: 'auto',
            maxHeight: 'calc(90vh - 90px)',
        },
        paragraph: {
            fontSize: '16px',
            lineHeight: '1.8',
            color: '#333',
            marginBottom: '20px',
        },
        subheading: {
            fontSize: '20px',
            fontWeight: '700',
            color: '#000',
            marginTop: '30px',
            marginBottom: '15px',
        },
        listItem: {
            display: 'flex',
            gap: '15px',
            marginBottom: '15px',
            fontSize: '15px',
            lineHeight: '1.6',
            color: '#333',
        },
        bullet: {
            color: primaryColor,
            fontWeight: 'bold',
            fontSize: '20px',
            flexShrink: 0,
        },
        badge: {
            backgroundColor: '#E0F7FA',
            borderLeft: `4px solid ${primaryColor}`,
            padding: '15px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#00695c',
            marginTop: '20px',
        },
        closeButtonModal: {
            width: '100%',
            backgroundColor: primaryColor,
            color: '#fff',
            border: 'none',
            padding: '15px',
            fontSize: '16px',
            fontWeight: '700',
            borderRadius: '10px',
            cursor: 'pointer',
            marginTop: '20px',
            transition: 'background 0.3s ease',
        },
    };

    return (
        <>
            <style>{`
                @keyframes fadeInOverlay {
                    from {
                        opacity: 0;
                    }
                    to {
                        opacity: 1;
                    }
                }

                @keyframes slideUpModal {
                    from {
                        opacity: 0;
                        transform: translateY(50px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-60px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(60px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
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

                .about-content.active {
                    animation: slideInLeft 0.8s ease-out forwards;
                }

                .about-image.active {
                    animation: slideInRight 0.8s ease-out forwards;
                }

                .objective-content.active {
                    animation: slideInRight 0.8s ease-out forwards;
                }

                .objective-image.active {
                    animation: slideInLeft 0.8s ease-out forwards;
                }

                .section-header.active {
                    animation: slideInUp 0.7s ease-out forwards;
                }

                .badge.active {
                    animation: fadeInScale 0.8s ease-out 0.4s forwards;
                    opacity: 0;
                }

                button:hover {
                    transform: translateY(-3px);
                }

                @media (max-width: 768px) {
                    .about-content.active,
                    .about-image.active,
                    .objective-content.active,
                    .objective-image.active {
                        animation: slideInUp 0.6s ease-out forwards;
                    }

                    .about-image img,
                    .objective-image img {
                        height: 350px !important;
                    }

                    h2 {
                        font-size: 32px !important;
                    }

                    p {
                        font-size: 15px !important;
                    }

                    button {
                        padding: 12px 24px !important;
                        font-size: 14px !important;
                    }

                    .content-grid {
                        flex-direction: column-reverse;
                    }
                }

                @media (max-width: 480px) {
                    .about-image img,
                    .objective-image img {
                        height: 300px !important;
                    }

                    h2 {
                        font-size: 28px !important;
                    }

                    p {
                        font-size: 14px !important;
                    }

                    .content-grid {
                        flex-direction: column-reverse;
                    }
                }
            `}</style>

            {/* ABOUT US SECTION */}
            <section
                id="about-section"
                style={{
                    padding: '80px 20px',
                    backgroundColor: '#F5F5F5',
                    transition: 'all 0.8s ease',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {/* Section Header */}
                    <div
                        className={`section-header ${isAboutInView ? 'active' : ''}`}
                        style={{
                            textAlign: 'center',
                            marginBottom: '60px',
                            opacity: isAboutInView ? 1 : 0,
                        }}
                    >
                        <h2 style={{
                            fontSize: '44px',
                            fontWeight: '900',
                            color: '#000',
                            margin: '0 0 20px 0',
                            letterSpacing: '-1px',
                            transition: 'all 0.6s ease',
                        }}>
                            ABOUT US
                        </h2>
                        <div style={{
                            height: '5px',
                            width: '80px',
                            background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 100%)`,
                            margin: '0 auto',
                            borderRadius: '10px',
                            transition: 'width 0.8s ease',
                        }}></div>
                    </div>

                    {/* Content Grid */}
                    <div
                        className="content-grid"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '60px',
                            alignItems: 'center',
                        }}
                    >
                        {/* Left Content */}
                        <div
                            className={`about-content ${isAboutInView ? 'active' : ''}`}
                            style={{
                                opacity: isAboutInView ? 1 : 0,
                                transition: 'opacity 0.8s ease 0.1s',
                            }}
                        >
                            <div style={{
                                display: 'inline-block',
                                backgroundColor: '#E0F7FA',
                                border: `2px solid ${primaryColor}`,
                                borderRadius: '12px',
                                padding: '10px 16px',
                                marginBottom: '30px',
                                animation: isAboutInView ? 'fadeInScale 0.6s ease-out 0.2s forwards' : 'none',
                                opacity: isAboutInView ? 1 : 0,
                            }}>
                                <p style={{
                                    color: primaryColor,
                                    fontWeight: '700',
                                    fontSize: '13px',
                                    margin: 0,
                                }}>📍 Gautam Buddha University</p>
                            </div>

                            <p style={{
                                fontSize: '17px',
                                lineHeight: '1.8',
                                color: '#333',
                                marginBottom: '20px',
                                animation: isAboutInView ? 'fadeInScale 0.6s ease-out 0.3s forwards' : 'none',
                                opacity: isAboutInView ? 1 : 0,
                            }}>
                                The Gautam Buddha University (GBU), established by U.P. Govt. by Act No. 9 of 2002, spread in 511 acres lush green campus at Gr. Noida encourages multidimensional growth through its education, training and research. The University envisions becoming a world class centre for excellence in education and research.
                            </p>

                            <p style={{
                                fontSize: '17px',
                                lineHeight: '1.8',
                                color: '#555',
                                marginBottom: '30px',
                                animation: isAboutInView ? 'fadeInScale 0.6s ease-out 0.4s forwards' : 'none',
                                opacity: isAboutInView ? 1 : 0,
                            }}>
                                The academic programme, designed in line with the best universities around the world, combine the best practices of pedagogy and class room teaching, complemented by practical training and experiential learning. The school of Engineering offers graduate, post graduate and doctoral Programmes of Engineering.
                            </p>

                            <button
                                onClick={() => setShowAboutModal(true)}
                                style={{
                                    background: `linear-gradient(135deg, ${primaryColor} 0%, #0088a0 100%)`,
                                    color: '#fff',
                                    border: 'none',
                                    padding: '14px 32px',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    boxShadow: `0 8px 20px rgba(1, 166, 199, 0.3)`,
                                    animation: isAboutInView ? 'fadeInScale 0.6s ease-out 0.5s forwards' : 'none',
                                    opacity: isAboutInView ? 1 : 0,
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.boxShadow = `0 12px 28px rgba(1, 166, 199, 0.4)`;
                                    e.target.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.boxShadow = `0 8px 20px rgba(1, 166, 199, 0.3)`;
                                    e.target.style.transform = 'translateY(0)';
                                }}
                            >
                                Read More →
                            </button>
                        </div>

                        {/* Right Image */}
                        <div
                            className={`about-image ${isAboutInView ? 'active' : ''}`}
                            style={{
                                borderRadius: '20px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                                transition: 'all 0.3s ease',
                                opacity: isAboutInView ? 1 : 0,
                            }}
                        >
                            <img
                                src="/images/about.webp"
                                alt="Gautam Buddha University"
                                style={{
                                    width: '100%',
                                    height: '500px',
                                    objectFit: 'cover',
                                    transition: 'transform 0.6s ease',
                                    cursor: 'pointer',
                                }}
                                onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* OBJECTIVE SECTION */}
            <section
                id="objective-section"
                style={{
                    padding: '80px 20px',
                    backgroundColor: '#fff',
                    transition: 'all 0.8s ease',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {/* Section Header */}
                    <div
                        className={`section-header ${isObjectiveInView ? 'active' : ''}`}
                        style={{
                            textAlign: 'center',
                            marginBottom: '60px',
                            opacity: isObjectiveInView ? 1 : 0,
                        }}
                    >
                        <h2 style={{
                            fontSize: '44px',
                            fontWeight: '900',
                            color: '#000',
                            margin: '0 0 20px 0',
                            letterSpacing: '-1px',
                            transition: 'all 0.6s ease',
                        }}>
                            OBJECTIVE OF THE CONFERENCE
                        </h2>
                        <div style={{
                            height: '5px',
                            width: '80px',
                            background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 100%)`,
                            margin: '0 auto',
                            borderRadius: '10px',
                            transition: 'width 0.8s ease',
                        }}></div>
                    </div>

                    {/* Content Grid - Reversed */}
                    <div
                        className="content-grid"
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '60px',
                            alignItems: 'center',
                        }}
                    >
                        {/* Left Image */}
                        <div
                            className={`objective-image ${isObjectiveInView ? 'active' : ''}`}
                            style={{
                                borderRadius: '20px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
                                opacity: isObjectiveInView ? 1 : 0,
                            }}
                        >
                            <img
                                src="/images/objective.webp"
                                alt="Conference"
                                style={{
                                    width: '100%',
                                    height: '500px',
                                    objectFit: 'cover',
                                    transition: 'transform 0.6s ease',
                                    cursor: 'pointer',
                                }}
                                onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                            />
                        </div>

                        {/* Right Content */}
                        <div
                            className={`objective-content ${isObjectiveInView ? 'active' : ''}`}
                            style={{
                                opacity: isObjectiveInView ? 1 : 0,
                                transition: 'opacity 0.8s ease 0.1s',
                            }}
                        >
                            <div style={{
                                display: 'inline-block',
                                backgroundColor: '#F0F4FF',
                                border: `2px solid ${primaryColor}`,
                                borderRadius: '12px',
                                padding: '10px 16px',
                                marginBottom: '30px',
                                animation: isObjectiveInView ? 'fadeInScale 0.6s ease-out 0.2s forwards' : 'none',
                                opacity: isObjectiveInView ? 1 : 0,
                            }}>
                                <p style={{
                                    color: primaryColor,
                                    fontWeight: '700',
                                    fontSize: '13px',
                                    margin: 0,
                                }}>🎯 IC3ECSBHI-2026</p>
                            </div>

                            <p style={{
                                fontSize: '17px',
                                lineHeight: '1.8',
                                color: '#333',
                                marginBottom: '20px',
                                animation: isObjectiveInView ? 'fadeInScale 0.6s ease-out 0.3s forwards' : 'none',
                                opacity: isObjectiveInView ? 1 : 0,
                            }}>
                                This conference can be a platform where researchers, scientists, academicians and Industry experts come together to share their opinion, new ideas, frameworks and related innovative technologies in intelligent computing which can solve the problems of complex computing in the engineering sciences and healthcare.
                            </p>

                            <p style={{
                                fontSize: '17px',
                                lineHeight: '1.8',
                                color: '#555',
                                marginBottom: '30px',
                                animation: isObjectiveInView ? 'fadeInScale 0.6s ease-out 0.4s forwards' : 'none',
                                opacity: isObjectiveInView ? 1 : 0,
                            }}>
                                Above all, a revolutionary contribution in terms of social welfare through science and technology is expected in this conference in the healthcare. The proposed conference will have high impact on IEEE UP Section in terms of recent advances in the field of intelligent computing for the engineering, sciences, healthcare, energy and environment.
                            </p>

                            <button
                                onClick={() => setShowObjectiveModal(true)}
                                style={{
                                    background: `linear-gradient(135deg, ${primaryColor} 0%, #0088a0 100%)`,
                                    color: '#fff',
                                    border: 'none',
                                    padding: '14px 32px',
                                    fontSize: '16px',
                                    fontWeight: '700',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    boxShadow: `0 8px 20px rgba(1, 166, 199, 0.3)`,
                                    animation: isObjectiveInView ? 'fadeInScale 0.6s ease-out 0.5s forwards' : 'none',
                                    opacity: isObjectiveInView ? 1 : 0,
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.boxShadow = `0 12px 28px rgba(1, 166, 199, 0.4)`;
                                    e.target.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.boxShadow = `0 8px 20px rgba(1, 166, 199, 0.3)`;
                                    e.target.style.transform = 'translateY(0)';
                                }}
                            >
                                Read More →
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT MODAL */}
            {showAboutModal && (
                <div style={modalStyle.overlay}>
                    <div style={modalStyle.modal}>
                        <div style={modalStyle.header}>
                            <h3 style={modalStyle.title}>About Gautam Buddha University</h3>
                            <button
                                onClick={() => setShowAboutModal(false)}
                                style={modalStyle.closeBtn}
                                onMouseEnter={(e) => e.target.style.transform = 'rotate(90deg)'}
                                onMouseLeave={(e) => e.target.style.transform = 'rotate(0deg)'}
                            >
                                ×
                            </button>
                        </div>

                        <div style={modalStyle.content}>
                            <p style={modalStyle.paragraph}>
                                The Gautam Buddha University (GBU), established by U.P. Govt. by Act No. 9 of 2002, spread in 511 acres lush green campus at Gr. Noida encourages multidimensional growth through its education, training and research. The University envisions becoming a world class centre for excellence in education and research.
                            </p>

                            <p style={modalStyle.paragraph}>
                                The academic programme, designed in line with the best universities around the world, combine the best practices of pedagogy and class room teaching, complemented by practical training and experiential learning. In order to promote value-based education, research and training, the University has established eight schools.
                            </p>

                            <h4 style={modalStyle.subheading}>School of Engineering</h4>
                            <p style={modalStyle.paragraph}>
                                The school of Engineering offers graduate, post graduate and doctoral Programmes of Engineering including interdisciplinary domains such as Integrated B.Tech. + M.Tech./MBA, B.Tech., M. Tech, B.Arch., M. Arch.., M. Planning and PhD in various disciplines of Engineering & Technology. The university has most of the approved courses by AICTE, approved by UGC under section 12-B and accredited by NAAC. The School of Engineering has state of the art classrooms and laboratories equipped with computing and multimedia facilities.
                            </p>

                            <p style={modalStyle.paragraph}>
                                The school combines the best practices of pedagogy and class room teaching, complemented by practical training and experiential learning.GBU is committed to providing quality education and fostering holistic development among its students. The university campus is equipped with state-of-the-art facilities, including modern classrooms, laboratories, libraries, and recreational spaces. With a focus on innovation, research, and industry collaboration, Gautam Buddha University aims to nurture future leaders and contribute to the socio-economic development of the nation.
                            </p>

                            <div style={modalStyle.badge}>
                                ✓ AICTE Approved | ✓ UGC Accredited | ✓ NAAC Recognized
                            </div>

                            <button
                                onClick={() => setShowAboutModal(false)}
                                style={modalStyle.closeButtonModal}
                                onMouseEnter={(e) => e.target.style.background = '#0088a0'}
                                onMouseLeave={(e) => e.target.style.background = primaryColor}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* OBJECTIVE MODAL */}
            {showObjectiveModal && (
                <div style={modalStyle.overlay}>
                    <div style={modalStyle.modal}>
                        <div style={modalStyle.header}>
                            <h3 style={modalStyle.title}>Conference Objectives</h3>
                            <button
                                onClick={() => setShowObjectiveModal(false)}
                                style={modalStyle.closeBtn}
                                onMouseEnter={(e) => e.target.style.transform = 'rotate(90deg)'}
                                onMouseLeave={(e) => e.target.style.transform = 'rotate(0deg)'}
                            >
                                ×
                            </button>
                        </div>

                        <div style={modalStyle.content}>
                            <p style={modalStyle.paragraph}>
                                This conference can be a platform where researchers, scientists, academicians and Industry experts come together to share their opinion, new ideas, frameworks and related innovative technologies in intelligent computing which can solve the problems of complex computing in the engineering sciences and healthcare.
                            </p>

                            <p style={modalStyle.paragraph}>
                                The scope of conference includes interdisciplinary, emerging and thrust areas focusing on Cognitive computing for solving complex problems in engineering, sciences, healthcare and deeper understanding of current trends in intelligent computation within the domain and in the multi-disciplinary research on revolutionary growth of nation towards solving healthcare issue and provide fast diagnosis and cure to the society where over population is a big challenge to the medical profession. It becomes more important in UP state where majority of population still lacks basic primary facilities of the healthcare. The IEEE UP section will be benefited to promote IEEE awareness, membership enhancement and networking which is the main theme of IEEE. It may be a benchmark conference for the IEEE UP Section. This conference will provide an open forum to the researchers, academicians, healthcare and industry professionals to share and exchange their ideas which may be helpful to society at large scale in terms of healthcare solutions. IEEE members will be benefited in registration charges as well as they may have an interaction with various IEEE members and a wide exposure of the new trends in intelligent computing.
                            </p>

                            <div style={modalStyle.badge}>
                                ✓ IEEE Sponsored | ✓ Multidisciplinary Focus | ✓ Industry Collaboration
                            </div>

                            <button
                                onClick={() => setShowObjectiveModal(false)}
                                style={modalStyle.closeButtonModal}
                                onMouseEnter={(e) => e.target.style.background = '#0088a0'}
                                onMouseLeave={(e) => e.target.style.background = primaryColor}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default About;