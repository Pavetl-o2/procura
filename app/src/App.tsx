import { LangProvider } from './context/LangContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Contact } from './components/Contact';

function App() {
  return (
    <LangProvider>
      <div style={{ fontFamily: 'Helvetica, Arial, sans-serif', color: '#2B2620', background: '#F1EDE5' }}>
        <Header />
        <Hero />
        <About />
        <Expertise />
        <Contact />
      </div>
    </LangProvider>
  );
}

export default App;
