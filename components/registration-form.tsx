"use client"

import { useState } from "react"
import { collection, addDoc, query, where, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"
import { AlertCircle, CheckCircle, Info, MessageCircle, Users, Trophy } from "lucide-react"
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
  "SLIIT",
  "IIT",
  "KDU",
  "NIBM",
  "NSBM",
  "Horizon Campus",
  "SLTC",
  "ESOFTMETRO Campus",
  "CINEC",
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

  // Check if team name already exists in Firestore
  const checkTeamNameExists = async (teamName: string): Promise<boolean> => {
    try {
      if (!db) {
        throw new Error("Firestore database not available")
      }

      console.log("🔍 Checking for team name:", teamName.trim())
      console.log("📊 Database instance:", db)
      
      const teamsRef = collection(db, "team-registrations")
      const q = query(teamsRef, where("teamName", "==", teamName.trim()))
      
      console.log("🔍 Query created:", q)
      console.log("🔍 Executing query...")
      
      const querySnapshot = await getDocs(q)
      
      console.log("🔍 Query result:", querySnapshot)
      console.log("🔍 Number of documents found:", querySnapshot.size)
      console.log("🔍 Documents:", querySnapshot.docs.map(doc => ({ id: doc.id, data: doc.data() })))
      
      const exists = !querySnapshot.empty
      console.log("🔍 Team name exists:", exists)
      
      return exists
    } catch (error) {
      console.error("❌ Error checking team name:", error)
      // If there's an error checking, we'll block the submission
      // This prevents duplicate registrations when we can't verify
      throw new Error("Unable to verify team name uniqueness. Please try again.")
    }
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

      // Check if team name already exists
      console.log("🚀 Starting team name duplicate check...")
      const teamNameExists = await checkTeamNameExists(formData.teamName)
      console.log("🚀 Duplicate check result:", teamNameExists)
      
      if (teamNameExists) {
        console.log("❌ Duplicate team name found, stopping submission")
        setError("Team name already registered. Please choose another.")
        setIsLoading(false)
        return
      }
      
      console.log("✅ Team name is unique, proceeding with registration")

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

      setSuccess(`Registration successful! Your team "${formData.teamName}" has been registered.`)
      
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
                                         <div className="inline-flex items-center gap-2 rounded-lg bg-black/80 border border-accent/30 px-3 py-2 backdrop-blur-sm shadow-lg">
                       <Info className="h-4 w-4 text-accent" />
                       <div className="text-xs">
                         <p className="font-medium text-white">
                           Team name must match your HackerRank account name
                         </p>
                       </div>
                     </div>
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
                    <Input
                      id="faculty"
                      type="text"
                      value={formData.facultyName}
                      onChange={(e) => setFormData({ ...formData, facultyName: e.target.value })}
                      placeholder="Enter your faculty name"
                      className="h-12 text-base border border-border focus:border-accent"
                      required
                    />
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
                  className="space-y-4"
                >
                  {/* Success Message */}
                  <Alert className="border-green-500 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      {success}
                    </AlertDescription>
                  </Alert>

                                     {/* WhatsApp Group Invitation */}
                   <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.2, duration: 0.5 }}
                     className="relative overflow-hidden rounded-xl border-2 border-accent/30 bg-gradient-to-br from-black/90 via-gray-900/90 to-black/90 p-6 shadow-2xl backdrop-blur-sm"
                   >
                     {/* Background Pattern */}
                     <div className="absolute inset-0 opacity-10">
                       <div className="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-accent"></div>
                       <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-accent/60"></div>
                     </div>

                     <div className="relative z-10 text-center">
                       {/* Header */}
                       <div className="mb-4 flex items-center justify-center gap-3">
                         <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
                           <MessageCircle className="h-6 w-6 text-accent" />
                         </div>
                         <div>
                           <h3 className="text-lg font-bold text-white">
                             🎉 Welcome to J'puraXtreme 2.0!
                           </h3>
                           <p className="text-sm text-accent/80">
                             Join our exclusive WhatsApp community
                           </p>
                         </div>
                       </div>

                       {/* Benefits */}
                       <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                         <div className="flex flex-col items-center gap-2">
                           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
                             <Users className="h-5 w-5 text-accent" />
                           </div>
                           <p className="text-xs font-medium text-gray-300">
                             Connect with<br />fellow participants
                           </p>
                         </div>
                         <div className="flex flex-col items-center gap-2">
                           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
                             <MessageCircle className="h-5 w-5 text-accent" />
                           </div>
                           <p className="text-xs font-medium text-gray-300">
                             Get real-time<br />updates & announcements
                           </p>
                         </div>
                         <div className="flex flex-col items-center gap-2">
                           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 border border-accent/30">
                             <Trophy className="h-5 w-5 text-accent" />
                           </div>
                           <p className="text-xs font-medium text-gray-300">
                             Share strategies<br />& tips
                           </p>
                         </div>
                       </div>

                       {/* WhatsApp Button */}
                       <motion.a
                         href="https://chat.whatsapp.com/FjeQrU4CDTzFL2BDBaTPrX?mode=ac_t"
                         target="_blank"
                         rel="noopener noreferrer"
                         className="group inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-black font-bold shadow-lg transition-all duration-300 hover:bg-accent/80 hover:shadow-xl hover:scale-105 border border-accent/50"
                         whileHover={{ scale: 1.05 }}
                         whileTap={{ scale: 0.95 }}
                       >
                         <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20">
                           <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                           </svg>
                         </div>
                         <span className="font-semibold">Join WhatsApp Group</span>
                         <motion.div
                           animate={{ x: [0, 4, 0] }}
                           transition={{ duration: 1.5, repeat: Infinity }}
                           className="text-black/70"
                         >
                           →
                         </motion.div>
                       </motion.a>

                       {/* Additional Info */}
                       <p className="mt-4 text-xs text-gray-400">
                         📱 Click the button above to join our exclusive community!<br />
                         💬 Stay updated with event announcements, coding challenges, and more!
                       </p>
                     </div>
                   </motion.div>
                </motion.div>
              )}
                             {/* WhatsApp Group Caption */}
               <motion.div
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.8, duration: 0.5 }}
                   className="mt-6 text-center"
                 >
                   <div className="inline-flex items-center gap-2 rounded-lg bg-black/80 border border-accent/30 px-4 py-3 backdrop-blur-sm shadow-lg">
                     <MessageCircle className="h-5 w-5 text-accent" />
                     <div className="text-sm">
                       <p className="font-medium text-white">
                         📱 Join Our WhatsApp Community After Registration
                       </p>
                       <p className="text-accent/80 text-xs mt-1">
                         Link will be provided after successful registration
                       </p>
                     </div>
                   </div>
                 </motion.div>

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