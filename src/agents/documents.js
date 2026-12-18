import {arr,obj,str,summary} from '../core/input.js'
export function documents(input){
 const names=new Set(arr(input.files,'files').map(v=>str(v,'file name',220).toLowerCase()))
 const service=str(input.service,'service',200)
 const findings=arr(input.requirements,'requirements',60).map(x=>{
  obj(x,'requirement');const name=str(x.name,'document',200);const filename=str(x.filename,'expected filename',220)
  const present=names.has(filename.toLowerCase())
  const source=typeof x.source==='string'&&x.source.startsWith('https://egov.kz/')?x.source:''
  return {title:name,detail:filename+(source?' · '+source:''),status:present?'ready':'missing'}
 })
 return summary(service,{Required:findings.length,Matched:findings.filter(f=>f.status==='ready').length},findings,'Matches file names only, not file contents. Verify the current requirements with the official service before submitting.')
}
