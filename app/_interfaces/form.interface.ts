interface Option {
    id: string; 
    name: string;
    checked?: boolean
}


interface Text {
    id: string;
    label: string;
    placeholder?: string 
    rows?: number
    cols?: number
    resizable?: boolean
}

type Input = Text & { accept?: string, type?: 'email' | 'password' }

type Type = 'radio' | 'checkbox' | 'textarea' | 'file'

type Field = { type:Type ,text: Text, input: Input, options: Option[] }

export type { Input, Text, Option, Type, Field }

