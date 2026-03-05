"use client"

import { useRouter } from "next/navigation"
import { FolderOpen, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function EmptyProjectsState() {

  const router = useRouter()

  return (
    <Card className="w-full max-w-lg shadow-md bg-card border-border">
      <CardContent className="py-10 md:py-16 flex flex-col items-center text-center gap-6">

        <div className="size-12 rounded-xl bg-muted flex items-center justify-center">
          <FolderOpen className="size-6 text-muted-foreground" />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            No projects yet
          </h2>

          <p className="text-muted-foreground mt-2">
            Create your first project to start organizing your ideas.
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => router.push("/projects/new")}
        >
          <Plus className="mr-2 size-4" />
          New Project
        </Button>

      </CardContent>
    </Card>
  )
}