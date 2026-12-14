import BaseModel, { type BaseProps } from './BaseModel'

export interface TechnologyProps extends BaseProps {
    name: string
    icon: string
    sort: number
    visible: boolean
}

class Technology extends BaseModel<TechnologyProps> {
    static collection = 'technologies'
    static searchableFields = ['name']

    name!: string
    icon!: string
    sort!: number
    visible!: boolean
}

export default Technology
