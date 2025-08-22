"use client"

import { useState } from "react"
import { collection, addDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TeamMember {
  name: string
  email: string
  phone: string
}

interface RegistrationData {
  teamName: string
  numberOfMembers: number
  members: TeamMember[]
}

export function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationData>({
    teamName: "",
    numberOfMembers: 1,
    members: [{ name: "", email: "", phone: "" }]
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const updateNumberOfMembers = (count: number) => {
    const newMembers = []
    for (let i = 0; i < count; i++) {
      newMembers.push({
        name: formData.members[i]?.name || "",
        email: formData.members[i]?.email || "",
        phone: formData.members[i]?.phone || ""
      })
    }
    setFormData({ ...formData, numberOfMembers: count, members: newMembers })
  }

  const updateMember = (index: number, field: keyof TeamMember, value: string) => {
    const newMembers = [...formData.members]
    newMembers[index] = { ...newMembers[index], [field]: value }
    setFormData({ ...formData, members: newMembers })
  }

  // Client-side validation
  const validateForm = (): string | null => {
    // Check team name
    if (!formData.teamName.trim()) {
      return "Team name is required"
    }

    // Check all members have required fields
    for (let i = 0; i < formData.members.length; i++) {
      const member = formData.members[i]
      if (!member.name.trim()) {
        return `Member ${i + 1} name is required`
      }
      if (!member.email.trim()) {
        return `Member ${i + 1} email is required`
      }
      if (!member.phone.trim()) {
        return `Member ${i + 1} phone is required`
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(member.email)) {
        return `Member ${i + 1} has invalid email format`
      }

      // Basic phone validation (adjust regex based on your requirements)
      const phoneRegex = /^[\+]?[\d\s\-\(\)]{7,}$/
      if (!phoneRegex.test(member.phone)) {
        return `Member ${i + 1} has invalid phone format`
      }
    }

    // Check for duplicate emails within the team
    const emails = formData.members.map(m => m.email.toLowerCase())
    const uniqueEmails = new Set(emails)
    if (emails.length !== uniqueEmails.size) {
      return "Duplicate emails found within team members"
    }

    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    // Client-side validation
    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setIsLoading(true)

    try {
      if (!db) {
        throw new Error("Firestore database not available")
      }

      console.log("Submitting registration data...")

      // Create registration document
      const registrationData = {
        teamName: formData.teamName.trim(),
        numberOfMembers: formData.numberOfMembers,
        members: formData.members.map(member => ({
          name: member.name.trim(),
          email: member.email.trim().toLowerCase(),
          phone: member.phone.trim()
        })),
        submittedAt: new Date(),
        status: "registered"
      }

      // Add document to Firestore
      const docRef = await addDoc(collection(db, "team-registrations"), registrationData)
      
      console.log("Registration saved with ID:", docRef.id)

      setSuccess(`Registration successful! Your team "${formData.teamName}" has been registered. Registration ID: ${docRef.id}`)
      
      // Reset form
      setFormData({
        teamName: "",
        numberOfMembers: 1,
        members: [{ name: "", email: "", phone: "" }]
      })

    } catch (error: any) {
      console.error("Registration error:", error)
      
      let errorMessage = "Registration failed. Please try again."
      
      // Handle specific Firestore errors
      if (error.code === "permission-denied") {
        errorMessage = "Permission denied. Please check if the form is properly configured."
      } else if (error.code === "unavailable") {
        errorMessage = "Service temporarily unavailable. Please try again later."
      } else if (error.code === "network-request-failed" || error.message?.includes("network")) {
        errorMessage = "Network error. Please check your internet connection and try again."
      } else if (error.message?.includes("quota")) {
        errorMessage = "Service quota exceeded. Please try again later."
      } else if (error.message) {
        errorMessage = `Error: ${error.message}`
      }
      
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-accent">Team Registration</CardTitle>
        <CardDescription>
          Register your team for the Japura Xtreme Challenge
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="teamName">Team Name *</Label>
              <Input
                id="teamName"
                type="text"
                value={formData.teamName}
                onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                placeholder="Enter your team name"
                required
              />
            </div>

            <div>
              <Label htmlFor="numberOfMembers">Number of Team Members *</Label>
              <Select
                value={formData.numberOfMembers.toString()}
                onValueChange={(value) => updateNumberOfMembers(parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select number of members" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'Member' : 'Members'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Team Members</h3>
            {formData.members.map((member, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <h4 className="font-medium">Member {index + 1}</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Label htmlFor={`name-${index}`}>Name *</Label>
                    <Input
                      id={`name-${index}`}
                      type="text"
                      value={member.name}
                      onChange={(e) => updateMember(index, "name", e.target.value)}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor={`email-${index}`}>Email *</Label>
                    <Input
                      id={`email-${index}`}
                      type="email"
                      value={member.email}
                      onChange={(e) => updateMember(index, "email", e.target.value)}
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor={`phone-${index}`}>Phone *</Label>
                    <Input
                      id={`phone-${index}`}
                      type="tel"
                      value={member.phone}
                      onChange={(e) => updateMember(index, "phone", e.target.value)}
                      placeholder="Phone number"
                      required
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 border border-destructive rounded-lg">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="p-3 bg-green-100 border border-green-400 rounded-lg">
              <p className="text-green-800 text-sm">{success}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
            disabled={isLoading}
          >
            {isLoading ? "Submitting Registration..." : "Register Team"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}