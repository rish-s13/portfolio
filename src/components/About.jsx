import './About.css'

const skills = {
  Design: [
    'Information Architecture', 'Interaction Design', 'User Flows',
    'Wireframing', 'High-Fidelity UI', 'Design Systems',
    'Token Architecture', 'Mobile-First Design', 'Progressive Disclosure',
    'Cognitive Load Reduction', 'Developer Handoff',
  ],
  Product: [
    'Problem Framing', 'UX Strategy', 'Behavioral Design',
    'Accessibility (WCAG)', 'AI Prototyping',
  ],
  Tools: [
    'Figma', 'Moodle LMS', 'Squarespace (Custom CSS)',
    'FigJam', 'Notion',
  ],
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__layout">
          {/* Left: label */}
          <div className="about__label-col">
            <p className="section-label">About</p>
          </div>

          {/* Right: content */}
          <div className="about__content">
            <p className="about__summary">
              Product Designer with a Computer Science background shaping complex, system-driven products — from problem framing and information architecture through interaction design and production handoff.
            </p>

            <p className="about__summary about__summary--muted">
              I focus on structuring information, defining decision flows, and translating complex systems into clear, low-friction, and accessible experiences that support confident user decisions.
            </p>

            <div className="about__skills">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="about__skill-group">
                  <p className="about__skill-category">{category}</p>
                  <div className="about__skill-tags">
                    {items.map((s) => (
                      <span key={s} className="about__skill-tag">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}