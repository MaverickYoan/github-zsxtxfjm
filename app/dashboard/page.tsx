"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { User, Mail, Calendar, Edit, Save, X, Shield, Database, Container, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock user data based on your SQL structure
const mockUser = {
  id: 1,
  first_name: "John",
  last_name: "Doe",
  email: "john.doe@example.com",
  created_at: "2024-01-15",
  role: "user",
  avatar: null,
}

const mockUserStats = {
  gamesAdded: 12,
  reviewsWritten: 8,
  favoriteGames: 25,
  accountAge: "11 mois",
}

export default function DashboardPage() {
  const [user, setUser] = useState(mockUser)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    first_name: user.first_name,
    last_name: user.last_name,
    email: user.email,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update user data
      setUser((prev) => ({
        ...prev,
        first_name: editForm.first_name,
        last_name: editForm.last_name,
        email: editForm.email,
      }))

      setIsEditing(false)
    } catch (error) {
      console.error("Error updating profile:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setEditForm({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    })
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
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
            <div className="flex items-center space-x-3">
              <Container className="h-8 w-8 text-cyan-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                GameHub Pro
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-400/30">
                En ligne
              </Badge>
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="relative z-10 container mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {/* Header */}
          <div className="flex items-center space-x-6 mb-8">
            <motion.div whileHover={{ scale: 1.05 }} className="relative">
              <Avatar className="h-24 w-24 border-4 border-cyan-400/50">
                <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-2xl font-bold">
                  {user.first_name[0]}
                  {user.last_name[0]}
                </AvatarFallback>
              </Avatar>
              <motion.div
                className="absolute inset-0 bg-cyan-400/20 rounded-full blur-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {user.first_name} {user.last_name}
              </h1>
              <p className="text-white/60 text-lg">{user.email}</p>
              <div className="flex items-center space-x-4 mt-2">
                <Badge variant="outline" className="border-purple-400/30 text-purple-300">
                  <Shield className="h-3 w-3 mr-1" />
                  {user.role === "admin" ? "Administrateur" : "Utilisateur"}
                </Badge>
                <Badge variant="outline" className="border-cyan-400/30 text-cyan-300">
                  <Calendar className="h-3 w-3 mr-1" />
                  Membre depuis {mockUserStats.accountAge}
                </Badge>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Jeux Ajoutés", value: mockUserStats.gamesAdded, color: "from-blue-500 to-cyan-500" },
              { label: "Avis Écrits", value: mockUserStats.reviewsWritten, color: "from-green-500 to-emerald-500" },
              { label: "Jeux Favoris", value: mockUserStats.favoriteGames, color: "from-purple-500 to-pink-500" },
              { label: "Âge du Compte", value: mockUserStats.accountAge, color: "from-orange-500 to-red-500" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="bg-black/40 backdrop-blur-md border-white/10 hover:border-cyan-400/50 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Main Content */}
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="bg-black/40 border-white/10">
              <TabsTrigger value="profile" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
                <User className="h-4 w-4 mr-2" />
                Profil
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </TabsTrigger>
              <TabsTrigger value="activity" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white">
                <Database className="h-4 w-4 mr-2" />
                Activité
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <Card className="bg-black/40 backdrop-blur-md border-white/10">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-white flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Informations du Profil
                  </CardTitle>
                  {!isEditing ? (
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="outline"
                      size="sm"
                      className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/10"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Modifier
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button
                        onClick={handleSave}
                        disabled={isLoading}
                        size="sm"
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {isLoading ? "Sauvegarde..." : "Sauvegarder"}
                      </Button>
                      <Button
                        onClick={handleCancel}
                        variant="outline"
                        size="sm"
                        className="border-red-400/30 text-red-300 hover:bg-red-400/10"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Annuler
                      </Button>
                    </div>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-white/80">
                        Prénom
                      </Label>
                      {isEditing ? (
                        <Input
                          id="firstName"
                          value={editForm.first_name}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, first_name: e.target.value }))}
                          className="bg-black/40 border-white/20 text-white focus:border-cyan-400"
                        />
                      ) : (
                        <div className="p-3 bg-black/20 rounded-lg text-white">{user.first_name}</div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-white/80">
                        Nom
                      </Label>
                      {isEditing ? (
                        <Input
                          id="lastName"
                          value={editForm.last_name}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, last_name: e.target.value }))}
                          className="bg-black/40 border-white/20 text-white focus:border-cyan-400"
                        />
                      ) : (
                        <div className="p-3 bg-black/20 rounded-lg text-white">{user.last_name}</div>
                      )}
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="email" className="text-white/80">
                        Email
                      </Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={editForm.email}
                          onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
                          className="bg-black/40 border-white/20 text-white focus:border-cyan-400"
                        />
                      ) : (
                        <div className="p-3 bg-black/20 rounded-lg text-white flex items-center">
                          <Mail className="h-4 w-4 mr-2 text-white/40" />
                          {user.email}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80">Date d'inscription</Label>
                      <div className="p-3 bg-black/20 rounded-lg text-white flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-white/40" />
                        {new Date(user.created_at).toLocaleDateString("fr-FR")}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white/80">ID Utilisateur</Label>
                      <div className="p-3 bg-black/20 rounded-lg text-white flex items-center">
                        <Database className="h-4 w-4 mr-2 text-white/40" />#{user.id.toString().padStart(6, "0")}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card className="bg-black/40 backdrop-blur-md border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Paramètres du Compte
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h3 className="text-yellow-300 font-medium mb-2">Fonctionnalité en développement</h3>
                      <p className="text-yellow-200/80 text-sm">
                        Les paramètres avancés seront disponibles dans une prochaine mise à jour.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card className="bg-black/40 backdrop-blur-md border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Database className="h-5 w-5 mr-2" />
                    Activité Récente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Jeu ajouté", detail: "Cyberpunk 2077", time: "Il y a 2 heures" },
                      { action: "Profil mis à jour", detail: "Informations personnelles", time: "Il y a 1 jour" },
                      { action: "Avis publié", detail: "The Witcher 3", time: "Il y a 3 jours" },
                    ].map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-black/20 rounded-lg"
                      >
                        <div>
                          <p className="text-white font-medium">{activity.action}</p>
                          <p className="text-white/60 text-sm">{activity.detail}</p>
                        </div>
                        <p className="text-white/40 text-sm">{activity.time}</p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
