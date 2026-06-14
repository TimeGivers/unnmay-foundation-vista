import { Calendar, MapPin, Users, Target, ArrowRight, TrendingUp, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import DonateButton from '@/components/DonateButton';

const UpcomingProjects = () => {
  const upcomingProjects = [
   /* {
      title: 'Digital Education Hub',
      location: 'Rural Bihar',
      startDate: 'March 2024',
      duration: '12 months',
      budget: '₹25,00,000',
      beneficiaries: '500+ students',
      description: 'Establishing a comprehensive digital learning center with modern computer labs, high-speed internet, and trained instructors to bridge the digital divide in rural communities.',
      goals: [
        'Setup 50-seat computer lab with latest equipment',
        'Train 20 local teachers in digital pedagogy',
        'Provide coding and digital literacy courses',
        'Create sustainable income opportunities for graduates'
      ],
      status: 'Fundraising',
      progress: 65,
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=300&fit=crop'
    },
    {
      title: 'Women Empowerment Center',
      location: 'Ghaziabad, UP',
      startDate: 'April 2024',
      duration: '18 months',
      budget: '₹35,00,000',
      beneficiaries: '300+ women',
      description: 'Creating a dedicated space for women to learn new skills, start businesses, and access support services including childcare, legal aid, and financial literacy programs.',
      goals: [
        'Establish skill development workshops',
        'Provide micro-finance support',
        'Create childcare facilities',
        'Offer business mentorship programs'
      ],
      status: 'Planning',
      progress: 30,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop'
    },
    {
      title: 'Community Health Initiative',
      location: 'Multiple Villages, Rajasthan',
      startDate: 'May 2024',
      duration: '24 months',
      budget: '₹50,00,000',
      beneficiaries: '2,000+ people',
      description: 'Mobile healthcare units providing regular medical checkups, vaccination drives, maternal health services, and health education to remote communities.',
      goals: [
        'Deploy 3 mobile health units',
        'Train 15 community health workers',
        'Conduct monthly health camps',
        'Establish telemedicine connectivity'
      ],
      status: 'Partner Selection',
      progress: 45,
      image: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&h=300&fit=crop'
    },
    {
      title: 'Sustainable Agriculture Program',
      location: 'Punjab & Haryana',
      startDate: 'June 2024',
      duration: '36 months',
      budget: '₹75,00,000',
      beneficiaries: '1,000+ farmers',
      description: 'Promoting organic farming techniques, water conservation methods, and providing modern agricultural equipment to increase crop yield while protecting the environment.',
      goals: [
        'Train farmers in organic farming',
        'Install drip irrigation systems',
        'Provide solar-powered equipment',
        'Establish farmer producer organizations'
      ],
      status: 'Approval Pending',
      progress: 20,
      image: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=600&h=300&fit=crop'
    }*/
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Fundraising': return 'text-accent bg-accent/10';
      case 'Planning': return 'text-primary bg-primary/10';
      case 'Partner Selection': return 'text-orange-600 bg-orange-100';
      case 'Approval Pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight">
              What's coming next.<br />
              <span className="text-primary">And how to help it happen.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chess to Capital is the immediate next phase, financial literacy running alongside the chess pipeline that is already live. Below is the full programme brief for donors, CSR teams, and partners.
            </p>
          </div>
        </div>
      </section>

      {/* Chess to Capital Feature */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#BFDBFE' }}>
            <div className="px-8 py-5 flex items-center justify-between" style={{ background: '#EFF6FF', borderBottom: '1px solid #BFDBFE' }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#DBEAFE' }}>
                  <TrendingUp className="w-4 h-4" style={{ color: '#1A56DB' }} />
                </div>
                <span className="font-bold text-foreground">Chess to Capital - Financial Literacy Programme</span>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full text-white uppercase tracking-wide" style={{ background: '#1A56DB' }}>
                Launching 2025-26
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 border-r" style={{ borderColor: '#E5E7EB' }}>
                <h3 className="text-2xl font-extrabold text-foreground mb-3" style={{ letterSpacing: '-0.01em' }}>
                  Financial literacy for every chess student, taught alongside.
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Built on the existing chess pipeline. Two phases, 12 sessions, NFLAT-assessed. IIT and IIM students volunteer as educators, training both school teachers and students. Rs.197 per child for the complete programme.
                </p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: 'Per child', value: 'Rs.197' },
                    { label: 'Sessions', value: '12' },
                    { label: 'Target reach', value: '20,000+' },
                  ].map((s, i) => (
                    <div key={i} className="text-center p-3 rounded-lg" style={{ background: '#F8FAFF' }}>
                      <div className="text-lg font-extrabold" style={{ color: '#1A56DB' }}>{s.value}</div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>
                <Link to="/chess-to-capital" className="btn-hero inline-flex items-center">
                  Full Programme Details
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground">What makes this different</span>
                </div>
                <ul className="space-y-3">
                  {[
                    'Runs alongside Kha Chan Humra GM - no disruption to the chess programme',
                    'IIT/IIM student volunteers run monthly student masterclasses with live market data',
                    'NFLAT scores provide government-backed impact data for CSR reporting',
                    'Schedule VII (ii) and (iii) compliant - education and gender equality',
                    '12A, 80G, CSR-1 registered. Utilisation certificates shared quarterly',
                    '28% cheaper than NILP benchmark at Rs.150 for the financial literacy add-on',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#1A56DB' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8">
            {upcomingProjects.map((project, index) => (
              <div key={index} className="card-elegant overflow-hidden animate-fade-in">
                <div className="grid lg:grid-cols-5 gap-6">
                  {/* Project Image */}
                  <div className="lg:col-span-2">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                  
                  {/* Project Details */}
                  <div className="lg:col-span-3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-muted-foreground mb-4 space-x-4">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{project.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm">{project.startDate}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        <span className="text-sm">{project.beneficiaries}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground">Project Progress</span>
                        <span className="text-sm text-muted-foreground">{project.progress}% Complete</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Project Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">Duration</div>
                        <div className="font-semibold text-foreground">{project.duration}</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <div className="text-sm text-muted-foreground">Budget</div>
                        <div className="font-semibold text-foreground">{project.budget}</div>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg col-span-2 md:col-span-1">
                        <div className="text-sm text-muted-foreground">Beneficiaries</div>
                        <div className="font-semibold text-foreground">{project.beneficiaries}</div>
                      </div>
                    </div>

                    {/* Project Goals */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3 flex items-center">
                        <Target className="w-4 h-4 mr-2" />
                        Key Goals
                      </h4>
                      <ul className="space-y-2">
                        {project.goals.map((goal, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link to="/contact" className="btn-hero">
                        Support This Project
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                      <button className="btn-outline">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Support */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Three ways to <span className="text-primary">support</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="card-elegant p-6 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">Sponsor a child</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                Rs.197 covers one child's complete year: chess pipeline plus both financial literacy phases. 80G deductible. Impact report shared quarterly.
              </p>
              <DonateButton className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors" presetAmount={197}>
                Donate now
              </DonateButton>
            </div>

            <div className="card-elegant p-6 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">Volunteer as an educator</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                IIT/IIM students join as term-time volunteers running student masterclasses and curriculum sessions. Interested? Write to us.
              </p>
              <Link to="/contact" className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors">
                Get in touch
              </Link>
            </div>

            <div className="card-elegant p-6 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">CSR partnership</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                Rs.1L+ qualifies for Schedule VII (ii) education and (iii) gender equality. Named partnership, impact dashboard, branding. 12A, 80G, CSR-1 registered.
              </p>
              <DonateButton className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors"
                presetAmount={100000} presetType="csr">
                Contribute via CSR
              </DonateButton>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            The chess work is already running.<br />Now we need help with the rest.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/85 max-w-xl mx-auto">
            6,000 students in the chess pipeline. Financial literacy launching 2025-26. Every Rs.197 adds one more child to both tracks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DonateButton className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" presetAmount={197}>
              Sponsor a Child
            </DonateButton>
            <Link to="/contact" className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UpcomingProjects;