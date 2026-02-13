export interface Domain {
  id: string
  name: string
  emoji: string
  color: string
  description: string
  definition: string
  artifacts: string[]
  examples: string[]
  useCases: UseCase[]
}

export interface UseCase {
  title: string
  description: string
  artifacts: string[]
}

export interface AdmPhase {
  id: string
  name: string
  description: string
  keyActivities: string[]
  outputs: string[]
}

export interface DocumentTemplate {
  id: string
  title: string
  domain: string
  description: string
  content: string
}