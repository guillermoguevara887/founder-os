import { EmptyProjectsState } from "@/components/projects/empty-projects-state"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <EmptyProjectsState />
    </main>
  )
}
