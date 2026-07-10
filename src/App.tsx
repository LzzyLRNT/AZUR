import { MagneticCursor, ScrollProgress } from './components/interactions';
import {
  Hero,
  Marquee,
  Manifiesto,
  Tipografia,
  Experiencia,
  Cita,
  Contacto,
} from './components/sections';

function App() {
  return (
    <>
      <MagneticCursor />
      <ScrollProgress />
      <main className="relative">
        <Hero />
        <Marquee />
        <Manifiesto />
        <Tipografia />
        <Experiencia />
        <Cita />
        <Contacto />
      </main>
    </>
  );
}

export default App;
