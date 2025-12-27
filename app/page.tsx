import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ASSET_CLASSES } from "@/lib/constants";
import { ArrowRight, PieChart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary/5 via-background to-secondary/5 px-6 py-24 text-center sm:px-12 md:py-36 animate-fade-in border border-white/10 shadow-2xl">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05),transparent_60%)]"></div>
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-tr from-primary/10 to-transparent text-primary mb-8 ring-1 ring-primary/20 shadow-glow">
            <PieChart className="h-10 w-10" />
          </div>
          <h1 className="text-5xl font-serif font-bold tracking-tight sm:text-6xl md:text-7xl text-balance text-foreground">
            Master Your <span className="bg-clip-text text-transparent bg-linear-to-r from-yellow-300 via-amber-400 to-yellow-500 italic pr-2">Wealth</span> Journey
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground md:text-2xl font-light text-balance leading-relaxed">
            Sophisticated risk analysis and return projections for the modern investor.
            Visualize your portfolio's potential with institutional-grade tools.
          </p>
        </div>
      </section>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 px-4">
        {Object.values(ASSET_CLASSES).map((asset, index) => (
          <Card key={asset.id} className="glass-card flex flex-col group overflow-hidden" style={{ animationDelay: `${index * 150}ms` }}>
            <CardHeader className="relative z-10 space-y-4">
              <div className="flex justify-between items-start">
                <div className={`h-12 w-12 rounded-2xl ${asset.color} bg-opacity-10 flex items-center justify-center ring-1 ring-white/10`}>
                  <div className={`h-3 w-3 rounded-full ${asset.color}`} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 border border-border/50 px-2 py-1 rounded-full">{asset.riskLevel}</span>
              </div>
              <div>
                <CardTitle className="font-serif text-2xl group-hover:text-primary transition-colors">{asset.name}</CardTitle>
                <CardDescription className="text-xs uppercase tracking-wider mt-1 opacity-70">Asset Class</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 flex-1 flex flex-col justify-between gap-8 pt-2">
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                {asset.description}
              </p>
              <Button asChild variant="outline" className="w-full justify-between h-12 bg-transparent border-primary/10 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 group-hover:shadow-lg">
                <Link href={`/${asset.id}`}>
                  <span className="font-medium tracking-wide">Launch Analysis</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>

            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </Card>
        ))}
      </div>
    </div>
  );
}
