import { EmptyProjectsState } from "@/components/projects/empty-projects-state"

type Project = {
  id: string
  name: string
  category: string
  description?: string
}

export default function ProjectsPage() {

  const projects: Project[] = []

  if (projects.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <EmptyProjectsState />
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Projects
      </h1>

      <div>
        Projects list
      </div>
    </div>
  )
}