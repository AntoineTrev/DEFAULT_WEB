import BaseModel, { type BaseProps } from './BaseModel'

export interface EducationProps extends BaseProps {
    period: string
    school: string
    degree: string
    description: string
    sort: number
    visible: boolean
}

class Education extends BaseModel<EducationProps> {
    static collection = 'education'
    static searchableFields = ['school', 'degree', 'description']

    period!: string
    school!: string
    degree!: string
    description!: string
    sort!: number
    visible!: boolean
}

export default Education
