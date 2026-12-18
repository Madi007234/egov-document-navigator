import {InputError,obj} from './input.js'
import {documents} from '../agents/documents.js'
const rows=[
 ['documents','Document Navigator','Daily life','Check an application pack against a supplied service checklist.','▤',documents]
]
export const agents=rows.map(([id,name,category,description,icon])=>({id,name,category,description,icon}))
export function run(id,input){
 if(id!==agents[0].id)throw new InputError('Unknown workflow.')
 return documents(obj(input))
}
