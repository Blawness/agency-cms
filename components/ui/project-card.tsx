import * as React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export interface Project {
  id: string
  title: string
  description: string
  featured_image_url?: string
  status: 'completed' | 'in_progress' | 'planned' | 'on_hold'
  client?: {
    company_name: string
    logo_url?: string
  }
  tags?: string[]
  technologies?: string[]
}

export interface ProjectCardProps {
  project: Project
  onClick?: () => void
  variant?: 'default' | 'featured' | 'compact'
  className?: string
}

const statusConfig = {
  completed: { label: 'Completed', className: 'bg-success/10 text-success border-success/20' },
  in_progress: { label: 'In Progress', className: 'bg-warning/10 text-warning border-warning/20' },
  planned: { label: 'Planned', className: 'bg-info/10 text-info border-info/20' },
  on_hold: { label: 'On Hold', className: 'bg-muted text-muted-foreground border-muted' },
}

export function ProjectCard({
  project,
  onClick,
  variant = 'default',
  className,
}: ProjectCardProps) {
  const cardVariants = {
    default: "p-6",
    featured: "p-8 border-2 border-primary/20 bg-primary/5",
    compact: "p-4",
  }

  const imageHeight = {
    default: "h-40",
    featured: "h-48",
    compact: "h-32",
  }

  const titleSize = {
    default: "text-lg",
    featured: "text-xl",
    compact: "text-base",
  }

  const descriptionLines = {
    default: "line-clamp-2",
    featured: "line-clamp-3",
    compact: "line-clamp-1",
  }

  return (
    <Card
      className={cn(
        "transition-all duration-200 hover:shadow-lg cursor-pointer",
        cardVariants[variant],
        className
      )}
      onClick={onClick}
    >
      {/* Image */}
      {project.featured_image_url && (
        <div className={cn("rounded-lg overflow-hidden mb-4", imageHeight[variant])}>
          <Image
            src={project.featured_image_url}
            alt={project.title}
            width={400}
            height={300}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <CardContent className="p-0 space-y-4">
        {/* Title */}
        <h3 className={cn("font-semibold text-foreground", titleSize[variant])}>
          {project.title}
        </h3>

        {/* Description */}
        <p className={cn("text-sm text-muted-foreground", descriptionLines[variant])}>
          {project.description}
        </p>

        {/* Client */}
        {project.client && (
          <div className="flex items-center gap-2">
            {project.client.logo_url && (
              <Image
                src={project.client.logo_url}
                alt={project.client.company_name}
                width={20}
                height={20}
                className="w-5 h-5 rounded-full object-cover"
              />
            )}
            <span className="text-xs text-muted-foreground">
              {project.client.company_name}
            </span>
          </div>
        )}

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Status */}
        <div className="flex items-center justify-between">
          <Badge
            variant="outline"
            className={cn(
              "text-xs capitalize",
              statusConfig[project.status].className
            )}
          >
            {statusConfig[project.status].label}
          </Badge>

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex gap-1">
              {project.technologies.slice(0, 2).map((tech, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
