import BaseModel, { type BaseProps } from './BaseModel'

export interface ProfileProps extends BaseProps {
    greeting: string
    displayName: string
    tagline: string
    bio: string
    photo: string
    photoUrl: string
    email: string
    location: string
    availability: string
    cvUrl: string
    github: string
    linkedin: string
    twitter: string
    yearsExperience: number
    projectsCount: number
}

class Profile extends BaseModel<ProfileProps> {
    static collection = 'profile'
    static searchableFields = ['displayName', 'email']

    greeting!: string
    displayName!: string
    tagline!: string
    bio!: string
    photo!: string
    photoUrl!: string
    email!: string
    location!: string
    availability!: string
    cvUrl!: string
    github!: string
    linkedin!: string
    twitter!: string
    yearsExperience!: number
    projectsCount!: number
}

export default Profile
