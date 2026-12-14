import type { RecordModel } from 'pocketbase'
import { pb } from '@/services/pocketbase'
import { DEFAULT_PROFILE } from '../defaults'
import Education from '@/schema/Education'
import Experience from '@/schema/Experience'
import ContactMessageModel from '@/schema/ContactMessage'
import ProfileModel from '@/schema/Profile'
import Skill from '@/schema/Skill'
import Technology from '@/schema/Technology'
import type {
    CmsCollection,
    ContactInput,
    ContactMessage,
    ContentCollection,
    Education as EducationType,
    Experience as ExperienceType,
    Profile,
    Skill as SkillType,
    Technology as TechnologyType,
} from '../types'

type ContentRecord = TechnologyType | SkillType | ExperienceType | EducationType

const SYSTEM_FIELDS = new Set(['id', 'created', 'updated', 'collectionId', 'collectionName', 'photo'])

const contentModel = {
    technologies: Technology,
    skills: Skill,
    experiences: Experience,
    education: Education,
} as const

function contentQuery(collection: ContentCollection, publicOnly: boolean) {
    const query: { sort: string; filter?: string } = { sort: 'sort,created' }
    if (publicOnly) query.filter = 'visible = true'
    const model = contentModel[collection]
    return pb
        .collection(collection)
        .getFullList(query)
        .then(items => items.map(r => model.hydrate(r as Record<string, unknown>)) as ContentRecord[])
}

export async function getProfile(): Promise<Profile> {
    const result = await pb.collection('profile').getList(1, 1, { sort: 'created' })
    const record = result.items[0]
    return record
        ? (ProfileModel.hydrate(record as unknown as Record<string, unknown>) as unknown as Profile)
        : DEFAULT_PROFILE
}

export function listTechnologies(publicOnly = true): Promise<TechnologyType[]> {
    return contentQuery('technologies', publicOnly) as Promise<TechnologyType[]>
}

export function listSkills(publicOnly = true): Promise<SkillType[]> {
    return contentQuery('skills', publicOnly) as Promise<SkillType[]>
}

export function listExperiences(publicOnly = true): Promise<ExperienceType[]> {
    return contentQuery('experiences', publicOnly) as Promise<ExperienceType[]>
}

export function listEducation(publicOnly = true): Promise<EducationType[]> {
    return contentQuery('education', publicOnly) as Promise<EducationType[]>
}

export async function listMessages(): Promise<ContactMessage[]> {
    const items = await pb.collection('messages').getFullList({ sort: '-created' })
    return items.map(
        r => ContactMessageModel.hydrate(r as unknown as Record<string, unknown>) as unknown as ContactMessage,
    )
}

export async function countRecords(collection: CmsCollection, filter = ''): Promise<number> {
    const result = await pb.collection(collection).getList(1, 1, { filter })
    return result.totalItems
}

export async function saveProfile(profile: Partial<Profile>): Promise<Profile> {
    const data: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(profile)) {
        if (!SYSTEM_FIELDS.has(key)) data[key] = value
    }
    const record = profile.id
        ? await pb.collection('profile').update(profile.id, data)
        : await pb.collection('profile').create(data)
    return ProfileModel.hydrate(record as unknown as Record<string, unknown>) as unknown as Profile
}

export async function uploadProfilePhoto(id: string, file: File): Promise<Profile> {
    const form = new FormData()
    form.append('photo', file)
    const record = await pb.collection('profile').update(id, form)
    return ProfileModel.hydrate(record as unknown as Record<string, unknown>) as unknown as Profile
}

export function profilePhotoUrl(profile: Profile | null | undefined): string {
    if (!profile) return ''
    if (profile.photo) {
        try {
            return pb.files.getURL(profile as unknown as RecordModel, profile.photo, { thumb: '380x380' })
        } catch {
            // A malformed record must not break the public page.
        }
    }
    return profile.photoUrl ?? ''
}

export async function createContent(
    collection: ContentCollection,
    data: Record<string, unknown>,
): Promise<ContentRecord> {
    const record = await pb.collection(collection).create(data)
    return contentModel[collection].hydrate(record as unknown as Record<string, unknown>) as ContentRecord
}

export async function updateContent(
    collection: ContentCollection,
    id: string,
    data: Record<string, unknown>,
): Promise<ContentRecord> {
    const record = await pb.collection(collection).update(id, data)
    return contentModel[collection].hydrate(record as unknown as Record<string, unknown>) as ContentRecord
}

export async function deleteContent(collection: ContentCollection, id: string): Promise<void> {
    await pb.collection(collection).delete(id)
}

export async function createMessage(input: ContactInput): Promise<ContactMessage> {
    const record = await pb.collection('messages').create({
        name: input.name.trim(),
        email: input.email.trim(),
        message: input.message.trim(),
        read: false,
    })
    return ContactMessageModel.hydrate(record as unknown as Record<string, unknown>) as unknown as ContactMessage
}

export async function setMessageRead(id: string, read: boolean): Promise<ContactMessage> {
    const record = await pb.collection('messages').update(id, { read })
    return ContactMessageModel.hydrate(record as unknown as Record<string, unknown>) as unknown as ContactMessage
}

export async function deleteMessage(id: string): Promise<void> {
    await pb.collection('messages').delete(id)
}
