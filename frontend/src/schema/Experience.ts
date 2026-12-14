import BaseModel, { type BaseProps } from './BaseModel'

export interface ExperienceProps extends BaseProps {
    period: string
    role: string
    company: string
    description: string
    tags: string[] | null
    sort: number
    visible: boolean
}

class Experience extends BaseModel<ExperienceProps> {
    static collection = 'experiences'
    static searchableFields = ['role', 'company', 'description']

    period!: string
    role!: string
    company!: string
    description!: string
    tags!: string[] | null
    sort!: number
    visible!: boolean
}

export default Experience
