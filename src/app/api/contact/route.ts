import { NextRequest, NextResponse } from 'next/server';
import { escapeHeader, escapeHtml } from '@/lib/escape-html';
import { requiredString } from '@/lib/validate';
import { rateLimit, tooManyRequests } from '@/lib/rate-limit';
import { sendBusinessEmail } from '@/lib/send-email';
import { MAX_EMAIL, MAX_ENQUIRY, MAX_FIELD, MAX_NAME } from '@/lib/limits';

export async function POST(request:NextRequest){
 const limit=rateLimit('contact',request,{limit:5,windowMs:60_000}); if(!limit.allowed)return tooManyRequests(limit.retryAfterSeconds);
 let body:Record<string,unknown>; try{body=await request.json()}catch{return NextResponse.json({error:'Invalid JSON body.'},{status:400})}
 const name=requiredString(body.name), email=requiredString(body.email), message=requiredString(body.message);
 const business=requiredString(body.businessName)??requiredString(body.company);
 if(!name||!email||!message)return NextResponse.json({error:'Name, email, and business needs are required.'},{status:400});
 const rawFields: Array<[string, string | null]>=[['Name',name],['Email',email],['Business',business],['Phone',requiredString(body.phone)],['Industry',requiredString(body.industry)],['Company size',requiredString(body.companySize)],['Expected users',requiredString(body.expectedUsers)],['Current system',requiredString(body.currentSystem)],['Area of interest',requiredString(body.areasOfInterest)??requiredString(body.service)],['Preferred demo time',requiredString(body.preferredDemoTime)],['Business need',message]];
 const fields=rawFields.filter((field): field is [string,string] => field[1] !== null);
 if(name.length>MAX_NAME||email.length>MAX_EMAIL||message.length>MAX_ENQUIRY||fields.some(([label,value])=>label!=='Business need'&&label!=='Email'&&value.length>MAX_FIELD))return NextResponse.json({error:'One of the answers is too long.'},{status:400});
 const html=`<h2>New TernOak ERP enquiry</h2><table style="border-collapse:collapse;width:100%;font-family:sans-serif">${fields.map(([label,value])=>`<tr><td style="padding:8px;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:8px">${escapeHtml(value)}</td></tr>`).join('')}</table>`;
 try{await sendBusinessEmail({replyTo:email,subject:`ERP enquiry: ${escapeHeader(business||name)}`,html})}catch{return NextResponse.json({error:'Unable to send request.'},{status:502})}
 return NextResponse.json({ok:true});
}
