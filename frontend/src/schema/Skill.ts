import BaseModel, { type BaseProps } from './BaseModel'

export interface SkillProps extends BaseProps {
    title: string
    icon: string
    badge: string
    level: number
    bullets: string[] | null
    sort: number
    visible: boolean
}

class Skill extends BaseModel<SkillProps> {
    static collection = 'skills'
    static searchableFields = ['title', 'badge']

    title!: string
    icon!: string
    badge!: string
    level!: number
    bullets!: string[] | null
    sort!: number
    visible!: boolean
}

export default Skill
