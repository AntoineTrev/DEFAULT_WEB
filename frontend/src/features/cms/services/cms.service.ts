import type { RecordModel } from 'pocketbase'
import { pb } from '@/services/pocketbase'
import { DEFAULT_PROFILE } from '../defaults'
import type {
    CmsCollection,
    ContactInput,
    ContactMessage,
    ContentCollection,
    Education,
    Experience,
    Profile,
    Skill,
    Technology,
} from '../types'

type ContentRecord = Technology | Skill | Experience | Education

const SYSTEM_FIELDS = new Set(['id', 'created', 'updated', 'collectionId', 'collectionName', 'photo'])

function contentQuery(collection: ContentCollection, publicOnly: boolean) {
    const query: { sort: string; filter?: string } = { sort: 'sort,created' }
    if (publicOnly) query.filter = 'visible = true'
    return pb.collection(collection).getFullList<ContentRecord>(query)
}

export async function getProfile(): Promise<Profile> {
    const result = await pb.collection('profile').getList<Profile>(1, 1, { sort: 'created' })
    return result.items[0] ?? DEFAULT_PROFILE
}

export function listTechnologies(publicOnly = true): Promise<Technology[]> {
    return contentQuery('technologies', publicOnly) as Promise<Technology[]>
}

export function listSkills(publicOnly = true): Promise<Skill[]> {
    return contentQuery('skills', publicOnly) as Promise<Skill[]>
}

export function listExperiences(publicOnly = true): Promise<Experience[]> {
    return contentQuery('experiences', publicOnly) as Promise<Experience[]>
}

export function listEducation(publicOnly = true): Promise<Education[]> {
    return contentQuery('education', publicOnly) as Promise<Education[]>
}

export async function listMessages(): Promise<ContactMessage[]> {
    return pb.collection('messages').getFullList<ContactMessage>({ sort: '-created' })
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
    return profile.id
        ? pb.collection('profile').update<Profile>(profile.id, data)
        : pb.collection('profile').create<Profile>(data)
}

export async function uploadProfilePhoto(id: string, file: File): Promise<Profile> {
    const form = new FormData()
    form.append('photo', file)
    return pb.collection('profile').update<Profile>(id, form)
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

export function createContent<T extends ContentRecord>(
    collection: ContentCollection,
    data: Record<string, unknown>,
): Promise<T> {
    return pb.collection(collection).create<T>(data) as Promise<T>
}

export function updateContent<T extends ContentRecord>(
    collection: ContentCollection,
    id: string,
    data: Record<string, unknown>,
): Promise<T> {
    return pb.collection(collection).update<T>(id, data) as Promise<T>
}

export async function deleteContent(collection: ContentCollection, id: string): Promise<void> {
    await pb.collection(collection).delete(id)
}

export function createMessage(input: ContactInput): Promise<ContactMessage> {
    return pb.collection('messages').create<ContactMessage>({
        name: input.name.trim(),
        email: input.email.trim(),
        message: input.message.trim(),
        read: false,
    })
}

export async function setMessageRead(id: string, read: boolean): Promise<ContactMessage> {
    return pb.collection('messages').update<ContactMessage>(id, { read })
}

export async function deleteMessage(id: string): Promise<void> {
    await pb.collection('messages').delete(id)
}
