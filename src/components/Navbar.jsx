import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css';

import { FiMenu, FiX } from 'react-icons/fi';

import 'primeicons/primeicons.css';
import { Link, useNavigate } from "react-router-dom";

// Use the same API_BASE_URL as ProductCategories.jsx
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Navcon = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);
    const [productHeadings, setProductHeadings] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    const [error, setError] = useState(null);
    const [downloadingPDF, setDownloadingPDF] = useState(null);
    const megaRef = useRef(null);
    const productsRef = useRef(null);
    const navigate = useNavigate();

    // Brochure PDF configuration
    const brochures = [
        {
            id: 'personal-care',
            title: 'Personal Care Brochure',
            pdfPath: brochurePDF,
            fileName: 'GFCP-Brochure.pdf'
        }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                megaRef.current &&
                !megaRef.current.contains(e.target) &&
                !productsRef.current.contains(e.target)
            ) {
                setMegaOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch product headings when component mounts
    useEffect(() => {
        fetchProductHeadings();
    }, []);

    const fetchProductHeadings = async () => {
        try {
            setLoadingProducts(true);
            setError(null);

            console.log(
                "Navbar: Attempting to fetch product headings from:",
                `${API_BASE_URL}/product-headings`,
            );

            if (!API_BASE_URL) {
                console.error("VITE_API_BASE_URL is not defined");
                setError("API configuration error. Please check the application settings.");
                setLoadingProducts(false);
                return;
            }

            const fullUrl = `${API_BASE_URL}/product-headings`;
            console.log("Navbar: Full API URL:", fullUrl);

            const response = await fetch(fullUrl, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
            });

            console.log("Navbar: Response status:", response.status);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const rawText = await response.text();
            console.log("Navbar: Raw API response:", rawText);

            if (!rawText || rawText.trim() === "") {
                console.warn("Navbar: Empty response received from API");
                setProductHeadings([]);
                setLoadingProducts(false);
                return;
            }

            let data;
            try {
                data = JSON.parse(rawText);
            } catch (parseError) {
                console.error("Navbar: JSON parse error:", parseError);

                const cleanedText = rawText.replace(/^\s+/, "");
                try {
                    data = JSON.parse(cleanedText);
                    console.log("Navbar: Parsed JSON after cleaning:", data);
                } catch (secondError) {
                    console.error("Navbar: Second parse attempt failed:", secondError);
                    throw new Error("Failed to parse server response");
                }
            }

            console.log("Navbar: Final parsed product headings data:", data);

            let headings = [];
            if (Array.isArray(data)) {
                headings = data;
            } else if (data && typeof data === "object") {
                headings =
                    data.productHeadings || data.data || data.items || data.results || [];
            }

            setProductHeadings(headings);
            setError(null);
        } catch (error) {
            console.error('Navbar: Error fetching product headings:', error);
            setError("Failed to load product categories.");
            setProductHeadings([]);
        } finally {
            setLoadingProducts(false);
        }
    };

    // PDF Download Handler
    const handlePDFDownload = async (brochure) => {
        setDownloadingPDF(brochure.id);

        try {
            const response = await fetch(brochure.pdfPath);

            if (!response.ok) {
                throw new Error('Failed to download PDF');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = brochure.fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            console.log(`Downloaded: ${brochure.fileName}`);
        } catch (error) {
            console.error('PDF Download error:', error);
            alert(`Failed to download ${brochure.title}`);
        } finally {
            setDownloadingPDF(null);
        }
    };

    // Function to handle navigation to homepage sections
    const handleSectionNavigation = (sectionId) => {
        navigate('/', { replace: true });
        setTimeout(() => {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const handleHomeNavigation = () => {
        navigate('/');
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    // Split product headings into two columns
    const midpoint = Math.ceil(productHeadings.length / 2);
    const firstColumnHeadings = productHeadings.slice(0, midpoint);
    const secondColumnHeadings = productHeadings.slice(midpoint);

    return (
        <>
            <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id='home'>
                <div className="navbar-container">

                    <div className="logo-container">
                        <img
                            src={scrolled ? logoBlack : logoWhite}
                            alt="Logo"
                            className="logo-image"
                        />
                    </div>

                    <div className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
                    </div>

                    <nav className={`nav-menu ${mobileOpen ? 'open' : ''}`}>
                        <a href="#" onClick={(e) => {
                            e.preventDefault();
                            handleHomeNavigation();
                        }}>Home</a>
                        <a href="#about" onClick={(e) => {
                            e.preventDefault();
                            handleSectionNavigation('about');
                        }}>About Us</a>
                        <a href="#services" onClick={(e) => {
                            e.preventDefault();
                            handleSectionNavigation('services');
                        }}>Our Services</a>

                        <div
                            className="products-menu "
                            ref={productsRef}
                            onMouseEnter={() => setMegaOpen(true)}
                            onClick={() => setMegaOpen(!megaOpen)}
                        >
                            <span className={`products-link ${scrolled ? 'scrolled' : ''}`}>
                                Products &nbsp;<i className="pi pi-angle-down"></i>
                            </span>
                        </div>

                        <Link to="/contact">Contact Us</Link>
                    </nav>
                </div>
            </header>

            {megaOpen && (
                <div
                    className="mega-menu-wrapper open"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                    ref={megaRef}
                >
                    <div className="mega-menu">
                        <div className="mega-content">
                            {/* Brochure Section */}
                            <div className="mega-column brochure-section">
                                <div className="column-header">
                                    <div className="header-icon resources">
                                        <i className="pi pi-file-pdf"></i>
                                    </div>
                                    <h5 className="header-title">Resources</h5>
                                </div>
                                <div className="items-list">
                                    {brochures.map((brochure) => (
                                        <div key={brochure.id} className="menu-item brochure-item">
                                            <p className="item-text">{brochure.title}</p>
                                            <button
                                                onClick={() => handlePDFDownload(brochure)}
                                                disabled={downloadingPDF === brochure.id}
                                                className="download-btn"
                                                title={`Download ${brochure.title}`}
                                            >
                                                {downloadingPDF === brochure.id ? (
                                                    <i className="pi pi-spin pi-spinner"></i>
                                                ) : (
                                                    <i className="pi pi-download"></i>
                                                )}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Products Column 1 */}
                            <div className="mega-column">
                                <div className="column-header">
                                    <div className="header-icon products">
                                        <i className="pi pi-box"></i>
                                    </div>
                                    <h5 className="header-title">Products</h5>
                                </div>
                                <div className="items-list">
                                    {loadingProducts ? (
                                        <div className="loading-state">
                                            <div className="spinner"></div>
                                            <p>Loading...</p>
                                        </div>
                                    ) : error ? (
                                        <div className="error-state">
                                            <i className="pi pi-exclamation-circle"></i>
                                            <p>{error}</p>
                                            <button onClick={fetchProductHeadings} className="retry-btn">
                                                Retry
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            {firstColumnHeadings.map((item) => (
                                                <Link
                                                    key={item._id || item.id}
                                                    to={`/category/${encodeURIComponent(item.name)}`}
                                                    onClick={() => setMegaOpen(false)}
                                                    className="menu-item category-item"
                                                >
                                                    <span className="item-dot"></span>
                                                    <p className="item-text">{item.name}</p>
                                                </Link>
                                            ))}
                                            {productHeadings.length === 0 && (
                                                <p className="empty-state">No categories</p>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Products Column 2 */}
                            <div className="mega-column">
                                <div className="column-header">
                                    <div className="header-icon featured">
                                        <i className="pi pi-star"></i>
                                    </div>
                                    <h5 className="header-title">Featured</h5>
                                </div>
                                <div className="items-list">
                                    {!loadingProducts && !error && (
                                        <>
                                            {secondColumnHeadings.map((item) => (
                                                <Link
                                                    key={item._id || item.id}
                                                    to={`/category/${encodeURIComponent(item.name)}`}
                                                    onClick={() => setMegaOpen(false)}
                                                    className="menu-item category-item"
                                                >
                                                    <span className="item-dot"></span>
                                                    <p className="item-text">{item.name}</p>
                                                </Link>
                                            ))}
                                            <Link to="/products" onClick={() => setMegaOpen(false)} className="view-all-link">
                                                <span>Explore All</span>
                                                <i className="pi pi-arrow-right"></i>
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navcon;