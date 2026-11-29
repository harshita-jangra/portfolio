import { useReducedMotion } from 'framer-motion'
import { ProfileCard } from '../components/ProfileCard.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import { links } from '../data/site.js'

const PLATFORMS = [
  { key: 'leetcode', name: 'LeetCode' },
  { key: 'codeforces', name: 'Codeforces' },
  { key: 'codechef', name: 'CodeChef' },
  { key: 'hackerrank', name: 'HackerRank' },
]

/**
 * Coding Profiles section rendering one link card per non-null platform URL in site data.
 */
export function Profiles() {
  const shouldReduceMotion = useReducedMotion()

  const activeProfiles = PLATFORMS.map((platform) => ({
    ...platform,
    url: links[platform.key],
  })).filter((platform) => Boolean(platform.url))

  if (activeProfiles.length === 0) {
    return null
  }

  const gridColsClass =
    activeProfiles.length >= 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : activeProfiles.length === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2'

  return (
    <Section id="profiles">
      <SectionHeading order={5} title="Profiles" />

      <ul className={`grid gap-4 ${gridColsClass}`}>
        {activeProfiles.map((platform, index) => (
          <ProfileCard
            key={platform.key}
            platformName={platform.name}
            url={platform.url}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </ul>
    </Section>
  )
}
