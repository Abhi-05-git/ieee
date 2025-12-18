import React, { useState, useEffect } from 'react';

const CMTAcknowledgment = () => {
    const primaryColor = '#01a6c7';
    const [isInView, setIsInView] = useState(false);

    const acknowledgmentText = "The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.";

    // Intersection Observer for animations on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target.id === 'cmt-section') {
                    setIsInView(entry.isIntersecting);
                }
            });
        }, observerOptions);

        const cmtSection = document.getElementById('cmt-section');
        if (cmtSection) observer.observe(cmtSection);

        return () => {
            if (cmtSection) observer.unobserve(cmtSection);
        };
    }, []);

    return (
        <>
            <style>{`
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

                .cmt-header.active {
                    animation: slideInUp 0.7s ease-out forwards;
                }

                .cmt-content.active {
                    animation: slideInUp 0.8s ease-out 0.2s forwards;
                }

                .cmt-accent-left.active,
                .cmt-accent-right.active {
                    animation: fadeInScale 0.8s ease-out 0.4s forwards;
                }

                @media (max-width: 768px) {
                    h2 {
                        font-size: 28px !important;
                    }

                    .cmt-text {
                        font-size: 15px !important;
                    }
                    .cmt-accent-right{
                    display:none !important;}
                }

                @media (max-width: 480px) {
                    h2 {
                        font-size: 24px !important;
                    }

                    .cmt-text {
                        font-size: 14px !important;
                    }

                    .cmt-container {
                        padding: 30px 16px !important;
                    }
                }
            `}</style>

            {/* CMT ACKNOWLEDGMENT SECTION */}
            <section
                id="cmt-section"
                style={{
                    padding: '70px 20px',
                    backgroundColor: '#F0F8FB',
                    transition: 'all 0.8s ease',
                    width: '100%',
                    overflow: 'visible',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    {/* Section Header */}
                    <div
                        className={`cmt-header ${isInView ? 'active' : ''}`}
                        style={{
                            textAlign: 'center',
                            marginBottom: '50px',
                            opacity: isInView ? 1 : 0,
                        }}
                    >
                        <h2
                            style={{
                                fontSize: '40px',
                                fontWeight: '900',
                                color: '#000',
                                margin: '0 0 15px 0',
                                letterSpacing: '-1px',
                                transition: 'all 0.6s ease',
                            }}
                        >
                            CMT ACKNOWLEDGMENT
                        </h2>
                        <div
                            style={{
                                height: '6px',
                                width: '120px',
                                backgroundColor: primaryColor,
                                margin: '0 auto',
                                borderRadius: '10px',
                                boxShadow: `0 4px 15px rgba(255, 20, 147, 0.3)`,
                                transition: 'width 0.8s ease',
                            }}
                        ></div>
                    </div>

                    {/* Content Container */}
                    <div
                        className={`cmt-content ${isInView ? 'active' : ''}`}
                        style={{
                            opacity: isInView ? 1 : 0,
                            position: 'relative',
                        }}
                    >
                        {/* Left Accent */}
                        <div
                            className={`cmt-accent-left ${isInView ? 'active' : ''}`}
                            style={{
                                position: 'absolute',
                                left: '-60px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '120px',
                                height: '120px',
                                backgroundColor: primaryColor,
                                borderRadius: '50%',
                                opacity: 0.08,
                                zIndex: 0,
                            }}
                        ></div>

                        {/* Right Accent */}
                        <div
                            className={`cmt-accent-right ${isInView ? 'active' : ''}`}
                            style={{
                                position: 'absolute',
                                right: '-80px',
                                bottom: '-40px',
                                width: '150px',
                                height: '150px',
                                backgroundColor: primaryColor,
                                borderRadius: '50%',
                                opacity: 0.08,
                                zIndex: 0,
                            }}
                        ></div>

                        {/* Main Content Box */}
                        <div
                            className="cmt-container"
                            style={{
                                backgroundColor: '#fff',
                                borderRadius: '16px',
                                padding: '50px 45px',
                                boxShadow: '0 10px 40px rgba(1, 166, 199, 0.12)',
                                border: `2px solid rgba(1, 166, 199, 0.15)`,
                                position: 'relative',
                                zIndex: 1,
                                transition: 'all 0.4s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.boxShadow = '0 16px 50px rgba(1, 166, 199, 0.2)';
                                e.currentTarget.style.borderColor = primaryColor;
                                e.currentTarget.style.transform = 'translateY(-4px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 10px 40px rgba(1, 166, 199, 0.12)';
                                e.currentTarget.style.borderColor = 'rgba(1, 166, 199, 0.15)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            {/* Quote Icon */}
                            <div
                                style={{
                                    marginBottom: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                }}
                            >
                                <svg
                                    width="40"
                                    height="40"
                                    viewBox="0 0 40 40"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="20" cy="20" r="20" fill={primaryColor} opacity="0.15" />
                                    <path
                                        d="M13 18C13 14.13 16.13 11 20 11C20.55 11 21 10.55 21 10C21 9.45 20.55 9 20 9C15.03 9 11 13.03 11 18V26C11 28.21 12.79 30 15 30H19C21.21 30 23 28.21 23 26V22C23 20.34 21.66 19 20 19H15C14.45 19 14 19.45 14 20C14 20.55 14.45 21 15 21H20C20.55 21 21 21.45 21 22V26C21 27.1 20.1 28 19 28H15C13.9 28 13 27.1 13 26V18Z"
                                        fill={primaryColor}
                                    />
                                </svg>
                                <div
                                    style={{
                                        width: '1px',
                                        height: '30px',
                                        backgroundColor: primaryColor,
                                        opacity: 0.3,
                                    }}
                                ></div>
                            </div>

                            {/* Acknowledgment Text */}
                            <p
                                className="cmt-text"
                                style={{
                                    fontSize: '17px',
                                    lineHeight: '1.85',
                                    color: '#2c3e50',
                                    margin: '0',
                                    fontWeight: '500',
                                    letterSpacing: '0.3px',
                                    textAlign: 'justify',
                                    fontStyle: 'italic',
                                }}
                            >
                                {acknowledgmentText}
                            </p>

                            {/* Microsoft Logo / Badge */}
                            <div
                                style={{
                                    marginTop: '25px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    paddingTop: '25px',
                                    borderTop: `1px solid rgba(1, 166, 199, 0.15)`,
                                }}
                            >
                                <div
                                    style={{
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '50%',
                                        backgroundColor: primaryColor,
                                    }}
                                ></div>
                                <p
                                    style={{
                                        margin: '0',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: primaryColor,
                                        letterSpacing: '0.5px',
                                    }}
                                >
                                    Microsoft CMT Service
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Decorative Line */}
                    <div
                        style={{
                            marginTop: '50px',
                            height: '2px',
                            background: `linear-gradient(90deg, transparent 0%, ${primaryColor} 20%, ${primaryColor} 80%, transparent 100%)`,
                            opacity: isInView ? 1 : 0,
                            transition: 'opacity 0.8s ease',
                        }}
                    ></div>
                </div>
            </section>
        </>
    );
};

export default CMTAcknowledgment;