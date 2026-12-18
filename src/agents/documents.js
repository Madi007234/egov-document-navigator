import {arr,obj,str,summary,num,InputError} from '../core/input.js'
export function documents(input){
 const files=arr(input.files,'files').map(v=>{
  if(typeof v==='string')return {name:str(v,'file name',220)}
  obj(v,'file metadata')
  return {name:str(v.name,'file name',220),sizeBytes:v.sizeBytes===undefined?undefined:num(v.sizeBytes,'sizeBytes')}
 })
 const byName=new Map()
 for(const file of files){
  const key=file.name.toLowerCase()
  if(!byName.has(key))byName.set(key,[])
  byName.get(key).push(file)
 }
 const service=str(input.service,'service',200)
 const findings=arr(input.requirements,'requirements',60).map(x=>{
  obj(x,'requirement');const name=str(x.name,'document',200);const filename=str(x.filename,'expected filename',220)
  const candidates=byName.get(filename.toLowerCase())||[]
  const max=x.maxBytes===undefined?undefined:num(x.maxBytes,'maxBytes',1)
  const extensions=x.extensions===undefined?[]:arr(x.extensions,'extensions',12).map(value=>{
   const ext=str(value,'extension',12).replace(/^\./,'').toLowerCase()
   if(!/^[a-z0-9]+$/.test(ext))throw new InputError('Extensions must be letters or digits.')
   return ext
  })
  const ext=filename.includes('.')?filename.split('.').at(-1).toLowerCase():''
  let status='ready', action=''
  if(!candidates.length){status='missing';action='Add the expected file.'}
  else if(extensions.length&&!extensions.includes(ext)){status='review';action='Confirm allowed extensions: '+extensions.join(', ')+'.'}
  else if(max!==undefined&&!candidates.some(f=>f.sizeBytes!==undefined&&f.sizeBytes<=max)){
   status='review'
   action=candidates.some(f=>f.sizeBytes===undefined)?'Select the local file to verify its size.':'Use a file no larger than '+max+' bytes.'
  }
  const source=typeof x.source==='string'&&x.source.startsWith('https://egov.kz/')?x.source:''
  return {title:name,detail:filename+(source?' · '+source:''),status, ...(action?{action}:{})}
 })
 return summary(service,{Required:findings.length,Matched:findings.filter(f=>f.status==='ready').length},findings,'Checks names and optional extension/size rules, never file contents. Verify the current requirements with the official service before submitting.')
}
