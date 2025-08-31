import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Brain, Cloud, Code, Users, Shield, Server, Heart, Briefcase,
  GraduationCap, Palette, Clock, BarChart3, Menu, X, Home,
  TrendingUp, Wifi, WifiOff, Trophy, Star, ArrowRight, CheckCircle,
  Target, BookOpen
} from 'lucide-react';
import { checkHealth, submitSurvey } from '@/api';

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

interface Question {
  key: keyof SurveyData;
  label: string;
  description: string;
  icon: React.ReactNode;
  min: number;
  max: number;
  step: number;
}

interface MajorRecommendation {
  name: string;
  match: number;
  description: string;
  reasons: string[];
  careerPaths: string[];
}

interface PredictionResponse {
  success: boolean;
  timestamp: string;
  recommendations: MajorRecommendation[];
  profile: string;
  processingTime: string;
  surveyDataReceived: boolean;
}

const questions: Question[] = [
  { key: 'programming', label: 'Programming Skills', description: 'Rate your overall programming proficiency', icon: <Code className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'math', label: 'Mathematics', description: 'Rate your mathematical knowledge and problem-solving', icon: <Brain className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'ai_ml', label: 'AI & Machine Learning', description: 'Rate your experience with AI/ML technologies', icon: <Brain className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'cloud', label: 'Cloud Computing', description: 'Rate your cloud platforms and services knowledge', icon: <Cloud className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'business', label: 'Business Acumen', description: 'Rate your understanding of business concepts', icon: <Users className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'networking', label: 'Networking', description: 'Rate your computer networking knowledge', icon: <Server className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'security', label: 'Cybersecurity', description: 'Rate your cybersecurity and information security skills', icon: <Shield className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'hardware', label: 'Hardware Knowledge', description: 'Rate your computer hardware understanding', icon: <Server className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'interest_ai', label: 'Interest in AI', description: 'Rate your interest level in AI technologies', icon: <Heart className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'interest_cloud', label: 'Interest in Cloud', description: 'Rate your interest in cloud computing', icon: <Heart className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'interest_business', label: 'Interest in Business', description: 'Rate your interest in business and entrepreneurship', icon: <Heart className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'interest_security', label: 'Interest in Security', description: 'Rate your interest in cybersecurity', icon: <Heart className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'interest_low_level', label: 'Interest in Low-Level Programming', description: 'Rate your interest in systems and low-level programming', icon: <Heart className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'career_research', label: 'Career Interest: Research', description: 'Rate your interest in research-oriented careers', icon: <Briefcase className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'career_enterprise', label: 'Career Interest: Enterprise', description: 'Rate your interest in large enterprise environments', icon: <Briefcase className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'career_startup', label: 'Career Interest: Startup', description: 'Rate your interest in startup environments', icon: <Briefcase className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'gpa', label: 'GPA', description: 'Enter your current GPA (2.0 - 4.0 scale)', icon: <GraduationCap className="w-5 h-5" />, min: 2, max: 4, step: 0.1 },
  { key: 'creativity', label: 'Creativity', description: 'Rate your creative problem-solving abilities', icon: <Palette className="w-5 h-5" />, min: 0, max: 5, step: 1 },
  { key: 'time_management', label: 'Time Management', description: 'Rate your time management and organizational skills', icon: <Clock className="w-5 h-5" />, min: 0, max: 5, step: 1 },
];

const QUESTIONS_PER_PAGE = 5;

const MajorRecommendation = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'offline' | 'checking'>('checking');
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState<PredictionResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState<SurveyData>({
    programming: 0,
    math: 0,
    ai_ml: 0,
    cloud: 0,
    business: 0,
    networking: 0,
    security: 0,
    hardware: 0,
    interest_ai: 0,
    interest_cloud: 0,
    interest_business: 0,
    interest_security: 0,
    interest_low_level: 0,
    career_research: 0,
    career_enterprise: 0,
    career_startup: 0,
    gpa: 2.0,
    creativity: 0,
    time_management: 0,
  });

  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const currentQuestions = questions.slice(currentPage * QUESTIONS_PER_PAGE, (currentPage + 1) * QUESTIONS_PER_PAGE);
  const progress = ((currentPage + 1) / totalPages) * 100;

  const checkConnectionStatus = async () => {
    setConnectionStatus('checking');
    const status = await checkHealth();
    setConnectionStatus(status);
  };

  useEffect(() => {
    checkConnectionStatus();
    const interval = setInterval(checkConnectionStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleValueChange = (questionKey: keyof SurveyData, value: number[]) => {
    if (connectionStatus === 'offline') return;
    setData(prev => ({ ...prev, [questionKey]: value[0] }));
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleSubmit = async () => {
    if (connectionStatus === 'offline') {
      alert("Service Unavailable: AI service is offline.");
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await submitSurvey(data);
      setPredictions(result);
      setShowResults(true);
      setConnectionStatus('online');
    } catch (error) {
      console.error("Submission error:", error);
      setConnectionStatus('offline');
      alert("Submission Failed: Please check if the server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartNewSurvey = () => {
    setShowResults(false);
    setPredictions(null);
    setCurrentPage(0);
    setData({
      programming: 0,
      math: 0,
      ai_ml: 0,
      cloud: 0,
      business: 0,
      networking: 0,
      security: 0,
      hardware: 0,
      interest_ai: 0,
      interest_cloud: 0,
      interest_business: 0,
      interest_security: 0,
      interest_low_level: 0,
      career_research: 0,
      career_enterprise: 0,
      career_startup: 0,
      gpa: 2.0,
      creativity: 0,
      time_management: 0,
    });
  };

  const formatValue = (value: number, questionKey: keyof SurveyData) => {
    return questionKey === 'gpa' ? value.toFixed(1) : value.toString();
  };

  const getScaleLabel = (value: number, questionKey: keyof SurveyData) => {
    if (questionKey === 'gpa') return '';
    const labels = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert', 'Master'];
    return labels[value] || '';
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'online':
        return 'text-green-600';
      case 'offline':
        return 'text-destructive';
      case 'checking':
        return 'text-amber-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'online':
        return 'Online';
      case 'offline':
        return 'Offline';
      case 'checking':
        return 'Checking...';
      default:
        return 'Unknown';
    }
  };

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'online':
        return <Wifi className="h-4 w-4" />;
      case 'offline':
        return <WifiOff className="h-4 w-4" />;
      case 'checking':
        return <Wifi className="h-4 w-4 animate-pulse" />;
      default:
        return <WifiOff className="h-4 w-4" />;
    }
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950/30 dark:border-green-800';
    if (match >= 80) return 'text-blue-600 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-950/30 dark:border-blue-800';
    return 'text-amber-600 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/30 dark:border-amber-800';
  };

  const getMatchIcon = (match: number) => {
    if (match >= 90) return <Trophy className="h-5 w-5 text-green-600 dark:text-green-400" />;
    if (match >= 80) return <Star className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
    return <Target className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
  };

  const isLastPage = currentPage === totalPages - 1;
  const hasData = Object.values(data).some(value => value > 0);
  const isOffline = connectionStatus === 'offline';

  const ResultsView = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-950/30 rounded-full flex items-center justify-center">
            <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Your Major Recommendations</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Based on your skills and interests, here are the top 3 majors that align with your profile
        </p>
        {predictions && (
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              Profile: {predictions.profile}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Processed in {predictions.processingTime}
            </span>
          </div>
        )}
      </div>
      {predictions && predictions.recommendations && (
        <div className="grid gap-6">
          {predictions.recommendations.map((major, index) => (
            <Card key={index} className={`p-6 border-2 ${getMatchColor(major.match)} transition-all duration-200 hover:shadow-lg`}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {getMatchIcon(major.match)}
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {index === 0 && <span className="text-amber-500 mr-2">👑</span>}
                        {major.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-2xl font-bold">{major.match}%</span>
                        <span className="text-sm text-muted-foreground">match</span>
                      </div>
                    </div>
                  </div>
                  {index === 0 && (
                    <div className="bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-200 px-3 py-1 rounded-full text-sm font-medium">
                      Best Match
                    </div>
                  )}
                </div>
                <p className="text-foreground leading-relaxed">{major.description}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Why This Fits You
                    </h4>
                    <ul className="space-y-1">
                      {major.reasons.map((reason, reasonIndex) => (
                        <li key={reasonIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <ArrowRight className="h-3 w-3 text-muted-foreground mt-1 flex-shrink-0" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-blue-500" />
                      Career Opportunities
                    </h4>
                    <ul className="space-y-1">
                      {major.careerPaths.map((career, careerIndex) => (
                        <li key={careerIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                          <ArrowRight className="h-3 w-3 text-muted-foreground mt-1 flex-shrink-0" />
                          {career}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <div className="text-center space-y-4 pt-6 border-t border-border">
        <p className="text-muted-foreground">
          Want to explore different options or update your responses?
        </p>
        <Button onClick={handleStartNewSurvey} className="bg-primary text-primary-foreground hover:bg-primary/90">
          Take Survey Again
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h1 className="text-xl font-semibold text-foreground">AI Assistant</h1>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 rounded-md hover:bg-accent transition-colors">
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
        <div className="p-4 space-y-3">
          <button onClick={() => window.location.href = '/'} className="w-full flex items-center gap-3 px-4 py-3 bg-accent hover:bg-accent/80 text-accent-foreground rounded-lg transition-colors duration-200">
            <Home className="h-5 w-5" />
            <span>Back to Home</span>
          </button>
          <button onClick={() => window.location.href = '/major'} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 bg-primary text-primary-foreground shadow-md border-2 border-primary/20 hover:bg-primary/90">
            <GraduationCap className="h-5 w-5" />
            <span>Major Recommendation</span>
          </button>
          <button onClick={() => window.location.href = '/ai'} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 bg-green-600 hover:bg-green-700 text-white dark:bg-green-700 dark:hover:bg-green-800">
            <TrendingUp className="h-5 w-5" />
            <span>Career Roadmap</span>
          </button>
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-md hover:bg-accent transition-colors">
                <Menu className="h-5 w-5 text-muted-foreground" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-semibold text-foreground">Major Recommendation</h2>
                  <div className={`flex items-center gap-2 text-sm ${getStatusColor()}`}>
                    {getStatusIcon()}
                    <span>{getStatusText()}</span>
                  </div>
                </div>
              </div>
            </div>
            <button onClick={checkConnectionStatus} className="px-3 py-1.5 text-xs bg-accent hover:bg-accent/80 text-accent-foreground rounded-md transition-colors duration-200" disabled={connectionStatus === 'checking'}>
              {connectionStatus === 'checking' ? 'Checking...' : 'Refresh Status'}
            </button>
          </div>
        </div>
        {isOffline && (
          <div className="bg-destructive/10 border-b border-destructive/20 px-6 py-3">
            <div className="flex items-center gap-3 text-destructive">
              <WifiOff className="h-5 w-5" />
              <span className="text-sm">
                AI service is offline. Survey form is disabled until connection is restored.
              </span>
            </div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl mx-auto">
            <Card className="w-full p-8 bg-card shadow-lg">
              {showResults ? (
                <ResultsView />
              ) : (
                <Tabs defaultValue="survey" className="w-full">
                  <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                      Skill Assessment
                    </h1>
                    <TabsList>
                      <TabsTrigger value="survey" className="flex items-center gap-2">
                        <Code className="w-4 h-4" />
                        Survey
                      </TabsTrigger>
                      <TabsTrigger value="charts" className="flex items-center gap-2" disabled={!hasData}>
                        <BarChart3 className="w-4 h-4" />
                        Charts
                      </TabsTrigger>
                    </TabsList>
                  </div>
                  <TabsContent value="survey">
                    <div className={`${isOffline ? 'opacity-50 pointer-events-none' : ''} transition-opacity duration-300`}>
                      <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-sm text-muted-foreground">
                            Page {currentPage + 1} of {totalPages}
                          </div>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                      <div className="space-y-8">
                        {currentQuestions.map((question) => (
                          <div key={question.key} className="space-y-4 p-6 border border-border rounded-lg bg-card">
                            <div className="flex items-center space-x-3">
                              <div className="bg-gradient-to-r from-primary to-primary/80 p-2 rounded-lg text-primary-foreground">
                                {question.icon}
                              </div>
                              <div>
                                <h2 className="text-lg font-semibold text-foreground">{question.label}</h2>
                                <p className="text-muted-foreground text-sm">{question.description}</p>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">
                                  {question.min}
                                </span>
                                <div className="text-center">
                                  <div className="text-xl font-bold text-primary">
                                    {formatValue(data[question.key], question.key)}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {getScaleLabel(data[question.key], question.key)}
                                  </div>
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {question.max}
                                </span>
                              </div>
                              <Slider
                                value={[data[question.key]]}
                                onValueChange={(value) => handleValueChange(question.key, value)}
                                min={question.min}
                                max={question.max}
                                step={question.step}
                                className="w-full"
                                disabled={isOffline}
                              />
                            </div>
                          </div>
                        ))}
                        <div className="flex justify-between">
                          <Button
                            variant="outline"
                            onClick={handlePreviousPage}
                            disabled={currentPage === 0 || isOffline}
                          >
                            Previous Page
                          </Button>
                          {isLastPage ? (
                            <Button
                              onClick={handleSubmit}
                              disabled={isSubmitting || isOffline}
                              className={`text-primary-foreground ${isOffline
                                ? 'bg-muted text-muted-foreground cursor-not-allowed'
                                : 'bg-primary hover:bg-primary/90'
                                }`}
                            >
                              {isSubmitting ? 'Submitting...' :
                                isOffline ? 'Service Offline' : 'Get My Recommendations'}
                            </Button>
                          ) : (
                            <Button
                              onClick={handleNextPage}
                              disabled={isOffline}
                              className={isOffline ? 'bg-muted text-muted-foreground cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'}
                            >
                              Next Page
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                    {isOffline && (
                      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                        <div className="text-center p-8 bg-card rounded-lg shadow-lg border border-border max-w-md">
                          <WifiOff className="h-12 w-12 text-destructive mx-auto mb-4" />
                          <h3 className="text-lg font-semibold mb-2 text-foreground">Service Offline</h3>
                          <p className="text-muted-foreground mb-4">
                            The AI service is currently offline. Please wait for the connection to be restored to use the survey.
                          </p>
                          <Button onClick={checkConnectionStatus} variant="outline">
                            Check Connection
                          </Button>
                        </div>
                      </div>
                    )}
                  </TabsContent>
                  <TabsContent value="charts">
                    <div className="text-center py-12">
                      <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">Charts Coming Soon</h3>
                      <p className="text-muted-foreground">
                        Visual charts will be available once you complete the survey
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              )}
            </Card>
          </div>
        </div>
      </div>
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
};

export default MajorRecommendation;
