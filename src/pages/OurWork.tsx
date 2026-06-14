import { Link } from 'react-router-dom';
import DonateButton from '@/components/DonateButton';

const OurWork = () => {
  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-up max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight">
              Eleven years in Uttarakhand schools.<br />
              <span className="text-primary">Here is what that looks like.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We started with chess in 2013. We've kept the record simple: schools reached, students tested, tournaments held, levels completed. Nothing rounded up.
            </p>
          </div>
        </div>
      </section>

      {/* Milestones table */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 animate-fade-up">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Year by year
            </h2>
            <p className="text-muted-foreground text-base">What we've done, in the order it happened.</p>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl border border-border shadow-[var(--shadow-card)] animate-fade-in">
            <table className="min-w-full">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider w-12">#</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider w-24">Year</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider">Achievement</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Approach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 text-sm text-muted-foreground">1</td>
                  <td className="px-5 py-4 text-sm font-semibold text-foreground">2013</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">Chess introduced to 800 students in Dwarahat, Almora.</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground hidden md:table-cell">Taught in a game-first, curiosity-led style.</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 text-sm text-muted-foreground">2</td>
                  <td className="px-5 py-4 text-sm font-semibold text-foreground">2020</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">Online inter-school championship. Contacted 4,000 schools. 20,000 students reached across Uttarakhand.</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground hidden md:table-cell">Tournament exposure started at age 5.</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 text-sm text-muted-foreground">3</td>
                  <td className="px-5 py-4 text-sm font-semibold text-foreground">2022</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">Chess awareness rally in Haldwani under then-Mayor Dr. Jogendra Rautela. 22,000 homes visited.</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground hidden md:table-cell">Door-to-door parent engagement.</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4 text-sm text-muted-foreground">4</td>
                  <td className="px-5 py-4 text-sm font-semibold text-foreground">2024</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground">Offline chess championship for 1,000 students under MLA Shri Sumit Hridayesh.</td>
                  <td className="px-5 py-4 text-sm text-muted-foreground hidden md:table-cell">Chess notation and clock introduced.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Project cards */}
      <section className="py-16 bg-gradient-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 animate-fade-up">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Projects in detail
            </h2>
            <p className="text-muted-foreground text-base">Three phases of work, each building on the last.</p>
          </div>

          <div className="space-y-6">
            {/* Project 1 */}
            <div className="bg-white rounded-xl border border-border shadow-[var(--shadow-card)] p-6 md:p-8 animate-fade-in">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="text-xl font-bold text-foreground">First Chess Project</h3>
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-0.5 rounded-full">Oct – Dec 2020</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Team of 12. First large-scale outreach across Uttarakhand schools.</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  '3,000 schools contacted',
                  '100 schools engaged, 50 participated',
                  '8,000 to 9,000 students reached',
                  '550 students competed in tournament',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-xl border border-border shadow-[var(--shadow-card)] p-6 md:p-8 animate-fade-in">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="text-xl font-bold text-foreground">Second Chess Project</h3>
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-0.5 rounded-full">Sep – Oct 2021</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Team of 15. Scale doubled from the first project.</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  '14,000 to 15,000 students reached',
                  '80 schools participated',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Ongoing */}
            <div className="bg-white rounded-xl border border-border shadow-[var(--shadow-card)] p-6 md:p-8 animate-fade-in">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="text-xl font-bold text-foreground">Ongoing</h3>
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-0.5 rounded-full">2022 – Present</span>
                <span className="text-xs font-bold text-white bg-accent px-2.5 py-0.5 rounded-full uppercase tracking-wide">Active</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">Online and offline combined. Now adding financial literacy as the second track.</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  '200+ schools we work with',
                  '40,000+ students reached in total',
                  'Kha Chan Humra GM talent pipeline: live',
                  'Chess to Capital financial literacy: launching 2025-26',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-5 flex-wrap">
                <Link to="/kha-chan-humra-gm" className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors">
                  Kha Chan Humra GM details
                </Link>
                <Link to="/chess-to-capital" className="text-primary font-semibold text-sm hover:text-primary/80 transition-colors">
                  Chess to Capital details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact numbers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center animate-fade-up">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              The <span className="text-primary">numbers</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '40,000+', label: 'Students reached in total' },
              { value: '200+', label: 'Schools we work with' },
              { value: '100+', label: 'Workshops held' },
              { value: '11+', label: 'Years in the field' },
            ].map((stat, i) => (
              <div key={i} className="text-center animate-fade-in">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding CTA */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            It costs Rs.197 to bring in one more child.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/85 max-w-xl mx-auto">
            Chess pipeline plus financial literacy. One year. One child. 80G deductible for individuals. CSR-eligible under Schedule VII for companies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DonateButton className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" presetAmount={197}>
              Sponsor a Child
            </DonateButton>
            <Link to="/upcoming-projects" className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              What's Coming Next
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default OurWork;
