import { GraduationCap } from 'lucide-react'
import { education as defaultEducation } from '../data/site.js'

/**
 * Blueprint-styled card presenting academic program details, a two-marker timeline
 * (current year and graduation year), and confirmed CGPA entries.
 */
export function EducationCard({ education = defaultEducation }) {
  if (!education) return null

  return (
    <aside className="relative rounded-xl border border-border bg-panel/50 p-6">
      {/* Blueprint corner marks matching PortraitFrame */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1.5 -right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-accent"
      />

      <div className="flex items-center gap-2">
        <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
        <h3 className="font-mono text-xs uppercase tracking-widest text-accent">Education</h3>
      </div>

      <div className="mt-4 min-w-0 break-words">
        <p className="font-heading text-xl font-bold text-text">{education.degree}</p>
        <p className="mt-1 text-sm text-muted">{education.college}</p>
      </div>

      {/* Two-marker academic timeline: current year -> graduation year */}
      {(education.year || education.graduationYear) && (
        <div className="mt-5 border-t border-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {education.year && (
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-accent bg-bg"
                />
                <span className="font-mono text-xs text-text">{education.year}</span>
              </div>
            )}

            <div aria-hidden="true" className="h-px flex-1 border-t border-dashed border-border" />

            {education.graduationYear && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted">{education.graduationYear}</span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmed CGPA records */}
      {Array.isArray(education.cgpa) && education.cgpa.length > 0 && (
        <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2">
          {education.cgpa.map((entry) => (
            <div
              key={entry.label}
              className="rounded-lg border border-border bg-bg/60 px-3.5 py-2.5"
            >
              <dt className="font-mono text-[11px] text-muted">{entry.label}</dt>
              <dd className="mt-0.5 font-heading text-lg font-bold text-text">{entry.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Safe conditional for school names if provided later (never marks) */}
      {Array.isArray(education.schools) && education.schools.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-border pt-3 text-xs text-muted">
          {education.schools.map((schoolName) => (
            <li key={schoolName}>{schoolName}</li>
          ))}
        </ul>
      )}
    </aside>
  )
}
