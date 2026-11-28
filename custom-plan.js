const {json,escape,emailShell,sendEmail,validateCustomer,env}=require('./_lib');
const cleanArray=(value,max=20)=>Array.isArray(value)?value.filter(x=>typeof x==='string').slice(0,max):[];
const cleanText=(value,max=1200)=>typeof value==='string'?value.trim().slice(0,max):'';
function section(title,items){if(!items.length)return '';return `<h3 style="font:normal 19px Georgia,serif;color:#182e28;margin:24px 0 8px">${title}</h3><ul style="font-size:13px;line-height:1.9;padding-left:20px;margin:0">${items.map(x=>`<li>${escape(x)}</li>`).join('')}</ul>`}
module.exports=async(req,res)=>{
  if(req.method!=='POST')return json(res,405,{error:'Method not allowed.'});
  try{
    const {customer,plan}=req.body||{};
    if(!validateCustomer(customer)||!plan||typeof plan!=='object')return json(res,400,{error:'Please complete your contact details and selections.'});
    const data={
      website:cleanArray(plan.website,6),websiteStatus:cleanText(plan.websiteStatus,180),websiteNotes:cleanText(plan.websiteNotes),
      platforms:cleanArray(plan.platforms,8),frequency:cleanText(plan.frequency,100),magazine:(Array.isArray(plan.magazine)?cleanArray(plan.magazine,5):[cleanText(plan.magazine,180)]).filter(Boolean),coverRequest:cleanArray(plan.coverRequest,2),magazineNotes:cleanText(plan.magazineNotes),
      greenPeople:cleanText(plan.greenPeople,100),greenOutreach:cleanArray(plan.greenOutreach,4),greenNotes:cleanText(plan.greenNotes),
      addons:cleanArray(plan.addons,24),goals:cleanText(plan.goals)
    };
    const count=data.website.length+data.platforms.length+data.addons.length+data.greenOutreach.length+(data.frequency?1:0)+data.magazine.filter(m=>m!=='No magazine selection').length+data.coverRequest.length+(data.greenPeople?1:0)+(data.websiteNotes?1:0)+(data.magazineNotes?1:0)+(data.greenNotes?1:0)+(data.goals?1:0);
    if(!count)return json(res,400,{error:'Please select at least one service or add a note about what you need.'});
    const admin=env('LINK_ADMIN_EMAIL')||'office@getlinked.co.za';
    const contact=`<table style="font-size:13px;line-height:2"><tr><td style="color:#888;padding-right:18px">Name</td><td><b>${escape(customer.name)}</b></td></tr><tr><td style="color:#888;padding-right:18px">Business</td><td><b>${escape(customer.business)}</b></td></tr><tr><td style="color:#888;padding-right:18px">Email</td><td>${escape(customer.email)}</td></tr><tr><td style="color:#888;padding-right:18px">Phone</td><td>${escape(customer.phone)}</td></tr></table>`;
    const website=[...data.website, (data.website.length||data.websiteNotes) && data.websiteStatus && `Website status: ${data.websiteStatus}`,data.websiteNotes&&`Notes: ${data.websiteNotes}`].filter(Boolean);
    const social=[...data.platforms, data.frequency&&`Publishing frequency: ${data.frequency}`].filter(Boolean);
    const magazine=[...data.magazine.filter(m=>m!=='No magazine selection'),...data.coverRequest,data.magazineNotes&&`Notes: ${data.magazineNotes}`].filter(Boolean);
    const green=[data.greenPeople&&`People supported: ${data.greenPeople}`,...data.greenOutreach,data.greenNotes&&`Notes: ${data.greenNotes}`].filter(Boolean);
    const other=[...data.addons,data.goals&&`Business goal: ${data.goals}`].filter(Boolean);
    const details=section('Website & digital presence',website)+section('Social media',social)+section('The Linkage Magazine',magazine)+section('Green Fever Project',green)+section('Additional services & goals',other);
    const adminHtml=emailShell('A new Build Your Own proposal request.',`<p style="font-size:14px;line-height:1.8">A prospective client has completed the guided LINK plan builder. Please review the selections and prepare a tailored proposal.</p>${contact}${details}<p style="font-size:11px;color:#777;margin-top:24px">This is a proposal request only. No price has been confirmed and no payment has been taken. Confirm scope, availability, pricing and any once-off setup work before issuing a proposal.</p>`);
    const clientHtml=emailShell(`Thank you, ${escape(customer.name.split(' ')[0])}. We've received your plan.`,`<p style="font-size:14px;line-height:1.9">Your Build Your Own selections have reached LINK. We'll review your requirements, confirm the scope and availability, and follow up with a tailored proposal.</p><p style="font-size:14px;line-height:1.9">No payment has been taken and your selections are not yet a confirmed order. We'll discuss the final services, delivery arrangements and pricing with you before anything begins.</p><p style="font-size:14px;line-height:1.9">Thank you for considering LINK as a partner in your business growth.</p>`);
    await Promise.all([sendEmail(admin,'Build Your Own proposal request: '+customer.business,adminHtml,customer.name),sendEmail(customer.email,'We received your LINK plan request',clientHtml,customer.name)]);
    return json(res,200,{ok:true});
  }catch(e){console.error(e);return json(res,500,{error:e.message||'Unable to send your plan request.'})}
};
