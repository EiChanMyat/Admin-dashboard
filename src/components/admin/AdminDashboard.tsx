import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Users, Ban, FileText, Repeat } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
} from "recharts";

// 📊 KPI data
type Kpi = {
  label: string;
  value: number | string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};
const kpis: Kpi[] = [
  { label: "Total Users", value: 1280, Icon: Users },
  { label: "Banned Users", value: 42, Icon: Ban },
  { label: "Posts Today", value: 54, Icon: FileText },
  { label: "Reposts Today", value: 7, Icon: Repeat },
];

// 📅 Weekly chart data (includes reposts)
const week = [
  { day: "Mon", users: 180, posts: 20, reposts: 5 },
  { day: "Tue", users: 220, posts: 22, reposts: 6 },
  { day: "Wed", users: 260, posts: 30, reposts: 7 },
  { day: "Thu", users: 240, posts: 25, reposts: 8 },
  { day: "Fri", users: 300, posts: 40, reposts: 10 },
  { day: "Sat", users: 260, posts: 35, reposts: 9 },
  { day: "Sun", users: 200, posts: 28, reposts: 4 },
];

// 📌 Export CSV (includes Users, Posts, Reposts + KPIs)
function exportCSV() {
  const headers = ["Day,Users,Posts,Reposts"];
  const rows = week.map((r) => `${r.day},${r.users},${r.posts},${r.reposts}`);
  const kpiHeaders = ["Metric,Value"];
  const kpiRows = kpis.map((k) => `${k.label},${k.value}`);

  const csvContent =
    "KPI Data\n" +
    kpiHeaders.join("\n") +
    "\n" +
    kpiRows.join("\n") +
    "\n\nWeekly Data\n" +
    headers.join("\n") +
    "\n" +
    rows.join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "dashboard_export.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function DashboardHome() {
  return (
    <div className="grid gap-6 text-neutral-900 dark:text-neutral-100">
      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <div className="ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={exportCSV}
            className="border-neutral-300 text-neutral-900 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-900"
          >
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Cooler KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {kpis.map(({ label, value, Icon }) => (
          <Card
            key={label}
            className="group border border-neutral-200 bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-900 dark:border-neutral-800 shadow-sm transition will-change-transform hover:shadow-lg hover:-translate-y-1"
          >
            <CardContent className="p-6 flex flex-col gap-3">
              {/* Icon badge */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
                <Icon className="h-5 w-5" />
              </div>

              {/* Label */}
              <div className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                {label}
              </div>

              {/* Value */}
              <div className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100 transition-transform duration-200 group-hover:scale-105">
                {value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Tabs defaultValue="reposts" className="grid gap-4">
        <TabsList className="w-fit border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
          <TabsTrigger
            value="reposts"
            className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
          >
            Reposts
          </TabsTrigger>
          <TabsTrigger
            value="posts"
            className="data-[state=active]:bg-neutral-900 data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black"
          >
            Posts
          </TabsTrigger>
        </TabsList>

        {/* Weekly Reposts (Line) */}
        <TabsContent value="reposts">
          <Card className="border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
            <CardHeader>
              <CardTitle className="font-medium text-neutral-700 dark:text-neutral-300">
                Weekly Reposts
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <div className="h-full text-neutral-900 dark:text-neutral-100">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={week}>
                    <XAxis dataKey="day" stroke="currentColor" />
                    <YAxis stroke="currentColor" />
                    <Tooltip
                      contentStyle={{
                        background: "var(--tooltip-bg, #fff)",
                        border: "1px solid #e5e5e5",
                        borderRadius: 8,
                        color: "#111",
                      }}
                      labelStyle={{ color: "#111" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="reposts"
                      stroke="currentColor"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Weekly Posts (Bar) */}
        <TabsContent value="posts">
          <Card className="border-neutral-200 bg-white dark:border-neutral-800 dark:bg-black">
            <CardHeader>
              <CardTitle className="font-medium text-neutral-700 dark:text-neutral-300">
                Weekly Posts
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <div className="h-full text-neutral-900 dark:text-neutral-100">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={week}>
                    <XAxis dataKey="day" stroke="currentColor" />
                    <YAxis stroke="currentColor" />
                    <Tooltip
                      contentStyle={{
                        background: "var(--tooltip-bg, #fff)",
                        border: "1px solid #e5e5e5",
                        borderRadius: 8,
                        color: "#111",
                      }}
                      labelStyle={{ color: "#111" }}
                    />
                    <Bar dataKey="posts" fill="currentColor" fillOpacity={0.9} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
