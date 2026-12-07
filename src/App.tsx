import { course, nextOpening, openPractice } from "@/data/course"
import { CourseHeader } from "@/components/tracker/course-header"
import { NextUpQueue } from "@/components/tracker/next-up-queue"
import { ModuleGrid } from "@/components/tracker/module-grid"
import { ProfileCard, type Profile } from "@/components/profile/profile-card"

const sampleProfile: Profile = {
  name: "Kartik Khorwal",
  handle: "kartikk",
  bio: "Building Websites and Webapps with Seamless User Experience Across Devices.",
  following: 238,
  followers: 84,
  website: "kartikkhorwal.com",
  location: "India",
}

export function App() {
  if (
    new URLSearchParams(window.location.search).get("frame") === "profile-card"
  ) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background p-8">
        <ProfileCard profile={sampleProfile} />
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-background">
      <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-8 sm:py-12">
        <CourseHeader
          name={course.name}
          today={new Date()}
          lessons={course.lessons}
          practice={course.practice}
          behind={openPractice(course.modules)}
        />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <NextUpQueue
            items={course.queue}
            opensNext={nextOpening(course.modules)}
          />
          <ModuleGrid modules={course.modules} />
        </div>
      </main>
    </div>
  )
}

export default App
