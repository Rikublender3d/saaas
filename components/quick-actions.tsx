import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, PlusCircle, BarChart3, Target } from "lucide-react"

const actions = [
  {
    icon: FileText,
    title: "Create Survey",
    description: "Launch a new DEI assessment",
  },
  {
    icon: PlusCircle,
    title: "Add Initiative",
    description: "Start a new DEI program",
  },
  {
    icon: BarChart3,
    title: "Generate Report",
    description: "Export analytics and insights",
  },
  {
    icon: Target,
    title: "Set Goals",
    description: "Define new DEI objectives",
  },
]

export function QuickActions() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <Button key={index} variant="outline" className="w-full justify-start h-auto py-3 bg-transparent">
              <div className="flex items-center gap-3 w-full">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
