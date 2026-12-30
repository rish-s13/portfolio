import './Work.css'

const projects = [
  {
    num: '02',
    name: 'Glyph',
    tag: 'Personal Knowledge System',
    points: [
      'Spatial shelf-mapping replacing keyword search across 1,000+ items',
      'Designed a 3-pane Scholar Workspace with side-by-side OCR verification',
    ],
    href: 'https://titanium-menu-6cc.notion.site/Case-Study-Glyph-4455e51a3ce280f689c7db708bb9338c',
  },
  {
    num: '03',
    name: 'OxyNEET 2.0',
    tag: 'Clinical Retention Engine',
    points: [
      'Designed a 19-subject triage hub and pinned-vitals vignette solver',
      'Engineered Anki-derived spaced repetition and retention heatmaps',
    ],
    href: 'https://titanium-menu-6cc.notion.site/Case-Study-OxyNEET-2-0-4455e51a3ce280288c3beb54f6f9e0eb',
  },
  {
    num: '04',
    name: 'Aura',
    tag: 'Behavioral Wellness System',
    points: [
      'Replaced analytical graphs with an ambient "social battery" visualization',
      'Built zero-typing chip logging and predictive energy forecasting',
    ],
    href: 'https://titanium-menu-6cc.notion.site/Case-Study-Aura-4455e51a3ce2802192acdb1517833e19',
  },
]

export default function Work() {
  return (
    <section className="work">
      <div className="container">
        <div className="work__header">
          <p className="section-label">Selected Work</p>
        </div>

        <div className="work__list">
          {projects.map((p) => (
            <a
              key={p.num}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="work__item"
            >
              <div className="work__item-inner">
                <span className="work__item-num">{p.num}</span>
                <div className="work__item-body">
                  <div className="work__item-top">
                    <h3 className="work__item-name">{p.name}</h3>
                    <span className="work__item-tag">{p.tag}</span>
                  </div>
                  <div className="work__item-points">
                    {p.points.map((pt) => (
                      <span key={pt} className="work__item-point">{pt}</span>
                    ))}
                  </div>
                </div>
                <span className="work__item-arrow">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 16L16 4M16 4H8M16 4V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
              <div className="work__item-line" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}