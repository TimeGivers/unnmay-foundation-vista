import { Target, Users, Calendar, Award, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import DonateButton from '@/components/DonateButton';

const KhaChanHumraGM = () => {
  const projectStats = [
    { label: 'Students in pipeline', value: '6,000+', icon: Users },
    { label: 'Running since', value: 'Jul 2025', icon: Calendar },
    { label: 'Invested so far', value: 'Rs.1,06,000+', icon: Target },
    { label: 'Active volunteers', value: '28+', icon: Award },
  ];

  const milestones = [
    {
      title: 'Project Launch',
      date: 'July 2025',
      description: 'Put the core team together, chose the schools, and worked out how we would spot promising players.',
      completed: true,
    },
    {
      title: 'Talent Detection',
      date: 'August 2025',
      description: 'Started visiting schools. Ran the same simple chess aptitude test across 4+ schools and shortlisted the best players in each class.',
      completed: true,
    },
    {
      title: 'Mentorship Programme',
      date: 'In progress',
      description: 'Regular training for the shortlisted students: chess basics, strategy, and coaching from experienced players.',
      completed: false,
    },
    {
      title: 'GM Pathway',
      date: 'Upcoming',
      description: 'The strongest students from the mentorship group move into advanced training, start the FIDE rating process, and begin the long road towards Grandmaster.',
      completed: false,
    },
  ];

  const programmeStages = [
    { num: '10,000', label: 'Children',         stage: 'Talent Detection',    duration: '2–3 days',  cost: 'Rs.75,000',   per: 'Rs.7.50' },
    { num: '2,000',  label: 'Shortlisted',       stage: 'Introductory Course', duration: '10 days',   cost: 'Rs.75,000',   per: 'Rs.7.50' },
    { num: '1,000',  label: 'Level 1',           stage: 'Chess Fundamentals',  duration: '10 days',   cost: 'Rs.50,000',   per: 'Rs.5.00' },
    { num: '500',    label: 'Level 2',           stage: 'Intermediate Play',   duration: '15 days',   cost: 'Rs.30,000',   per: 'Rs.3.00' },
    { num: '250',    label: 'Level 3',           stage: 'Tactical Training',   duration: '2 months',  cost: 'Rs.60,000',   per: 'Rs.6.00' },
    { num: '100',    label: 'Level 4',           stage: 'Advanced Strategy',   duration: '3 months',  cost: 'Rs.60,000',   per: 'Rs.6.00' },
    { num: '50',     label: 'Advanced Students', stage: 'Level 5, FIDE Path', duration: '6 months',  cost: 'Rs.1,20,000', per: 'Rs.12.00', highlight: true },
  ];

  const achievements = [
    '4,000+ students given talent detection tests',
    '28+ member volunteer team active',
    '4+ schools now running a regular chess programme',
    'State Championship: girl student FIDE-rated from Ananda School, Haldwani',
    'Fantastic Four selection underway across schools',
    'In talks with 8+ more schools to join',
  ];

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="py-20 bg-gradient-hero text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-up max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-sm font-semibold bg-accent/20 text-primary-foreground">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              LIVE, Talent Detection Active
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-5 leading-tight">
              Kha Chan Humra GM
            </h1>
            <p className="text-lg lg:text-xl text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed">
              Uttarakhand has zero chess Grandmasters. Tamil Nadu has 55. We are looking for the first one, in the classrooms and playgrounds that no one has searched before.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {projectStats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in">
                <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why <span className="text-primary">Kha Chan Humra GM?</span>
              </h2>
              <div className="space-y-5 text-muted-foreground text-base leading-relaxed">
                <p>
                  "Kha chan humra GM?", "Where is our Grandmaster?", is the question behind this project. Uttarakhand is not short of intelligent children. It has been short of a system that finds them.
                </p>
                <p>
                  We go school by school, class by class. In each class we identify the top four players, the Fantastic Four, and bring them into the training programme. From there, the most committed move into deeper coaching and eventually the FIDE rating pathway.
                </p>
                <p>
                  Every step runs at Rs.47 per child. That covers talent detection, Level 1 through Level 5 training, and entry into the championship pipeline. There is no hidden cost.
                </p>
              </div>
              <div className="mt-8">
                <DonateButton className="btn-hero" presetAmount={47} presetType="individual">
                  Sponsor a Child, Rs.47
                </DonateButton>
              </div>
            </div>
            <div className="animate-fade-in">
              <img
                src="/images/logo/GMyatra.jpeg"
                alt="Chess training session"
                className="rounded-xl shadow-[var(--shadow-elegant)] w-full h-[480px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programme Stages */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 animate-fade-up max-w-2xl">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              How the programme <span className="text-primary">works</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              From 10,000 children at talent detection to 50 advanced students on the FIDE path. Every stage is open on merit, and all costs are spread across the full base, which is how the whole pipeline stays at Rs.47 per child.
            </p>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-3 items-stretch">
            {programmeStages.map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 flex-shrink-0">
                <div
                  className={`rounded-xl p-4 text-center w-[120px] border transition-all hover:shadow-md ${
                    s.highlight ? 'bg-accent/10 border-accent' : 'bg-muted/30 border-border'
                  }`}
                >
                  <div className={`text-xl font-extrabold ${s.highlight ? 'text-accent' : 'text-primary'}`}>{s.num}</div>
                  <div className="text-xs font-semibold mb-2 text-muted-foreground">{s.label}</div>
                  <div className="text-xs font-bold text-foreground leading-tight mb-1">{s.stage}</div>
                  <div className="text-xs text-muted-foreground mb-2">{s.duration}</div>
                  <div className={`text-xs font-bold ${s.highlight ? 'text-accent' : 'text-primary'}`}>{s.cost}</div>
                  <div className="text-xs mt-0.5 text-muted-foreground">{s.per}/child</div>
                </div>
                {i < programmeStages.length - 1 && (
                  <svg className="flex-shrink-0 text-muted-foreground" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gradient-primary text-primary-foreground">
            {[
              { k: 'Total chess programme budget', v: 'Rs.4,70,000' },
              { k: 'Starting cohort',              v: '10,000 children' },
              { k: 'Blended cost per child',       v: 'Rs.47.00' },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-xs text-primary-foreground/60">{item.k}</div>
                <div className="text-lg font-extrabold">{item.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Project <span className="text-primary">Timeline</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-base">
              Where we are and where we're going.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform md:-translate-x-px" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-fade-in`}>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1.5 md:-translate-x-1.5 z-10" />
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} pl-12 md:pl-0`}>
                    <div className="card-elegant p-5">
                      <div className="flex items-start justify-between mb-2 gap-2">
                        <h3 className="font-bold text-foreground text-base">{milestone.title}</h3>
                        <span className="text-xs text-primary font-medium whitespace-nowrap">{milestone.date}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{milestone.description}</p>
                      {milestone.completed && (
                        <div className="flex items-center mt-3 text-accent gap-1.5">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-xs font-semibold">Completed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              What we've done <span className="text-primary">so far</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start p-4 bg-muted/30 rounded-lg animate-fade-in gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-foreground text-sm leading-relaxed">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fantastic Four */}
      <section className="py-20 bg-gradient-hero text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=600&fit=crop")' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-widest mb-4 text-primary-foreground/70">
            A Special Initiative Under Kha Chan Humra GM
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            The Fantastic Four
          </h2>
          <p className="text-lg text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed mb-8">
            From each class, the four most promising students are identified and brought into the training programme. This is where the GM search begins, at desk level, in ordinary classrooms, in schools where no one has looked before.
          </p>
          <Link to="/fantastic-four-explorer" className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            Explore the Fantastic Four
          </Link>
        </div>
      </section>

      {/* Funding CTA */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Rs.47 takes one child through the full chess pipeline.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/85 max-w-xl mx-auto">
            Talent detection, Levels 1 through 5, and entry into the championship track. Add Rs.150 for the financial literacy programme. Together: Rs.197 for one child's complete year.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DonateButton className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              presetAmount={47} presetType="individual">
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

export default KhaChanHumraGM;
