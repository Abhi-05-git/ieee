import React, { useState, useEffect } from 'react';

const CommitteeSection = () => {
    const primaryColor = '#01a6c7';
    const [isInView, setIsInView] = useState(false);
    const [animatedItems, setAnimatedItems] = useState([]);

    const chiefPatrons = [
        {
            name: 'Prof. Rana Pratap Singh',
            title: 'Vice Chancellor, GBU, Noida',
            image: 'https://via.placeholder.com/150?text=Renu+Phatak'
        },
        {
            name: 'Prof. Sri Niwas Singh',
            title: 'Director, IIITM Gwalior',
            image: 'https://via.placeholder.com/150?text=Himasis+Singh'
        }
    ];

    const patrons = [
        {
            name: 'Prof. Rajeev Varshney',
            title: 'Dean Academic, GBU, Noida',
            image: 'https://via.placeholder.com/150?text=Gagan+Acharya'
        },
        {
            name: 'Dr. Vishwas Tripathi',
            title: 'Registrar, GBU Gr. Noida',
            image: 'https://via.placeholder.com/150?text=Virender+Tiwari'
        },
        {
            name: 'Dr. Indu Uprety',
            title: 'Dean P&R, GBU Gr. Noida',
            image: 'https://via.placeholder.com/150?text=Inder+Lamba'
        },
        {
            name: 'Dr. Manmohan Singh Shishodia',
            title: 'ISA, GBU Gr. Noida',
            image: 'https://via.placeholder.com/150?text=Rajendra+Singh'
        }
    ];

    const organizingCommittee = [
        {
            name: 'Dr. M.A. Ansari',
            title: 'Conference General Chair',
            image: 'https://via.placeholder.com/150?text=AP+Kesari'
        },
        {
            name: 'Prof. R. S. Anand',
            title: 'General Chair',
            image: 'https://via.placeholder.com/150?text=S+Ananda'
        },
        {
            name: 'Prof. V. K. Arora',
            title: 'General Chair',
            image: 'https://via.placeholder.com/150?text=SK+Agarwal'
        },
        {
            name: 'Dr. Kirti Pal',
            title: 'Conference Chair',
            image: 'https://via.placeholder.com/150?text=Mamta+Paul'
        },
        {
            name: 'Prof. S. P. Singh',
            title: 'Conference Chair',
            image: 'https://via.placeholder.com/150?text=Ajay+Singh'
        },
        {
            name: 'Prof. Faisal Albalwy',
            title: 'Conference Chair',
            image: 'https://via.placeholder.com/150?text=Faisal+Akhtar'
        },
        {
            name: 'Dr. M. Tashfeen Ashraf',
            title: 'Conference Secretary',
            image: 'https://via.placeholder.com/150?text=Harbans+Kumar'
        },
        {
            name: 'Dr. Sushil Kumar',
            title: 'Conference Convener',
            image: 'https://via.placeholder.com/150?text=Aarav+Singh'
        },
        {
            name: 'Dr. Anurag Singh Baghel',
            title: 'Conference Convener',
            image: 'https://via.placeholder.com/150?text=Anushka+Singh'
        },
        {
            name: 'Dr. Shobha Ram',
            title: 'Conference Coordinator',
            image: 'https://via.placeholder.com/150?text=Nemi+Singh'
        },
        {
            name: 'Dr. H. C. Thakur',
            title: 'Conference Coordinator',
            image: 'https://via.placeholder.com/150?text=Roshan+Negi'
        },
        {
            name: 'Dr. Omveer Singh',
            title: 'Conference Convener',
            image: 'https://via.placeholder.com/150?text=Pradeep+Singh'
        },
        {
            name: 'Dr. Nidhi Singh',
            title: 'Convener Secretary',
            image: 'https://via.placeholder.com/150?text=Braha+Singh'
        },
        {
            name: 'Dr. Indrajeet Singh',
            title: 'Conference Secretary',
            image: 'https://via.placeholder.com/150?text=Nita+Singh'
        },
        {
            name: 'Dr. Omkar Singh',
            title: 'Conference Advisor',
            image: 'https://via.placeholder.com/150?text=Omkar+Singh'
        },
        {
            name: 'Dr. Hemant Singh',
            title: 'Conference Secretary',
            image: 'https://via.placeholder.com/150?text=Hemant+Singh'
        },
    ];

    // Intersection Observer for animations on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target.id === 'committee-section') {
                    setIsInView(entry.isIntersecting);
                    if (entry.isIntersecting) {
                        setAnimatedItems([
                            ...Array(chiefPatrons.length).fill(0).map((_, i) => `chief-${i}`),
                            ...Array(patrons.length).fill(0).map((_, i) => `patron-${i}`),
                            ...Array(organizingCommittee.length).fill(0).map((_, i) => `org-${i}`)
                        ]);
                    } else {
                        setAnimatedItems([]);
                    }
                }
            });
        }, observerOptions);

        const committeeSection = document.getElementById('committee-section');
        if (committeeSection) observer.observe(committeeSection);

        return () => {
            if (committeeSection) observer.unobserve(committeeSection);
        };
    }, []);

    const MemberCard = ({ member, index, type }) => {
        const itemId = `${type}-${index}`;
        const isAnimated = animatedItems.includes(itemId);

        return (
            <div
                style={{
                    opacity: isAnimated ? 1 : 0,
                    animation: isAnimated ? `fadeInScale 0.6s ease-out ${0.05 * index}s forwards` : 'none',
                    transition: 'all 0.3s ease',
                    width: '100%',
                }}
            >
                <div
                    style={{
                        backgroundColor: '#fff',
                        borderRadius: '14px',
                        padding: '32px 28px',
                        textAlign: 'center',
                        boxShadow: '0 4px 12px rgba(1, 166, 199, 0.1)',
                        transition: 'all 0.4s ease',
                        cursor: 'pointer',
                        border: `1px solid rgba(1, 166, 199, 0.1)`,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '320px',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = `0 12px 28px rgba(1, 166, 199, 0.25)`;
                        e.currentTarget.style.transform = 'translateY(-8px)';
                        e.currentTarget.style.borderColor = primaryColor;
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(1, 166, 199, 0.1)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.borderColor = 'rgba(1, 166, 199, 0.1)';
                    }}
                >
                    {/* Profile Image */}
                    <div
                        style={{
                            width: '110px',
                            height: '110px',
                            borderRadius: '50%',
                            marginBottom: '20px',
                            overflow: 'hidden',
                            border: `4px solid ${primaryColor}`,
                            flexShrink: 0,
                        }}
                    >
                        <img
                            src={member.image}
                            alt={member.name}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />
                    </div>

                    {/* Name */}
                    <h3
                        style={{
                            margin: '0 0 10px 0',
                            fontSize: '16px',
                            fontWeight: '700',
                            color: '#000',
                            lineHeight: '1.4',
                        }}
                    >
                        {member.name}
                    </h3>

                    {/* Title */}
                    <p
                        style={{
                            margin: '0',
                            fontSize: '13px',
                            color: primaryColor,
                            fontWeight: '600',
                            lineHeight: '1.5',
                        }}
                    >
                        {member.title}
                    </p>
                </div>
            </div>
        );
    };

    return (
        <>
            <style>{`
                @keyframes fadeInScale {
                    from {
                        opacity: 0;
                        transform: scale(0.85);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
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

                .committee-header.active {
                    animation: slideInUp 0.7s ease-out forwards;
                }

                @media (max-width: 768px) {
                    .committee-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                        gap: 15px !important;
                    }

                    .committee-grid.org {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }

                    h2 {
                        font-size: 28px !important;
                    }

                    .member-card h3 {
                        font-size: 14px !important;
                    }

                    .member-card p {
                        font-size: 12px !important;
                    }
                }

                @media (max-width: 480px) {
                    .committee-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                        gap: 12px !important;
                    }

                    .committee-grid.org {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }

                    h2 {
                        font-size: 24px !important;
                    }

                    .member-card {
                        padding: 16px !important;
                        min-height: 260px !important;
                    }

                    .member-card h3 {
                        font-size: 13px !important;
                    }

                    .member-card p {
                        font-size: 11px !important;
                    }
                }
            `}</style>

            {/* COMMITTEE SECTION */}
            <section
                id="committee-section"
                style={{
                    padding: '60px 20px',
                    backgroundColor: '#fff',
                    transition: 'all 0.8s ease',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {/* CHIEF PATRON SECTION */}
                    <div style={{ marginBottom: '60px' }}>
                        {/* Section Header */}
                        <div
                            className={`committee-header ${isInView ? 'active' : ''}`}
                            style={{
                                textAlign: 'center',
                                marginBottom: '40px',
                                opacity: isInView ? 1 : 0,
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: '32px',
                                    fontWeight: '900',
                                    color: '#000',
                                    margin: '0 0 12px 0',
                                    letterSpacing: '-0.8px',
                                }}
                            >
                                CHIEF PATRON(S)
                            </h2>
                            <div
                                style={{
                                    height: '4px',
                                    width: '80px',
                                    background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 100%)`,
                                    margin: '0 auto',
                                    borderRadius: '10px',
                                    boxShadow: `0 4px 12px rgba(1, 166, 199, 0.2)`,
                                }}
                            ></div>
                        </div>

                        {/* Chief Patrons Grid */}
                        <div
                            className="committee-grid"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: '30px',
                                maxWidth: '950px',
                                margin: '0 auto',
                                justifyItems: 'center',
                            }}
                        >
                            {chiefPatrons.map((member, index) => (
                                <MemberCard key={index} member={member} index={index} type="chief" />
                            ))}
                        </div>
                    </div>

                    {/* PATRON SECTION */}
                    <div style={{ marginBottom: '60px' }}>
                        {/* Section Header */}
                        <div
                            className={`committee-header ${isInView ? 'active' : ''}`}
                            style={{
                                textAlign: 'center',
                                marginBottom: '40px',
                                opacity: isInView ? 1 : 0,
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: '32px',
                                    fontWeight: '900',
                                    color: '#000',
                                    margin: '0 0 12px 0',
                                    letterSpacing: '-0.8px',
                                }}
                            >
                                PATRON(S)
                            </h2>
                            <div
                                style={{
                                    height: '4px',
                                    width: '80px',
                                    background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 100%)`,
                                    margin: '0 auto',
                                    borderRadius: '10px',
                                    boxShadow: `0 4px 12px rgba(1, 166, 199, 0.2)`,
                                }}
                            ></div>
                        </div>

                        {/* Patrons Grid */}
                        <div
                            className="committee-grid"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: '30px',
                                maxWidth: '1050px',
                                margin: '0 auto',
                                justifyItems: 'center',
                            }}
                        >
                            {patrons.map((member, index) => (
                                <MemberCard key={index} member={member} index={index} type="patron" />
                            ))}
                        </div>
                    </div>

                    {/* ORGANISING COMMITTEE SECTION */}
                    <div>
                        {/* Section Header */}
                        <div
                            className={`committee-header ${isInView ? 'active' : ''}`}
                            style={{
                                textAlign: 'center',
                                marginBottom: '40px',
                                opacity: isInView ? 1 : 0,
                            }}
                        >
                            <h2
                                style={{
                                    fontSize: '32px',
                                    fontWeight: '900',
                                    color: '#000',
                                    margin: '0 0 12px 0',
                                    letterSpacing: '-0.8px',
                                }}
                            >
                                ORGANISING COMMITTEE
                            </h2>
                            <div
                                style={{
                                    height: '4px',
                                    width: '80px',
                                    background: `linear-gradient(90deg, ${primaryColor} 0%, #0088a0 100%)`,
                                    margin: '0 auto',
                                    borderRadius: '10px',
                                    boxShadow: `0 4px 12px rgba(1, 166, 199, 0.2)`,
                                }}
                            ></div>
                        </div>

                        {/* Organising Committee Grid */}
                        <div
                            className="committee-grid org"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: '25px',
                                maxWidth: '1300px',
                                margin: '0 auto',
                                justifyItems: 'center',
                            }}
                        >
                            {organizingCommittee.map((member, index) => (
                                <MemberCard key={index} member={member} index={index + patrons.length + chiefPatrons.length} type="org" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default CommitteeSection;