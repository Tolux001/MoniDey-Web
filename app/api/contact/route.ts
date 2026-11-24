import { NextResponse } from "next/server"

export const runtime = "nodejs"
const limit = 3000
const plain = (value:unknown,max:number)=>typeof value==="string"?value.trim().slice(0,max):""

export async function POST(request:Request){
 try{
  const origin=request.headers.get("origin")
  if(origin&&origin!==new URL(request.url).origin)return NextResponse.json({error:"This request could not be verified."},{status:403})
  const data=await request.json()
  const name=plain(data?.name,120),email=plain(data?.email,254),message=plain(data?.message,limit),topic=plain(data?.topic,32)
  if(name.length<2||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<10||typeof data?.message!=="string"||data.message.length>limit||!["general","early-access","product-feedback","privacy"].includes(topic))return NextResponse.json({error:"Please check your details and try again."},{status:400})
  const endpoint=process.env.MONIDEY_CONTACT_ENDPOINT
  if(!endpoint)return NextResponse.json({error:"The contact service is not configured yet. Your message was not sent. Please try again later."},{status:503})
  let destination:URL
  try{destination=new URL(endpoint)}catch{return NextResponse.json({error:"The contact service is not available right now. Your message was not sent."},{status:503})}
  if(destination.protocol!=="https:"&&process.env.NODE_ENV==="production")return NextResponse.json({error:"The contact service is not available right now. Your message was not sent."},{status:503})
  const upstream=await fetch(destination,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name,email,topic,message}),signal:AbortSignal.timeout(8000),cache:"no-store"})
  if(!upstream.ok)return NextResponse.json({error:"We could not send your message right now. Please try again later."},{status:502})
  return NextResponse.json({ok:true},{status:200})
 }catch{return NextResponse.json({error:"We could not send your message right now. Please try again later."},{status:502})}
}
