import React, { useState, useEffect } from "react";

const ImageCarousel = () => {
    const images = [
        "/images/con1.webp",
        "/images/con5.webp",
        "/images/con6.webp",
    ];

    const textContent = [
        {
            mainTitle: "Welcome to 2",
            superscript: "nd",
            mainTitleEnd: "IEEE International Conference",
            subtitle: "on",
            description: "Cognitive Computing in Engineering, Communications, Sciences and Biomedical Health Informatics (IC3ECSBHI-2026)",
            date: "February 12-14, 2026",
            record: "(IEEE Conference Record # 67834)",
            coSponsored: "Technically Co-Sponsored by IEEE UP Section, India",
            organizedBy: "Organised by:",
            organizer: "School of Engineering, Gautam Buddha University,",
            organizerLocation: "Greater Noida (U.P.), Delhi-NCR, India",
        },
        {
            mainTitle: "Welcome to 2",
            superscript: "nd",
            mainTitleEnd: "IEEE International Conference",
            subtitle: "on",
            description: "Cognitive Computing in Engineering, Communications, Sciences and Biomedical Health Informatics (IC3ECSBHI-2026)",
            date: "February 12-14, 2026",
            record: "(IEEE Conference Record # 67834)",
            coSponsored: "Technically Co-Sponsored by IEEE UP Section, India",
            organizedBy: "Organised by:",
            organizer: "School of Engineering, Gautam Buddha University,",
            organizerLocation: "Greater Noida (U.P.), Delhi-NCR, India",
        },
        {
            mainTitle: "Welcome to 2",
            superscript: "nd",
            mainTitleEnd: "IEEE International Conference",
            subtitle: "on",
            description: "Cognitive Computing in Engineering, Communications, Sciences and Biomedical Health Informatics (IC3ECSBHI-2026)",
            date: "February 12-14, 2026",
            record: "(IEEE Conference Record # 67834)",
            coSponsored: "Technically Co-Sponsored by IEEE UP Section, India",
            organizedBy: "Organised by:",
            organizer: "School of Engineering, Gautam Buddha University,",
            organizerLocation: "Greater Noida (U.P.), Delhi-NCR, India",
        },
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [textKey, setTextKey] = useState(0);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length);
            setTextKey((prev) => prev + 1);
        }, 4000);
        return () => clearInterval(interval);
    }, [images.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
        setTextKey((prev) => prev + 1);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
        setTextKey((prev) => prev + 1);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
        setTextKey((prev) => prev + 1);
    };

    const getResponsiveStyles = () => {
        if (isMobile) {
            return {
                mainTitle: {
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    color: "#fff",
                    margin: "0 0 8px 0",
                    lineHeight: "1.1",
                    textShadow: "2px 2px 8px rgba(0, 0, 0, 0.6)",
                    letterSpacing: "-0.5px",
                },
                superscript: {
                    fontSize: "1.3rem",
                    fontWeight: 900,
                    marginLeft: "3px",
                },
                subtitle: {
                    fontSize: "0.9rem",
                    color: "#E8F5FF",
                    margin: "6px 0 8px 0",
                    fontWeight: 500,
                    textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
                },
                description: {
                    fontSize: "0.85rem",
                    color: "#fff",
                    margin: "0 0 6px 0",
                    lineHeight: "1.5",
                    fontWeight: 600,
                    textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
                },
                conference: {
                    fontSize: "0.75rem",
                    color: "#E8F5FF",
                    margin: "4px 0 12px 0",
                    fontWeight: 600,
                    textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
                },
                dateBadge: {
                    padding: "10px 20px",
                    fontSize: "0.85rem",
                    backgroundColor: "#01a6c7ff",
                    border: "none",
                    borderRadius: "40px",
                    color: "#fff",
                    fontWeight: 700,
                    cursor: "default",
                    transition: "all 0.3s ease",
                    display: "inline-block",
                    boxShadow: "0 4px 15px rgba(30, 125, 233, 0.4)",
                    letterSpacing: "0.5px",
                },
                record: {
                    fontSize: "0.75rem",
                    color: "#E8F5FF",
                    margin: "10px 0 6px 0",
                    fontWeight: 500,
                    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
                },
                coSponsored: {
                    fontSize: "0.75rem",
                    color: "#E8F5FF",
                    margin: "6px 0 10px 0",
                    fontWeight: 500,
                    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
                },
                organizedBy: {
                    fontSize: "0.8rem",
                    color: "#E8F5FF",
                    margin: "0 0 4px 0",
                    fontWeight: 700,
                    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
                },
                organizer: {
                    fontSize: "0.75rem",
                    color: "#fff",
                    margin: "3px 0",
                    fontWeight: 600,
                    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
                },
                organizerLocation: {
                    fontSize: "0.75rem",
                    color: "#fff",
                    margin: "3px 0",
                    fontWeight: 600,
                    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
                },
                contentWrapper: {
                    position: "absolute",
                    top: "50%",
                    left: "5%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                    textAlign: "left",
                    color: "#fff",
                    width: "90%",
                    maxWidth: "100%",
                    padding: "20px",
                },
                arrow: {
                    position: "absolute",
                    top: "50%",
                    transform: "translateY(-50%) scale(1)",
                    zIndex: 3,
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                    border: "none",
                    color: "#fff",
                    fontSize: "1.8rem",
                    cursor: "pointer",
                    padding: "8px 10px",
                    borderRadius: "5px",
                    transition: "all 0.3s ease",
                },
            };
        }
        return null;
    };

    const responsiveStyles = getResponsiveStyles();

    return (
        <div style={styles.carousel}>
            {/* Image slides */}
            {images.map((img, index) => (
                <img
                    key={index}
                    src={img}
                    alt={`Carousel slide ${index + 1}`}
                    style={{
                        ...styles.image,
                        opacity: currentSlide === index ? 1 : 0,
                        transition: "opacity 1s ease-in-out",
                    }}
                />
            ))}

            {/* Dark overlay */}
            <div style={styles.overlay}></div>

            {/* Center content */}
            <div style={responsiveStyles ? responsiveStyles.contentWrapper : styles.contentWrapper}>
                <div key={textKey} style={styles.content}>
                    {/* Main Title */}
                    <h1 style={responsiveStyles ? responsiveStyles.mainTitle : styles.mainTitle}>
                        <span style={styles.titlePart1}>{textContent[currentSlide].mainTitle}</span>
                        <sup style={responsiveStyles ? responsiveStyles.superscript : styles.superscript}>{textContent[currentSlide].superscript}</sup>
                        <br />
                        <span style={styles.titlePart2}>{textContent[currentSlide].mainTitleEnd}</span>
                    </h1>

                    {/* Subtitle */}
                    <p style={responsiveStyles ? responsiveStyles.subtitle : styles.subtitle}>
                        {textContent[currentSlide].subtitle}
                    </p>

                    {/* Description */}
                    <p style={responsiveStyles ? responsiveStyles.description : styles.description}>
                        {textContent[currentSlide].description}
                    </p>

                    {/* Conference Code */}
                    <p style={responsiveStyles ? responsiveStyles.conference : styles.conference}>
                        {textContent[currentSlide].conference}
                    </p>

                    {/* Date Badge */}
                    <div style={styles.dateContainer}>
                        <span style={responsiveStyles ? responsiveStyles.dateBadge : styles.dateBadge}>
                            {textContent[currentSlide].date}
                        </span>
                    </div>

                    {/* Record */}
                    <p style={responsiveStyles ? responsiveStyles.record : styles.record}>
                        {textContent[currentSlide].record}
                    </p>

                    {/* Co-Sponsored */}
                    <p style={responsiveStyles ? responsiveStyles.coSponsored : styles.coSponsored}>
                        {textContent[currentSlide].coSponsored}
                    </p>

                    {/* Organized By Section */}
                    <div style={responsiveStyles ? { ...styles.organizedSection, marginTop: "10px", padding: "10px 0" } : styles.organizedSection}>
                        <p style={responsiveStyles ? responsiveStyles.organizedBy : styles.organizedBy}>
                            {textContent[currentSlide].organizedBy}
                        </p>
                        <p style={responsiveStyles ? responsiveStyles.organizer : styles.organizer}>
                            {textContent[currentSlide].organizer}
                        </p>
                        <p style={responsiveStyles ? responsiveStyles.organizerLocation : styles.organizerLocation}>
                            {textContent[currentSlide].organizerLocation}
                        </p>
                    </div>
                </div>
            </div>

            {/* Left Arrow */}
            <button
                onClick={prevSlide}
                style={responsiveStyles ? { ...responsiveStyles.arrow, left: "10px" } : { ...styles.arrow, left: "25px" }}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.6)";
                    e.target.style.transform = "translateY(-50%) scale(1.1)";
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
                    e.target.style.transform = "translateY(-50%) scale(1)";
                }}
            >
                ❮
            </button>

            {/* Right Arrow */}
            <button
                onClick={nextSlide}
                style={responsiveStyles ? { ...responsiveStyles.arrow, right: "10px" } : { ...styles.arrow, right: "25px" }}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.6)";
                    e.target.style.transform = "translateY(-50%) scale(1.1)";
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "rgba(255, 255, 255, 0.3)";
                    e.target.style.transform = "translateY(-50%) scale(1)";
                }}
            >
                ❯
            </button>

            {/* Dots navigation */}
            {/* <div style={isMobile ? { ...styles.dotsContainer, bottom: "20px" } : styles.dotsContainer}>
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        style={{
                            ...styles.dot,
                            width: isMobile ? "10px" : "14px",
                            height: isMobile ? "10px" : "14px",
                            backgroundColor: currentSlide === index ? "#01a6c7ff" : "rgba(255, 255, 255, 0.4)",
                            transform: currentSlide === index ? "scale(1.3)" : "scale(1)",
                        }}
                    />
                ))}
            </div> */}

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @media (max-width: 768px) {
                    * {
                        box-sizing: border-box;
                    }
                }
            `}</style>
        </div>
    );
};

const styles = {
    carousel: {
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        top: 0,
        left: 0,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.44)",
        zIndex: 1,
    },
    contentWrapper: {
        position: "absolute",
        top: "50%",
        left: "10%",
        transform: "translateY(-50%)",
        zIndex: 2,
        textAlign: "left",
        color: "#fff",
        width: "85%",
        maxWidth: "900px",
        padding: "40px",
    },
    content: {
        fontFamily: "'Poppins', sans-serif",
        animation: "fadeInUp 0.8s ease-in-out both",
    },
    mainTitle: {
        fontSize: "3rem",
        fontWeight: 900,
        color: "#fff",
        margin: "0 0 10px 0",
        lineHeight: "1.1",
        textShadow: "2px 2px 8px rgba(0, 0, 0, 0.6)",
        letterSpacing: "-0.5px",
    },
    titlePart1: {
        display: "inline",
    },
    titlePart2: {
        display: "inline",
    },
    superscript: {
        fontSize: "2.5rem",
        fontWeight: 900,
        marginLeft: "5px",
    },
    subtitle: {
        fontSize: "1.4rem",
        color: "#E8F5FF",
        margin: "8px 0 12px 0",
        fontWeight: 500,
        textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
    },
    description: {
        fontSize: "1.25rem",
        color: "#fff",
        margin: "0 0 8px 0",
        lineHeight: "1.5",
        fontWeight: 600,
        textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
    },
    conference: {
        fontSize: "1.15rem",
        color: "#E8F5FF",
        margin: "5px 0 20px 0",
        fontWeight: 600,
        textShadow: "1px 1px 4px rgba(0, 0, 0, 0.5)",
    },
    dateContainer: {
        margin: "20px 0",
        display: "flex",
        justifyContent: "flex-start",
    },
    dateBadge: {
        padding: "14px 32px",
        fontSize: "1.1rem",
        backgroundColor: "#01a6c7ff",
        border: "none",
        borderRadius: "40px",
        color: "#fff",
        fontWeight: 700,
        cursor: "default",
        transition: "all 0.3s ease",
        display: "inline-block",
        boxShadow: "0 4px 15px rgba(30, 125, 233, 0.4)",
        letterSpacing: "0.5px",
    },
    record: {
        fontSize: "0.95rem",
        color: "#E8F5FF",
        margin: "16px 0 8px 0",
        fontWeight: 500,
        textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
    },
    coSponsored: {
        fontSize: "0.95rem",
        color: "#E8F5FF",
        margin: "8px 0 16px 0",
        fontWeight: 500,
        textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
    },
    organizedSection: {
        marginTop: "18px",
        padding: "16px 0",
        borderTop: "2px solid rgba(255, 255, 255, 0.45)",
    },
    organizedBy: {
        fontSize: "1rem",
        color: "#E8F5FF",
        margin: "0 0 6px 0",
        fontWeight: 700,
        textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
    },
    organizer: {
        fontSize: "0.95rem",
        color: "#fff",
        margin: "4px 0",
        fontWeight: 600,
        textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
    },
    organizerLocation: {
        fontSize: "0.95rem",
        color: "#fff",
        margin: "4px 0",
        fontWeight: 600,
        textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
    },
    arrow: {
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%) scale(1)",
        zIndex: 3,
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        border: "none",
        color: "#fff",
        fontSize: "2.8rem",
        cursor: "pointer",
        padding: "12px 16px",
        borderRadius: "8px",
        transition: "all 0.3s ease",
    },
    dotsContainer: {
        position: "absolute",
        bottom: "35px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 3,
        display: "flex",
        gap: "12px",
    },
    dot: {
        borderRadius: "50%",
        border: "none",
        cursor: "pointer",
        transition: "all 0.3s ease",
    },
};

export default ImageCarousel;