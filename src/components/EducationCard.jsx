import { GraduationCap } from 'lucide-react'
import { education as defaultEducation } from '../data/site.js'

/**
 * Dark glass education card presenting degree details, academic timeline,
 * and confirmed CGPA metrics matching the cinematic Hero-About theme.
 */
export function EducationCard({ education = defaultEducation }) {
  if (!education) return null

  return (
    <aside className="relative overflow-hidden rounded-2xl border border-[#F5F7FF]/12 bg-[#101A32]/55 p-6 backdrop-blur-md shadow-[0_0_32px_rgba(54,155,255,0.1)] transition-[border-color,box-shadow] duration-200 hover:border-[#369BFF]/45 hover:shadow-[0_0_36px_rgba(54,155,255,0.18)]">
      {/* Subtle blue ambient glow in card corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#369BFF]/15 blur-2xl"
      />

      <div className="relative flex items-center gap-2">
        <GraduationCap className="h-4 w-4 text-[#369BFF]" aria-hidden="true" />
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#369BFF]">Education</h3>
      </div>

      <div className="relative mt-4 min-w-0 break-words">
        <p className="font-heading text-xl font-bold text-[#F5F7FF]">{education.degree}</p>
        <p className="mt-1 text-sm text-[#F5F7FF]/75">{education.college}</p>
      </div>

      {(education.year || education.graduationYear) && (
        <div className="relative mt-5 border-t border-[#F5F7FF]/12 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {education.year && (
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-[#369BFF] bg-[#070B18]"
                />
                <span className="font-mono text-xs text-[#F5F7FF]">{education.year}</span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="h-px flex-1 border-t border-dashed border-[#F5F7FF]/20"
            />

            {education.graduationYear && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#F5F7FF]/75">
                  {education.graduationYear}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#369BFF] shadow-[0_0_10px_rgba(54,155,255,0.7)]"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {Array.isArray(education.cgpa) && education.cgpa.length > 0 && (
        <dl className="relative mt-5 grid grid-cols-1 gap-3 border-t border-[#F5F7FF]/12 pt-4 sm:grid-cols-2">
          {education.cgpa.map((entry) => (
            <div
              key={entry.label}
              className="rounded-lg border border-[#F5F7FF]/10 bg-[#070B18]/65 px-3.5 py-2.5"
            >
              <dt className="font-mono text-[11px] text-[#F5F7FF]/65">{entry.label}</dt>
              <dd className="mt-0.5 font-heading text-lg font-bold text-[#F5F7FF]">
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {Array.isArray(education.schools) && education.schools.length > 0 && (
        <ul className="relative mt-4 space-y-1 border-t border-[#F5F7FF]/12 pt-3 text-xs text-[#F5F7FF]/70">
          {education.schools.map((schoolName) => (
            <li key={schoolName}>{schoolName}</li>
          ))}
        </ul>
      )}
    </aside>
  )
}
