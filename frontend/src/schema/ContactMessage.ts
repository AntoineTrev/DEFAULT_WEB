import BaseModel, { type BaseProps } from './BaseModel'

export interface ContactMessageProps extends BaseProps {
    name: string
    email: string
    message: string
    read: boolean
}

class ContactMessage extends BaseModel<ContactMessageProps> {
    static collection = 'messages'
    static searchableFields = ['name', 'email', 'message']

    name!: string
    email!: string
    message!: string
    read!: boolean
}

export default ContactMessage
