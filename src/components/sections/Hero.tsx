"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
    return (
        <section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-12 md:py-24 lg:py-32">
            <div className="container flex flex-col items-start gap-4 text-left">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl font-bold font-heading leading-tight tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                        Hi, I&apos;m <span className="text-primary">Your Name</span>.
                        <br className="hidden sm:inline" />
                        I build things for the web.
                    </h1>
                </motion.div>

                <motion.p
                    className="max-w-[700px] text-lg text-muted-foreground sm:text-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    I&apos;m a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I&apos;m focused on building accessible, human-centered products.
                </motion.p>

                <motion.div
                    className="flex gap-4 mt-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Button size="lg" asChild>
                        <a href="#projects">Check out my work</a>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                        <a href="#contact">Contact Me</a>
                    </Button>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <ArrowDown className="h-6 w-6 text-muted-foreground" />
            </motion.div>
        </section>
    )
}
