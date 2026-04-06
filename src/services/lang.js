import { createContext, useContext } from 'react'

const LangContext = createContext({ lang: 'en', setLang: () => {} })
export const LangProvider = LangContext.Provider
export const useLang = () => useContext(LangContext)

const BASE = import.meta.env.VITE_API_BASE || '/api'

const getUserId = () => {
  try {
    const user = JSON.parse(localStorage.getItem('skillbridge_user'))
    if (!user?.id) throw new Error('User not authenticated')
    return user.id
  } catch {
    throw new Error('User not authenticated')
  }
}

export const api = {
  async careerPredict(skills, interests) {
    const res = await fetch(`${BASE}/ai/career-predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ skills, interests }),
    })
    return res.json()
  },
  async roadmap(goal, language) {
    const res = await fetch(`${BASE}/ai/roadmap`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goal, language, userId: getUserId() }),
    })
    return res.json()
  },
  async explain(text, mode, language) {
    const res = await fetch(`${BASE}/ai/explain`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mode, language }),
    })
    return res.json()
  },
  async resumeReview(resume) {
    const res = await fetch(`${BASE}/ai/resume-review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resume }),
    })
    return res.json()
  },
  async mockInterview(question, answer, round, role) {
    const res = await fetch(`${BASE}/ai/mock-interview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer, round, role }),
    })
    return res.json()
  },
  async getInterviewQuestion(round) {
    const res = await fetch(`${BASE}/ai/interview-question?round=${round}`)
    return res.json()
  },
  async getProgress() {
    const res = await fetch(`${BASE}/user/progress?userId=${getUserId()}`)
    return res.json()
  },
  async updateXP(xp, activity) {
    const res = await fetch(`${BASE}/user/update-xp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: getUserId(), xp, activity }),
    })
    return res.json()
  },
  async updateSkillsAndXP(xp, activity, detectedSkills) {
    const res = await fetch(`${BASE}/user/update-xp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: getUserId(), xp, activity, detectedSkills }),
    })
    return res.json()
  },
  async getGigs() {
    const res = await fetch(`${BASE}/gigs`)
    return res.json()
  },
  async getApplications() {
    const res = await fetch(`${BASE}/user/applications?userId=${getUserId()}`)
    return res.json()
  },
  async getUserGigs() {
    const res = await fetch(`${BASE}/user/gigs?userId=${getUserId()}`)
    return res.json()
  },
  async getCertificates() {
    const res = await fetch(`${BASE}/user/certificates?userId=${getUserId()}`)
    return res.json()
  },
  async getLessons() {
    const res = await fetch(`${BASE}/user/lessons?userId=${getUserId()}`)
    return res.json()
  },
  async getMessages(appId) {
    const res = await fetch(`${BASE}/user/messages/${appId}`)
    return res.json()
  },
  async getSubscriptions() {
    const res = await fetch(`${BASE}/user/subscriptions?userId=${getUserId()}`)
    return res.json()
  },
  async getAiInteractions() {
    const res = await fetch(`${BASE}/user/ai-interactions?userId=${getUserId()}`)
    return res.json()
  },
}
