"use client"

import { FolderPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const categories = [
  { value: "hackathon", label: "Hackathon" },
  { value: "saas", label: "SaaS" },
  { value: "study", label: "Study" },
  { value: "languages", label: "Languages" },
]

export function CreateProjectForm() {
  return (
    <Card className="w-full max-w-lg bg-card border-border shadow-md">

      <CardHeader className="space-y-1">
        <CardTitle className="text-xl font-semibold tracking-tight text-foreground">
          Create New Project
        </CardTitle>

        <CardDescription className="text-muted-foreground">
          Organize your work by creating a new project
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">

        <div className="flex flex-col gap-2">
          <Label htmlFor="project-name">
            Project Name
          </Label>

          <Input
            id="project-name"
            placeholder="My awesome project"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="category">
            Category
          </Label>

          <Select>
            <SelectTrigger
              id="category"
              className="w-full"
            >
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>

            <SelectContent>
              {categories.map((category) => (
                <SelectItem
                  key={category.value}
                  value={category.value}
                >
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>


      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          size="lg"
        >
          <FolderPlus className="mr-2 size-4" />
          Create Project
        </Button>
      </CardFooter>

    </Card>
  )
}