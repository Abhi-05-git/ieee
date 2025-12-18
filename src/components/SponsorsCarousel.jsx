import React, { useState, useEffect, useRef } from 'react';

const SponsorsCarousel = () => {
    const primaryColor = '#01a6c7';
    const [isInView, setIsInView] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [autoScroll, setAutoScroll] = useState(true);
    const carouselRef = useRef(null);
    const scrollIntervalRef = useRef(null);

    const sponsors = [
        {
            name: 'DRDO',
            image: '/sponsors/DRDO.png',
        },
        {
            name: 'CCET',
            image: '/sponsors/CSIR.png',
        },
        {
            name: 'Gautam Buddha University',
            image: '/sponsors/gbu_slid1.png',
        },
        {
            name: 'IEEE',
            image: '/sponsors/ieee_slid.png',
        },
        {
            name: 'Gautam Buddha University',
            image: '/sponsors/gbu.png',
        },
        {
            name: 'UPCST',
            image: '/sponsors/UPcst.png',
        },
        {
            name: 'SOCIETY',
            image: '/sponsors/soci.png',
        },
        {
            name: 'IIC',
            image: '/sponsors/insti.png',
        },
        {
            name: 'IEEE UP Section',
            image: '/sponsors/ieee_up_section_logo.png',
        },
    ];

    // Intersection Observer for animations on scroll
    useEffect(() => {
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.target.id === 'sponsors-section') {
                    setIsInView(entry.isIntersecting);
                }
            });
        }, observerOptions);

        const sponsorsSection = document.getElementById('sponsors-section');
        if (sponsorsSection) observer.observe(sponsorsSection);

        return () => {
            if (sponsorsSection) observer.unobserve(sponsorsSection);
        };
    }, []);

    // Auto-scroll functionality with proper infinite loop
    useEffect(() => {
        if (!autoScroll || isDragging || !carouselRef.current) return;

        const carousel = carouselRef.current;

        scrollIntervalRef.current = setInterval(() => {
            if (carousel) {
                carousel.scrollLeft += 2;

                // Check if we've scrolled past the middle point
                // Reset to beginning for seamless loop
                const maxScroll = carousel.scrollWidth / 2;

                if (carousel.scrollLeft >= maxScroll) {
                    carousel.scrollLeft = 0;
                }
            }
        }, 30);

        return () => {
            if (scrollIntervalRef.current) clearInterval(scrollIntervalRef.current);
        };
    }, [autoScroll, isDragging]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setAutoScroll(false);
        setStartX(e.pageX - carouselRef.current.offsetLeft);
        setScrollLeft(carouselRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        setTimeout(() => setAutoScroll(true), 1000);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        setTimeout(() => setAutoScroll(true), 1000);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();

        const x = e.pageX - carouselRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        carouselRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        setAutoScroll(false);
        setStartX(e.touches[0].pageX - carouselRef.current.offsetLeft);
        setScrollLeft(carouselRef.current.scrollLeft);
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;

        const x = e.touches[0].pageX - carouselRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        carouselRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
        setTimeout(() => setAutoScroll(true), 1000);
    };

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

                .sponsors-header.active {
                    animation: slideInUp 0.7s ease-out forwards;
                }

                .sponsors-carousel.active {
                    animation: fadeInScale 0.8s ease-out 0.2s forwards;
                }

                .sponsor-card {
                    flex-shrink: 0;
                    cursor: grab;
                    user-select: none;
                    transition: all 0.4s ease;
                }

                .sponsor-card:active {
                    cursor: grabbing;
                }

                .sponsors-carousel {
                    scroll-behavior: auto;
                    -webkit-user-select: none;
                    -moz-user-select: none;
                    -ms-user-select: none;
                    user-select: none;
                }

                .sponsors-carousel::-webkit-scrollbar {
                    height: 6px;
                }

                .sponsors-carousel::-webkit-scrollbar-track {
                    background: rgba(1, 166, 199, 0.1);
                    border-radius: 10px;
                }

                .sponsors-carousel::-webkit-scrollbar-thumb {
                    background: #01a6c7;
                    border-radius: 10px;
                }

                .sponsors-carousel::-webkit-scrollbar-thumb:hover {
                    background: #0088a0;
                }

                @media (max-width: 768px) {
                    h2 {
                        font-size: 28px !important;
                    }

                    .sponsor-card {
                        min-width: 140px !important;
                    }

                    .sponsor-card img {
                        width: 140px !important;
                        height: 140px !important;
                    }
                }

                @media (max-width: 480px) {
                    h2 {
                        font-size: 24px !important;
                    }

                    .sponsor-card {
                        min-width: 110px !important;
                    }

                    .sponsor-card img {
                        width: 110px !important;
                        height: 110px !important;
                    }

                    .sponsor-card p {
                        font-size: 11px !important;
                    }
                }
            `}</style>

            {/* SPONSORS SECTION */}
            <section
                id="sponsors-section"
                style={{
                    padding: '70px 20px',
                    backgroundColor: '#fff',
                    transition: 'all 0.8s ease',
                    width: '100%',
                }}
            >
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    {/* Section Header */}
                    <div
                        className={`sponsors-header ${isInView ? 'active' : ''}`}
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
                            SPONSORS
                        </h2>
                        <div
                            style={{
                                height: '6px',
                                width: '120px',
                                background: `#0088a0`,
                                margin: '0 auto',
                                borderRadius: '10px',
                                boxShadow: `0 4px 15px rgba(255, 20, 147, 0.3)`,
                                transition: 'width 0.8s ease',
                            }}
                        ></div>
                    </div>

                    {/* Carousel Container */}
                    <div
                        className={`sponsors-carousel ${isInView ? 'active' : ''}`}
                        style={{
                            opacity: isInView ? 1 : 0,
                            display: 'flex',
                            gap: '30px',
                            padding: '20px 0',
                            overflowX: 'auto',
                            overflowY: 'hidden',
                            scrollBehavior: 'auto',
                            cursor: isDragging ? 'grabbing' : 'grab',
                        }}
                        ref={carouselRef}
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeave}
                        onMouseUp={handleMouseUp}
                        onMouseMove={handleMouseMove}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        {/* Duplicate sponsors 3 times for seamless infinite scroll */}
                        {[...sponsors, ...sponsors, ...sponsors].map((sponsor, index) => (
                            <div
                                key={index}
                                className="sponsor-card"
                                style={{
                                    minWidth: '180px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '20px',
                                    backgroundColor: '#f9f9f9',
                                    borderRadius: '12px',
                                    border: `2px solid rgba(1, 166, 199, 0.1)`,
                                    boxShadow: '0 4px 12px rgba(1, 166, 199, 0.08)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(1, 166, 199, 0.2)';
                                    e.currentTarget.style.transform = 'translateY(-6px)';
                                    e.currentTarget.style.borderColor = primaryColor;
                                    e.currentTarget.style.backgroundColor = '#fff';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(1, 166, 199, 0.08)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'rgba(1, 166, 199, 0.1)';
                                    e.currentTarget.style.backgroundColor = '#f9f9f9';
                                }}
                            >
                                {/* Logo Image */}
                                <img
                                    src={sponsor.image}
                                    alt={sponsor.name}
                                    style={{
                                        width: '180px',
                                        height: '180px',
                                        objectFit: 'contain',
                                        padding: '10px',
                                    }}
                                    draggable={false}
                                />

                                {/* Sponsor Name */}
                                <p
                                    style={{
                                        margin: '0',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                        color: primaryColor,
                                        textAlign: 'center',
                                        lineHeight: '1.4',
                                    }}
                                >
                                    {sponsor.name}
                                </p>
                            </div>
                        ))}
                    </div>


                </div>
            </section>
        </>
    );
};

export default SponsorsCarousel;