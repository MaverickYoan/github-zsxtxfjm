"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, ArrowLeft, Send, Container, Database, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

interface FormData {
  email: string
}

export default function ForgotPasswordPage() {
  const [formData, setFormData] = useState<FormData>({ email: "" })
  const [errors, setErrors] = useState<{ email?: string; general?: string }>({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset errors
    setErrors({})

    // Validation
    if (!formData.email.trim()) {
      setErrors({ email: "L'email est requis" })
      return
    }

    if (!validateEmail(formData.email)) {
      setErrors({ email: "Format d'email invalide" })
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call to send reset email
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock successful email send
      console.log("Password reset email sent to:", formData.email)

      setIsSuccess(true)
    } catch (error) {
      setErrors({ general: "Une erreur est survenue. Veuillez réessayer." })
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-md mx-auto px-6"
        >
          <motion.div
            className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            <CheckCircle className="h-12 w-12 text-white" />
          </motion.div>

          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Email Envoyé !
          </h1>

          <p className="text-xl text-white/80 mb-6">
            Un lien de réinitialisation a été envoyé à{" "}
            <span className="text-cyan-400 font-medium">{formData.email}</span>
          </p>

          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-white mb-3">Étapes suivantes :</h3>
            <ul className="text-left text-white/70 space-y-2">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">1.</span>
                Vérifiez votre boîte de réception
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">2.</span>
                Cliquez sur le lien de réinitialisation
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">3.</span>
                Créez un nouveau mot de passe
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <Button
              asChild
              size="lg"
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold py-3 rounded-full"
            >
              <Link href="/auth/login">Retour à la Connexion</Link>
            </Button>

            <p className="text-white/60 text-sm">
              Vous n'avez pas reçu l'email ?{" "}
              <button onClick={() => setIsSuccess(false)} className="text-cyan-400 hover:text-cyan-300 underline">
                Renvoyer
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 animate-pulse" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-bounce" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <Card className="bg-black/40 backdrop-blur-md border-white/10 shadow-2xl">
            <CardHeader className="text-center pb-8">
              <motion.div className="flex items-center justify-center space-x-3 mb-4" whileHover={{ scale: 1.05 }}>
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
              <CardTitle className="text-2xl font-bold text-white mb-2">Mot de Passe Oublié</CardTitle>
              <p className="text-white/60">Entrez votre email pour recevoir un lien de réinitialisation</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {errors.general && (
                  <Alert className="border-red-500/50 bg-red-500/10">
                    <AlertDescription className="text-red-300">{errors.general}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white/80">
                    Adresse Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ email: e.target.value })}
                      className={`pl-10 bg-black/40 border-white/20 text-white placeholder:text-white/40 focus:border-cyan-400 ${
                        errors.email ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="text-blue-300 font-medium mb-1">Instructions</h4>
                      <p className="text-blue-200/80 text-sm">
                        Nous vous enverrons un lien sécurisé pour réinitialiser votre mot de passe. Le lien sera valide
                        pendant 1 heure.
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-bold py-3 rounded-full transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <motion.div
                      className="flex items-center space-x-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <Database className="h-4 w-4 animate-spin" />
                      <span>Envoi en cours...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Envoyer le Lien</span>
                    </div>
                  )}
                </Button>

                <div className="text-center space-y-4">
                  <Link
                    href="/auth/login"
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-300"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Retour à la connexion
                  </Link>

                  <div className="text-white/60 text-sm">
                    Pas encore de compte ?{" "}
                    <Link href="/auth/register" className="text-cyan-400 hover:text-cyan-300 font-medium">
                      S'inscrire
                    </Link>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
