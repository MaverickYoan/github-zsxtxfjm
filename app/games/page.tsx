"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Filter, Grid, List, Star, Calendar, User, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Extended mock data based on your SQL structure
const mockGames = [
  {
    id: 1,
    jeu: "The Legend of Zelda: Breath of the Wild",
    genre: "Action-aventure",
    annee: 2017,
    editeur: "Nintendo",
    rating: 4.9,
  },
  { id: 2, jeu: "Cyberpunk 2077", genre: "RPG", annee: 2020, editeur: "CD Projekt Red", rating: 4.1 },
  { id: 3, jeu: "Hollow Knight", genre: "Metroidvania", annee: 2017, editeur: "Team Cherry", rating: 4.8 },
  { id: 4, jeu: "Half-Life 2", genre: "FPS", annee: 2004, editeur: "Valve", rating: 4.9 },
  { id: 5, jeu: "Red Dead Redemption 2", genre: "Action", annee: 2018, editeur: "Rockstar Games", rating: 4.7 },
  { id: 6, jeu: "Dark Souls III", genre: "Action-RPG", annee: 2016, editeur: "FromSoftware", rating: 4.6 },
  { id: 7, jeu: "Elden Ring", genre: "Action-RPG", annee: 2022, editeur: "FromSoftware", rating: 4.8 },
  { id: 8, jeu: "The Witcher 3: Wild Hunt", genre: "RPG", annee: 2015, editeur: "CD Projekt Red", rating: 4.9 },
  { id: 9, jeu: "Super Mario Odyssey", genre: "Plateforme", annee: 2017, editeur: "Nintendo", rating: 4.7 },
  { id: 10, jeu: "Stardew Valley", genre: "Simulation", annee: 2016, editeur: "ConcernedApe", rating: 4.6 },
  { id: 11, jeu: "Minecraft", genre: "Sandbox", annee: 2011, editeur: "Mojang", rating: 4.5 },
  { id: 12, jeu: "God of War", genre: "Action", annee: 2018, editeur: "Sony Interactive Entertainment", rating: 4.8 },
]

const genres = ["Tous", "Action", "RPG", "Action-RPG", "FPS", "Plateforme", "Simulation", "Metroidvania", "Sandbox"]

export default function GamesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("Tous")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("name")
  const [filteredGames, setFilteredGames] = useState(mockGames)

  useEffect(() => {
    const filtered = mockGames.filter((game) => {
      const matchesSearch =
        game.jeu.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.editeur.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesGenre = selectedGenre === "Tous" || game.genre === selectedGenre
      return matchesSearch && matchesGenre
    })

    // Sort games
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.jeu.localeCompare(b.jeu)
        case "year":
          return b.annee - a.annee
        case "rating":
          return b.rating - a.rating
        default:
          return 0
      }
    })

    setFilteredGames(filtered)
  }, [searchTerm, selectedGenre, sortBy])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-bounce" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-50"
        >
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Database className="h-8 w-8 text-cyan-400" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Catalogue de Jeux
                </h1>
              </div>
              <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-400/30">
                {filteredGames.length} jeux trouvés
              </Badge>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                <Input
                  placeholder="Rechercher un jeu ou éditeur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-black/40 border-white/20 text-white placeholder:text-white/40 focus:border-cyan-400"
                />
              </div>

              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger className="w-48 bg-black/40 border-white/20 text-white">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/20">
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre} className="text-white hover:bg-white/10">
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-black/40 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/20">
                  <SelectItem value="name" className="text-white hover:bg-white/10">
                    Nom A-Z
                  </SelectItem>
                  <SelectItem value="year" className="text-white hover:bg-white/10">
                    Année récente
                  </SelectItem>
                  <SelectItem value="rating" className="text-white hover:bg-white/10">
                    Note élevée
                  </SelectItem>
                </SelectContent>
              </Select>

              <div className="flex bg-black/40 rounded-lg p-1 border border-white/20">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-cyan-500 hover:bg-cyan-600" : "text-white/60 hover:text-white"}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-cyan-500 hover:bg-cyan-600" : "text-white/60 hover:text-white"}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Games Grid/List */}
        <div className="container mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewMode}-${selectedGenre}-${searchTerm}`}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }
            >
              {filteredGames.map((game, index) => (
                <motion.div
                  key={game.id}
                  variants={itemVariants}
                  whileHover={{ scale: viewMode === "grid" ? 1.05 : 1.02, y: -5 }}
                  className="group"
                >
                  {viewMode === "grid" ? (
                    <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-cyan-400/50 transition-all duration-500 overflow-hidden h-full">
                      <div className="relative h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Database className="h-16 w-16 text-white/30" />
                        </div>
                        <div className="absolute top-4 right-4">
                          <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-400/30">
                            {game.annee}
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-white font-medium">{game.rating}</span>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300 line-clamp-2">
                          {game.jeu}
                        </h3>
                        <div className="space-y-2">
                          <Badge variant="outline" className="border-purple-400/30 text-purple-300">
                            {game.genre}
                          </Badge>
                          <p className="text-sm text-white/60 flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            {game.editeur}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-cyan-400/50 transition-all duration-500">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-6">
                          <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Database className="h-8 w-8 text-white/30" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                              {game.jeu}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-white/60">
                              <span className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {game.annee}
                              </span>
                              <span className="flex items-center">
                                <User className="h-3 w-3 mr-1" />
                                {game.editeur}
                              </span>
                              <span className="flex items-center">
                                <Star className="h-3 w-3 mr-1 text-yellow-400 fill-current" />
                                {game.rating}
                              </span>
                            </div>
                          </div>
                          <div className="flex-shrink-0">
                            <Badge variant="outline" className="border-purple-400/30 text-purple-300">
                              {game.genre}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredGames.length === 0 && (
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <Database className="h-16 w-16 text-white/30 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white/60 mb-2">Aucun jeu trouvé</h3>
              <p className="text-white/40">Essayez de modifier vos critères de recherche</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
