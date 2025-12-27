"use client";

import * as React from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface TimeSliderProps {
    value: number;
    onValueChange: (val: number) => void;
    min?: number;
    max?: number;
    className?: string; // Added className prop
}

export function TimeSlider({ value, onValueChange, min = 1, max = 50, className }: TimeSliderProps) {
    return (
        <div className={cn("space-y-4", className)}>
            <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Investment Horizon</label>
                <span className="text-sm font-mono font-bold text-primary px-3 py-1 bg-primary/10 rounded-full border border-primary/20 tabular-nums">
                    {value} Years
                </span>
            </div>
            <Slider
                defaultValue={[value]}
                value={[value]}
                max={max}
                min={min}
                step={1}
                onValueChange={(vals) => onValueChange(vals[0])}
                className="[&>.relative>.absolute]:bg-primary [&>.block]:border-primary/50 [&>.block]:bg-background [&>.block]:ring-offset-background [&>.block]:focus-visible:ring-primary/30"
            />
            <div className="flex justify-between text-xs text-muted-foreground font-medium opacity-70">
                <span>{min}y</span>
                <span>{max}y+</span>
            </div>
        </div>
    );
}
