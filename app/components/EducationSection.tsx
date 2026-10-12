import { EDUCATION, HIGH_SCHOOL_ACHIEVEMENTS, TECHNICAL_SKILLS, HONORS } from '@/app/config';

export function EducationSection() {
  return (
    <section id="education" className="portfolio-section">
      <div className="section-header">
        <span className="section-label">Education & Skills</span>
      </div>

      <div className="edu-list">
        {EDUCATION.map((entry) => (
          <div key={entry.school} className="edu-card">
            <div className="edu-header">
              <div>
                <p className="edu-school">{entry.school}</p>
                <p className="edu-degree">{entry.degree}</p>
                <p className="edu-meta">
                  Expected {entry.graduation}
                </p>
              </div>
            </div>

            {entry.courses.length > 0 && (
              <div className="edu-courses-row">
                <p className="edu-courses-label">Relevant Coursework</p>
                <div className="tech-pill-row">
                  {entry.courses.map((course) => (
                    <span key={course} className="tech-pill">{course}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="edu-card">
          <p className="edu-school">High School Achievements</p>
          {HIGH_SCHOOL_ACHIEVEMENTS.map((achievement) => (
            <p key={achievement} className="edu-meta">{achievement}</p>
          ))}
        </div>
        <div className="edu-card">
          <p className="edu-school">Technical Skills</p>
          {TECHNICAL_SKILLS.map((group) => (
            <div key={group.label} className="edu-courses-row">
              <p className="edu-courses-label">{group.label}</p>
              <div className="tech-pill-row">
                {group.items.map((skill) => <span key={skill} className="tech-pill">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
        <div className="edu-card">
          <p className="edu-school">Awards & Honors</p>
          <ul className="exp-bullets">
            {HONORS.map((honor) => <li key={honor.name}>{honor.name} — {honor.year}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
