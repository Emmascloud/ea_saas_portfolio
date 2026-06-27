import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const skills = [
    "Python / Django / DRF",
    "React / Next.js",
    "PostgreSQL",
    "Authentication Systems",
    "REST API Architecture",
    "Cloud-Ready SaaS Systems",
  ];

  const projects = [
    {
      title: "EA Moto Intel",
      desc: "Automobile intelligence SaaS platform with role-based authentication and modular architecture.",
      img: "/images/ea-moto.png", // PNG file
    },
    {
      title: "Light of the World Ministry",
      desc: "Dynamic web management system with scalable backend structure.",
      img: "/images/ministry.png",
    },
    {
      title: "Peculiar Forum",
      desc: "Community SaaS platform with messaging, topic creation and REST architecture.",
      img: "/images/forum.png",
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      {/* HERO */}
      <section className="relative max-w-6xl mx-auto px-6 md:px-20 py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 animate-gradient-x opacity-30"></div>

        {/* Floating Tech Icons */}
        <div className="absolute top-10 left-5 animate-float"><Image src="/icons/python.png" alt="Python" width={40} height={40} /></div>
       {/* <div className="absolute top-32 right-10 animate-float animation-delay-500"><Image src="/icons/react.png" alt="React" width={50} height={50} /></div>
        <div className="absolute bottom-10 left-20 animate-float animation-delay-1000"><Image src="/icons/django.png" alt="Django" width={45} height={45} /></div> */}

        <div className="bg-slate-900/70 backdrop-blur-xl rounded-3xl p-12 text-center shadow-2xl shadow-blue-600/40">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Adeoba Emmanuel Tosin
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Full-Stack SaaS Engineer building scalable backend systems with Django
            and production-ready frontend architecture using Next.js.
          </p>
          <div className="flex justify-center gap-6">
            <a href="#projects" className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-600/30 hover:scale-105">
              View Case Studies
            </a>
            <a href="tel:+2348068539769" className="border border-slate-600 hover:border-white transition-all duration-300 px-8 py-4 rounded-xl">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-6xl mx-auto px-6 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Core Technologies</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, i) => (
            <div key={i} className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 transition-all duration-300 hover:scale-105">
              <p className="text-slate-300 font-medium">{skill}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-16 text-center">SaaS Case Studies</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <div key={i} className="relative group rounded-2xl overflow-hidden shadow-lg shadow-black/50 border border-slate-800 hover:shadow-2xl hover:shadow-blue-600/20 transition-all duration-300">
              <Image src={project.img} alt={project.title} width={600} height={400} className="w-full h-64 object-cover group-hover:scale-105 transition-all duration-500"/>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-6 transition-all duration-300">
                <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-slate-300">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

     {/* CONTACT */}
<section
  id="contact"
  className="max-w-6xl mx-auto px-6 md:px-20 py-24 border-t border-slate-800"
>
  <div className="text-center mb-16">
    <h2 className="text-4xl font-bold mb-6">
      Let’s Build Scalable SaaS Products
    </h2>
    <p className="text-slate-400">
      Available for remote contracts, collaborations, and SaaS architecture consulting.
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-10">

    {/* Email Card */}
    <a
      href="mailto:dbtosine4real@gmail.com"
      className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        📩 Email Me
      </h3>
      <p className="text-slate-300 break-all">
        dbtosine4real@gmail.com
      </p>
    </a>

    {/* Phone */}
    <a
      href="tel:+2348068539769"
      className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        📞 Call / WhatsApp
      </h3>
      <p className="text-slate-300">
        +2348068539769
      </p>
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/dbtosine234"
      target="_blank"
      className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        💻 GitHub
      </h3>
      <p className="text-slate-300">
        @emmascloud
      </p>
    </a>

    {/* X (Twitter) */}
    <a
      href="https://x.com/dbtosine"
      target="_blank"
      className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        🐦 X (Twitter)
      </h3>
      <p className="text-slate-300">
        @emmascloud
      </p>
    </a>

    {/* LinkedIn */}
    <a
      href="https://linkedin.com/in/emmanuel-tosin"
      target="_blank"
      className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
    >
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        🔗 LinkedIn
      </h3>
      <p className="text-slate-300">
        @emmanuel tosin
      </p>
    </a>

    {/* Discord */}
    <div className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-2xl border border-slate-800">
      <h3 className="text-xl font-semibold mb-2 text-blue-400">
        🎮 Discord
      </h3>
      <p className="text-slate-300">
        @emmascloud
      </p>
    </div>

  </div>
</section>
    </main>
  );
}
