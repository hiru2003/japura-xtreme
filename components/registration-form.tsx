"use client"

import { useState } from "react"
import { collection, addDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { AlertCircle, CheckCircle, Info } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface TeamMember {
  name: string
  email: string
  phone: string
  yearOfDegree: string
}

interface RegistrationData {
  teamName: string
  universityName: string
  facultyName: string
  numberOfMembers: number
  members: TeamMember[]
}

// Demo universities - you can replace these with actual Sri Lankan universities
const universities = [
  "University of Sri Jayewardenepura",
  "University of Colombo",
  "University of Peradeniya",
  "University of Moratuwa",
  "University of Kelaniya",
  "University of Jaffna",
  "University of Ruhuna",
  "University of Eastern",
  "University of Sabaragamuwa",
  "University of Wayamba",
  "University of Uva Wellassa",
  "Open University of Sri Lanka",
  "Other"
]

// Demo faculties - you can customize these
const faculties = [
  "Faculty of Engineering",
  "Faculty of Science",
  "Faculty of Technology",
  "Faculty of Computing",
  "Faculty of Information Technology",
  "Faculty of Applied Sciences",
  "Faculty of Management Studies",
  "Faculty of Arts",
  "Faculty of Medicine",
  "Faculty of Agriculture",
  "Other"
]

const yearsOfDegree = ["1st Year", "2nd Year", "3rd Year", "4th Year"]

export function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationData>({
    teamName: "",
    universityName: "",
    facultyName: "",
    numberOfMembers: 1,
    members: [{ name: "", email: "", phone: "", yearOfDegree: "" }]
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
        phone: formData.members[i]?.phone || "",
        yearOfDegree: formData.members[i]?.yearOfDegree || ""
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

    // Check university and faculty
    if (!formData.universityName) {
      return "University name is required"
    }
    if (!formData.facultyName) {
      return "Faculty name is required"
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
      if (!member.yearOfDegree) {
        return `Member ${i + 1} year of degree is required`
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
        universityName: formData.universityName,
        facultyName: formData.facultyName,
        numberOfMembers: formData.numberOfMembers,
        members: formData.members.map(member => ({
          name: member.name.trim(),
          email: member.email.trim().toLowerCase(),
          phone: member.phone.trim(),
          yearOfDegree: member.yearOfDegree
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
        universityName: "",
        facultyName: "",
        numberOfMembers: 1,
        members: [{ name: "", email: "", phone: "", yearOfDegree: "" }]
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
    <div className="w-full max-w-4xl mx-auto p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="w-full bg-card/80 backdrop-blur-sm border-accent/20">
          <CardHeader className="text-center pb-8">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <CardTitle className="text-3xl md:text-4xl font-bold text-glow mb-2">
                Team Registration
              </CardTitle>
            </motion.div>
            <CardDescription className="text-lg text-muted-foreground">
              Join the ultimate coding challenge and prove your skills
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Team Information Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-accent mb-2">Team Information</h3>
                  <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="teamName" className="text-sm font-medium">
                      Team Name *
                    </Label>
                                         <Input
                       id="teamName"
                       type="text"
                       value={formData.teamName}
                       onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                       placeholder="Enter your team name"
                       className="h-12 text-base border border-border focus:border-accent"
                       required
                     />
                    <Alert className="bg-blue-50 border-blue-200">
                      <Info className="h-4 w-4 text-blue-600" />
                      <AlertDescription className="text-blue-800 text-xs">
                        Team name must match your HackerRank account name
                      </AlertDescription>
                    </Alert>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="numberOfMembers" className="text-sm font-medium">
                      Number of Members *
                    </Label>
                                         <Select
                       value={formData.numberOfMembers.toString()}
                       onValueChange={(value) => updateNumberOfMembers(parseInt(value))}
                     >
                       <SelectTrigger className="h-12 text-base border border-border focus:border-accent">
                         <SelectValue placeholder="Select number of members" />
                       </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? 'Member' : 'Members'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="university" className="text-sm font-medium">
                      University *
                    </Label>
                                         <Select
                       value={formData.universityName}
                       onValueChange={(value) => setFormData({ ...formData, universityName: value })}
                     >
                       <SelectTrigger className="h-12 text-base border border-border focus:border-accent">
                         <SelectValue placeholder="Select your university" />
                       </SelectTrigger>
                      <SelectContent>
                        {universities.map((university) => (
                          <SelectItem key={university} value={university}>
                            {university}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="faculty" className="text-sm font-medium">
                      Faculty *
                    </Label>
                                         <Select
                       value={formData.facultyName}
                       onValueChange={(value) => setFormData({ ...formData, facultyName: value })}
                     >
                       <SelectTrigger className="h-12 text-base border border-border focus:border-accent">
                         <SelectValue placeholder="Select your faculty" />
                       </SelectTrigger>
                      <SelectContent>
                        {faculties.map((faculty) => (
                          <SelectItem key={faculty} value={faculty}>
                            {faculty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>

              {/* Team Members Section */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-accent mb-2">Team Members</h3>
                  <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {formData.members.map((member, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                      className="p-6 border border-accent/20 rounded-xl bg-card/50 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-semibold">
                          {index + 1}
                        </div>
                        <h4 className="text-lg font-semibold text-foreground">
                          Member {index + 1}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`name-${index}`} className="text-sm font-medium">
                            Full Name *
                          </Label>
                                                     <Input
                             id={`name-${index}`}
                             type="text"
                             value={member.name}
                             onChange={(e) => updateMember(index, "name", e.target.value)}
                             placeholder="Enter full name"
                             className="h-11 border border-border focus:border-accent"
                             required
                           />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`email-${index}`} className="text-sm font-medium">
                            Email *
                          </Label>
                                                     <Input
                             id={`email-${index}`}
                             type="email"
                             value={member.email}
                             onChange={(e) => updateMember(index, "email", e.target.value)}
                             placeholder="email@example.com"
                             className="h-11 border border-border focus:border-accent"
                             required
                           />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`phone-${index}`} className="text-sm font-medium">
                            Phone Number *
                          </Label>
                                                     <Input
                             id={`phone-${index}`}
                             type="tel"
                             value={member.phone}
                             onChange={(e) => updateMember(index, "phone", e.target.value)}
                             placeholder="+94 xx xxxx xxx"
                             className="h-11 border border-border focus:border-accent"
                             required
                           />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`year-${index}`} className="text-sm font-medium">
                            Year of Degree *
                          </Label>
                                                     <Select
                             value={member.yearOfDegree}
                             onValueChange={(value) => updateMember(index, "yearOfDegree", value)}
                           >
                             <SelectTrigger className="h-11 border border-border focus:border-accent">
                               <SelectValue placeholder="Select year" />
                             </SelectTrigger>
                            <SelectContent>
                              {yearsOfDegree.map((year) => (
                                <SelectItem key={year} value={year}>
                                  {year}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Error and Success Messages */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Alert className="border-destructive bg-destructive/10">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <AlertDescription className="text-destructive">
                      {error}
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Alert className="border-green-500 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      {success}
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="pt-4"
              >
                <Button
                  type="submit"
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting Registration...
                    </div>
                  ) : (
                    "Register Team"
                  )}
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}