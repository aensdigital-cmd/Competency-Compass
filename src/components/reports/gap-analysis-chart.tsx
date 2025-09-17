'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Tooltip
} from 'recharts';
import { competencies, employeeCompetencies } from '@/lib/placeholder-data';
import { skillLevelValues, type SkillLevel } from '@/lib/types';
import {
    ChartTooltip,
    ChartTooltipContent,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
  } from "@/components/ui/chart"

export default function GapAnalysisChart() {
  const data = competencies.map((competency) => {
    const relevantEntries = Object.values(employeeCompetencies)
      .flat()
      .filter((ec) => ec.competency.id === competency.id);

    const totalCurrent = relevantEntries.reduce(
      (sum, ec) => sum + skillLevelValues[ec.currentLevel],
      0
    );
    const totalTarget = relevantEntries.reduce(
      (sum, ec) => sum + skillLevelValues[ec.targetLevel],
      0
    );

    const avgCurrent =
      relevantEntries.length > 0 ? totalCurrent / relevantEntries.length : 0;
    const avgTarget =
      relevantEntries.length > 0 ? totalTarget / relevantEntries.length : 0;

    return {
      name: competency.name,
      current: avgCurrent,
      target: avgTarget,
    };
  });

  const chartConfig = {
    current: {
        label: 'Current Avg.',
        color: 'hsl(var(--chart-2))',
    },
    target: {
        label: 'Target Avg.',
        color: 'hsl(var(--chart-1))',
    },
  }

  return (
    <div className="h-[450px] w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={data} margin={{ top: 20 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 15)}
          />
          <YAxis domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={(value) => Object.keys(skillLevelValues).find(key => skillLevelValues[key as SkillLevel] === value) || ''} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="current" fill="var(--color-current)" radius={4} />
          <Bar dataKey="target" fill="var(--color-target)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
