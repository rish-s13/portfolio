import { useEffect, useRef, useState } from 'react'
import './Experience.css'

export default function Experience() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="container">

        <div className={`experience__header ${visible ? 'reveal' : ''}`}>
          <p className="section-label">Experience</p>
        </div>

        {/* 01: GLOBAL EMPOWERMENT NETWORK (GEN) */}
        <div
          className="experience__body"
          style={{
            marginBottom: '64px',
            paddingBottom: '56px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <span
            className={`experience__num grad-text-diag ${
              visible ? 'reveal delay-1' : ''
            }`}
          >
            01
          </span>

          <div
            className={`experience__main ${
              visible ? 'reveal delay-2' : ''
            }`}
          >
            <div className="experience__title-row">
              <h2 className="experience__title">Global Empowerment Network (GEN)</h2>

              <span className="experience__tag">
                Product &amp; Learning Systems Architect (Pro Bono)
              </span>
            </div>

            <p className="experience__meta">
              Dec 2026 – Present · US 501(c)(3) Nonprofit · Moodle LMS · Figma
            </p>

            <p className="experience__one-liner">
              Architecting an accessible Moodle Learning Management System and
              curriculum platform for a US nonprofit serving Afghan women, girls,
              and international refugees.
            </p>

            <div className="experience__points">
              {[
                'Architected a 6-category program taxonomy, student onboarding flows, and a 14-point reusable course specification across 5 core educational tracks',
                'Configured live Moodle course structures and redesigned the default student dashboard to prioritize active course progress over calendar clutter',
                'Created responsive academy brand assets in Figma (hero banner, 6 program cover cards, completion certificate) built for multilingual RTL delivery',
                'Redesigned a 12-page financial literacy pilot workbook with privacy-preserving anonymization for vulnerable Afghan case studies',
                'Authored technical feasibility advisories covering batch CSV admissions, multi-thousand-student cost modeling, and Azure cloud migration',
              ].map((pt, i) => (
                <div
                  key={i}
                  className={`experience__point ${
                    visible ? `reveal delay-${i + 3}` : ''
                  }`}
                >
                  <span className="experience__point-marker" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div
              className={`experience__actions ${
                visible ? 'reveal delay-8' : ''
              }`}
            >
              <a
                href="https://titanium-menu-6cc.notion.site/Case-Study-GEN-4455e51a3ce280e9806dcea69405e7a9"
                target="_blank"
                rel="noopener noreferrer"
                className="experience__btn experience__btn--primary"
              >
                Case Study

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* 02: HURT 2 HEAL (H2H) */}
        <div className="experience__body">
          <span
            className={`experience__num grad-text-diag ${
              visible ? 'reveal delay-1' : ''
            }`}
          >
            02
          </span>

          <div
            className={`experience__main ${
              visible ? 'reveal delay-2' : ''
            }`}
          >
            <div className="experience__title-row">
              <h2 className="experience__title">Hurt 2 Heal</h2>

              <span className="experience__tag">
                Lead Product Designer &amp; Developer
              </span>
            </div>

            <p className="experience__meta">
              Aug 2026 – Oct 2026 · Independent Client Engagement · Figma · Squarespace
            </p>

            <p className="experience__one-liner">
              Led the end-to-end design and implementation of a nonprofit
              digital platform, translating stakeholder requirements into a
              cohesive, safety-focused experience from Figma through
              production and client handoff.
            </p>

            <div className="experience__points">
              {[
                'Led the end-to-end product design process, from stakeholder requirements and information architecture through four rounds of Figma iteration and client approval',
                'Designed a seven-page, mobile-first experience focused on accessible support, safety, storytelling, and culturally representative visual direction',
                'Translated the approved design into a responsive Squarespace website, adapting layouts and components for production through custom CSS and CMS structures',
                'Implemented Amazon Associates monetization, Zeffy donations, YouTube content, QR pathways, and a maintainable catalog structure for ongoing client management',
                'Created project documentation and client handoff materials covering the design process, integrations, content management, and post-launch workflows',
              ].map((pt, i) => (
                <div
                  key={i}
                  className={`experience__point ${
                    visible ? `reveal delay-${i + 3}` : ''
                  }`}
                >
                  <span className="experience__point-marker" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div
              className={`experience__actions ${
                visible ? 'reveal delay-8' : ''
              }`}
            >
              <a
                href="https://www.hurt2heal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="experience__btn experience__btn--primary"
              >
                Live Website

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>

              <a
                href="https://titanium-menu-6cc.notion.site/Case-Study-Hurt-2-Heal-4445e51a3ce280efa9d1f374148682f5"
                target="_blank"
                rel="noopener noreferrer"
                className="experience__btn experience__btn--secondary"
              >
                Documentation

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}