import type { Profile } from '../../../types/profile'
import { bioLineHeight, nameSize } from '../lib/introText'
import type { IntroLayout } from '../lib/stageLayout'

interface ProfileIntroProps {
  profile: Profile
  layout: IntroLayout
}

export function ProfileIntro({ profile, layout }: ProfileIntroProps) {
  return (
    <header
      className={`pointer-events-none absolute flex flex-col ${layout.anchor === 'middle' ? '-translate-y-1/2' : ''}`}
      style={{ left: layout.x, top: layout.y, width: layout.width, gap: layout.gap }}
    >
      <h1
        className="font-display leading-none font-semibold"
        style={{ fontSize: nameSize(profile.name, layout) }}
        data-name
      >
        {profile.name}
      </h1>
      {profile.bio !== '' && (
        <p style={{ fontSize: layout.bioSize, lineHeight: bioLineHeight, maxWidth: layout.bioWidth }} data-bio>
          {profile.bio}
        </p>
      )}
    </header>
  )
}
