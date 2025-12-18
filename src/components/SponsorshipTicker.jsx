import React, { useRef } from 'react';

export default function SponsorshipTicker() {
    const tickerRef = useRef(null);

    const handleDownloadPDF = () => {
        // Download the PDF file from the server
        const link = document.createElement('a');
        link.href = '/sponsors/IEEE_Brochure.pdf';
        link.download = 'IEEE_Brochure.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (

        <div className="w-full " style={{ backgroundColor: '#FFFFFF' }}>
            <div className="flex items-center justify-center px-2 md:px-4">
                <div className="w-full max-w-5xl">
                    {/* News Ticker Container */}
                    <div className="overflow-hidden  rounded-4xl" style={{ backgroundColor: '#01a6c7', marginBottom: '40px' }}>
                        <div
                            className="flex items-center gap-3 md:gap-4 p-3 md:p-4"
                            style={{ backgroundColor: '#01a6c7', padding: '10px' }}
                        >
                            {/* Badge */}
                            <div
                                className="px-8 py-3 rounded-xl font-bold text-xs md:text-base whitespace-nowrap flex-shrink-0 text-white"
                                style={{ backgroundColor: 'rgba(255, 255, 255, 0.25)', padding: '5px' }}
                            >
                                FOR SPONSORSHIP
                            </div>

                            {/* Ticker Content */}
                            <div className="flex-1 overflow-hidden px-3 md:px-4 py-1">
                                <div className="relative h-8 md:h-10 flex items-center">
                                    <style>{`
                    @keyframes slide {
                      0% {
                        transform: translateX(100%);
                      }
                      100% {
                        transform: translateX(-100%);
                      }
                    }
                    
                    .ticker-text {
                      animation: slide 15s linear infinite;
                      white-space: nowrap;
                    }

                    @media (max-width: 768px) {
                      .ticker-text {
                        animation: slide 12s linear infinite;
                        font-size: 0.75rem;
                      }
                    }
                  `}</style>

                                    <div className="ticker-text text-white font-semibold text-sm md:text-base">
                                        Sponsorship Proposals invited – Click here to view details
                                    </div>
                                </div>
                            </div>

                            {/* Download Button */}
                            <button
                                onClick={handleDownloadPDF}
                                className="text-white rounded-xl p-2 md:p-2.5 flex items-center justify-center gap-1.5 font-semibold transition-all flex-shrink-0 shadow-lg hover:shadow-xl whitespace-nowrap"
                                style={{ backgroundColor: 'white', color: '#01a6c7' }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'scale(1.05)';
                                    e.target.style.backgroundColor = '#f0f9fc';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'scale(1)';
                                    e.target.style.backgroundColor = 'white';
                                }}
                                title="Download PDF"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                                <span className="text-xs md:text-sm font-bold">Download</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}