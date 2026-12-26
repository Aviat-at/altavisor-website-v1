import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { escapeHeader, escapeHtml } from '@/lib/escape-html';
import { requiredString } from '@/lib/validate';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { CONTACT_EMAIL_FROM, CONTACT_EMAIL_TO } from '@/lib/mail-config';

const resend=new Resend(process.env.RESEND_API_KEY);
export async function POST(request:NextRequest){
 const limit=rateLimit('contact',request,{limit:5,windowMs:60_000}); if(!limit.allowed)return tooManyRequests(limit.retryAfterSeconds);
 let body:Record<string,unknown>; try{body=await request.json()}catch{return NextResponse.json({error:'Invalid JSON body.'},{status:400})}
 const name=requiredString(body.name), email=requiredString(body.email), message=requiredString(body.message);
 const business=requiredString(body.businessName)??requiredString(body.company);
 if(!name||!email||!message)return NextResponse.json({error:'Name, email, and business needs are required.'},{status:400});
 const rawFields: Array<[string, string | null]>=[['Name',name],['Email',email],['Business',business],['Phone',requiredString(body.phone)],['Industry',requiredString(body.industry)],['Company size',requiredString(body.companySize)],['Expected users',requiredString(body.expectedUsers)],['Current system',requiredString(body.currentSystem)],['Area of interest',requiredString(body.areasOfInterest)??requiredString(body.service)],['Preferred demo time',requiredString(body.preferredDemoTime)],['Business need',message]];
 const fields=rawFields.filter((field): field is [string,string] => field[1] !== null);
 const html=`<h2>New TernOak ERP enquiry</h2><table style="border-collapse:collapse;width:100%;font-family:sans-serif">${fields.map(([label,value])=>`<tr><td style="padding:8px;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px">${escapeHtml(value)}</td></tr>`).join('')}</table>`;
 try{await resend.emails.send({from:CONTACT_EMAIL_FROM,to:CONTACT_EMAIL_TO,replyTo:email,subject:`ERP enquiry: ${escapeHeader(business||name)}`,html})}catch{return NextResponse.json({error:'Unable to send request.'},{status:502})}
 return NextResponse.json({ok:true});
}
