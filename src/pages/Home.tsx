import { Users, Target, Award, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import DonateButton from '@/components/DonateButton';

const Home = () => {
  const stats = [
    { icon: Users, value: '25,000+', label: 'Students Reached' },
    { icon: Target, value: '200+', label: 'Schools' },
    { icon: Presentation, value: '100+', label: 'Workshops' },
    { icon: Award, value: 'Rs.47', label: 'Chess / Child' },
  ];

  const featuredProjects = [
    {
      title: 'Kha Chan Humra GM',
      badge: 'LIVE',
      badgeColor: '#0E9F6E',
      description: 'Finding the first chess Grandmaster from Uttarakhand. Talent detection across 200+ schools. Rs.47 per child covers the full journey from detection through Level 5 training.',
      link: '/kha-chan-humra-gm',
      image: '/images/team/champions.jpeg',
    },
    {
      title: 'Chess to Capital',
      badge: 'New',
      badgeColor: '#1A56DB',
      description: 'Financial literacy and basic capital-markets learning, taught alongside chess. Run by IIT and IIM volunteers, in two phases, with an NFLAT assessment at the end. Rs.197 covers a child for both.',
      link: '/chess-to-capital',
      image: '/images/team/ActivityImg.jpg',
    },
    {
      title: 'Fantastic Four Explorer',
      badge: null,
      badgeColor: '',
      description: 'Top four chess players from each class, tracked and recognised across Uttarakhand schools.',
      link: '/fantastic-four-explorer',
      image: '/images/team/ActivityImg.jpg',
    },
  ];

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative bg-gradient-hero py-20 lg:py-32 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        {/* Logo watermark */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-10 pointer-events-none hidden lg:block">
          <img src="/images/logo/logo.jpg" alt="" className="w-[480px] h-[480px] object-contain" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-up max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Chess. Financial Literacy.<br />
              <span className="text-accent-light" style={{ fontFamily: "'Noto Sans Devanagari', sans-serif", fontWeight: 600 }}>
                उन्मय फाउंडेशन
              </span>
            </h1>
            <p className="text-lg lg:text-xl mb-8 text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed">
              Unnmay Foundation has worked in Uttarakhand schools since 2013. 25,000+ students, 200+ schools, zero chess Grandmasters in the state. We're changing that, and adding financial literacy to the same pipeline.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <DonateButton className="btn-hero" presetAmount={197}>
                Sponsor a Child, Rs.197
              </DonateButton>
              <Link to="/our-work" className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Education that stays with a child.<br /><span className="text-primary">In the schools that need it most.</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-5 leading-relaxed">
                There are bright children in schools across Uttarakhand who never get noticed. The talent is there; nobody is looking for it. We use chess to find them.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We've now started teaching financial literacy as well, run by IIT and IIM student volunteers in the same classrooms. Rs.197 covers one child for both.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/about" className="btn-hero">
                  About the Foundation
                </Link>
                <Link to="/chess-to-capital" className="btn-outline">
                  Chess to Capital
                </Link>
              </div>
            </div>
            <div className="animate-fade-in">
              <img
                src="\images\team\kids.jpeg"
                alt="Students at a chess session"
                className="rounded-xl shadow-[var(--shadow-elegant)] w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Active <span className="text-primary">Programmes</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Our chess programme runs just as it has for years. Alongside it, we've started financial literacy classes in the same schools.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <div key={index} className="card-elegant overflow-hidden animate-fade-in">
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-44 object-cover"
                  />
                  {project.badge && (
                    <span
                      className="absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide"
                      style={{ background: project.badgeColor }}
                    >
                      {project.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <Link to={project.link} className="text-primary hover:text-primary/80 font-semibold text-sm transition-colors">
                    Learn more
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding CTA */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Rs.197. One child. Both programmes.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/85 max-w-xl mx-auto">
            Chess detection through Level 5 plus 12 sessions of financial literacy, all for less than a meal out. 80G deductible for individuals. Schedule VII for corporates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DonateButton className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" presetAmount={197}>
              Sponsor a Child
            </DonateButton>
            <DonateButton className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              presetAmount={100000} presetType="csr">
              CSR Partnership
            </DonateButton>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
