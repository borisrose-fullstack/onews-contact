import { Option, Text, Input, Type } from "../_interfaces/form.interface"

function CheckboxInputWithUniqueChoice(options: Array<Option>) {
    return (
        <section>
            {options.map((opt, index) => 
                <article key={index}>
                    {! opt.checked ? <input type="checkbox" id={opt.id} name={opt.name} /> :  <input type="checkbox" id={opt.id} name={opt.name}  checked /> }
                    <label htmlFor={opt.id}>{opt.id.charAt(0).toUpperCase() + opt.id.slice(1).toLowerCase()}</label>
                </article>
            )}
        </section>
    )
}

function Textarea(text:Text) {

    return (
        <article>
            <label htmlFor="">{text.label}</label>
            <textarea className={!text.resizable ? 'resize-none' : ''} id={text.id} name={text.id} >{text.placeholder ?? ''}</textarea>
        </article>
    )

}

function RadioInput(options: Array<Option>) {
    return (
        <section>
            {options.map((opt, index) => 
                <article key={index}>
                    <input type="radio" id={opt.id} name={opt.name} value={opt.id} />
                    <label htmlFor="dewey">{opt.id.charAt(0).toUpperCase() + opt.id.slice(1).toLowerCase()}</label>
                </article>           
            )}    
        </section>
    )
}

function FileInput(input:Input) {
    return(
        <article>
            <label htmlFor={input.id}>{input.label}</label>
            <input type="file" id={input.id} name={input.id} accept={input.accept? input.accept : "image/png, image/jpeg" }/>
        </article>
    )
}

function TextInput(input:Input) {
    return (
        <article>
            <label htmlFor={input.id}>{input.label}</label>
            <input type={input.type ?? 'text'} id={input.id} name={input.id} placeholder={input.placeholder}/>
        </article>
    )
}



function LabelField({ type,text, input, options }: { type?: Type, options?: Array<Option>, text?: Text, input?: Input }) {
    switch(type){
        case 'checkbox':
            return CheckboxInputWithUniqueChoice(options as Option[]);
            break;
        case 'radio':
            return RadioInput(options as Option[]);
            break;
        case 'textarea':
            return Textarea(text as Text);
            break;
        case 'file':
            return FileInput(input as Input);
            break;
        default:
            return TextInput(input as Input)
            break; 
    }
}

export default LabelField;