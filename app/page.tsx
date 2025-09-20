"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Gamepad2, Users, Star, Zap, Plus, List, Shield, Mail, Database, Container, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock data based on your SQL structure
const mockGames = [
  { id: 1, jeu: "Cyberpunk 2077", genre: "RPG", annee: 2020, editeur: "CD Projekt Red" },
  { id: 2, jeu: "Hollow Knight", genre: "Metroidvania", annee: 2017, editeur: "Team Cherry" },
  { id: 3, jeu: "Elden Ring", genre: "Action-RPG", annee: 2022, editeur: "FromSoftware" },
  { id: 4, jeu: "The Witcher 3", genre: "RPG", annee: 2015, editeur: "CD Projekt Red" },
  { id: 5, jeu: "Dark Souls III", genre: "Action-RPG", annee: 2016, editeur: "FromSoftware" },
  { id: 6, jeu: "Stardew Valley", genre: "Simulation", annee: 2016, editeur: "ConcernedApe" },
]

const stats = [
  { icon: Gamepad2, label: "Jeux Référencés", value: "150+", color: "from-cyan-400 to-blue-500" },
  { icon: Users, label: "Utilisateurs Actifs", value: "2.5K+", color: "from-green-400 to-emerald-500" },
  { icon: Star, label: "Note Moyenne", value: "4.2/5", color: "from-yellow-400 to-orange-500" },
  { icon: Zap, label: "Genres Couverts", value: "25+", color: "from-purple-400 to-pink-500" },
]

const features = [
  {
    icon: Database,
    title: "Base de Données PostgreSQL",
    description: "Architecture robuste avec Docker pour une performance optimale",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Container,
    title: "Containerisation Docker",
    description: "Déploiement simplifié avec Docker Compose",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Server,
    title: "API PHP Moderne",
    description: "Backend performant avec gestion CRUD complète",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Shield,
    title: "Administration Sécurisée",
    description: "Panel d'administration avec authentification",
    color: "from-orange-500 to-red-500",
  },
]

export default function HomePage() {
  const [currentSection, setCurrentSection] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentSection((prev) => (prev + 1) % 4)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-bounce" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-50 bg-black/20 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div className="flex items-center space-x-3" whileHover={{ scale: 1.05 }}>
              <div className="relative">
                <Container className="h-8 w-8 text-cyan-400" />
                <motion.div
                  className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                GameHub Pro
              </span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-6">
              {["Accueil", "Jeux", "Utilisateurs", "Admin", "Contact"].map((item, index) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-white/80 hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              Gaming Universe
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Découvrez l'écosystème gaming le plus avancé. Architecture Docker, base PostgreSQL, et interface moderne
              pour une expérience utilisateur exceptionnelle.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                <Gamepad2 className="mr-2 h-5 w-5" />
                Explorer les Jeux
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-bold px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                <Container className="mr-2 h-5 w-5" />
                Architecture Docker
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-cyan-400/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      className={`inline-flex p-3 rounded-full bg-gradient-to-r ${stat.color} mb-4`}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      <stat.icon className="h-6 w-6 text-white" />
                    </motion.div>
                    <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Architecture Moderne
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Une stack technologique robuste avec Docker, PostgreSQL et PHP pour des performances optimales
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-cyan-400/50 transition-all duration-500 h-full">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <motion.div
                        className={`p-3 rounded-lg bg-gradient-to-r ${feature.color}`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <feature.icon className="h-6 w-6 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {feature.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/70 group-hover:text-white/90 transition-colors duration-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Preview Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Catalogue de Jeux
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Découvrez notre collection de jeux vidéo avec une base de données PostgreSQL complète
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockGames.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group"
              >
                <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-purple-400/50 transition-all duration-500 overflow-hidden">
                  <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Gamepad2 className="h-16 w-16 text-white/30" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-400/30">
                        {game.annee}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                      {game.jeu}
                    </h3>
                    <p className="text-white/60 mb-2">{game.genre}</p>
                    <p className="text-sm text-white/40">{game.editeur}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300"
            >
              <List className="mr-2 h-5 w-5" />
              Voir Tous les Jeux
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-center bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl border border-white/10 p-12 backdrop-blur-md"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Prêt à Commencer ?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Rejoignez notre écosystème gaming avec Docker, PostgreSQL et une architecture moderne
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                <Plus className="mr-2 h-5 w-5" />
                Ajouter un Jeu
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400/10 font-bold px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300"
              >
                <Mail className="mr-2 h-5 w-5" />
                Nous Contacter
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-black/40 backdrop-blur-md border-t border-white/10 py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Container className="h-8 w-8 text-cyan-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              GameHub Pro
            </span>
          </div>
          <p className="text-white/60">© 2025 GameHub Pro - Architecture Docker & PostgreSQL pour le Gaming</p>
        </div>
      </footer>
    </div>
  )
}
