import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { AdminInbox } from './components/AdminInbox';
import { FirebaseProvider } from './components/AuthContext';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';

export default function App() {
  const [inboxOpen, setInboxOpen] = useState(false);

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen bg-[#050816] text-white">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Education />
              <Certifications />
              <Resume />
              <Contact />
            </main>
            <Footer onOpenInbox={() => setInboxOpen(true)} />
            <AdminInbox open={inboxOpen} onClose={() => setInboxOpen(false)} />
          </div>
        </MotionConfig>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
