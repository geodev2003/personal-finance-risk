"use client";

import * as React from "react";
import { AssetClassConfig as ConfigType } from "@/lib/constants";
import { calculateFutureValue as calc, formatCurrency as fmt, formatPercentage as fmtPct } from "@/lib/financial-math";
import { TimeSlider } from "./TimeSlider";
import { RiskIndicator } from "./RiskIndicator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";

interface AssetDashboardProps {
    asset: ConfigType;
}

export function AssetDashboard({ asset }: AssetDashboardProps) {
    const [timeHorizon, setTimeHorizon] = React.useState<number>(10);
    const [principal, setPrincipal] = React.useState<number>(10000);

    // Dynamic calculation
    const futureValue = calc(principal, asset.baseAPY, timeHorizon);
    const totalReturn = futureValue - principal;

    // Generate chart data
    const chartData = React.useMemo(() => {
        const data = [];
        for (let i = 0; i <= timeHorizon; i++) {
            data.push({
                year: `Year ${i}`,
                value: calc(principal, asset.baseAPY, i),
            });
        }
        return data;
    }, [principal, asset.baseAPY, timeHorizon]);

    return (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7 animate-fade-in">
            <div className="col-span-1 lg:col-span-2 space-y-8">
                {/* Risk Profile */}
                <RiskIndicator
                    riskLevel={asset.riskLevel}
                    volatilityLabel={asset.volatilityLabel}
                />

                {/* Inputs */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="font-serif text-xl font-medium tracking-tight">Investment Controls</CardTitle>
                        <CardDescription className="text-xs uppercase tracking-widest text-muted-foreground/80">Parameters</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="space-y-4">
                            <Label htmlFor="principal" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Principal Capital</Label>
                            <div className="relative group">
                                <span className="absolute left-3 top-3 text-muted-foreground font-serif text-lg group-hover:text-primary transition-colors">$</span>
                                <Input
                                    id="principal"
                                    type="number"
                                    value={principal}
                                    onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
                                    className="pl-8 h-12 text-lg font-mono bg-background/30 border-primary/20 focus-visible:ring-primary/30 transition-all font-medium tabular-nums"
                                    placeholder="10000"
                                />
                            </div>
                        </div>

                        <TimeSlider
                            value={timeHorizon}
                            onValueChange={setTimeHorizon}
                            min={asset.minTimeHorizon}
                            max={asset.maxTimeHorizon}
                            className="pt-2"
                        />
                    </CardContent>
                </Card>

                {/* Quick Stats Card */}
                <div className="grid gap-4">
                    <Card className="glass-card bg-linear-to-br from-background/50 to-primary/5 border-primary/10">
                        <CardContent className="pt-8 pb-8">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.2em] mb-3">Projected Valuation</p>
                            <p className="text-4xl md:text-5xl font-mono font-bold bg-clip-text text-transparent bg-linear-to-r from-yellow-300 via-amber-400 to-yellow-500 tracking-tight tabular-nums">{fmt(futureValue)}</p>

                            <div className="mt-6 flex justify-between items-end border-t border-dashed border-primary/10 pt-4">
                                <div>
                                    <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Total Return</p>
                                    <p className={cn("text-xl font-mono font-semibold tabular-nums", totalReturn >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-destructive")}>
                                        {totalReturn >= 0 ? "+" : ""}{fmt(totalReturn)}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Annual Yield</p>
                                    <p className="text-xl font-mono font-semibold text-primary tabular-nums">{fmtPct(asset.baseAPY)}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Main Chart */}
            <div className="col-span-1 lg:col-span-5">
                <Card className="h-[600px] glass-card flex flex-col p-2">
                    <CardHeader className="pb-2">
                        <div className="flex justify-between items-baseline">
                            <CardTitle className="font-serif text-2xl font-medium">Growth Trajectory</CardTitle>
                            <span className="text-sm text-muted-foreground font-medium">{timeHorizon} Year Outlook</span>
                        </div>
                        <CardDescription>Visualizing wealth accumulation over time.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="year"
                                    stroke="rgba(120,120,120,0.5)"
                                    fontSize={11}
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={10}
                                />
                                <YAxis
                                    stroke="rgba(120,120,120,0.5)"
                                    fontSize={11}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value / 1000}k`}
                                    tickMargin={10}
                                />
                                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border/50" />
                                <Tooltip
                                    content={({ active, payload, label }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="rounded-none border border-border/50 bg-background/90 backdrop-blur-xl p-4 shadow-2xl ring-1 ring-black/5 min-w-[150px]">
                                                    <p className="mb-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">{label}</p>
                                                    <div className="flex items-baseline gap-2">
                                                        <span className="text-2xl font-mono font-bold text-primary tabular-nums">
                                                            {fmt(Number(payload[0].value ?? 0))}
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="var(--chart-1)"
                                    fill="url(#colorValue)"
                                    strokeWidth={3}
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
