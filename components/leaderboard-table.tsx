"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Team {
  id: string
  teamName: string
  university: string
  track: string
  score: number
  lastSubmission: Date
  members: number
  status: "active" | "submitted" | "disqualified"
}

export function LeaderboardTable() {
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Create sample data for demonstration
    const sampleTeams: Team[] = [
      {
        id: "1",
        teamName: "Dark Knights",
        university: "University of Sri Jayewardenepura",
        track: "Web Development",
        score: 2850,
        lastSubmission: new Date(),
        members: 4,
        status: "active",
      },
      {
        id: "2",
        teamName: "Gotham Coders!",
        university: "University of Colombo",
        track: "AI/ML Innovation",
        score: 2720,
        lastSubmission: new Date(),
        members: 3,
        status: "submitted",
      },
      {
        id: "3",
        teamName: "Wayne Enterprises!",
        university: "SLIIT",
        track: "Cybersecurity",
        score: 2680,
        lastSubmission: new Date(),
        members: 4,
        status: "active",
      },
      {
        id: "4",
        teamName: "Shadow Developers",
        university: "University of Moratuwa",
        track: "Mobile Development",
        score: 2540,
        lastSubmission: new Date(),
        members: 3,
        status: "active",
      },
      {
        id: "5",
        teamName: "Bat Signal",
        university: "NSBM",
        track: "Web Development",
        score: 2420,
        lastSubmission: new Date(),
        members: 4,
        status: "submitted",
      },
      {
        id: "6",
        teamName: "Digital Vigilantes",
        university: "University of Sri Jayewardenepura",
        track: "AI/ML Innovation",
        score: 2380,
        lastSubmission: new Date(),
        members: 2,
        status: "active",
      },
      {
        id: "7",
        teamName: "Code Crusaders",
        university: "University of Kelaniya",
        track: "Cybersecurity",
        score: 2290,
        lastSubmission: new Date(),
        members: 4,
        status: "active",
      },
      {
        id: "8",
        teamName: "Arkham Architects",
        university: "IIT",
        track: "Mobile Development",
        score: 2180,
        lastSubmission: new Date(),
        members: 3,
        status: "submitted",
      },
    ]

    // Simulate real-time updates
    setTeams(sampleTeams)
    setLoading(false)

    // In a real implementation, you would use:
    // const q = query(collection(db, "leaderboard"), orderBy("score", "desc"))
    // const unsubscribe = onSnapshot(q, (querySnapshot) => {
    //   const teamsData: Team[] = []
    //   querySnapshot.forEach((doc) => {
    //     teamsData.push({ id: doc.id, ...doc.data() } as Team)
    //   })
    //   setTeams(teamsData)
    //   setLoading(false)
    // })
    // return () => unsubscribe()
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return "🏆"
      case 2:
        return "🥈"
      case 3:
        return "🥉"
      default:
        return `#${rank}`
    }
  }

  const getRankGlow = (rank: number) => {
    switch (rank) {
      case 1:
        return "shadow-lg shadow-[oklch(0.72_0.17_58)/0.5] border-[oklch(0.72_0.17_58)/0.5]"
      case 2:
        return "shadow-lg shadow-gray-400/50 border-gray-400/50"
      case 3:
        return "shadow-lg shadow-orange-500/50 border-orange-500/50"
      default:
        return "border-accent/20"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      case "submitted":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "disqualified":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      default:
        return "bg-accent/20 text-accent border-accent/50"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <motion.div
          className="text-4xl text-accent"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          ⚡
        </motion.div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {teams.map((team, index) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <Card
              className={`p-6 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-accent/50 ${getRankGlow(
                index + 1,
              )}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  {/* Rank */}
                  <motion.div
                    className="text-3xl font-bold min-w-[60px] text-center"
                    animate={
                      index < 3
                        ? {
                            textShadow: ["0 0 10px currentColor", "0 0 20px currentColor", "0 0 10px currentColor"],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {getRankIcon(index + 1)}
                  </motion.div>

                  {/* Team Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-foreground">{team.teamName}</h3>
                      <Badge className={getStatusColor(team.status)}>{team.status}</Badge>
                    </div>
                    <p className="text-muted-foreground text-sm mb-1">{team.university}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <span className="text-accent">🎯</span>
                        {team.track}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-accent">👥</span>
                        {team.members} members
                      </span>
                    </div>
                  </div>
                </div>

                {/* Score */}
                <div className="text-right">
                  <motion.div
                    className="text-3xl font-bold text-accent"
                    animate={
                      index < 3
                        ? {
                            scale: [1, 1.1, 1],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 1 }}
                  >
                    {team.score.toLocaleString()}
                  </motion.div>
                  <p className="text-sm text-muted-foreground">points</p>
                </div>
              </div>

              {/* Animated progress bar for top 3 */}
              {index < 3 && (
                <motion.div
                  className="mt-4 h-1 bg-accent/20 rounded-full overflow-hidden"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent to-accent/50"
                    initial={{ width: 0 }}
                    animate={{ width: `${(team.score / teams[0].score) * 100}%` }}
                    transition={{ delay: 1 + index * 0.2, duration: 1.5, ease: "easeOut" }}
                  />
                </motion.div>
              )}
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
