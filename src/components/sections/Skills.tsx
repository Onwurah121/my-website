"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const skills = {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
    Backend: ["Node.js", "Express", "PostgreSQL", "Prisma", "Python", "Django"],
    Tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "VS Code"],
}

export function Skills() {
    return (
        <section id="skills" className="py-12 md:py-24 lg:py-32">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-12 max-w-4xl mx-auto"
                >
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Skills</h2>
                        <p className="text-lg text-muted-foreground">
                            Here are the technologies I love to work with.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(skills).map(([category, items], index) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex flex-col gap-4"
                            >
                                <h3 className="text-xl font-semibold">{category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {items.map((skill) => (
                                        <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
