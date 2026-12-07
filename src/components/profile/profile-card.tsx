import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import avatarMark from "@/assets/profile-card/avatar-mark.svg"
import iconLink from "@/assets/profile-card/icon-link.svg"
import iconLocation from "@/assets/profile-card/icon-location.svg"

export type Profile = {
  name: string
  handle: string
  bio: string
  following: number
  followers: number
  website: string
  location: string
}

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <Card className="w-[340px] gap-0 rounded-[24px] p-[7px] pb-5">
      <div className="flex h-[107px] items-center justify-center rounded-[18px] bg-foreground">
        <span className="font-heading text-base font-semibold text-background">
          Design + Code
        </span>
      </div>

      <div className="-mt-[43px] ml-[18px] flex size-[86px] items-center justify-center rounded-full border-4 border-card bg-foreground">
        <img src={avatarMark} alt="" width={46} height={46} />
      </div>

      <div className="flex flex-col px-[22px]">
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="font-heading text-base leading-5 font-semibold">
              {profile.name}
            </h2>
            <p className="text-xs leading-5 font-medium text-muted-foreground">
              @{profile.handle}
            </p>
          </div>
          <Button size="xs" className="rounded-full px-3">
            Follow
          </Button>
        </div>

        <p className="mt-3 text-xs leading-5 font-medium text-muted-foreground">
          {profile.bio}
        </p>

        <dl className="mt-3 flex gap-5.5 text-xs leading-5">
          {[
            ["Following", profile.following],
            ["Followers", profile.followers],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex flex-row-reverse items-baseline gap-1"
            >
              <dt className="font-medium text-muted-foreground">{label}</dt>
              <dd className="figures text-sm font-bold">{value}</dd>
            </div>
          ))}
        </dl>

        <a
          href={`https://${profile.website}`}
          className="mt-3 flex w-fit items-center gap-1 text-xs leading-5 font-medium text-primary hover:underline"
        >
          <img src={iconLink} alt="" width={14} height={14} />
          {profile.website}
        </a>
        <p className="flex items-center gap-1 text-xs leading-5 font-medium text-muted-foreground opacity-60">
          <img src={iconLocation} alt="" width={14} height={14} />
          {profile.location}
        </p>
      </div>
    </Card>
  )
}
