"use client"

import { useEffect, useState } from "react"
import type {
  EntityProfile,
  Opportunity,
  Project,
  ChecklistItem,
  DocumentItem,
  LogEvent,
} from "@/src/types"
import { computeMatchScore, computeProjectRisk } from "@/src/lib/logic"

// Import JSON data
import entityProfileData from "@/src/mock/entity-profile.json"
import opportunitiesData from "@/src/mock/opportunities.json"
import projectsData from "@/src/mock/projects.json"
import checklistsData from "@/src/mock/checklists.json"
import documentsData from "@/src/mock/documents.json"
import logEventsData from "@/src/mock/log-events.json"

export function useData() {
  const [entityProfile, setEntityProfile] = useState<EntityProfile | null>(null)
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [checklists, setChecklists] = useState<ChecklistItem[]>([])
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [logEvents, setLogEvents] = useState<LogEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = () => {
      // Load entity profile
      const profile = entityProfileData as EntityProfile
      setEntityProfile(profile)

      // Load opportunities and compute match scores
      const opps = (opportunitiesData as Opportunity[]).map((opp) => ({
        ...opp,
        matchScore: computeMatchScore(opp, profile),
      }))
      setOpportunities(opps)

      // Load projects from localStorage or base data
      const storedProjects = localStorage.getItem("mm_projects")
      const baseProjects = storedProjects
        ? JSON.parse(storedProjects)
        : projectsData

      // Load checklists from localStorage or base data
      let allChecklists: ChecklistItem[] = []
      baseProjects.forEach((project: Project) => {
        const storedChecklist = localStorage.getItem(
          `mm_checklist_${project.id}`
        )
        const projectChecklists = storedChecklist
          ? JSON.parse(storedChecklist)
          : (checklistsData as ChecklistItem[]).filter(
              (item) => item.projectId === project.id
            )
        allChecklists = [...allChecklists, ...projectChecklists]
      })
      setChecklists(allChecklists)

      // Compute risk levels for projects
      const projectsWithRisk = baseProjects.map((project: Project) => ({
        ...project,
        riskLevel: computeProjectRisk(project, allChecklists),
      }))
      setProjects(projectsWithRisk)

      // Load documents
      setDocuments(documentsData as DocumentItem[])

      // Load log events from localStorage or base data
      let allLogs: LogEvent[] = []
      baseProjects.forEach((project: Project) => {
        const storedLogs = localStorage.getItem(`mm_log_${project.id}`)
        const projectLogs = storedLogs
          ? JSON.parse(storedLogs)
          : (logEventsData as LogEvent[]).filter(
              (log) => log.projectId === project.id
            )
        allLogs = [...allLogs, ...projectLogs]
      })
      setLogEvents(allLogs)

      setLoading(false)
    }

    loadData()

    // Listen for storage changes (for reset demo)
    const handleStorageChange = () => {
      loadData()
    }
    window.addEventListener("storage", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
    }
  }, [])

  const refreshData = () => {
    if (!entityProfile) return

    // Refresh projects
    const storedProjects = localStorage.getItem("mm_projects")
    const baseProjects = storedProjects
      ? JSON.parse(storedProjects)
      : projectsData

    // Refresh checklists
    let allChecklists: ChecklistItem[] = []
    baseProjects.forEach((project: Project) => {
      const storedChecklist = localStorage.getItem(`mm_checklist_${project.id}`)
      const projectChecklists = storedChecklist
        ? JSON.parse(storedChecklist)
        : (checklistsData as ChecklistItem[]).filter(
            (item) => item.projectId === project.id
          )
      allChecklists = [...allChecklists, ...projectChecklists]
    })
    setChecklists(allChecklists)

    // Recompute risk levels
    const projectsWithRisk = baseProjects.map((project: Project) => ({
      ...project,
      riskLevel: computeProjectRisk(project, allChecklists),
    }))
    setProjects(projectsWithRisk)

    // Refresh logs
    let allLogs: LogEvent[] = []
    baseProjects.forEach((project: Project) => {
      const storedLogs = localStorage.getItem(`mm_log_${project.id}`)
      const projectLogs = storedLogs
        ? JSON.parse(storedLogs)
        : (logEventsData as LogEvent[]).filter(
            (log) => log.projectId === project.id
          )
      allLogs = [...allLogs, ...projectLogs]
    })
    setLogEvents(allLogs)
  }

  return {
    entityProfile,
    opportunities,
    projects,
    checklists,
    documents,
    logEvents,
    loading,
    refreshData,
  }
}
