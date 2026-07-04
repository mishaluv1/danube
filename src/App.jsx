import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AuthModal from './components/AuthModal.jsx';
import MobileNav from './components/MobileNav.jsx';
import HomePage from './pages/HomePage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import HotelDetail from './pages/HotelDetail.jsx';
import BookingFlow from './pages/BookingFlow.jsx';
import DealsPage from './pages/DealsPage.jsx';
import ExperiencesPage from './pages/ExperiencesPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import useScrollReveal from './hooks/useScrollReveal.js';

export default function App() {
    const [page, setPage] = useState('home');
    const [darkMode, setDarkMode] = useState(false);
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [bookingData, setBookingData] = useState(null);
    const [searchParams, setSearchParams] = useState(null);
    const [wishlist, setWishlist] = useState([]);
    const [authOpen, setAuthOpen] = useState(false);

    useScrollReveal();

    useEffect(() => {
        document.body.classList.toggle('dark', darkMode);
    }, [darkMode]);

    const nav = (p) => {
        setPage(p);
        setSelectedHotel(null);
        setBookingData(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openHotel = (hotel) => {
        setSelectedHotel(hotel);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const startBooking = (hotel, room) => {
        setBookingData({ hotel, room });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleWish = (id) => {
        setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
    };

    const handleSearch = (params) => {
        setSearchParams(params);
        nav('explore');
    };

    const handleSelectDestination = (name) => {
        setSearchParams({ destination: name });
        nav('explore');
    };

    // Determine which view to render
    let content;
    if (bookingData) {
        content = (
            <BookingFlow
                hotel={bookingData.hotel}
                room={bookingData.room}
                onComplete={() => { setBookingData(null); nav('home'); }}
                onCancel={() => setBookingData(null)}
            />
        );
    } else if (selectedHotel) {
        content = (
            <HotelDetail
                hotel={selectedHotel}
                onBack={() => setSelectedHotel(null)}
                onBook={startBooking}
                wishlist={wishlist}
                onToggleWish={toggleWish}
            />
        );
    } else if (page === 'explore') {
        content = <ExplorePage initialSearch={searchParams} onOpen={openHotel} wishlist={wishlist} onToggleWish={toggleWish} />;
    } else if (page === 'deals') {
        content = <DealsPage onOpen={openHotel} wishlist={wishlist} onToggleWish={toggleWish} />;
    } else if (page === 'experiences') {
        content = <ExperiencesPage />;
    } else if (page === 'admin') {
        content = <AdminDashboard />;
    } else {
        content = (
            <HomePage
                onSearch={handleSearch}
                onSelectDestination={handleSelectDestination}
                onOpenHotel={openHotel}
                wishlist={wishlist}
                onToggleWish={toggleWish}
            />
        );
    }

    return (
        <div className={`app ${darkMode ? 'dark' : ''}`}>
            <Header
                onNav={nav}
                currentPage={page}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                onOpenAuth={() => setAuthOpen(true)}
                wishlistCount={wishlist.length}
                cartCount={0}
            />
            <main className="main">{content}</main>
            <Footer onNav={nav} />
            <MobileNav onNav={nav} currentPage={page} onOpenAuth={() => setAuthOpen(true)} />
            {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
        </div>
    );
}
