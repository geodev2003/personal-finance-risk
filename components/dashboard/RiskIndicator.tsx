import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskLevel } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ShieldCheck, TrendingUp, Zap, AlertTriangle } from "lucide-react"; // Changed icon to AlertTriangle for variety

interface RiskIndicatorProps {
    riskLevel: RiskLevel;
    volatilityLabel: string;
}

export function RiskIndicator({ riskLevel, volatilityLabel }: RiskIndicatorProps) {
    const getIcon = () => {
        switch (riskLevel) {
            case "Low":
                return <ShieldCheck className="h-6 w-6 text-inherit opacity-80" />;
            case "Medium":
                return <AlertTriangle className="h-6 w-6 text-inherit opacity-80" />;
            case "High":
                return <TrendingUp className="h-6 w-6 text-inherit opacity-80" />;
            case "Very High":
                return <Zap className="h-6 w-6 text-inherit opacity-80" />;
            default:
                return <ShieldCheck className="h-6 w-6" />;
        }
    };

    // Luxury color mapping
    const getLuxuryStyle = () => {
        switch (riskLevel) {
            case "Low": return "text-emerald-700 bg-emerald-50/50 border-emerald-100 dark:text-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-900";
            case "Medium": return "text-blue-700 bg-blue-50/50 border-blue-100 dark:text-blue-300 dark:bg-blue-950/30 dark:border-blue-900";
            case "High": return "text-amber-700 bg-amber-50/50 border-amber-100 dark:text-amber-300 dark:bg-amber-950/30 dark:border-amber-900";
            case "Very High": return "text-rose-700 bg-rose-50/50 border-rose-100 dark:text-rose-300 dark:bg-rose-950/30 dark:border-rose-900";
            default: return "text-slate-700 bg-slate-50 dark:text-slate-300 dark:bg-slate-900";
        }
    }

    const styleClass = getLuxuryStyle();

    return (
        <Card className="glass-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-border/10 bg-muted/20">
                <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground font-sans">Risk Analysis</CardTitle>
                <div className={cn("p-1.5 rounded-full border bg-background/80 shadow-sm backdrop-blur-sm", styleClass)}>
                    {getIcon()}
                </div>
            </CardHeader>
            <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                    <div>
                        <span className="text-3xl font-serif font-bold tracking-tight text-foreground">{riskLevel}</span>
                        <p className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider opacity-70">Exposure</p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-dashed border-border">
                        <span className="text-sm font-medium text-muted-foreground">Market Volatility</span>
                        <Badge variant="secondary" className={cn("font-semibold px-3 py-1 rounded-full text-xs shadow-none border bg-opacity-20 backdrop-blur-md", styleClass)}>
                            {volatilityLabel}
                        </Badge>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}


