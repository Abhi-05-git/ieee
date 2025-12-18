import React from 'react';

export default function Footer() {
    const PhoneIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
    );

    const MailIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </svg>
    );

    const TwitterIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
        </svg>
    );

    const FacebookIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3a6 6 0 00-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a1 1 0 011-1h3z" />
        </svg>
    );

    const InstagramIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
            <circle cx="17.5" cy="6.5" r="1.5"></circle>
        </svg>
    );

    const YoutubeIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.54c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33z" />
            <polygon points="9.75 15.02 15.50 11.75 9.75 8.48 9.75 15.02" />
        </svg>
    );

    const LinkedinIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
            <circle cx="4" cy="4" r="2" />
        </svg>
    );

    return (
        <footer style={{ backgroundColor: '#1a1a2e', color: '#9ca3af' }}>
            <style>{`
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 48px 16px;
        }
        
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
          margin-bottom: 32px;
        }
        
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }
        
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          
          .footer-container {
            padding: 32px 16px;
          }
        }
        
        .footer-section {
          display: flex;
          flex-direction: column;
        }
        
        .section-title {
          font-size: 14px;
          font-weight: 700;
          color: white;
          padding-bottom: 12px;
          margin-bottom: 20px;
          border-bottom: 2px solid #01a6c7;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .venue-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        
        .venue-logo-img {
          width: 68px;
          height: 68px;
          border-radius: 4px;
          object-fit: contain;
          flex-shrink: 0;
        }
        
        .venue-header h3 {
          font-size: 25px;
          font-weight: bold;
          color: white;
          margin: 0;
        }
        
        .venue-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 15px;
        }
        
        .venue-content p {
          margin: 0;
        }
        
        .venue-content p:first-child {
          font-weight: 600;
          color: white;
        }
        
        .venue-content p:not(:first-child) {
          color: white;
        }
        
        .links-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .links-list a {
          color: white;
          text-decoration: none;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: color 0.3s;
        }
        
        .links-list a:hover {
          color: white;
        }
        
        .links-list span:first-child {
          color: #01a6c7;
          font-size: 17px;
        }
        
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .contact-person {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .contact-person p:first-child {
          font-weight: 600;
          color: white;
          font-size: 15px;
          margin: 0;
        }
        
        .contact-person p:last-child {
          color: #ffffffff;
          font-size: 15px;
          margin: 0;
        }
        
        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          color: #ffffffff;
        }
        
        .contact-item svg {
          flex-shrink: 0;
          color: #01a6c7;
        }
        
        .contact-item a {
          color: white;
          text-decoration: none;
          transition: color 0.3s;
        }
        
        .contact-item a:hover {
          color: white;
          text-decoration: underline;
        }
        
        .social-icons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .social-icons a {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #01a6c7;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s;
          text-decoration: none;
        }
        
        .social-icons a:hover {
          transform: scale(1.1);
        }
        
        .footer-divider {
          border-top: 1px solid #374151;
          margin: 32px 0;
        }
        
        .footer-bottom {
          text-align: center;
          font-size: 15px;
          color: white;
        }
        
        .footer-bottom p {
          margin: 0;
        }
        
        .footer-bottom strong {
          color: white;
          font-weight: 600;
        }
      `}</style>

            <div className="footer-container">
                <div className="footer-grid">
                    {/* Venue */}
                    <div className="footer-section">
                        <div className="venue-header">
                            <img
                                src="/images/gbu_logo.png"
                                alt="GBU Logo"
                                className="venue-logo-img"
                            />
                            <h3>Venue</h3>
                        </div>
                        <div className="venue-content">
                            <p>School of Engineering</p>
                            <p>Gautam Buddha University (GBU)</p>
                            <p>Greater Noida (U.P.)-201312</p>
                            <p>Delhi-NCR INDIA</p>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="footer-section">
                        <div className="section-title">Useful Links</div>
                        <ul className="links-list">
                            <li>
                                <a href="#">
                                    <span>›</span>
                                    <span>Location & IEEE Main page Link</span>
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <span>›</span>
                                    <span>Home</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div className="footer-section">
                        <div className="section-title">Contact Us</div>
                        <div className="contact-info">
                            <div className="contact-person">
                                <p>Dr. M.A. Ansari</p>
                                <p>Conference General Chair</p>
                            </div>
                            <div className="contact-list">
                                <div className="contact-item">
                                    <PhoneIcon />
                                    <a href="tel:+918595981801">+91 8595981801</a>
                                </div>
                                <div className="contact-item">
                                    <PhoneIcon />
                                    <a href="tel:+917838839188">+91 7838839188</a>
                                </div>
                                <div className="contact-item">
                                    <PhoneIcon />
                                    <a href="tel:+919891815179">+91 9891815179</a>
                                </div>
                                <div className="contact-item">
                                    <MailIcon />
                                    <a href="mailto:ic3ecsbhi@gbu.ac.in">ic3ecsbhi@gbu.ac.in</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Connect With Us */}
                    <div className="footer-section">
                        <div className="section-title">Connect With Us</div>
                        <div className="social-icons">
                            <a href="#" title="Twitter"><TwitterIcon /></a>
                            <a href="#" title="Facebook"><FacebookIcon /></a>
                            <a href="#" title="Instagram"><InstagramIcon /></a>
                            <a href="#" title="LinkedIn"><LinkedinIcon /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-divider"></div>

                <div className="footer-bottom">
                    <p>
                        © 2026 - IC3ECSBHI2026 | Design & Developed by <strong>Abhishek Tripathi</strong>
                    </p>
                </div>
            </div>
        </footer>
    );
}