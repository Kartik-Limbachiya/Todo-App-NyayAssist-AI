"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckSquare, LayoutGrid, Zap } from "lucide-react"
import { motion } from "framer-motion" // You might need to install this: npm install framer-motion

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">TaskManager</h1>
        <nav className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </Link>
          <Link href="/tasks">
            <Button>Get Started</Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6">
              Master your workflow, achieve clarity.
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
              Stop juggling tasks and start getting things done. TaskManager is your new hub for personal and professional productivity, built with the best modern technology.
            </p>
            <Link href="/tasks">
              <Button size="lg" className="text-lg px-8 py-6 group">
                Go to Your Tasks <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="bg-muted py-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">All The Features You Need</h2>
              <p className="text-muted-foreground mt-2">And none of the ones you don't.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="p-8 bg-background rounded-lg shadow-sm">
                <CheckSquare className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Advanced Task Management</h3>
                <p className="text-muted-foreground">Quickly add, edit, and delete. Then, supercharge your view with real-time search, status/priority filters, and multiple sorting options.</p>
              </div>
              <div className="p-8 bg-background rounded-lg shadow-sm">
                <LayoutGrid className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Intuitive UI/UX</h3>
                <p className="text-muted-foreground">A clean, responsive interface that works beautifully on any device. Group tasks by status for a kanban-style overview and toggle dark mode for your viewing pleasure.</p>
              </div>
              <div className="p-8 bg-background rounded-lg shadow-sm">
                <Zap className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">Secure and Fast</h3>
                <p className="text-muted-foreground">Built on Next.js and Firebase for a secure, snappy experience. Your data is your own, linked to your personal account and available instantly.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="container mx-auto px-6 py-6 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} TaskManager. All Rights Reserved.</p>
      </footer>
    </div>
  )
}