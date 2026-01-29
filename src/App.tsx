import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Content } from './components/sections/Content';
import { RelatedResources } from './components/sections/RelatedResources';
import { Footer } from './components/layout/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Content />
        <RelatedResources />
      </main>
      <Footer />
    </div>
  );
}

export default App;
