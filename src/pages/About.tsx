import { Users, Target, Heart, Lightbulb, Eye } from 'lucide-react';
import Logo from '@/components/Logo';
import DonateButton from '@/components/DonateButton';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Children first',
      description: 'Every decision starts with one question: does this help the child in front of us. Not the programme, not the report, the child.',
    },
    {
      icon: Target,
      title: 'Numbers over claims',
      description: 'We report what we can count: students tested, schools reached, levels completed, NFLAT scores. Not vague figures like "lives touched".',
    },
    {
      icon: Users,
      title: 'Schools, not camps',
      description: 'We work inside the schools that are already there. We don\'t bus children off to some separate centre; the programme comes to their classroom.',
    },
    {
      icon: Lightbulb,
      title: 'Low cost, real reach',
      description: 'Rs.47 for the chess pipeline. Rs.150 for financial literacy. Rs.197 for both. We keep it this low on purpose, so cost never decides which child takes part.',
    },
  ];

  const journeyNodes = [
    { year: '2019', title: 'The Big Dream',            desc: "Founding vision: Uttarakhand's first chess Grandmaster, from a state with zero GMs.",                       status: 'done' },
    { year: '2022', title: 'Field Research',           desc: 'School partnerships, DIET teacher training, Anganwadi integration, curriculum testing.',                     status: 'done' },
    { year: '2026', title: 'Pilots Complete',          desc: '3 school pilots done. 20,000+ students. 200+ schools. Financial literacy programme launching.',             status: 'current' },
    { year: '2029', title: 'District Scale',           desc: 'NFLAT cohorts across all 13 districts. Parent finance-awareness sessions in every partner school.',           status: 'future' },
    { year: '2033', title: 'Grandmasters & Citizens',  desc: "Uttarakhand's first GM. Lakhs of financially literate families across the state.",                           status: 'future' },
  ];

  const team = [
    { name: 'Manoj Adhikari', role: 'Chairman', description: 'Almora. Leading the foundation since 2019.', image: '/images/team/ManojSir.jpeg' },
    { name: 'Alok Padlia', role: 'General Secretary', description: 'Nainital. Oversees operations and administration.', image: '/images/team/alok.jpg' },
    { name: 'Himanshi Jain', role: 'Koshadhyaksh', description: 'Bareilly. Manages finances and resources.', image: '/images/team/himanshi.jpg' },
    { name: 'Naween Bhatt', role: 'Vice Chairman', description: 'Pithoragarh. Governance and strategic support.', image: '/images/team/naveen.jpg' },
    { name: 'Mohit Bhatt', role: 'Secretary', description: 'Coordination, documentation, communications.', image: '/images/team/mohit.jpg' },
    { name: 'Taskeen Fatima', role: 'VP Training', description: 'Training design and delivery.', image: '/images/team/taskeen.jpg' },
    { name: 'Vineeta Nayal', role: 'Secretary to Chairman', description: 'Scheduling and chairman support.', image: '/images/team/Vineeta_Nayal.jpeg' },
    { name: 'Gayatri', role: 'Ambassador of Goodwill', description: 'Chess camps and school awareness sessions.', image: '/images/team/gayatri.jpg' },
  ];

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight">
              We started with chess.<br />
              <span className="text-primary">We stayed for the children.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Unnmay Foundation was registered in 2019 in Haldwani, Uttarakhand. The work started six years before that, 800 children, one town, one game. Today the reach is 25,000+ students across 200+ schools. The method is the same: go to where the children are.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">

            <div className="card-elegant p-8 animate-fade-up">
              <div className="mb-6">
                <Logo size="lg" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Mission</h2>
              <p className="text-muted-foreground text-base mb-5 leading-relaxed">
                We believe the first thing a child needs to learn is how to learn, and chess teaches exactly that. Financial literacy carries it further. Our job is to clear away whatever stands between a child and the chance to make the most of what they have.
              </p>
              <ul className="space-y-3">
                {[
                  'No child stopped by cost. Rs.197 per year covers everything.',
                  'Talent found where no one was looking, government schools, remote districts.',
                  'Every subject taught as a skill, not a syllabus item.',
                  'Teachers equipped before students are enrolled.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-elegant p-8 animate-fade-up">
              <div className="mb-6">
                <Logo size="lg" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Vision</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-5">
                Uttarakhand has never produced a chess Grandmaster. The talent has always been here; what was missing was anyone looking for it. We're trying to build that. Alongside chess, we now teach financial literacy, because understanding money early changes how a whole family handles it later.
              </p>
              <p className="text-foreground font-medium text-base leading-relaxed">
                A child in Pithoragarh who can read a chess board and also understand how compound interest works grows up with choices their parents never had. That's what we're working towards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Our <span className="text-primary">Story</span>
              </h2>
              <div className="space-y-5 text-muted-foreground text-base leading-relaxed">
                <p>
                  In 2013, a small group in Dwarahat, Almora decided to introduce chess to 800 children in the town. No funding mechanism. No brand. Just a conviction that the game taught something essential, how to think ahead, how to accept consequence, how to lose and come back.
                </p>
                <p>
                  By 2020, the team ran an online inter-school championship reaching 4,000 schools and 20,000 students across Uttarakhand. By 2022, they were going door to door in Haldwani, 22,000 homes, making the case for chess as education.
                </p>
                <p>
                  In 2025, with the Kha Chan Humra GM project live and 6,000 students in the talent pipeline, the foundation added the next layer: financial literacy. Because a child who understands chess but doesn't know what a SIP is will still walk into the same traps their parents did.
                </p>
              </div>
            </div>
            <div className="animate-fade-in">
              <img
                src="\images\team\bigchess.jpeg"
                alt="Chess session at a school"
                className="rounded-xl shadow-[var(--shadow-elegant)] w-full h-[480px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              From <span className="text-primary">2019 to 2033</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Where we started, where we are, and what still needs support.
            </p>
          </div>

          <div className="flex gap-0 overflow-x-auto pb-4 items-start">
            {journeyNodes.map((node, i) => (
              <div key={i} className="flex items-start flex-shrink-0" style={{ minWidth: '190px' }}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className={`w-3 h-3 rounded-full flex-shrink-0 border-2 ${
                        node.status === 'done'      ? 'bg-primary border-primary'
                        : node.status === 'current' ? 'bg-accent border-accent ring-4 ring-accent/20'
                        : 'bg-background border-primary'
                      }`}
                    />
                    <div className="text-sm font-bold text-foreground">{node.year}</div>
                    {i < journeyNodes.length - 1 && (
                      <div className={`flex-1 h-0.5 ml-1 ${
                        node.status === 'done'      ? 'bg-primary'
                        : node.status === 'current' ? 'bg-accent'
                        : 'bg-border'
                      }`} style={{ minWidth: '20px' }} />
                    )}
                  </div>
                  <div className="pr-4">
                    <div className="text-sm font-bold text-foreground mb-1">{node.title}</div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-2">{node.desc}</p>
                    <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full ${
                      node.status === 'done'      ? 'bg-primary/10 text-primary'
                      : node.status === 'current' ? 'bg-accent/10 text-accent'
                      : 'bg-muted text-muted-foreground'
                    }`}>
                      {node.status === 'done' ? 'Done' : node.status === 'current' ? 'In Progress' : 'Needs Support'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              How we <span className="text-primary">work</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Four things we hold on to, no matter how much we grow.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card-elegant p-6 animate-fade-in">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              The <span className="text-primary">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Based across Uttarakhand. Working in schools.
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="card-elegant p-5 text-center animate-fade-in">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h3 className="text-base font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium text-sm mb-2">{member.role}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Committee */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Academic <span className="text-primary">Committee</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              Volunteers from IIM and IIT who shape the financial-literacy curriculum and mentor students through monthly masterclasses with live market data.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: 'Anubhav Chaturvedi',
                role: 'Programme Lead, Financial Literacy',
                affil: 'IIM Visakhapatnam',
                linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Anubhav%20Chaturvedi%20IIM%20Visakhapatnam',
              },
              {
                name: 'Vikash Kumar',
                role: 'Volunteer Mentor, Curriculum & Strategy',
                affil: 'IIT Kharagpur · Qualcomm',
                linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Vikash%20Kumar%20IIT%20Kharagpur%20Qualcomm',
              },
              {
                name: 'Ankur Yadav',
                role: 'Volunteer Mentor, Capital Markets',
                affil: 'IIT Madras · Visa',
                linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Ankur%20Yadav%20IIT%20Madras%20Visa',
              },
            ].map((m, i) => (
              <div key={i} className="card-elegant p-6 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {m.name.split(' ').map(p => p[0]).join('')}
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">{m.name}</h3>
                <p className="text-primary font-medium text-sm mb-1.5 leading-snug">{m.role}</p>
                <p className="text-muted-foreground text-xs mb-4">{m.affil}</p>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                  aria-label={`${m.name} on LinkedIn`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 17.34V10.2H5.97v7.14h2.37zM7.16 9.17a1.37 1.37 0 1 0 0-2.75 1.37 1.37 0 0 0 0 2.75zm10.18 8.17v-3.91c0-2.09-.45-3.7-2.89-3.7-1.17 0-1.96.64-2.28 1.25h-.03V10.2H9.86v7.14h2.37v-3.53c0-.93.18-1.84 1.33-1.84 1.14 0 1.15 1.06 1.15 1.9v3.47h2.63z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8 max-w-xl mx-auto">
            Joined by term-time volunteer educators from IIT Roorkee, IIT Delhi, and IIM Kashipur who run monthly student masterclasses with live market data.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Rs.197 sponsors one child's complete year.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/85 max-w-xl mx-auto">
            Chess pipeline through Level 5 plus both financial literacy phases. 80G deductible. CSR-eligible under Schedule VII. Impact report shared quarterly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DonateButton className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" presetAmount={197}>
              Sponsor a Child
            </DonateButton>
            <DonateButton className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              presetAmount={100000} presetType="csr">
              Partner via CSR
            </DonateButton>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
