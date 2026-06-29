export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-zinc-800">
        <span className="text-lg font-semibold tracking-tight">Conor Keller</span>
        <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#cv" className="hover:text-white transition-colors">CV</a>
          <a href="#certs" className="hover:text-white transition-colors">Certs</a>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex flex-col items-center justify-center text-center px-8 py-32">
        <h1 className="text-5xl font-bold tracking-tight mb-4">Hi, i'm Conor 👋</h1>
        <p className="text-xl text-zinc-400 max-w-xl mb-8">
          Cybersecurity graduate from NCI. Building projects, sharing what I know, and always learning.
        </p>
        
        <a
          href="#projects"
          className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors"
        >
          See my work
        </a>
      </main>

      {/* About */}
      <section id="about" className="max-w-2xl mx-auto px-8 py-20">
        <h2 className="text-2xl font-semibold mb-4">About</h2>
        <p className="text-zinc-400 leading-relaxed">
          I hold a Bachelor's in Cybersecurity from NCI. I'm passionate about security, 
          technology, and building things. This site is where I document my projects, 
          certifications, and journey.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-2xl mx-auto px-8 py-20">
        <h2 className="text-2xl font-semibold mb-4">Projects</h2>
        <p className="text-zinc-500 italic">Coming soon...</p>
      </section>

      {/* CV */}
      <section id="cv" className="max-w-2xl mx-auto px-8 py-20">
        <h2 className="text-2xl font-semibold mb-4">CV</h2>
        <p className="text-zinc-500 italic">Coming soon...</p>
      </section>

      {/* Certs */}
      <section id="certs" className="max-w-2xl mx-auto px-8 py-20">
        <h2 className="text-2xl font-semibold mb-4">Certifications</h2>
        <p className="text-zinc-500 italic">Coming soon...</p>
      </section>

      {/* Footer */}
      <footer className="text-center text-zinc-600 text-sm py-8 border-t border-zinc-800">
        © {new Date().getFullYear()} Conor Keller
      </footer>

    </div>
  );
}
