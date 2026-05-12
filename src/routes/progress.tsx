import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Calendar, TrendingDown, TrendingUp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/progress")({
  head: () => ({ meta: [
    { title: "Progress Tracking — DermaVision AI" },
    { name: "description", content: "Track lesion changes and AI risk over time." },
  ]}),
  component: ProgressPage,
});

const trend = [
  { month: "Jun", risk: 42 },
  { month: "Jul", risk: 38 },
  { month: "Aug", risk: 35 },
  { month: "Sep", risk: 30 },
  { month: "Oct", risk: 24 },
  { month: "Nov", risk: 19 },
  { month: "Dec", risk: 15 },
];

const scans = [
  { date: "Dec 12, 2025", area: "Left Forearm", risk: 15, status: "Low", change: -4 },
  { date: "Nov 04, 2025", area: "Left Forearm", risk: 19, status: "Low", change: -5 },
  { date: "Oct 02, 2025", area: "Left Forearm", risk: 24, status: "Low", change: -6 },
  { date: "Sep 01, 2025", area: "Right Cheek", risk: 30, status: "Moderate", change: -5 },
  { date: "Aug 03, 2025", area: "Right Cheek", risk: 35, status: "Moderate", change: -3 },
];

function ProgressPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge variant="secondary" className="mb-3">Dashboard</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Progress Tracking</h1>
            <p className="mt-2 text-muted-foreground">Your skin health timeline at a glance.</p>
          </div>
          <div className="flex gap-2 text-xs text-muted-foreground items-center">
            <Calendar className="h-4 w-4" /> Last 7 months
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Scans", value: "12", icon: Activity, accent: "text-primary" },
            { label: "Current Risk", value: "15%", icon: TrendingDown, accent: "text-success" },
            { label: "Risk Change (90d)", value: "−15", icon: TrendingDown, accent: "text-success" },
            { label: "Areas Monitored", value: "3", icon: TrendingUp, accent: "text-primary" },
          ].map(s => (
            <Card key={s.label} className="p-5 border-border/60">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</span>
                <s.icon className={`h-4 w-4 ${s.accent}`} />
              </div>
              <div className="mt-3 text-3xl font-bold">{s.value}</div>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="p-6 border-border/60 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-semibold">Risk Score Trend</h2>
                <p className="text-xs text-muted-foreground">AI-assessed risk over time</p>
              </div>
              <Badge className="bg-success text-success-foreground">Improving</Badge>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={trend}>
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.62 0.13 195)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.62 0.13 195)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.015 220)" />
                  <XAxis dataKey="month" stroke="oklch(0.5 0.03 230)" />
                  <YAxis stroke="oklch(0.5 0.03 230)" />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.91 0.015 220)" }} />
                  <Area type="monotone" dataKey="risk" stroke="oklch(0.62 0.13 195)" strokeWidth={3} fill="url(#g)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6 border-border/60">
            <h2 className="font-semibold mb-4">Quick Insights</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3"><span className="h-2 w-2 mt-2 rounded-full bg-success" /> Risk reduced 64% over 6 months.</li>
              <li className="flex gap-3"><span className="h-2 w-2 mt-2 rounded-full bg-primary" /> Lesion borders becoming more regular.</li>
              <li className="flex gap-3"><span className="h-2 w-2 mt-2 rounded-full bg-warning" /> Continue 3-monthly self scans.</li>
              <li className="flex gap-3"><span className="h-2 w-2 mt-2 rounded-full bg-primary" /> Next recommended scan: Mar 12.</li>
            </ul>
          </Card>
        </div>

        <Card className="mt-6 border-border/60">
          <div className="p-6 border-b border-border/60">
            <h2 className="font-semibold">Scan History</h2>
          </div>
          <div className="divide-y divide-border">
            {scans.map(s => (
              <div key={s.date} className="p-5 flex items-center justify-between gap-4 hover:bg-secondary/40 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-soft border border-border flex items-center justify-center">
                    <Activity className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{s.area}</div>
                    <div className="text-xs text-muted-foreground">{s.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={s.status === "Low" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}>{s.status}</Badge>
                  <div className="text-right">
                    <div className="text-lg font-semibold">{s.risk}%</div>
                    <div className="text-xs text-success flex items-center gap-1"><TrendingDown className="h-3 w-3" /> {s.change}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </PageShell>
  );
}
