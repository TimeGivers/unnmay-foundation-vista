import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Shield, Search, GraduationCap, Users, Award } from 'lucide-react';
import DummyRazorpayModal from '@/components/DummyRazorpayModal';

// Brand colours
const NAVY  = '#1A2B4A';
const TEAL  = '#0E9F6E';
const TEAL_DK = '#057A55';
const BLUE  = '#1E3A8A';
const GREEN = '#34D399';
const GOLD  = '#D97706';
const PURPLE = '#7C3AED';

// ─── Data ────────────────────────────────────────────────────────────────────

const bridgeCards = [
  {
    color: BLUE, bg: '#EFF6FF', Icon: BookOpen,
    chess: 'Multi-move planning',
    chessNote: 'Evaluating positions 5 to 7 moves ahead, weighing short-term sacrifice for long-term advantage.',
    finance: 'SIP compounding, goal-based investing, staying invested through market cycles.',
  },
  {
    color: TEAL, bg: '#ECFDF5', Icon: Shield,
    chess: 'Calculated risk',
    chessNote: 'Sacrificing material for positional gain, knowing when expected value justifies the move.',
    finance: 'Equity vs. debt allocation, risk-adjusted returns, not exiting during a drawdown.',
  },
  {
    color: GOLD, bg: '#FFFBEB', Icon: Search,
    chess: 'Pattern recognition',
    chessNote: 'Identifying recurring tactical motifs; separating signal from noise on a complex board.',
    finance: 'Reading market cycles, diversification logic, spotting Ponzi red flags.',
  },
  {
    color: PURPLE, bg: '#F5F3FF', Icon: TrendingUp,
    chess: 'Bias resistance',
    chessNote: 'Avoiding recency bias in position evaluation; not making emotionally-driven blunders.',
    finance: 'Avoiding herd behaviour, FOMO trades, panic-selling in volatile markets.',
  },
];

const foundationItems = [
  'The King = your savings, protect it as the endgame',
  'The Pawn = your income, small and steady, powerful over time',
  'Sacrifice vs. blunder, investment vs. money wasted',
];
const phase1Items = [
  'Banking basics: savings accounts, FD, RD, how interest works',
  'Budgeting: income, expense, surplus using real household numbers',
  'Debt: EMI calculation, compound interest trap, CIBIL score basics',
  'Digital payments: UPI safety rules, common mobile fraud patterns',
  'Insurance: life and health, why families stay unprotected',
  'Government schemes: PMJDY, APY, PMJJBY, what families are entitled to',
];
const phase2Items = [
  'Capital: equity vs. debt, the chess of money allocation',
  'Mutual funds and SIPs: Rs.500/month compounded over 20 years',
  'Stock markets: what BSE and NSE are, what a share means, index logic',
  'SEBI and investor rights: the regulator, SCORES grievance portal',
  'Fraud identification: Ponzi schemes, chit funds, guaranteed-return traps',
  'Paper portfolio: build and track a Rs.10,000 virtual portfolio for 8 weeks',
];

const tiers = [
  { amount: 197,  label: 'One Child',        desc: 'Chess training and both financial literacy phases, all three, NFLAT included.',                                                  equiv: '= cost of a meal out' },
  { amount: 985,  label: '5 Children',       desc: 'Full programme for five students, all phases and NFLAT registration.',                                                            equiv: '= one SIP skip', featured: true },
  { amount: 9850, label: 'Full Batch (50)',  desc: 'One complete cohort, chess and financial literacy for 50 children.',                                                             equiv: '= a weekend trip' },
  { amount: 0,    label: 'Corporate Rs.1L+', desc: 'Named partnership. NFLAT impact dashboard. Parent-session attendance records. Employee volunteering. Schedule VII compliant.',              equiv: '12A · 80G · CSR-1' },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ChessToCapital() {
  const [donorAmount, setDonorAmount] = useState('');
  const [donorType,   setDonorType]   = useState('individual');
  const [donorName,   setDonorName]   = useState('');
  const [donorEmail,  setDonorEmail]  = useState('');
  const [activeTier,  setActiveTier]  = useState<number | null>(985);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const amt = parseInt(donorAmount) || 0;

  const impactText = () => {
    if (!amt || amt < 47) return 'Minimum Rs.47 covers one child through all seven chess training stages.';
    const full     = Math.floor(amt / 197);
    const chessOnly = Math.floor((amt % 197) / 47);
    const taxNote  = donorType === 'individual'
      ? `80G deduction at 30% slab: approx. Rs.${Math.round(amt * 0.30).toLocaleString('en-IN')} tax saved (net cost Rs.${Math.round(amt * 0.70).toLocaleString('en-IN')})`
      : 'CSR-eligible under Schedule VII (ii) and (iii), NFLAT scores and parent-session attendance records available for Board filing';
    if (full >= 1) {
      const parents = full * 2;
      let msg = `${full} child${full > 1 ? 'ren' : ''} receive the complete chess and financial literacy programme.`;
      if (chessOnly > 0) msg += ` Plus ${chessOnly} more child${chessOnly > 1 ? 'ren' : ''} through the chess stages.`;
      msg += ` Also reaches ~${parents} parents through NISM Investor Awareness sessions.`;
      return `Rs.${amt.toLocaleString('en-IN')}: ${msg} ${taxNote}`;
    }
    const c = Math.floor(amt / 47);
    return `Rs.${amt.toLocaleString('en-IN')}: ${c} child${c > 1 ? 'ren' : ''} through all chess training stages. ${taxNote}`;
  };

  const handleSubmit = () => {
    if (!donorName.trim() || !donorEmail.trim()) { alert('Please enter your name and email.'); return; }
    if (!amt || amt < 47) { alert('Minimum amount is Rs.47.'); return; }
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        aria-label="Chess to Capital programme overview"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden"
        style={{ background: `linear-gradient(160deg, #1B4332 0%, ${NAVY} 55%, #1240A8 100%)` }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='30' height='30' fill='rgba(255,255,255,0.012)'/%3E%3Crect x='30' y='30' width='30' height='30' fill='rgba(255,255,255,0.012)'/%3E%3C/svg%3E")`
        }} />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border text-sm font-medium"
            style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.8)' }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#F97316' }} />
            Programme launching 2025–26 · Uttarakhand
          </div>

          <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-5" style={{ letterSpacing: '-0.02em' }}>
            A child who learns <span style={{ color: GREEN }}>chess</span><br />
            can learn <span style={{ color: GREEN }}>capital.</span>
          </h1>

          <p className="text-lg lg:text-xl mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.68)' }}>
            20,000+ children in Uttarakhand already think in strategy. This programme teaches them to apply that same thinking to personal finance and investing.
          </p>

          <div className="flex flex-wrap justify-center mb-10 rounded-xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
            {[
              { num: '20,000+', lbl: 'Children Reached' },
              { num: '200+',    lbl: 'Schools' },
              { num: 'Rs.47',   lbl: 'Chess / Child' },
              { num: 'Rs.197',  lbl: 'Full Programme' },
            ].map((s, i) => (
              <div key={i} className="flex-1 min-w-[120px] px-6 py-4 text-center"
                style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none' }}>
                <div className="text-2xl font-extrabold text-white">{s.num}</div>
                <div className="text-xs mt-1 uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.lbl}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#donate"
              className="px-7 py-3 rounded-lg font-semibold text-white text-sm transition-all hover:opacity-90 focus:ring-2 focus:ring-white focus:outline-none"
              style={{ background: BLUE }}>
              Sponsor a Child, from Rs.197
            </a>
            <a href="#curriculum"
              className="px-7 py-3 rounded-lg font-medium text-sm transition-all hover:opacity-90"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }}>
              See the Programme
            </a>
          </div>
        </div>
      </section>

      {/* ── PROOF ────────────────────────────────────────────────────────── */}
      <section id="proof" aria-label="Pilot results and evidence" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Proven in Schools</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Three pilots, real children,<br className="hidden sm:block" /> and results we can show you.
          </h2>
          <div className="w-9 h-1 rounded mb-8" style={{ background: BLUE }} />

          {/* Pilot table */}
          <div className="rounded-xl border overflow-x-auto mb-8" style={{ borderColor: '#E5E7EB' }}>
            <table className="w-full text-sm border-collapse min-w-[560px]">
              <thead>
                <tr style={{ background: NAVY }}>
                  {['School / Programme', 'Period', 'Children', 'Result'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Ananda School', '2022–2025', 'LKG–Class 9', 'Girl student became state champion. FIDE-rated. 80% of students play a full game.'],
                  ['5 Govt. Schools\nMukhani · Chadayal · Kusumkhera', 'Aug–Oct 2025', '~200 students', '8 students competed in inter-school championships. Teachers noticed children focusing better in class.'],
                  ['KVM School', 'Apr 2025–Feb 2026', '160 of 500 selected', '110 Level 1 · 80 Level 2 · 40 Level 3 · 15 Level 4 · 6 Level 5'],
                  ['Teacher Training\nDIET Didihat · DIET Bageshwar · Anganwadi', '2022–2026', '200+ teachers', 'Online and in-person training cohorts completed. Samman Samoroh recognition held.'],
                ].map(([school, period, reach, result], i) => (
                  <tr key={i} className="border-b" style={{ borderColor: '#F3F4F6' }}>
                    <td className="px-4 py-3 font-semibold text-foreground whitespace-pre-line text-xs leading-relaxed">{school}</td>
                    <td className="px-4 py-3 text-muted-foreground">{period}</td>
                    <td className="px-4 py-3 text-muted-foreground">{reach}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs leading-relaxed">{result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gender gap */}
          <div className="rounded-xl overflow-hidden border mb-8" style={{ borderColor: '#E5E7EB' }}>
            <div className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-white" style={{ background: NAVY }}>
              Gender Gap, Uttarakhand State Chess Championship 2025
            </div>
            <div className="grid grid-cols-3 bg-white">
              {[
                { top: 'Age Group', val: 'Under 11', c: '#374151' },
                { top: 'Boys',      val: '26',       c: BLUE      },
                { top: 'Girls',     val: '5',        c: '#DB2777'  },
                { top: 'Age Group', val: 'Under 19', c: '#374151' },
                { top: 'Boys',      val: '28',       c: BLUE      },
                { top: 'Girls',     val: '12',       c: '#DB2777'  },
              ].map((cell, i) => (
                <div key={i} className="px-4 py-3 border-r border-b last:border-r-0" style={{ borderColor: '#F3F4F6' }}>
                  <div className="text-xs text-muted-foreground">{cell.top}</div>
                  <div className="text-xl font-extrabold mt-0.5" style={{ color: cell.c, fontSize: cell.top === 'Age Group' ? '0.9rem' : undefined }}>{cell.val}</div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 text-xs leading-relaxed" style={{ background: '#FFF7ED', borderTop: '1px solid #FDE68A', color: '#92400E' }}>
              Girls from Pithoragarh, Champawat, and Chamoli face two barriers at once, no chess access and no financial education. This programme addresses both.
            </div>
          </div>

          {/* Research note */}
          <div className="card-elegant p-5 bg-gray-50 rounded-xl">
            <blockquote className="text-sm text-muted-foreground leading-relaxed italic mb-4">
              "Expert chess players show greater activation in regions associated with pattern recognition, cognitive control, and decision-making, including the dorsolateral prefrontal cortex, which governs planning and impulse regulation."
            </blockquote>
            <cite className="block text-xs font-bold uppercase tracking-widest not-italic" style={{ color: BLUE }}>
              ScienceDirect, Neural Correlates of Chess Expertise, 2025
            </cite>
          </div>
        </div>
      </section>

      {/* ── WHY CHESS + FINANCE ───────────────────────────────────────────── */}
      <section id="bridge" aria-label="Why chess builds financial thinking" className="py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>The Research</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Chess builds the kind of thinking<br className="hidden sm:block" /> that handling money asks for.
          </h2>
          <div className="w-9 h-1 rounded mb-8" style={{ background: BLUE }} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {bridgeCards.map((c, i) => (
              <div key={i} className="card-elegant p-5 bg-white rounded-xl">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: c.bg }}>
                  <c.Icon className="w-5 h-5" style={{ color: c.color }} />
                </div>
                <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: BLUE }}>Chess Skill</div>
                <div className="font-bold text-sm mb-1 text-foreground">{c.chess}</div>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{c.chessNote}</p>
                <div className="border-t my-3" style={{ borderColor: '#F3F4F6' }} />
                <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: TEAL }}>In Finance</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{c.finance}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl flex gap-4 items-start" style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
            <BookOpen className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: BLUE }} />
            <div>
              <p className="text-sm leading-relaxed" style={{ color: '#1E40AF' }}>
                "Chess, due to its strategic nature, can serve as a countermeasure to cognitive biases, including planning fallacy, overconfidence, and loss aversion, all directly implicated in poor financial decision-making. Chess is unique in its universality: irrespective of ethnicity, gender, or baseline intelligence, anyone can benefit."
              </p>
              <cite className="block mt-2 text-xs font-semibold not-italic" style={{ color: '#1E40AF' }}>
                Das, V. (2024). The Possible Impact of Chess on Financial Literacy. SSRN Working Paper #4651589.
              </cite>
            </div>
          </div>
        </div>
      </section>

      {/* ── TWO PROGRAMMES ────────────────────────────────────────────────── */}
      <section aria-label="Two parallel programmes" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Two Programmes</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            The same schools and teachers,<br className="hidden sm:block" /> doing two things at once.
          </h2>
          <div className="w-9 h-1 rounded mb-6" style={{ background: BLUE }} />
          <p className="text-base text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            The chess programme stays exactly as it is. Financial literacy runs alongside it, using the same schools and the same teachers, and adds Rs.150 per student a year.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl p-6 border" style={{ background: '#F0FDF4', borderColor: '#A7F3D0' }}>
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Kha Chan Humra GM</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Chess talent detection and training across Uttarakhand schools. 6,000+ students. FIDE pathway in progress. It runs independently, whether or not a donor funds the financial literacy add-on, and raises funds on its own page.
              </p>
              <div className="text-2xl font-extrabold mb-1" style={{ color: TEAL }}>
                Rs.47 <span className="text-sm font-normal text-muted-foreground">/ child</span>
              </div>
              <div className="text-xs text-muted-foreground mb-4">Talent detection through Level 5, all seven stages</div>
              <Link to="/kha-chan-humra-gm" className="inline-flex items-center text-sm font-medium" style={{ color: TEAL_DK }}>
                View Chess Programme
              </Link>
            </div>

            <div className="rounded-xl p-6 border" style={{ background: '#EFF6FF', borderColor: '#BFDBFE' }}>
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>Chess to Capital</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Financial literacy comes after chess training, once children are already used to thinking a few steps ahead. Three phases, each matched to the child's class, building up to NFLAT and NISM Series V-B. Every student sits a government-backed assessment.
              </p>
              <div className="text-2xl font-extrabold mb-1" style={{ color: BLUE }}>
                Rs.150 <span className="text-sm font-normal text-muted-foreground">add-on / child</span>
              </div>
              <div className="text-xs text-muted-foreground mb-4">Or Rs.197 combined with chess programme</div>
              <a href="#donate" className="inline-flex items-center text-sm font-medium" style={{ color: BLUE }}>
                Sponsor Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT CHILDREN LEARN ───────────────────────────────────────────── */}
      <section id="curriculum" aria-label="Financial literacy curriculum by class" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Financial Literacy Curriculum</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Three phases, matched to a child's <br className="hidden sm:block" /> class, not just their age.
          </h2>
          <div className="w-9 h-1 rounded mb-4" style={{ background: BLUE }} />
          <p className="text-base text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Chess gets children thinking ahead first. The money lessons then follow, in words each class already understands, from simple money examples in Class 4–5 to a live paper portfolio in Class 9–10.
          </p>

          <div className="flex gap-3 overflow-x-auto pb-2 items-stretch">
            {/* Foundation Bridge */}
            <div className="bg-white rounded-xl border overflow-hidden flex-shrink-0 w-72" style={{ borderColor: '#DDD6FE' }}>
              <div className="px-5 py-4 flex items-center gap-3" style={{ background: '#F5F3FF', borderBottom: '1px solid #DDD6FE' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#EDE9FE' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={PURPLE} strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: PURPLE }}>Foundation Bridge</div>
                  <div className="text-xs text-muted-foreground">2 sessions · Class 4–5</div>
                </div>
              </div>
              <div className="p-5">
                {foundationItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-gray-50 text-sm text-muted-foreground last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: PURPLE }} />
                    {item}
                  </div>
                ))}
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg"
                  style={{ background: '#F5F3FF', color: PURPLE, border: '1px solid #DDD6FE' }}>
                  No exam · builds vocabulary for Phase 1
                </div>
              </div>
            </div>

            {/* Phase 1 */}
            <div className="bg-white rounded-xl border overflow-hidden flex-shrink-0 w-72" style={{ borderColor: '#BFDBFE' }}>
              <div className="px-5 py-4 flex items-center gap-3" style={{ background: '#EFF6FF', borderBottom: '1px solid #BFDBFE' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#DBEAFE' }}>
                  <BookOpen className="w-4 h-4" style={{ color: BLUE }} />
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: '#1E40AF' }}>Phase 1, Financial Literacy</div>
                  <div className="text-xs text-muted-foreground">6 sessions × 45 min · Class 6–8</div>
                </div>
              </div>
              <div className="p-5">
                {phase1Items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-gray-50 text-sm text-muted-foreground last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: BLUE }} />
                    {item}
                  </div>
                ))}
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg"
                  style={{ background: '#EFF6FF', color: '#1E40AF', border: '1px solid #BFDBFE' }}>
                  <Award className="w-3 h-3" />
                  NFLAT, NCFE · SEBI body · Class 7–8
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-white rounded-xl border overflow-hidden flex-shrink-0 w-72" style={{ borderColor: '#A7F3D0' }}>
              <div className="px-5 py-4 flex items-center gap-3" style={{ background: '#ECFDF5', borderBottom: '1px solid #A7F3D0' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: '#D1FAE5' }}>
                  <TrendingUp className="w-4 h-4" style={{ color: TEAL }} />
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: TEAL_DK }}>Phase 2, Capital Markets</div>
                  <div className="text-xs text-muted-foreground">6 sessions × 45 min · Class 9–10</div>
                </div>
              </div>
              <div className="p-5">
                {phase2Items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-gray-50 text-sm text-muted-foreground last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: TEAL }} />
                    {item}
                  </div>
                ))}
                <div className="mt-4 flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg"
                  style={{ background: '#ECFDF5', color: TEAL_DK, border: '1px solid #A7F3D0' }}>
                  <Award className="w-3 h-3" />
                  NISM Series V-B · Class 9–10
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl flex gap-3 items-start" style={{ background: '#FFFBEB', border: '1px solid #FDE68A' }}>
            <svg className="flex-shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-sm leading-relaxed" style={{ color: '#92400E' }}>
              <strong>IIT/IIM Volunteer Educators:</strong> Students from IIT Roorkee, IIT Delhi, and IIM Kashipur join as semester volunteers and run monthly masterclasses with students, bringing live BSE/NSE data and real investment case studies into classrooms that would otherwise never see them.
            </p>
          </div>
        </div>
      </section>

      {/* ── ASSESSMENTS & PARENT SESSIONS ─────────────────────────────────── */}
      <section id="assessments" aria-label="Student assessments and parent engagement" className="py-20 bg-gradient-subtle">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Assessments &amp; Resources</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Government-backed assessments<br className="hidden sm:block" /> and resources for every student.
          </h2>
          <div className="w-9 h-1 rounded mb-4" style={{ background: BLUE }} />
          <p className="text-base text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Every assessment below is run by a SEBI or government body, not an in-house Unnmay test. At parent-teacher meetings, parents are pointed to the official SEBI and NCFE investor-education resources they can use directly.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Students */}
            <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#BFDBFE' }}>
              <div className="px-5 py-3 text-xs font-bold uppercase tracking-widest" style={{ background: '#EFF6FF', color: BLUE, borderBottom: '1px solid #BFDBFE' }}>
                For Students
              </div>
              <div className="p-5 space-y-0 bg-white">
                {[
                  {
                    n: 1,
                    title: 'NFLAT, National Financial Literacy Assessment Test',
                    body: 'Run by NCFE, the National Centre for Financial Education, which is part of SEBI. Class 7–8 students sit NFLAT after Phase 1. The score is recognised nationally and can go straight into CSR impact reports.',
                    note: 'Free to participate · School-level clusters · National percentile score',
                    link: { url: 'https://ncfe.org.in/nflat/', label: 'ncfe.org.in/nflat' },
                  },
                  {
                    n: 2,
                    title: 'NISM Series V-B, Mutual Fund Foundation Examination',
                    body: 'Run by NISM, SEBI\'s training arm. Series V-B is meant for ordinary investors and the public, covering basic mutual fund knowledge at a level Class 9–10 students can manage after Phase 2.',
                    note: 'Online · SEBI subsidiary certificate · Investor-level, not distributor-level',
                    link: { url: 'https://www.nism.ac.in/mutual-fund-foundation/', label: 'nism.ac.in, Mutual Fund Foundation' },
                  },
                  {
                    n: 3,
                    title: 'NISM Series V-A, Career Awareness (Class 9–10)',
                    body: 'Students completing Phase 2 are introduced to NISM Series V-A, the Mutual Fund Distributors Certification. At 18+, this licence allows someone to distribute mutual funds and earn legally. For children in schools that get very little to begin with, this is a real way to earn one day, not just a line in a lesson.',
                    note: 'Awareness only at school stage · Formal eligibility begins at 18 · Career path information',
                    link: { url: 'https://www.nism.ac.in/mutual-fund-distributors/', label: 'nism.ac.in, Mutual Fund Distributors' },
                  },
                  {
                    n: 4,
                    title: 'SEBI Investor Education Portal',
                    body: 'Students explore the SEBI Investor Education portal as a practical exercise, not a test. They see how the SCORES grievance system works and access the investor awareness resources SEBI maintains for the public.',
                    note: 'Hands-on exercise · Investor rights made practical, not just classroom knowledge',
                    link: { url: 'https://investor.sebi.gov.in/iematerial.html', label: 'investor.sebi.gov.in' },
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 py-3 border-b border-gray-50 last:border-0">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: BLUE, minWidth: '20px' }}>{item.n}</div>
                    <div>
                      <div className="text-sm font-semibold text-foreground leading-tight mb-1">{item.title}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-1">{item.body}</p>
                      <div className="text-xs mb-1" style={{ color: BLUE, opacity: 0.8 }}>{item.note}</div>
                      <a href={item.link.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-medium hover:underline" style={{ color: TEAL }}>
                        {item.link.label}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Parents */}
            <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#FDE68A' }}>
              <div className="px-5 py-3 text-xs font-bold uppercase tracking-widest" style={{ background: '#FFFBEB', color: GOLD, borderBottom: '1px solid #FDE68A' }}>
                For Parents
              </div>
              <div className="p-5 space-y-0 bg-white">
                {[
                  {
                    n: 1,
                    title: 'SEBI Investor Awareness material, at PTMs',
                    body: 'At parent-teacher meetings, parents are walked through SEBI\'s own Investor Awareness material and the Saa₹thi investor-education app: opening a PMJDY account, UPI safety, and starting a SIP. The content is SEBI\'s, shared directly with families, no third-party advice.',
                    note: 'Official SEBI content · Free · Shared at meetings parents already attend',
                    link: { url: 'https://investor.sebi.gov.in/', label: 'investor.sebi.gov.in' },
                  },
                  {
                    n: 2,
                    title: 'Girl-Child Finance Sessions',
                    body: 'Separate sessions for mothers of girl students, PMJJBY insurance, APY pension, women\'s savings accounts. Directly addresses the financial exclusion that compounds the gender gap visible in the state chess data.',
                    note: 'SDG 5-aligned · Schedule VII (iii) eligible · Attendance records kept',
                    link: { url: 'https://investor.sebi.gov.in/iematerial.html', label: 'SEBI Investor Education' },
                  },
                  {
                    n: 3,
                    title: 'Annual Family Finance Day',
                    body: 'Each partner school hosts a chess and finance open day. Phase 2 students present their paper portfolios to their own parents. The child teaches the parent, at zero additional cost to the programme.',
                    note: 'Photos and attendance for quarterly CSR report · Student-led session',
                    link: null,
                  },
                  {
                    n: 4,
                    title: 'SEBI Resources for Parents',
                    body: 'Parents are directed to the SEBI Investor Education portal and the NCFE financial literacy resources, free government content in Hindi that they can access from any mobile. The first visit is walked through at the parent-teacher meeting.',
                    note: 'Available in Hindi · Mobile-compatible · No app download required',
                    link: { url: 'https://investor.sebi.gov.in/iematerial.html', label: 'investor.sebi.gov.in' },
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 py-3 border-b border-gray-50 last:border-0">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: GOLD, minWidth: '20px' }}>{item.n}</div>
                    <div>
                      <div className="text-sm font-semibold text-foreground leading-tight mb-1">{item.title}</div>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-1">{item.body}</p>
                      <div className="text-xs mb-1" style={{ color: GOLD, opacity: 0.85 }}>{item.note}</div>
                      {item.link && (
                        <a href={item.link.url} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-medium hover:underline" style={{ color: TEAL }}>
                          {item.link.label}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl flex gap-3 items-start" style={{ background: '#F0FDF4', border: '1px solid #A7F3D0' }}>
            <Users className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: TEAL }} />
            <p className="text-sm text-muted-foreground leading-relaxed">
              One Unnmay facilitator serves an average of 160 students across 3–4 schools, and reaches approximately 320 parents at parent-teacher meetings. The Rs.35 facilitator cost per student funds financial awareness for an entire school community, students, parents, and the households they carry it into.
            </p>
          </div>
        </div>
      </section>

      {/* ── BUDGET ─────────────────────────────────────────────────────────── */}
      <section id="budget" aria-label="Full cost breakdown" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Cost Transparency</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Where every rupee goes.
          </h2>
          <div className="w-9 h-1 rounded mb-6" style={{ background: BLUE }} />

          <div className="grid md:grid-cols-[260px_1fr] gap-6 items-start">
            {/* Cost summary card */}
            <div className="rounded-xl p-7 text-center text-white" style={{ background: `linear-gradient(160deg, ${NAVY}, #1240A8)` }}>
              <div className="text-5xl font-extrabold mb-1" style={{ color: GREEN }}>Rs.197</div>
              <div className="text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>per child · full programme</div>
              <div className="border-t pt-5 space-y-1" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                {[
                  { label: 'Chess programme (7 stages)', val: 'Rs.47.00', header: true },
                  { label: '  Talent detection',          val: 'Rs.7.50',  header: false },
                  { label: '  Introductory course',       val: 'Rs.7.50',  header: false },
                  { label: '  Level 1',                   val: 'Rs.5.00',  header: false },
                  { label: '  Level 2',                   val: 'Rs.3.00',  header: false },
                  { label: '  Level 3',                   val: 'Rs.6.00',  header: false },
                  { label: '  Level 4',                   val: 'Rs.6.00',  header: false },
                  { label: '  Level 5 (Advanced)',        val: 'Rs.12.00', header: false },
                  { label: 'Phase 1, Financial Literacy', val: 'Rs.75.00', header: true },
                  { label: '  Materials',                  val: 'Rs.40.00', header: false },
                  { label: '  Facilitator',               val: 'Rs.35.00', header: false },
                  { label: 'Phase 2, Capital Markets',   val: 'Rs.65.00', header: true },
                  { label: '  Materials',                  val: 'Rs.35.00', header: false },
                  { label: '  Facilitator',               val: 'Rs.30.00', header: false },
                  { label: 'NFLAT registration (NCFE)',   val: 'Rs.10.00', header: true },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between text-xs py-0.5"
                    style={{ color: row.header ? '#93C5FD' : 'rgba(255,255,255,0.4)', fontWeight: row.header ? 600 : 400 }}>
                    <span>{row.label}</span><span>{row.val}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm border-t pt-2 mt-2" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>Total</span>
                  <span className="font-extrabold text-base" style={{ color: GREEN }}>Rs.197</span>
                </div>
              </div>
            </div>

            {/* Detail table */}
            <div>
              <div className="rounded-xl overflow-x-auto border" style={{ borderColor: '#E5E7EB' }}>
                <table className="w-full text-sm border-collapse min-w-[560px]">
                  <thead>
                    <tr style={{ background: NAVY }}>
                      {['Stage / Item', 'Children', 'Duration', 'Budget', 'Per Child (base 10,000)'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Talent Detection',      '10,000', '2–3 days', 'Rs.75,000',   'Rs.7.50' ],
                      ['Introductory Course',   '2,000',  '10 days',  'Rs.75,000',   'Rs.7.50' ],
                      ['Level 1',               '1,000',  '10 days',  'Rs.50,000',   'Rs.5.00' ],
                      ['Level 2',               '500',    '15 days',  'Rs.30,000',   'Rs.3.00' ],
                      ['Level 3',               '250',    '2 months', 'Rs.60,000',   'Rs.6.00' ],
                      ['Level 4',               '100',    '3 months', 'Rs.60,000',   'Rs.6.00' ],
                      ['Level 5, Advanced',    '50',     '6 months', 'Rs.1,20,000', 'Rs.12.00'],
                    ].map(([item, ch, dur, bud, per], i) => (
                      <tr key={i} className="border-b" style={{ borderColor: '#F3F4F6', background: '#F8FAFF' }}>
                        <td className="px-4 py-2.5 text-muted-foreground">{item}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{ch}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{dur}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{bud}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{per}</td>
                      </tr>
                    ))}
                    <tr style={{ background: '#EFF6FF' }}>
                      <td className="px-4 py-3 font-bold" style={{ color: BLUE }} colSpan={3}>Chess Programme Total</td>
                      <td className="px-4 py-3 font-bold" style={{ color: BLUE }}>Rs.4,70,000</td>
                      <td className="px-4 py-3 font-bold" style={{ color: BLUE }}>Rs.47.00</td>
                    </tr>
                    {[
                      ['Phase 1 materials',   ', ', ', ',                      ', ', 'Rs.40.00'],
                      ['Phase 1 facilitator', ', ', '6 sessions, shared class',', ', 'Rs.35.00'],
                      ['Phase 2 materials',   ', ', ', ',                      ', ', 'Rs.35.00'],
                      ['Phase 2 facilitator', ', ', '6 sessions, shared class',', ', 'Rs.30.00'],
                      ['NFLAT (NCFE fee)',    ', ', 'per student',            ', ', 'Rs.10.00'],
                    ].map(([item, ch, dur, bud, per], i) => (
                      <tr key={i} className="border-b" style={{ borderColor: '#F3F4F6' }}>
                        <td className="px-4 py-2.5 text-muted-foreground">{item}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{ch}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{dur}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{bud}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{per}</td>
                      </tr>
                    ))}
                    <tr style={{ background: '#ECFDF5' }}>
                      <td className="px-4 py-3 font-bold" style={{ color: TEAL_DK }} colSpan={4}>Financial Literacy Add-on Total</td>
                      <td className="px-4 py-3 font-bold" style={{ color: TEAL_DK }}>Rs.150.00</td>
                    </tr>
                    <tr style={{ background: NAVY }}>
                      <td className="px-4 py-3 font-bold text-white" colSpan={4}>Combined Total per Child</td>
                      <td className="px-4 py-3 font-bold text-lg" style={{ color: GREEN }}>Rs.197.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 p-4 rounded-lg flex gap-3 items-start" style={{ background: '#F3F4F6' }}>
                <GraduationCap className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#6B7280' }} />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Government benchmark:</strong> The New India Literacy Programme (NILP) spends Rs.207/learner (Rs.1,037.90 crore ÷ 5 crore target learners, FY23–27, PIB/MoE Dec 2022). The financial literacy add-on covers similar ground at Rs.150/child, 28% below that figure, mainly because the schools, the teacher relationships, and the groundwork are already there from the chess programme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CSR COMPLIANCE ─────────────────────────────────────────────────── */}
      <section aria-label="CSR compliance information" className="py-20" style={{ background: NAVY }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: GREEN }}>CSR Compliance</div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
                Covered under two Schedule VII items,<br className="hidden sm:block" /> with a clean audit trail.
              </h2>
              <div className="w-9 h-1 rounded mb-6" style={{ background: GREEN }} />
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.58)' }}>
                This programme qualifies under two separate items of Schedule VII, Companies Act 2013, usable by companies with an education mandate or a women's empowerment mandate.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Schedule VII (ii), Education', green: true },
                  { label: 'Schedule VII (iii), Gender Equality', green: true },
                  { label: 'SDG 4, Quality Education', green: false },
                  { label: 'SDG 5, Gender Equality', green: false },
                  { label: '12A Certified', green: true },
                  { label: '80G Registered', green: true },
                  { label: 'CSR-1 Registered', green: true },
                  { label: 'NFLAT Impact Verifiable', green: false },
                ].map((tag, i) => (
                  <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full border uppercase tracking-wide"
                    style={tag.green
                      ? { borderColor: 'rgba(52,211,153,0.4)', color: GREEN }
                      : { borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.65)' }}>
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Financial literacy for children in government and low-income schools sits directly in <strong style={{ color: 'rgba(255,255,255,0.85)' }}>Schedule VII Item (ii)</strong>, education and employment-enhancing skills, especially for children and women. The focus on girl children, 5 girls vs. 26 boys in the Under-11 State Championship 2025, aligns with <strong style={{ color: 'rgba(255,255,255,0.85)' }}>Schedule VII Item (iii)</strong>.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                NFLAT scores from NCFE, SEBI's own body, provide a third-party student impact metric requiring no additional verification overhead for Board committee sign-off. Parent-meeting attendance records provide a community outreach metric. Both are government-backed.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Utilisation certificates, NFLAT result sheets, parent-session attendance records, and FCRA-compliant documentation shared quarterly.
              </p>
              <div className="pt-2">
                <p className="text-sm font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.8)' }}>Contact</p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  <a href="mailto:ngounnmay@gmail.com" className="hover:underline" style={{ color: '#93C5FD' }}>ngounnmay@gmail.com</a>
                  &nbsp;·&nbsp;+91 96906 23422
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DONATE ─────────────────────────────────────────────────────────── */}
      <section id="donate" aria-label="Sponsor a child" className="py-20 bg-gradient-subtle">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: BLUE }}>Support This Programme</div>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Sponsor a child's complete year.
          </h2>
          <div className="w-9 h-1 rounded mb-4" style={{ background: BLUE }} />
          <p className="text-base text-muted-foreground max-w-xl mb-10 leading-relaxed">
            A child from a government school in Pithoragarh, FIDE-rated and able to explain how a SIP works. That is what Rs.197 supports for one student.
          </p>

          {/* Tiers */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {tiers.map((tier, i) => (
              <div
                key={i}
                onClick={() => {
                  setActiveTier(tier.amount);
                  if (tier.amount > 0) { setDonorAmount(String(tier.amount)); setDonorType('individual'); }
                  else { setDonorType('csr'); setDonorAmount('100000'); }
                }}
                className="relative rounded-xl p-5 text-center cursor-pointer border transition-all hover:shadow-md"
                style={{
                  background:   activeTier === tier.amount ? '#EFF6FF' : 'white',
                  borderColor:  activeTier === tier.amount ? BLUE : '#E5E7EB',
                  boxShadow:    activeTier === tier.amount ? '0 4px 16px rgba(26,86,219,0.12)' : undefined,
                }}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider"
                    style={{ background: BLUE }}>Most Chosen</span>
                )}
                <div className="text-2xl font-extrabold mb-1" style={{ color: BLUE }}>
                  {tier.amount > 0 ? `Rs.${tier.amount.toLocaleString('en-IN')}` : 'CSR Partner'}
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#6B7280' }}>{tier.label}</div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">{tier.desc}</p>
                <div className="text-xs font-semibold" style={{ color: TEAL }}>{tier.equiv}</div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl border p-6 max-w-lg mx-auto" style={{ borderColor: '#E5E7EB' }}>
            <h3 className="text-base font-bold text-foreground mb-5">Calculate your impact</h3>

            {[
              { label: 'Your name / Organisation', type: 'text',  placeholder: 'Ravi Kumar / Acme Ltd.', value: donorName,  onChange: setDonorName  },
              { label: 'Email',                    type: 'email', placeholder: 'you@example.com',       value: donorEmail, onChange: setDonorEmail },
            ].map((f, i) => (
              <div key={i} className="mb-4">
                <label className="block text-xs font-semibold text-muted-foreground mb-1">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={f.value}
                  onChange={e => f.onChange(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:ring-2 bg-white"
                  style={{ borderColor: '#E5E7EB' }} />
              </div>
            ))}

            <div className="mb-4">
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Amount (Rs.)</label>
              <input type="number" placeholder="197" min="47" value={donorAmount}
                onChange={e => setDonorAmount(e.target.value)}
                className="w-full border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:ring-2 bg-white"
                style={{ borderColor: '#E5E7EB' }} />
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-muted-foreground mb-1">Donation type</label>
              <select value={donorType} onChange={e => setDonorType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2.5 text-sm text-foreground outline-none bg-white"
                style={{ borderColor: '#E5E7EB' }}>
                <option value="individual">Individual, 80G deduction</option>
                <option value="csr">Corporate CSR, Schedule VII</option>
              </select>
            </div>

            <div className="rounded-lg p-4 mb-5 text-sm leading-relaxed"
              style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', color: '#1E40AF' }}>
              {impactText()}
            </div>

            <button onClick={handleSubmit}
              className="w-full py-3 rounded-lg text-white font-bold text-sm transition-all hover:opacity-90"
              style={{ background: BLUE }}>
              {donorType === 'csr'
                ? `Contribute ${amt >= 47 ? `Rs.${amt.toLocaleString('en-IN')}` : ''} via CSR`
                : `Donate ${amt >= 47 ? `Rs.${amt.toLocaleString('en-IN')}` : 'Now'} Securely`}
            </button>

            <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
              <strong className="text-foreground">Individual:</strong> Qualifies for Section 80G income tax deduction.<br />
              <strong className="text-foreground">Corporate CSR:</strong> Schedule VII (ii) and (iii), Companies Act 2013.<br />
              Unnmay Foundation is 12A, 80G, and CSR-1 registered. NFLAT scores and parent-session attendance records shared quarterly.
            </p>
          </div>
        </div>
      </section>

      <DummyRazorpayModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        amount={amt}
        name={donorName}
        email={donorEmail}
        donorType={donorType}
      />

    </div>
  );
}
