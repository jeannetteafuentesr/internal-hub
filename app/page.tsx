import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Flag, Mail, LayoutDashboard } from "lucide-react"

const tools = [
  {
    icon: Flag,
    title: "Feature Flags",
    description: "Enable or disable features for your team without waiting for a deploy.",
    badge: "Ready",
    badgeVariant: "success" as const,
    href: "/feature-flags",
  },
  {
    icon: Mail,
    title: "Email Templates",
    description: "Browse and copy recurring email templates sent to clients.",
    badge: "Ready",
    badgeVariant: "success" as const,
    href: "/email-templates",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="border-b bg-card px-8 py-4 flex items-center gap-3">
        <LayoutDashboard className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-lg font-semibold leading-none">Internal Hub</h1>
          <p className="text-sm text-muted-foreground">Your team&apos;s internal tools, in one place</p>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Welcome back 👋</h2>
          <p className="text-muted-foreground mt-1">What do you need today?</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tools.map((tool) => (
            <Card key={tool.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="p-2 rounded-md bg-secondary w-fit">
                    <tool.icon className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant={tool.badgeVariant}>{tool.badge}</Badge>
                </div>
                <CardTitle className="text-base mt-3">{tool.title}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" asChild>
                  <a href={tool.href}>Open →</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
