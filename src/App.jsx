import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';


function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      
      <Navbar />

      <main>
        {/* Hero section|  */}
       <Hero/>
      </main>

    </div>
  );
}
export default App;
