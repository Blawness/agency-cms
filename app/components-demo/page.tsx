import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form } from "@/components/ui/form"
import { DataTable } from "@/components/ui/data-table"
import { ProjectCard } from "@/components/ui/project-card"
import { Badge } from "@/components/ui/badge"
import { Mail, Search, Plus, Edit, Trash2 } from "lucide-react"

export default function ComponentsDemoPage() {
  // Sample data for DataTable
  const projects = [
    {
      id: '1',
      title: 'E-commerce Website',
      status: 'completed',
      client: 'TechCorp Inc.',
      budget: '$15,000',
      startDate: '2024-01-15',
    },
    {
      id: '2',
      title: 'Mobile App Development',
      status: 'in_progress',
      client: 'StartupXYZ',
      budget: '$25,000',
      startDate: '2024-02-01',
    },
    {
      id: '3',
      title: 'Brand Identity Design',
      status: 'planned',
      client: 'Creative Agency',
      budget: '$8,000',
      startDate: '2024-03-01',
    },
  ]

  const columns = [
    { key: 'title', header: 'Project Title' },
    { key: 'status', header: 'Status' },
    { key: 'client', header: 'Client' },
    { key: 'budget', header: 'Budget' },
    { key: 'startDate', header: 'Start Date' },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="destructive">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ]

  // Sample project data
  const sampleProject = {
    id: '1',
    title: 'Modern E-commerce Platform',
    description: 'A full-featured e-commerce website built with Next.js, featuring product management, user authentication, payment processing, and admin dashboard.',
    featured_image_url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
    status: 'completed' as const,
    client: {
      company_name: 'TechCorp Inc.',
      logo_url: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=face',
    },
    tags: ['E-commerce', 'Next.js', 'Full-stack'],
    technologies: ['React', 'TypeScript', 'Stripe'],
  }

  const handleFormSubmit = (data: Record<string, unknown>) => {
    console.log('Form submitted:', data)
    alert('Form submitted! Check console for data.')
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Component Library Demo
        </h1>
        <p className="text-xl text-muted-foreground">
          Showcasing all the enhanced components built with shadcn/ui + Tailwind CSS
        </p>
      </div>

      {/* Button Variants */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Button Components</h2>
        <Card>
          <CardHeader>
            <CardTitle>Button Variants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="info">Info</Button>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button loading>Loading</Button>
              <Button icon={<Plus className="h-4 w-4" />}>With Icon</Button>
              <Button icon={<Mail className="h-4 w-4" />} iconPosition="right">
                Icon Right
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Form Components */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Form Components</h2>
        <Card>
          <CardHeader>
            <CardTitle>Contact Form</CardTitle>
          </CardHeader>
          <CardContent>
            <Form onSubmit={handleFormSubmit} initialValues={{ name: '', email: '', message: '' }}>
              <Input
                name="name"
                label="Full Name"
                placeholder="Enter your full name"
                required
              />
              <Input
                name="email"
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                leftIcon={<Mail className="h-4 w-4" />}
                required
              />
              <Textarea
                name="message"
                label="Message"
                placeholder="Enter your message"
                required
              />
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </Form>
          </CardContent>
        </Card>
      </section>

      {/* Data Table */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Data Table</h2>
        <Card>
          <CardHeader>
            <CardTitle>Projects Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable
              data={projects}
              columns={columns}
              onRowClick={(project) => console.log('Clicked project:', project)}
            />
          </CardContent>
        </Card>
      </section>

      {/* Project Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Project Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            project={sampleProject}
            variant="default"
            onClick={() => console.log('Clicked default card')}
          />
          <ProjectCard
            project={{ ...sampleProject, status: 'in_progress' }}
            variant="featured"
            onClick={() => console.log('Clicked featured card')}
          />
          <ProjectCard
            project={{ ...sampleProject, status: 'planned' }}
            variant="compact"
            onClick={() => console.log('Clicked compact card')}
          />
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Status Badges</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Search Input */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-foreground">Enhanced Inputs</h2>
        <Card>
          <CardHeader>
            <CardTitle>Search with Icons</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Search projects..."
              leftIcon={<Search className="h-4 w-4" />}
            />
            <Input
              placeholder="Enter email"
              leftIcon={<Mail className="h-4 w-4" />}
              rightIcon={<Plus className="h-4 w-4" />}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
