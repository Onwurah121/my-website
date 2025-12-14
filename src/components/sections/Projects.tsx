"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
    {
        title: "E-Commerce Platform",
        description: "A full-featured e-commerce store with cart functionality, user authentication, and stripe payments.",
        tags: ["Next.js", "TypeScript", "Stripe", "Prisma", "Tailwind"],
        image: "/project-1.jpg",
        links: {
            demo: "https://example.com",
            github: "https://github.com",
        },
    },
    {
        title: "Task Management App",
        description: "A collaborative task management tool with real-time updates using Socket.io and Drag & Drop interface.",
        tags: ["React", "Node.js", "Socket.io", "MongoDB"],
        image: "/project-2.jpg",
        links: {
            demo: "https://example.com",
            github: "https://github.com",
        },
    },
    {
        title: "AI Content Generator",
        description: "An AI-powered application that generates blog posts and social media content using OpenAI API.",
        tags: ["Next.js", "OpenAI API", "Zustand", "Shadcn UI"],
        image: "/project-3.jpg",
        links: {
            demo: "https://example.com",
            github: "https://github.com",
        },
    },
]

export function Projects() {
    return (
        <section id="projects" className="py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-12"
                >
                    <div className="flex flex-col gap-4 max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
                        <p className="text-lg text-muted-foreground">
                            A selection of projects I&apos;ve worked on recently.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full flex flex-col overflow-hidden border-border/40 hover:border-border/80 transition-colors">
                                    <div className="relative aspect-video bg-muted overflow-hidden">
                                        {/* Placeholder image logic if no real image */}
                                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/50">
                                            <span className="text-sm font-medium">Image Placeholder</span>
                                        </div>
                                    </div>
                                    <CardHeader>
                                        <CardTitle>{project.title}</CardTitle>
                                        <CardDescription>{project.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <Badge key={tag} variant="outline" className="text-xs">
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                    <CardFooter className="flex gap-2">
                                        <Button variant="outline" size="sm" className="w-full" asChild>
                                            <a href={project.links.github} target="_blank" rel="noreferrer">
                                                <Github className="mr-2 h-4 w-4" />
                                                Code
                                            </a>
                                        </Button>
                                        <Button size="sm" className="w-full" asChild>
                                            <a href={project.links.demo} target="_blank" rel="noreferrer">
                                                <ExternalLink className="mr-2 h-4 w-4" />
                                                Demo
                                            </a>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
