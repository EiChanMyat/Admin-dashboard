
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Brain, Cloud, Code, Users, Shield, Server, Heart, Briefcase, GraduationCap, Palette, Clock } from 'lucide-react';

interface SurveyData {
    programming: number;
    math: number;
    ai_ml: number;
    cloud: number;
    business: number;
    networking: number;
    security: number;
    hardware: number;
    interest_ai: number;
    interest_cloud: number;
    interest_business: number;
    interest_security: number;
    interest_low_level: number;
    career_research: number;
    career_enterprise: number;
    career_startup: number;
    gpa: number;
    creativity: number;
    time_management: number;
}

interface SkillChartProps {
    data: SurveyData;
}

const chartConfig = {
    value: {
        label: "Level",
        color: "hsl(var(--primary))",
    },
    interest: {
        label: "Interest",
        color: "hsl(var(--chart-1))",
    },
    career: {
        label: "Career Interest",
        color: "hsl(var(--chart-2))",
    },
};

const SkillChart: React.FC<SkillChartProps> = ({ data }) => {
    const skillsData = [
        { skill: 'Programming', value: data.programming, fullMark: 5 },
        { skill: 'Math', value: data.math, fullMark: 5 },
        { skill: 'AI/ML', value: data.ai_ml, fullMark: 5 },
        { skill: 'Cloud', value: data.cloud, fullMark: 5 },
        { skill: 'Business', value: data.business, fullMark: 5 },
        { skill: 'Networking', value: data.networking, fullMark: 5 },
        { skill: 'Security', value: data.security, fullMark: 5 },
        { skill: 'Hardware', value: data.hardware, fullMark: 5 },
    ];

    const interestData = [
        { area: 'AI', value: data.interest_ai },
        { area: 'Cloud', value: data.interest_cloud },
        { area: 'Business', value: data.interest_business },
        { area: 'Security', value: data.interest_security },
        { area: 'Low-Level', value: data.interest_low_level },
    ];

    const careerData = [
        { type: 'Research', value: data.career_research },
        { type: 'Enterprise', value: data.career_enterprise },
        { type: 'Startup', value: data.career_startup },
    ];

    const personalData = [
        { attribute: 'GPA', value: data.gpa, max: 4 },
        { attribute: 'Creativity', value: data.creativity, max: 5 },
        { attribute: 'Time Mgmt', value: data.time_management, max: 5 },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Technical Skills Radar Chart */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Code className="w-5 h-5" />
                        Technical Skills
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={skillsData}>
                                <PolarGrid />
                                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
                                <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fontSize: 10 }} />
                                <Radar
                                    name="Skills"
                                    dataKey="value"
                                    stroke="hsl(var(--primary))"
                                    fill="hsl(var(--primary))"
                                    fillOpacity={0.2}
                                    strokeWidth={2}
                                />
                                <ChartTooltip content={<ChartTooltipContent />} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Interest Areas Bar Chart */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Heart className="w-5 h-5" />
                        Interest Areas
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={interestData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="area" />
                                <YAxis domain={[0, 5]} />
                                <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Career Preferences */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5" />
                        Career Preferences
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={careerData} layout="horizontal">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" domain={[0, 5]} />
                                <YAxis dataKey="type" type="category" width={80} />
                                <Bar dataKey="value" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            {/* Personal Attributes */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Palette className="w-5 h-5" />
                        Personal Attributes
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={personalData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="attribute" />
                                <YAxis />
                                <Bar dataKey="value" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
};

export default SkillChart;