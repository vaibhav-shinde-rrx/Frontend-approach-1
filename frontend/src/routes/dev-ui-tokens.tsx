import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

/** Dev-only: RRDS semantic tokens + shadcn primitives smoke check. Not a product screen. */
export function DevUiTokensPage() {
  return (
    <div className="min-h-screen bg-background p-8 text-foreground">
      <Card className="mx-auto max-w-lg border-border">
        <CardHeader>
          <CardTitle className="text-2xl">UI foundation check</CardTitle>
          <CardDescription className="text-muted-foreground">
            Semantic tokens and shadcn primitives (dev route only).
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button">Primary</Button>
            <Button type="button" variant="secondary">
              Secondary
            </Button>
            <Button type="button" variant="outline">
              Outline
            </Button>
            <Button type="button" variant="destructive">
              Destructive
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Page background uses <code className="text-foreground">bg-background</code>; card uses{' '}
            <code className="text-foreground">bg-card</code>.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
