import { useState } from 'react';
import { Search, Calendar, ArrowRight, X, Lightbulb, Award } from 'lucide-react';
import Reveal from '../../components/Reveal/Reveal';

// Section is still mounted as #blog so the navbar scroll-spy keeps working.
const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    { id: 'all', label: 'ALL' },
    { id: 'hackathon', label: 'HACKATHONS' },
    { id: 'idea', label: 'FUTURE IDEAS' },
  ];

  // Icon shown next to the result / stage on each card.
  const statusIcons = { hackathon: Award, idea: Lightbulb };

  const posts = [
    {
      id: 1,
      title: '1ST PLACE AT THE TCS AI TECH DAY HACKATHON',
      category: 'hackathon',
      categoryLabel: 'HACKATHON',
      date: 'October 2026',
      status: '1st Place · Excellence',
      summary: 'An AI feedback engine that listens from 8 directions and watches how users actually behave. We ran out of time to finish it, and the idea plus a clear pitch still won.',
      content: `### Turning user feedback into better products

At the TCS AI Tech Day Hackathon we took on a problem every product team lives with: feedback is scattered and slow to act on. We built a product that collects user feedback and uses it to improve product quality.

#### How it works
Feedback is collected from **all 8 directions**. An AI model then analyses it cumulatively, instead of one comment at a time, and produces the best improvement suggestions for the product.

#### What made it unique
Most feedback stops at what users say. We also **observe how users behave while using the product**, spot where they feel uncomfortable, and suggest changes based on exactly that.

#### The pitch that won
We ran out of time and did not complete the build. What we had was a strong idea and a clear, confident pitch. We explained the problem, the approach and the impact so well that it won us the title.

#### Quick facts
- **Event:** TCS AI Tech Day Hackathon
- **Result:** First Place, Excellence
- **Build status:** Not fully completed, because of lack of time
- **What won it:** The idea and the clarity of the pitch`,
    },
    {
      id: 2,
      title: 'FINALIST AMONG 3000+ TEAMS AT THE CMR NATIONAL HACKATHON',
      category: 'hackathon',
      categoryLabel: 'HACKATHON',
      date: 'January 2026',
      status: 'Finalist · 3000+ teams',
      summary: 'A pothole detection system, a mobile app plus a very low-cost device for government vehicles, that reports road damage to the authorities and shows citizens the repair status.',
      content: `### Fixing roads with a phone and a low-cost device

At the CMR National Level Hackathon, our team reached the finals out of **3000+ registered teams**. We did not take the title, but the idea went the distance.

#### The problem
Getting a pothole repaired starts with knowing exactly where it is, how bad it is, and how many people use that road. We built a system that answers all three and carries the issue through to the repair.

#### What we built
A complete product with two parts that work together:
- **Mobile application:** uses phone sensors such as the gyroscope and GPS, along with other derived metrics, to detect potholes and analyse the road and how the public uses it.
- **Hardware unit:** designed to be fitted to the suspension of government vehicles. It collects data on where the damage is, and that data is cross-checked before an issue is raised.

#### From detection to repair
Every verified issue is **escalated to the corresponding government department**, which inspects it and makes the road good again. Throughout, the **user is shown the work status**, so a report finally has a visible outcome.

#### Built to be affordable
The hardware cost is remarkably low, less than a single dinner bill, which makes it practical to place in many vehicles.

#### Quick facts
- **Event:** CMR National Level Hackathon
- **Result:** Finalist among 3000+ registered teams
- **Stack:** Mobile app (gyroscope, GPS and derived metrics) plus custom suspension-mounted hardware`,
    },
    {
      id: 3,
      title: 'SHORTLISTED AT INCUBATE HACKFEST BY IIT BOMBAY & JIPMER',
      category: 'hackathon',
      categoryLabel: 'HACKATHON',
      date: 'June 2025',
      status: 'Shortlisted',
      summary: 'Heart diagnosis from a simple echocardiogram with no cardiologist needed. The system rates how critical the result is and alerts a cardiology-equipped hospital nearby in real time.',
      content: `### Heart diagnosis without waiting for a specialist

At Incubate Hackfest in June 2025, conducted by IIT Bombay and JIPMER, our team was **shortlisted for the further rounds**. We did not make it past that stage, but the idea behind it is worth telling.

#### What we built
A product for diagnosing the heart from a simple echocardiogram, **without needing a cardiologist** to interpret it. The system automatically assesses the result and tells you how critical it is.

#### Real-time escalation
When a result is critical, it is **immediately escalated, in real time, to a nearby hospital that has cardiology specialist support**. The patient is connected to expert care without losing time.

#### Why it matters
It removes the dependency on having a specialist present at the point of diagnosis. A simple scan becomes a complete path from diagnosis to treatment, and that is what makes it so useful.

#### Quick facts
- **Event:** Incubate Hackfest, conducted by IIT Bombay and JIPMER
- **Result:** Shortlisted for further rounds
- **Core idea:** Echocardiogram in, criticality out, and the nearest cardiology-ready hospital alerted in real time`,
    },
    {
      id: 4,
      title: 'PREDICTING STROKE RISK FROM A FUNDUS IMAGE',
      category: 'idea',
      categoryLabel: 'FUTURE IDEA',
      date: 'Future Build',
      status: 'Research stage',
      summary: 'Diabetic retinopathy screening is common ground now. My focus goes further: reading a patient\'s future stroke risk from the same fundus image, a direction with no proof of concept in India.',
      content: `### Going beyond diabetic retinopathy

Diabetic retinopathy analysis with AI, using fundus images, is now a very common product. Almost everyone building in healthtech has tried it, even students. I am taking it somewhere far less explored.

#### The different angle
To my knowledge, this direction has **no theoretical proof of concept in India**, and only a slight study from an American doctor exists. After analysing it in depth, I have identified metrics in the fundus image that can **predict a patient's future possibility of a stroke** precisely.

#### Why it matters
Seeing the risk before a stroke happens gives a patient time to act. It means providing a **second life** for them.

#### Status
This is a researched idea, not yet a product. I am looking to build it next, and I am happy to walk through the details with anyone who is interested.`,
    },
    {
      id: 5,
      title: 'THE UNIVERSAL HANDLE FOR TREMOR PATIENTS',
      category: 'idea',
      categoryLabel: 'FUTURE IDEA',
      date: 'Future Build',
      status: 'Concept',
      summary: 'A universal handle that gives patients with tremor conditions a helping hand, so everyday life gets easier.',
      content: `### A helping hand for everyday life

For people living with a tremor condition, the simplest daily tasks can be the hardest. This idea is a **universal handle** for tremor patients: a dependable extra helping hand that makes their basic daily routine easier.

#### Why it matters
It is a small device aimed at something big. Everyday tasks that most of us never think about are exactly where a tremor takes the most away, and this puts some of that back.

#### Status
This is a concept at an early stage. I am happy to discuss the details with anyone who is interested.`,
    },
    {
      id: 6,
      title: 'AI ANALYTICS FOR NEONATAL CARE',
      category: 'idea',
      categoryLabel: 'FUTURE IDEA',
      date: 'Future Build',
      status: 'Concept',
      summary: 'Using AI to build analytics metrics for neonates, the next healthcare problem on my roadmap.',
      content: `### AI-driven metrics for neonates

The next area I plan to build in is neonatal care. The idea is to use AI to derive meaningful **analytics metrics for neonates**.

#### Status
This one is still taking shape. If you would like a more detailed walk-through, feel free to connect.`,
    },
  ];

  const filteredPosts = posts.filter(post => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = post.title.toLowerCase().includes(term) ||
                          post.summary.toLowerCase().includes(term) ||
                          post.categoryLabel.toLowerCase().includes(term);
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Renders **bold** segments inside a line of text.
  const renderInline = (text) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**')
        ? <strong key={i} className="font-semibold text-neutral-900">{part.slice(2, -2)}</strong>
        : part
    );

  const ModalStatusIcon = selectedPost ? statusIcons[selectedPost.category] : null;

  const goToContact = () => {
    setSelectedPost(null);
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  };

  return (
    <section id="blog" className="w-full bg-white py-24 text-left border-b border-neutral-200">
      <div className="w-full max-w-[1200px] mx-auto px-8">

        {/* Header */}
        <Reveal direction="down">
          <div className="text-center mb-16">
            <h2 className="font-sans font-bold text-3xl tracking-widest text-neutral-900 uppercase">HACKATHONS & IDEAS</h2>
            <div className="w-24 h-[1px] bg-neutral-300 mx-auto mt-3 relative">
              <div className="w-12 h-[1px] bg-neutral-900 mx-auto mt-[3px]"></div>
            </div>
          </div>
        </Reveal>

        {/* Search & Category Filter Toolbar */}
        <Reveal direction="up" delay={0.2}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-neutral-100 pb-6">
            <div className="relative w-full md:w-80">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search highlights..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 text-neutral-800 py-3 pl-11 pr-4 rounded-none text-xs font-semibold tracking-wider uppercase focus:border-neutral-900 outline-none"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`text-[10px] font-bold tracking-widest uppercase bg-transparent text-neutral-500 border border-neutral-200 py-2 px-5 rounded-none cursor-pointer transition-colors duration-200 hover:text-neutral-900 hover:border-neutral-900 ${
                    activeCategory === cat.id ? 'text-neutral-900 border-neutral-900 bg-neutral-50' : ''
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Highlights Grid */}
        <Reveal direction="up" delay={0.4}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => {
                const StatusIcon = statusIcons[post.category];
                return (
                  <article
                    key={post.id}
                    className="bg-white border border-neutral-200 p-8 rounded-none cursor-pointer flex flex-col justify-between min-h-[350px] hover:border-neutral-900 transition-all duration-300 group"
                    onClick={() => setSelectedPost(post)}
                  >
                    <div>
                      <div className="flex items-center gap-4 flex-wrap mb-6">
                        <span className="font-mono text-[9px] font-bold text-neutral-800 border border-neutral-200 py-1 px-2 rounded-none bg-neutral-50">{post.categoryLabel}</span>
                        <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                          <Calendar size={12} /> {post.date}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                          <StatusIcon size={12} /> {post.status}
                        </span>
                      </div>

                      <h3 className="font-sans font-bold text-lg leading-snug mb-4 text-neutral-900 group-hover:text-neutral-500 transition-colors duration-200">{post.title}</h3>
                      <p className="text-xs text-neutral-500 leading-relaxed mb-8">{post.summary}</p>
                    </div>

                    <div className="border-t border-neutral-100 pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-neutral-900">
                        Read More <ArrowRight size={14} />
                      </span>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="col-span-full text-center py-16 border border-dashed border-neutral-200 text-neutral-400">
                <p>No highlights match your search or filter requirements.</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Story Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[2000] flex justify-center items-center p-4 md:p-8 animate-fade-in" onClick={() => setSelectedPost(null)}>
          <div className="relative bg-white border border-neutral-300 w-full max-w-[800px] max-h-[90vh] overflow-y-auto rounded-none p-6 md:p-14 animate-scale-in text-left" onClick={(e) => e.stopPropagation()}>
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 bg-neutral-100 border border-neutral-200 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-neutral-800 hover:border-neutral-950 hover:rotate-90 transition-all duration-200 z-10"
              onClick={() => setSelectedPost(null)}
            >
              <X size={20} />
            </button>

            <header className="border-b border-neutral-200 pb-6 mb-8">
              <span className="font-mono text-xs font-bold tracking-wider text-neutral-400 uppercase">{selectedPost.categoryLabel}</span>
              <h2 className="font-sans font-bold text-2xl md:text-3xl mt-2 mb-4 leading-tight text-neutral-950">{selectedPost.title}</h2>
              <div className="flex gap-6 flex-wrap text-xs text-neutral-400 font-bold uppercase">
                <span className="flex items-center gap-1.5"><Calendar size={14} /> {selectedPost.date}</span>
                <span className="flex items-center gap-1.5">
                  <ModalStatusIcon size={14} /> {selectedPost.status}
                </span>
              </div>
            </header>

            <div className="text-sm md:text-base leading-relaxed text-neutral-600">
              {selectedPost.content.split('\n\n').map((block, idx) => {
                if (block.startsWith('### ')) {
                  return <h3 key={idx} className="font-sans font-bold text-xl md:text-2xl text-neutral-900 mt-8 mb-3 uppercase">{block.replace('### ', '')}</h3>;
                }
                if (block.startsWith('#### ')) {
                  return <h4 key={idx} className="font-sans font-bold text-base md:text-lg text-neutral-900 mt-6 mb-2 uppercase">{block.replace('#### ', '')}</h4>;
                }
                if (block.startsWith('```')) {
                  const lines = block.split('\n');
                  const codeLines = lines.slice(1, -1).join('\n');
                  return (
                    <pre key={idx} className="bg-neutral-50 border border-neutral-200 p-5 rounded-none font-mono text-xs text-neutral-800 overflow-x-auto my-5">
                      <code>{codeLines}</code>
                    </pre>
                  );
                }
                if (block.startsWith('- ')) {
                  return (
                    <ul key={idx} className="mb-5 pl-6 list-disc">
                      {block.split('\n').map((li, lIdx) => (
                        <li key={lIdx} className="mb-2 text-neutral-600">{renderInline(li.replace('- ', ''))}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={idx} className="mb-5">{renderInline(block)}</p>;
              })}
            </div>

            <footer className="border-t border-neutral-200 pt-6 mt-8">
              <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-none flex flex-col sm:flex-row sm:items-center gap-5">
                <Lightbulb size={24} className="text-neutral-800 shrink-0" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm mb-1 text-neutral-900">Want the full picture?</h4>
                  <p className="text-xs text-neutral-400">I have plenty more ideas in the pipeline. If you would like a deeper walk-through of any of them, feel free to connect.</p>
                </div>
                <button
                  onClick={goToContact}
                  className="w-fit shrink-0 bg-neutral-900 text-white border border-neutral-900 py-2.5 px-6 text-[10px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-neutral-900 transition-colors duration-300 cursor-pointer"
                >
                  GET IN TOUCH
                </button>
              </div>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;
