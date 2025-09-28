import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, Shield, Users, Lock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-4 rounded-2xl shadow-2xl">
                <Image
                  src="/smk-logo.jpg"
                  alt="SMK Logo"
                  width={120}
                  height={120}
                  className="rounded-xl object-contain"
                  priority
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Welcome to smkcursortest
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A modern Next.js application with Clerk authentication, shadcn/ui components, and Tailwind CSS.
          </p>
        </div>

        {/* Authentication Status */}
        <div className="mb-12">
          <SignedOut>
            <Alert className="max-w-2xl mx-auto">
              <Shield className="h-4 w-4" />
              <AlertDescription className="text-lg">
                Please sign in to access all features of the application.
              </AlertDescription>
            </Alert>
          </SignedOut>
          <SignedIn>
            <Alert className="max-w-2xl mx-auto border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertDescription className="text-lg text-green-800 dark:text-green-200">
                🎉 You're successfully authenticated! Welcome to your dashboard.
              </AlertDescription>
            </Alert>
          </SignedIn>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Secure Authentication
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Powered by Clerk for enterprise-grade security with social logins, multi-factor authentication, and more.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Complete user profiles, role-based access control, and seamless user experience out of the box.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-purple-600" />
                Protected Routes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Easily create protected pages and API routes with Clerk's middleware and authentication hooks.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <SignedOut>
            <p className="text-muted-foreground mb-4">Get started by signing up or signing in!</p>
          </SignedOut>
          <SignedIn>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/profile">View Profile</Link>
              </Button>
            </div>
          </SignedIn>
        </div>

        {/* Technical Stack */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-6">Built With</h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">Next.js 15</span>
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">React 19</span>
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">Clerk Auth</span>
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">shadcn/ui</span>
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">Tailwind CSS</span>
            <span className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full border">TypeScript</span>
          </div>
        </div>
      </div>
    </div>
  );
}
