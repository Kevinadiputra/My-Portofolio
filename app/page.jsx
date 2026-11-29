import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Certificates from "@/components/Certificates";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ErrorBoundary from "@/components/ErrorBoundary";

export const dynamic = "force-dynamic";

const Home = () => {
    return (
        <div className="relative min-h-screen bg-primary text-ink overflow-x-hidden">
            <Header />
            <main id="main-content">
                <ErrorBoundary>
                    <Hero />
                </ErrorBoundary>
                <ErrorBoundary>
                    <About />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Projects />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Skills />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Achievements />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Certificates />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Experience />
                </ErrorBoundary>
                <ErrorBoundary>
                    <Contact />
                </ErrorBoundary>
            </main>
            <Footer />
            <ScrollToTop />
        </div>
    );
};

export default Home;
