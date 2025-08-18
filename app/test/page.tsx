import { Button } from '../../components/ui/button'

export default function TestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Page</h1>
      
      <div className="space-y-4">
        <Button>Default Button</Button>
        <Button variant="outline">Outline Button</Button>
        <Button variant="secondary">Secondary Button</Button>
        <Button variant="destructive">Destructive Button</Button>
      </div>
      
      <div className="mt-8 p-4 bg-muted rounded">
        <p>This is a test of the muted background</p>
      </div>
      
      <div className="mt-8 p-4 bg-primary text-primary-foreground rounded">
        <p>This is a test of the primary background</p>
      </div>
    </div>
  )
}

