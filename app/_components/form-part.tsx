import { Field } from "../_interfaces/form.interface"
import LabelField from "./label-field"


function FormPart ({ title , fields }: { title: string, fields: Array<Field>}) {
    return(
        <section>
            <h3>{title}</h3>
            <section>
                {fields.map((fd: Field , index: number) => <LabelField {...fd} key={index} />)}
            </section>
        </section>
    )
}

export default FormPart