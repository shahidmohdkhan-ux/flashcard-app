import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "My Next.js App with Clerk Auth",
  description: "A modern Next.js application with Clerk authentication, shadcn/ui, and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#2563eb",
          colorBackground: "#0f172a",
          colorInputBackground: "#1e293b",
          colorInputText: "#f1f5f9",
          colorText: "#f1f5f9",
          colorTextSecondary: "#94a3b8",
          colorNeutral: "#64748b",
          borderRadius: "0.5rem",
        },
        elements: {
          card: "bg-slate-800/80 border-slate-700 backdrop-blur-sm",
          headerTitle: "text-slate-100",
          headerSubtitle: "text-slate-300",
          socialButtonsBlockButton: "border-slate-600 hover:bg-slate-700/50 text-slate-200",
          formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg",
          formFieldInput: "bg-slate-800 border-slate-600 text-slate-100 focus:border-blue-500",
          formFieldLabel: "text-slate-200",
          identityPreviewEditButton: "text-blue-400 hover:text-blue-300",
          footerActionLink: "text-blue-400 hover:text-blue-300",
          dividerLine: "bg-slate-600",
          dividerText: "text-slate-400",
          formFieldErrorText: "text-red-400",
          alertText: "text-slate-200",
          userButtonPopoverCard: "bg-slate-800 border-slate-700",
          userButtonPopoverActionButton: "hover:bg-slate-700",
        },
      }}
    >
      <html lang="en" className="dark">
        <body
          className={`${poppins.variable} antialiased`}
        >
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
              <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur-md opacity-20"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-1 rounded-lg">
                    <Image
                      src="/smk-logo.jpg"
                      alt="SMK Logo"
                      width={32}
                      height={32}
                      className="rounded object-contain"
                    />
                  </div>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  smkcursortest
                </h1>
              </Link>
              <div className="flex items-center gap-4">
                <SignedOut>
                  <SignInButton>
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button size="sm">
                      Sign Up
                    </Button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </div>
          </header>
          <main>
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}
