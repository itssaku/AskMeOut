import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Brain, MessageSquare, History, LogOut, BookOpen, Atom, Calculator, Microscope, Plus, TrendingUp, Target, Flame } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

import axios from "../lib/axios"

export default function Dashboard() {
  const [userName] = useState("Alex Johnson");
  
  // Mock data for analytics
  const subjectData = [
    { name: 'Physics', value: 35, color: '#3B82F6' },
    { name: 'Chemistry', value: 25, color: '#8B5CF6' },
    { name: 'Mathematics', value: 30, color: '#06B6D4' },
    { name: 'Biology', value: 10, color: '#10B981' }
  ];

  const weeklyData = [
    { day: 'Mon', doubts: 12 },
    { day: 'Tue', doubts: 19 },
    { day: 'Wed', doubts: 8 },
    { day: 'Thu', doubts: 15 },
    { day: 'Fri', doubts: 22 },
    { day: 'Sat', doubts: 18 },
    { day: 'Sun', doubts: 14 }
  ];

  const subjects = [
    {
      name: "Physics",
      icon: Atom,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      textbooks: ["HC Verma", "Resnick Halliday", "DC Pandey"],
      progress: "Mechanics, Thermodynamics"
    },
    {
      name: "Chemistry",
      icon: Brain,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      textbooks: ["NCERT", "OP Tandon", "Morrison Boyd"],
      progress: "Organic Chemistry, Inorganic"
    },
    {
      name: "Mathematics",
      icon: Calculator,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
      textbooks: ["RD Sharma", "Cengage", "Arihant"],
      progress: "Calculus, Algebra, Trigonometry"
    },
    {
      name: "Biology",
      icon: Microscope,
      color: "text-green-600",
      bgColor: "bg-green-50",
      textbooks: ["NCERT", "Trueman", "Campbell"],
      progress: "Cell Biology, Genetics"
    }
  ];

  const handleLogout = async () => {

    try {
      const response = await axios.get("/user/logout", {
        withCredentials: true, // Important if you're using cookies
      });
  
      if (response.status === 200) {
        window.location.href = "/";
      }
    }
     catch (error) {
      console.error("Logout failed:", error);
      // Optional: Show toast/error message to user
    }
  };

  const handleAskDoubt = () => {
    window.location.href = "/chat";
  };

  const handleViewPreviousDoubts = () => {
    window.location.href = "/chat";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-gradient" />
              <span className="text-xl font-bold text-gradient">DoubtSolver</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Button variant="default" onClick={handleAskDoubt}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Ask Doubt
              </Button>
              <Button variant="outline" onClick={handleViewPreviousDoubts}>
                <History className="h-4 w-4 mr-2" />
                Previous Doubts
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gradient-doubt text-white">
                {userName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {userName}! 👋</h1>
              <p className="text-muted-foreground">Ready to solve some doubts today?</p>
            </div>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-medium transition-shadow border-2 border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Doubts Today</p>
                  <p className="text-2xl font-bold text-primary">23</p>
                </div>
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-medium transition-shadow border-2 border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Most Doubted</p>
                  <p className="text-2xl font-bold text-secondary">Physics</p>
                </div>
                <TrendingUp className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-medium transition-shadow border-2 border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Streak</p>
                  <p className="text-2xl font-bold text-accent">15 days</p>
                </div>
                <Flame className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-medium transition-shadow border-2 border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
                  <p className="text-2xl font-bold text-green-600">92%</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Pie Chart */}
          <Card className="shadow-soft border-2 border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Subject-wise Doubt Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={subjectData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      boxShadow: 'var(--shadow-soft)'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-4 mt-4 justify-center">
                {subjectData.map((entry, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: entry.color }}
                    ></div>
                    <span className="text-sm font-medium">{entry.name}</span>
                    <span className="text-xs text-muted-foreground">({entry.value}%)</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card className="shadow-soft border-2 border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-semibold">Weekly Doubt Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    axisLine={{ stroke: 'hsl(var(--border))' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                    axisLine={{ stroke: 'hsl(var(--border))' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      boxShadow: 'var(--shadow-soft)'
                    }} 
                  />
                  <Bar 
                    dataKey="doubts" 
                    fill="hsl(var(--primary))" 
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Subject Cards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Your Subjects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <Card key={index} className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 border-border/50">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${subject.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <subject.icon className={`h-6 w-6 ${subject.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{subject.name}</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Textbooks</p>
                      <div className="flex flex-wrap gap-1">
                        {subject.textbooks.slice(0, 2).map((book, i) => (
                          <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                            {book}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Current Topics</p>
                      <p className="text-xs text-muted-foreground">{subject.progress}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">🚀</span>
            <h2 className="text-2xl font-bold">Coming Soon</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200/50 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <h3 className="font-semibold text-gray-700">Peer-to-peer doubt solving</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <h3 className="font-semibold text-gray-700">Mock test integration</h3>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200/50 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <h3 className="font-semibold text-gray-700">Study group creation</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    <h3 className="font-semibold text-gray-700">Performance leaderboards</h3>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Today's Study Tip */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">💡</span>
            <h2 className="text-xl font-bold">Today's Study Tip</h2>
          </div>
          <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200/50 shadow-sm">
            <CardContent className="p-6">
              <p className="text-gray-700 leading-relaxed">
                Focus on understanding concepts rather than memorizing. Use the AI tutor to clarify fundamentals before moving to complex problems.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Floating Action Button */}
      <Button 
        onClick={handleAskDoubt}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-strong animate-glow"
        variant="gradient"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
} 