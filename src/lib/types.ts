export type Expense = { id:string; name:string; category:string; estimated:number; committed:number; paid:number; currency:string; due:string; status:"Estimated"|"Committed"|"Part-paid"|"Paid" };
export type Guest = { id:string; name:string; side:"Bride"|"Groom"|"Mutual"; household:string; rsvp:"Confirmed"|"Pending"|"Declined"; type:"Adult"|"Child"; dietary:string };
export type Task = { id:string; title:string; category:string; due:string; priority:"High"|"Medium"|"Low"; status:"To do"|"In progress"|"Done" };
export type Vendor = { id:string; name:string; category:string; contact:string; quote:number; currency:string; status:string; rating:number };
export type Venue = { id:string; name:string; location:string; capacity:number; packageCost:number; catering:number; tax:number; status:string; rating:number; verified:boolean };
export type Payment = { id:string; expense:string; vendor:string; amount:number; due:string; status:"Upcoming"|"Paid"|"Overdue"; refundable:boolean };
export type Settings = { name:string; couple:string; date:string; tentative:boolean; budget:number; currency:string; guestTarget:number; destination:string };
