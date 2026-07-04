import { Shield, Lock, Award } from 'lucide-react';

export default function Footer({ onNav }) {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <div className="footer-brand">
                    <button className="logo" onClick={() => onNav('home')}>
                        <span className="logo-mark">◆</span>
                        <span className="logo-text">Danube<span>Stays</span></span>
                    </button>
                    <p>Your trusted partner for extraordinary stays worldwide. Discover, book, and experience the world's finest accommodations.</p>
                    <div className="social-row">
                        <button className="social-btn">f</button>
                        <button className="social-btn">𝕏</button>
                        <button className="social-btn">in</button>
                        <button className="social-btn">◎</button>
                    </div>
                </div>
                <div className="footer-col">
                    <h4>Company</h4>
                    <a>About Us</a><a>Careers</a><a>Press</a><a>Blog</a><a>Contact</a>
                </div>
                <div className="footer-col">
                    <h4>Support</h4>
                    <a>Help Center</a><a>Booking Guide</a><a>Cancellation</a><a>Refund Policy</a><a>FAQ</a>
                </div>
                <div className="footer-col">
                    <h4>Discover</h4>
                    <a>Destinations</a><a>Experiences</a><a>Deals</a><a>Loyalty Program</a><a>Gift Cards</a>
                </div>
                <div className="footer-col">
                    <h4>Legal</h4>
                    <a>Terms of Service</a><a>Privacy Policy</a><a>Cookie Policy</a><a>Accessibility</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 Danube Stays. All rights reserved.</p>
                <div className="footer-badges">
                    <span><Shield size={14} /> PCI-DSS Compliant</span>
                    <span><Lock size={14} /> SSL Secured</span>
                    <span><Award size={14} /> Best Price Guarantee</span>
                </div>
            </div>
        </footer>
    );
}
