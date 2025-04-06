import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background space-gradient">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid-bg opacity-30"></div>
      </div>
      <Card className="w-full max-w-md mx-4 bg-card border-primary/20 relative z-10">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center mb-6 text-center">
            <AlertCircle className="h-16 w-16 text-primary mb-4" />
            <h1 className="text-3xl font-bold text-foreground font-orbitron">404 Lost in Space</h1>
            <p className="mt-4 text-muted-foreground">
              It seems you've ventured into the void. This page doesn't exist in our universe.
            </p>
          </div>
          <div className="flex justify-center mt-6">
            <Button asChild className="bg-primary hover:bg-primary/80 text-primary-foreground">
              <Link href="/">
                Return to Earth
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
