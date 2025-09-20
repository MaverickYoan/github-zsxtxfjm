"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Users,
  Search,
  Filter,
  Edit,
  Trash2,
  Shield,
  UserPlus,
  Database,
  Container,
  Mail,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

// Mock users data based on your SQL structure
const mockUsers = [
  {
    id: 1,
    first_name: "John",
    last_name: "Doe",
    email: "john.doe@example.com",
    role: "user",
    created_at: "2024-01-15",
    status: "active",
  },
  {
    id: 2,
    first_name: "Jane",
    last_name: "Smith",
    email: "jane.smith@example.com",
    role: "admin",
    created_at: "2024-01-10",
    status: "active",
  },
  {
    id: 3,
    first_name: "Bob",
    last_name: "Johnson",
    email: "bob.johnson@example.com",
    role: "user",
    created_at: "2024-01-20",
    status: "inactive",
  },
  {
    id: 4,
    first_name: "Alice",
    last_name: "Brown",
    email: "alice.brown@example.com",
    role: "user",
    created_at: "2024-01-25",
    status: "active",
  },
  {
    id: 5,
    first_name: "Charlie",
    last_name: "Wilson",
    email: "charlie.wilson@example.com",
    role: "moderator",
    created_at: "2024-01-12",
    status: "active",
  },
]

const roles = ["Tous", "user", "admin", "moderator"]
const statuses = ["Tous", "active", "inactive"]

export default function AdminUsersPage() {
  const [users, setUsers] = useState(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("Tous")
  const [selectedStatus, setSelectedStatus] = useState("Tous")
  const [filteredUsers, setFilteredUsers] = useState(mockUsers)
  const [selectedUser, setSelectedUser] = useState<(typeof mockUsers)[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  useEffect(() => {
    const filtered = users.filter((user) => {
      const matchesSearch =
        user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRole = selectedRole === "Tous" || user.role === selectedRole
      const matchesStatus = selectedStatus === "Tous" || user.status === selectedStatus
      return matchesSearch && matchesRole && matchesStatus
    })
    setFilteredUsers(filtered)
  }, [searchTerm, selectedRole, selectedStatus, users])

  const handleDeleteUser = (userId: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      setUsers((prev) => prev.filter((user) => user.id !== userId))
    }
  }

  const handleEditUser = (user: (typeof mockUsers)[0]) => {
    setSelectedUser(user)
    setIsEditDialogOpen(true)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-500/20 text-red-300 border-red-400/30"
      case "moderator":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-400/30"
      default:
        return "bg-blue-500/20 text-blue-300 border-blue-400/30"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active"
      ? "bg-green-500/20 text-green-300 border-green-400/30"
      : "bg-gray-500/20 text-gray-300 border-gray-400/30"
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
              <Badge variant="secondary" className="bg-red-500/20 text-red-300 border-red-400/30">
                <Shield className="h-3 w-3 mr-1" />
                Admin
              </Badge>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="relative z-10 container mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-cyan-400" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Gestion des Utilisateurs
              </h1>
            </div>
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-300 border-purple-400/30">
              {filteredUsers.length} utilisateurs
            </Badge>
          </div>

          {/* Filters */}
          <Card className="bg-black/40 backdrop-blur-md border-white/10 mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    placeholder="Rechercher un utilisateur..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-black/40 border-white/20 text-white placeholder:text-white/40 focus:border-cyan-400"
                  />
                </div>

                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-48 bg-black/40 border-white/20 text-white">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/20">
                    {roles.map((role) => (
                      <SelectItem key={role} value={role} className="text-white hover:bg-white/10">
                        {role === "Tous" ? "Tous les rôles" : role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48 bg-black/40 border-white/20 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/20">
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status} className="text-white hover:bg-white/10">
                        {status === "Tous" ? "Tous les statuts" : status === "active" ? "Actif" : "Inactif"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Nouvel Utilisateur
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card className="bg-black/40 backdrop-blur-md border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Database className="h-5 w-5 mr-2" />
                Liste des Utilisateurs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredUsers.map((user, index) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-white/10 hover:border-cyan-400/50 transition-all duration-300"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12 border-2 border-cyan-400/50">
                          <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold">
                            {user.first_name[0]}
                            {user.last_name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-white font-medium">
                            {user.first_name} {user.last_name}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-white/60">
                            <Mail className="h-3 w-3" />
                            <span>{user.email}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-white/40">
                            <Calendar className="h-3 w-3" />
                            <span>Inscrit le {new Date(user.created_at).toLocaleDateString("fr-FR")}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex flex-col space-y-2">
                          <Badge variant="outline" className={getRoleColor(user.role)}>
                            {user.role}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(user.status)}>
                            {user.status === "active" ? "Actif" : "Inactif"}
                          </Badge>
                        </div>

                        <div className="flex space-x-2">
                          <Button
                            onClick={() => handleEditUser(user)}
                            variant="outline"
                            size="sm"
                            className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/10"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteUser(user.id)}
                            variant="outline"
                            size="sm"
                            className="border-red-400/30 text-red-300 hover:bg-red-400/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {filteredUsers.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12"
                >
                  <Users className="h-16 w-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white/60 mb-2">Aucun utilisateur trouvé</h3>
                  <p className="text-white/40">Essayez de modifier vos critères de recherche</p>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-white/20 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Edit className="h-5 w-5 mr-2" />
              Modifier l'utilisateur
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Prénom</Label>
                  <Input defaultValue={selectedUser.first_name} className="bg-black/40 border-white/20 text-white" />
                </div>
                <div className="space-y-2">
                  <Label>Nom</Label>
                  <Input defaultValue={selectedUser.last_name} className="bg-black/40 border-white/20 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue={selectedUser.email} className="bg-black/40 border-white/20 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Rôle</Label>
                  <Select defaultValue={selectedUser.role}>
                    <SelectTrigger className="bg-black/40 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/20">
                      <SelectItem value="user" className="text-white hover:bg-white/10">
                        Utilisateur
                      </SelectItem>
                      <SelectItem value="moderator" className="text-white hover:bg-white/10">
                        Modérateur
                      </SelectItem>
                      <SelectItem value="admin" className="text-white hover:bg-white/10">
                        Administrateur
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Statut</Label>
                  <Select defaultValue={selectedUser.status}>
                    <SelectTrigger className="bg-black/40 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-white/20">
                      <SelectItem value="active" className="text-white hover:bg-white/10">
                        Actif
                      </SelectItem>
                      <SelectItem value="inactive" className="text-white hover:bg-white/10">
                        Inactif
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsEditDialogOpen(false)}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Annuler
                </Button>
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600">
                  Sauvegarder
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
