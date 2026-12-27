import {readFileSync} from 'node:fs'
const release=JSON.parse(readFileSync(new URL('./release.json',import.meta.url)))
const token=process.env.VERCEL_TOKEN
if(!token) throw Error('Set VERCEL_TOKEN to create a preview')
const files=release.files.map(({file,sha,size,local})=>local
  ? {file,data:readFileSync(new URL('./web/'+file,import.meta.url),'base64'),encoding:'base64'}
  : {file,sha,size})
const res=await fetch('https://api.vercel.com/v13/deployments?teamId='+release.teamId,{
  method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
  body:JSON.stringify({project:release.projectId,name:'get-your-lore',files})
})
const result=await res.json()
if(!res.ok) throw Error(result.error?.message || String(res.status))
console.log('https://'+result.url)
