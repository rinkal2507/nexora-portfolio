
import './App.css';
import React, { lazy, Suspense } from 'react';
import { Routes, Route,useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import CompanyPortfolio from './CompanyPortfolio';
import Footer from './Footer';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import Contact from './Contact';

import SEO from './SEO';
import CompanyBusiness from './CompanyBusiness';

// Lazy-loaded components
const CompanyDetails = lazy(() => import('./CompanyDetails'));
const Login = lazy(() => import('./Login'));
const Register = lazy(() => import('./Register'));
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./AdminDashboard'));

function ScrollToSection() {
    const location = useLocation();

    React.useEffect(() => {
        if (location.hash) {
            const sectionId = location.hash.substring(1);

            const timer = setTimeout(() => {
                const section = document.getElementById(sectionId);

                if (section) {
                    section.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 300);

            return () => clearTimeout(timer);
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }, [location.pathname, location.hash]);

    return null;
}

function Home() {
    return (
        <>
            <SEO
                title="Nexora | Business Solutions & Digital Innovation"
                description="Discover Nexora, a business portfolio showcasing innovative services, professional solutions, and digital experiences."
                keywords="Nexora, business solutions, digital innovation, company portfolio"
            />

            <Navbar />
            <Hero />
            <About />
            <Services />
            <CompanyBusiness/>
            <CompanyPortfolio />
            <Testimonials />
            <FAQ />
            <Contact />
            <Footer />
        </>
    );
}

function App() {
    return (
        <>
        <ScrollToSection />
        <Suspense
            fallback={
                <div className="page-loading">
                    Loading Nexora...
                </div>
            }
        >
            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/portfolio"
                    element={
                        <>
                            <SEO
                                title="Our Portfolio | Nexora"
                                description="Explore Nexora's portfolio of projects and innovative digital solutions."
                            />
                            <Navbar />
                            <CompanyPortfolio />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/portfolio/:id"
                    element={
                        <>
                            <SEO
                                title="Project Details | Nexora"
                                description="Explore project details and business solutions presented by Nexora."
                            />
                            <Navbar />
                            <CompanyDetails />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <>
                            <SEO
                                title="Login | Nexora"
                                description="Login to your Nexora account."
                            />
                            <Navbar />
                            <Login />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <>
                            <SEO
                                title="Create Account | Nexora"
                                description="Create your account with Nexora."
                            />
                            <Navbar />
                            <Register />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/admin-login"
                    element={<AdminLogin />}
                />

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />
            </Routes>
        </Suspense>
        </>
    );
}

export default App;
