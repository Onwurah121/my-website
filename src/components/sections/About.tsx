"use client"

import { motion } from "framer-motion"

export function About() {
    return (
        <section id="about" className="py-12 md:py-24 lg:py-32 bg-muted/50">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-4 max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>

                    <div className="grid gap-6 text-lg text-muted-foreground">
                        <p>
                            I am a passionate software engineer with a strong foundation in frontend and backend development.
                            My journey in tech started with a curiosity about how things work on the internet, which quickly turned into a career building robust web applications.
                        </p>
                        <p>
                            When I&apos;m not coding, I contribute to open-source projects, write technical articles, and explore new technologies.
                            I value clean code, user-centric design, and continuous learning.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
