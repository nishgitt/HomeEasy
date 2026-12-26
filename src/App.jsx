import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BadgeCheck, Banknote, CalendarDays, Check, CheckCircle2, Clock3, Crown, Heart, Home, MapPin, Menu, MessageCircle, Package, Paintbrush, QrCode, RotateCcw, Search, Send, ShieldCheck, ShoppingCart, Star, UserRound, Wrench, X, Zap, Wind, Bug, Hammer, WashingMachine, Sparkles, ClipboardList, LogOut, Plus, Pencil, Trash2, Phone, LayoutDashboard } from 'lucide-react'
const groups=[['Plumbing',Wrench,499,'Leaks, fittings and everyday plumbing repairs'],['Electrical Services',Zap,399,'Safe fixes for circuits and switches'],['Home Cleaning',Sparkles,899,'A fresh start, room by room'],['AC Repair',Wind,599,'Cooling care from the experts'],['Carpentry',Hammer,449,'Repairs, installs and custom work'],['Painting',Paintbrush,699,'Give your walls a new look'],['Appliance Repair',WashingMachine,499,'Get your home essentials working'],['Pest Control',Bug,799,'Thoughtful treatments for your home']]
const servicePackages=[
 {id:'pkg-essentials',name:'Home Essentials Pack',price:1299,oldPrice:1599,save:'Save ₹300',tag:'Best value',description:'Keep your everyday repairs covered in one visit.',items:['Plumbing inspection & leak check','Electrical safety & socket check','Minor tap or switch tightening','Priority scheduling slot']},
 {id:'pkg-refresh',name:'Deep Refresh Combo',price:1899,oldPrice:2299,save:'Save ₹400',tag:'Popular',description:'A complete top-to-bottom refresh for your home.',items:['Full home deep cleaning','Kitchen degreasing & wipe-down','Bathroom descaling & sanitization','Eco-friendly cleaning supplies']},
 {id:'pkg-care',name:'Complete Home Care',price:2799,oldPrice:3399,save:'Save ₹600',tag:'All-in-one',description:'Seasonal upkeep across cooling, wiring and plumbing.',items:['Split AC service & filter clean','Full electrical load check','Plumbing pressure tune-up','Protective pest control barrier']}
]
const testimonials=[
 {initials:'PS',name:'Priya S.',meta:'Home EZ customer · Bengaluru',stars:5,quote:'Our kitchen tap had been dripping for days. Booking took two minutes, and the plumber was on time, lovely and had it fixed before lunch.'},
 {initials:'AR',name:'Arjun R.',meta:'AC Repair · Hyderabad',stars:5,quote:'The technician ran a full foam-jet clean and fixed the cooling issue in under an hour. Clear pricing before starting and zero mess left behind.'},
 {initials:'NK',name:'Neha K.',meta:'Home Cleaning · Mumbai',stars:5,quote:'Booked the deep cleaning team before family visited. Every corner of the kitchen and bathrooms looked brand new — worth every rupee.'},
 {initials:'RV',name:'Rohan V.',meta:'Electrical Services · Pune',stars:5,quote:'Our MCB kept tripping every evening. Karthik diagnosed the fault fast, replaced the worn switch cleanly, and double-checked the load.'},
 {initials:'SM',name:'Sneha M.',meta:'Carpentry · Chennai',stars:5,quote:'Suresh assembled two wardrobes and aligned our squeaky bedroom door perfectly. Super polite, punctual, and really neat workmanship.'}
]
const staffMembers=[
 {id:'stf-1',name:'Ramesh Nair',role:'Plumbing Specialist',service:'Plumbing',initials:'RN',experience:'9 yrs',rating:4.9,jobs:482,area:'South & Central City',languages:['English','Hindi','Malayalam'],hours:'Mon–Sat · 8 AM – 7 PM',verified:true,bio:'Licensed master plumber focused on leak detection, concealed piping, bathroom fittings, and pressure troubleshooting with spotless clean-up after every job.',skills:['Leak detection','Concealed piping','Tap & fixture installs','Drain hydro-clearing']},
 {id:'stf-2',name:'Karthik Reddy',role:'Senior Electrician',service:'Electrical Services',initials:'KR',experience:'7 yrs',rating:4.8,jobs:391,area:'West & Central City',languages:['English','Telugu','Hindi'],hours:'Daily · 9 AM – 8 PM',verified:true,bio:'Certified electrical technician handling MCB tripping, inverter setups, full switchboard rewiring, and safe ceiling fan installations.',skills:['MCB & panel repairs','Switchboard rewiring','Fan & light installs','Inverter diagnostics']},
 {id:'stf-3',name:'Ananya Sharma',role:'Home Cleaning Lead',service:'Home Cleaning',initials:'AS',experience:'6 yrs',rating:4.9,jobs:615,area:'Across City',languages:['English','Hindi'],hours:'Mon–Sun · 8 AM – 6 PM',verified:true,bio:'Leads our eco-safe deep cleaning crew specializing in kitchen degreasing, bathroom sanitization, upholstery care, and move-in home refreshes.',skills:['Full home deep clean','Kitchen degreasing','Eco-safe sanitization','Balcony pressure wash']},
 {id:'stf-4',name:'Imran Khan',role:'HVAC & AC Technician',service:'AC Repair',initials:'IK',experience:'8 yrs',rating:4.9,jobs:428,area:'North & West City',languages:['English','Hindi','Urdu'],hours:'Daily · 8 AM – 8 PM',verified:true,bio:'Split and inverter AC specialist trained in R32/R410A gas refills, PCB diagnostics, foam-jet deep cleaning, and low-cooling troubleshooting.',skills:['Inverter AC repair','Foam-jet deep clean','Gas refill & leak test','PCB troubleshooting']},
 {id:'stf-5',name:'Suresh Gowda',role:'Master Carpenter',service:'Carpentry',initials:'SG',experience:'11 yrs',rating:4.8,jobs:354,area:'East & South City',languages:['English','Kannada','Hindi'],hours:'Mon–Sat · 9 AM – 7 PM',verified:true,bio:'Precision woodworker experienced in modular furniture assembly, door locks, cabinet hinges, custom shelving, and frame alignments.',skills:['Furniture assembly','Door lock & hinge repair','Custom shelving','Cabinet alignment']},
 {id:'stf-6',name:'Deepak Verma',role:'Painting Supervisor',service:'Painting',initials:'DV',experience:'10 yrs',rating:4.7,jobs:276,area:'Across City',languages:['English','Hindi'],hours:'Mon–Sat · 8 AM – 6 PM',verified:true,bio:'Oversees interior and exterior painting teams delivering clean edge work, damp-proof priming, putty finishing, and accent wall textures.',skills:['Accent wall textures','Damp-proof priming','Interior repainting','Clean masking & finish']},
 {id:'stf-7',name:'Vikram Joshi',role:'Appliance Engineer',service:'Appliance Repair',initials:'VJ',experience:'7 yrs',rating:4.8,jobs:319,area:'Central & North City',languages:['English','Hindi','Marathi'],hours:'Daily · 9 AM – 7 PM',verified:true,bio:'Multi-brand repair specialist for washing machines, refrigerators, microwaves, and RO purifiers with honest spare-part diagnostics.',skills:['Washing machine repair','Fridge cooling fixes','Microwave & chimney','Descaling & servicing']},
 {id:'stf-8',name:'Meena Iyer',role:'Pest Control Specialist',service:'Pest Control',initials:'MI',experience:'6 yrs',rating:4.9,jobs:288,area:'Across City',languages:['English','Tamil','Hindi'],hours:'Mon–Sat · 8 AM – 6 PM',verified:true,bio:'Certified in pet- and child-safe gel treatments, odorless spray barriers, cockroach eradication, and preventive termite inspections.',skills:['Odorless gel treatment','Termite inspection','Child & pet-safe sprays','Preventive barriers']}
]
const memberships=[
 {id:'mem-silver',name:'EZ Silver',price:199,period:'/ month',tag:'Starter',description:'Easy savings for occasional home maintenance.',featured:false,perks:['10% off every service booking','Priority morning & weekend slots','Free annual home checkup','7-day customer support']},
 {id:'mem-gold',name:'EZ Gold',price:399,period:'/ month',tag:'Most popular',description:'Our favorite plan for stress-free home care.',featured:true,perks:['20% off every service booking','2 free service visits per quarter','Same-day urgent repair dispatch','Zero booking & convenience fees']},
 {id:'mem-platinum',name:'EZ Platinum',price:699,period:'/ month',tag:'All access',description:'Full protection and concierge care year-round.',featured:false,perks:['30% off every service booking','Unlimited minor repair visits','4 free deep cleans per year','Dedicated home care manager']}
]
const homeSizes=[
 {label:'1 BHK',multiplier:1.0},
 {label:'2 BHK',multiplier:1.45},
 {label:'3 BHK+',multiplier:1.9}
]
const estimatorData={
 'Plumbing':{base:499,duration:'30–60 mins',addons:[{id:'plumb-tap',label:'Tap/faucet replacement',price:249},{id:'plumb-drain',label:'Drain unclogging',price:399}]},
 'Electrical Services':{base:399,duration:'30–60 mins',addons:[{id:'elec-fan',label:'Ceiling fan install',price:299},{id:'elec-mcb',label:'MCB/switchboard repair',price:449}]},
 'Home Cleaning':{base:899,duration:'2–3 hrs',addons:[{id:'clean-balcony',label:'Balcony pressure wash',price:399},{id:'clean-chimney',label:'Kitchen chimney & degrease',price:699}]},
 'AC Repair':{base:599,duration:'45–60 mins',addons:[{id:'ac-gas',label:'Gas refill',price:1499},{id:'ac-foam',label:'Deep foam jet clean',price:349}]},
 'Carpentry':{base:449,duration:'1–2 hrs',addons:[{id:'carp-lock',label:'Door lock/hinge repair',price:299},{id:'carp-furniture',label:'Furniture assembly',price:599}]},
 'Painting':{base:699,duration:'3–5 hrs',addons:[{id:'paint-texture',label:'Accent wall texture',price:999},{id:'paint-primer',label:'Damp-proof primer',price:499}]},
 'Appliance Repair':{base:499,duration:'45–90 mins',addons:[{id:'app-inspect',label:'Spare part inspection',price:199},{id:'app-descale',label:'Deep descaling',price:349}]},
 'Pest Control':{base:799,duration:'1–2 hrs',addons:[{id:'pest-gel',label:'Kitchen gel treatment',price:299},{id:'pest-termite',label:'Termite spot check',price:499}]}
}
const round50=value=>Math.round(value/50)*50
const photos=['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85','/images/ac-repair.jpg','https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1632923057155-ae4a6c1e36b8?auto=format&fit=crop&w=900&q=85']
const iconFor=item=>groups.find(([name])=>name===item?.name||name===item?.category)?.[1]||Wrench
const fixPhotos=list=>Array.isArray(list)?list.map(item=>({...item,icon:iconFor(item),image:item.image&&item.image.includes('1631545806609')?'/images/ac-repair.jpg':item.image})):defaults
const defaults=groups.map(([name,icon,price,description],i)=>({id:`service-${i+1}`,name,icon,price,description,image:photos[i],rating:[4.9,4.8,4.9,4.8,4.9,4.7,4.8,4.8][i],reviews:[1240,986,2010,875,612,754,920,501][i],available:true}))
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(`homeez_${key}`))??fallback}catch{return fallback}}
const currency=value=>`₹${Number(value||0).toLocaleString('en-IN')}`
const slug=value=>String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
export default function App(){
 const [path,setPath]=useState(()=>location.pathname+location.search),[services,setServices]=useState(()=>fixPhotos(load('services',defaults))),[bookings,setBookings]=useState(()=>load('bookings',[])),[users,setUsers]=useState(()=>load('users',[])),[messages,setMessages]=useState(()=>load('messages',[])),[reviews,setReviews]=useState(()=>load('reviews',[])),[tips,setTips]=useState(()=>load('tips',[])),[cart,setCart]=useState(()=>load('cart',[])),[cartOpen,setCartOpen]=useState(false),[session,setSession]=useState(()=>load('session',null)),[membership,setMembership]=useState(()=>load('membership',null)),[estimate,setEstimate]=useState(null),[pendingAuth,setPendingAuth]=useState(null),[legal,setLegal]=useState(''),[toast,setToast]=useState(''),[mobile,setMobile]=useState(false)
 const route=(path.split('?')[0].replace(/\/+$/,'')||'/')
 const go=to=>{history.pushState({},'',to);setPath(to);setMobile(false);scrollTo({top:0,behavior:'smooth'})}
 useEffect(()=>{const back=()=>setPath(location.pathname+location.search);addEventListener('popstate',back);return()=>removeEventListener('popstate',back)},[])
 useEffect(()=>{fetch('/api/auth').then(r=>r.ok?r.json():null).then(data=>{if(data?.ok&&Array.isArray(data.users)&&data.users.length){setUsers(prev=>{const map=new Map(prev.map(u=>[u.email.toLowerCase(),u]));data.users.forEach(u=>map.set(u.email.toLowerCase(),{...map.get(u.email.toLowerCase()),...u}));return Array.from(map.values())})}}).catch(()=>{})},[])
 useEffect(()=>{localStorage.setItem('homeez_services',JSON.stringify(services.map(({icon,...rest})=>rest)))},[services]);useEffect(()=>{localStorage.setItem('homeez_bookings',JSON.stringify(bookings))},[bookings]);useEffect(()=>{localStorage.setItem('homeez_users',JSON.stringify(users))},[users]);useEffect(()=>{localStorage.setItem('homeez_messages',JSON.stringify(messages))},[messages]);useEffect(()=>{localStorage.setItem('homeez_reviews',JSON.stringify(reviews))},[reviews]);useEffect(()=>{localStorage.setItem('homeez_tips',JSON.stringify(tips))},[tips]);useEffect(()=>{localStorage.setItem('homeez_cart',JSON.stringify(cart))},[cart]);useEffect(()=>{session?localStorage.setItem('homeez_session',JSON.stringify(session)):localStorage.removeItem('homeez_session')},[session]);useEffect(()=>{membership?localStorage.setItem('homeez_membership',JSON.stringify(membership)):localStorage.removeItem('homeez_membership')},[membership])
 const flash=text=>{setToast(text);setTimeout(()=>setToast(''),3000)}
 const signOut=()=>{setSession(null);flash('You are signed out.');go('/')}
 const finishSignIn=(person,isRegister=false)=>{setPendingAuth(null);if(isRegister){setUsers(list=>[...list.filter(u=>u.email.toLowerCase()!==person.email.toLowerCase()),person])}setSession(person);flash(isRegister?`Account verified! Welcome, ${person.name}.`:`Welcome back, ${person.name}.`);go(person.role==='Admin'?'/admin':person.role==='Provider'?'/provider':'/dashboard')}
 const sendOtpFor=async(person,isRegister=false,channel='email',target='')=>{const dest=target||(channel==='phone'?person.phone:person.email);const res=await fetch('/api/send-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel,target:dest,email:person.email,name:person.name})});const data=await res.json();if(!res.ok||!data.ok)throw new Error(data.error||'Could not send OTP.');setPendingAuth({person,isRegister,channel,target:dest,token:data.token,sent:Boolean(data.sent),previewCode:data.previewCode||'',notice:data.notice||''});flash(data.sent?`OTP sent to ${dest}.`:'Verification code ready.');return data}
 const completeLogin=(person,isRegister=false)=>{setPendingAuth(null);if(isRegister){setUsers(list=>[...list.filter(u=>u.email.toLowerCase()!==person.email.toLowerCase()),person])}setSession(person);flash(isRegister?`Account created! Welcome, ${person.name}.`:`Welcome back, ${person.name}.`);go(person.role==='Admin'?'/admin':person.role==='Provider'?'/provider':'/dashboard')}
 const resetUserPassword=async(email,newPassword)=>{const norm=email.trim().toLowerCase();try{const res=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'reset-password',email:norm,password:newPassword})});if(res.status<500){const data=await res.json();if(!res.ok||!data.ok)return{ok:false,error:data.error||'Could not reset password.'}}}catch{}setUsers(list=>list.map(u=>u.email.toLowerCase()===norm?{...u,password:newPassword}:u));flash('Password updated. Please sign in.');return{ok:true}}
 const register=async(data,mode)=>{
  let person=null
  try{
   const res=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:mode,...data})})
   if(res.status>=500)throw new Error('fallback')
   const result=await res.json()
   if(!res.ok||!result.ok)return flash(result.error||'Could not sign in.')
   person=result.user
  }catch{
   const found=users.find(u=>u.email.toLowerCase()===data.email.toLowerCase())
   if(mode==='register'&&found)return flash('This email already has an account.')
   if(mode==='login'&&!found)return flash('Account not found. Please register first.')
   if(mode==='login'&&found.password&&found.password!==data.password)return flash('Incorrect password. Please try again.')
   person=mode==='register'?{id:`user-${Date.now()}`,approved:data.role!=='Provider',...data}:found
  }
  if(data.otpVerified){return completeLogin(person,mode==='register')}
  try{await sendOtpFor(person,mode==='register')}catch(err){flash(err.message||'Could not send verification code.')}
 }
 const otpSignIn=async(channel,target,role)=>{const norm=channel==='email'?target.trim().toLowerCase():target.replace(/\s+/g,'');const found=users.find(u=>channel==='email'?u.email.toLowerCase()===norm:String(u.phone||'').replace(/\s+/g,'').endsWith(norm.replace(/^\+\d{1,3}/,'')));const person=found||{id:`user-${Date.now()}`,name:channel==='email'?norm.split('@')[0]:'Home EZ User',email:channel==='email'?norm:'',phone:channel==='phone'?norm:'',role:role||'Customer',approved:(role||'Customer')!=='Provider'};if(!found)setUsers(list=>[...list,person]);completeLogin(person,false)}
 const verifyOtp=async code=>{if(!pendingAuth)return{verified:false,error:'No pending sign-in.'};const res=await fetch('/api/verify-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel:pendingAuth.channel||'email',target:pendingAuth.target||pendingAuth.person.email,email:pendingAuth.person.email,code,token:pendingAuth.token})});const data=await res.json();if(data.verified){finishSignIn(pendingAuth.person,Boolean(pendingAuth.isRegister))}return data}
 const resendOtp=async()=>{if(!pendingAuth)return;try{await sendOtpFor(pendingAuth.person,Boolean(pendingAuth.isRegister),pendingAuth.channel||'email',pendingAuth.target||'')}catch(err){flash(err.message||'Could not resend OTP.')}}
 const createBooking=data=>{const service=services.find(item=>item.id===data.serviceId);const activeEstimate=estimate&&estimate.serviceName===service.name?estimate:null;const method=data.paymentMethod==='online'?'Online QR':'Cash on Service';const payStatus=data.paymentMethod==='online'?'Paid (Demo QR)':'Pay after service';setBookings(list=>[{...data,id:`HE-${Date.now().toString().slice(-7)}`,customerId:session?.id||'guest',customerName:session?.name||data.name,customerEmail:session?.email||data.email,providerName:'A nearby professional will be matched',serviceName:service.name,appointmentDate:data.date,timeSlot:data.time,amount:activeEstimate?activeEstimate.low:service.price,estimateRange:activeEstimate?activeEstimate.range:null,homeSize:activeEstimate?activeEstimate.homeSize:null,addons:activeEstimate?activeEstimate.addons:[],urgent:activeEstimate?activeEstimate.urgent:false,paymentMethod:method,paymentStatus:payStatus,status:'Pending',createdAt:new Date().toISOString()},...list]);setEstimate(null);flash('Your service request is booked.');go('/dashboard')}
 const addToCart=entry=>{setCart(list=>{const existing=list.find(item=>item.id===entry.id);return existing?list.map(item=>item.id===entry.id?{...item,qty:item.qty+1}:item):[...list,{...entry,qty:1}]});flash(`${entry.name} added to cart.`)}
 const updateCartQty=(id,delta)=>{setCart(list=>list.map(item=>item.id===id?{...item,qty:item.qty+delta}:item).filter(item=>item.qty>0))}
 const removeFromCart=id=>{setCart(list=>list.filter(item=>item.id!==id))}
 const checkoutCart=paymentMethod=>{if(!cart.length)return;const method=paymentMethod==='online'?'Online QR':'Cash on Service';const payStatus=paymentMethod==='online'?'Paid (Demo QR)':'Pay after service';const now=Date.now();const created=cart.map((entry,idx)=>({id:`HE-${(now+idx).toString().slice(-7)}`,customerId:session?.id||'guest',customerName:session?.name||'Home EZ Member',customerEmail:session?.email||'',providerName:'Dedicated Home EZ team',serviceName:entry.qty>1?`${entry.name} ×${entry.qty}`:entry.name,amount:entry.price*entry.qty,appointmentDate:'Next available',timeSlot:'Flexible slot',address:session?.address||'Confirm address at call',paymentMethod:method,paymentStatus:payStatus,status:'Pending',createdAt:new Date().toISOString()}));setBookings(list=>[...created,...list]);setCart([]);setCartOpen(false);flash(`Order confirmed (${method}).`);go(session?'/dashboard':'/login')}
 const bookEstimate=data=>{setEstimate(data);flash(`Estimate saved: ${data.range}`);go(`/book/${slug(data.serviceName)}`)}
 const bookPackage=pkg=>{setBookings(list=>[{id:`HE-${Date.now().toString().slice(-7)}`,customerId:session?.id||'guest',customerName:session?.name||'Home EZ Member',customerEmail:session?.email||'',providerName:'Dedicated package team',serviceName:pkg.name,amount:pkg.price,appointmentDate:'Next available',timeSlot:'Flexible slot',address:session?.address||'Confirm address at call',status:'Pending',createdAt:new Date().toISOString()},...list]);flash(`${pkg.name} added to your bookings.`);go(session?'/dashboard':'/login')}
 const joinMembership=plan=>{setMembership({...plan,joinedAt:new Date().toISOString()});flash(`You joined ${plan.name}.`)}
 const cancelMembership=()=>{setMembership(null);flash('Membership cancelled.')}
 const updateBooking=(id,status)=>{setBookings(list=>list.map(item=>item.id===id?{...item,status,...(session?.role==='Provider'&&status==='Accepted'?{providerId:session.id,providerName:session.name,providerEmail:session.email}:{})}:item));flash(`Booking ${status.toLowerCase()}.`)}
 const addReview=data=>{setReviews(list=>[{...data,id:`rev-${Date.now()}`,customerName:session?.name||'Customer',createdAt:new Date().toISOString()},...list]);setBookings(list=>list.map(item=>item.id===data.bookingId?{...item,reviewed:true}:item));flash('Thanks for sharing your review.')}
 const sendTip=data=>{setTips(list=>[{...data,id:`tip-${Date.now()}`,from:session?.name||'Guest',createdAt:new Date().toISOString()},...list]);flash(`You tipped ${data.staffName.split(' ')[0]} ${currency(data.amount)}! 100% goes to your pro.`)}
 const saveService=data=>{setServices(list=>data.id?list.map(item=>item.id===data.id?{...item,...data}:item):[...list,{...data,id:`service-${Date.now()}`,rating:0,reviews:0,available:true}]);flash('Service listing saved.')}
 const toggleService=id=>{setServices(list=>list.map(item=>item.id===id?{...item,available:!item.available}:item));flash('Service availability updated.')}
 const removeService=id=>{setServices(list=>list.filter(item=>item.id!==id));flash('Service listing removed.')}
 const updateUser=(id,patch)=>{setUsers(list=>list.map(person=>person.id===id?{...person,...patch}:person));if(session?.id===id)setSession(prev=>({...prev,...patch}));flash('Account updated.')}
 const removeUser=id=>{setUsers(list=>list.filter(person=>person.id!==id));flash('Account removed.')}
 const updateMessage=(id,status)=>{setMessages(list=>list.map(msg=>msg.id===id?{...msg,status}:msg));flash(`Message marked ${status.toLowerCase()}.`)}
 const sendMessage=data=>{setMessages(list=>[{...data,id:Date.now(),status:'Open'},...list]);flash('Your message has been sent.')}
 const item=services.find(service=>slug(service.name)===route.split('/')[2]),detail=route.startsWith('/services/')&&item,book=route.startsWith('/book/')&&item
 const cartCount=cart.reduce((sum,entry)=>sum+entry.qty,0)
 return <div className="app"><Header session={session} path={route} go={go} signOut={signOut} mobile={mobile} setMobile={setMobile} cartCount={cartCount} openCart={()=>setCartOpen(true)}/>{toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}<main>
 {route==='/'&&<HomePage services={services} go={go} membership={membership} bookPackage={bookPackage} joinMembership={joinMembership} cancelMembership={cancelMembership} addToCart={addToCart}/>}{route==='/services'&&<Listing services={services} go={go} searchQuery={new URLSearchParams(path.split('?')[1]||'').get('q')||''} onBookEstimate={bookEstimate}/>}{route==='/staff'&&<StaffPage go={go} tips={tips} sendTip={sendTip}/>}{route==='/packages'&&<PackagesPage membership={membership} bookPackage={bookPackage} joinMembership={joinMembership} cancelMembership={cancelMembership} go={go} addToCart={addToCart}/>}{detail&&<Detail item={item} services={services} reviews={reviews} go={go} addToCart={addToCart}/>}{book&&<Book item={item} session={session} estimate={estimate} go={go} submit={createBooking}/>}
 {(route==='/login'||route==='/register')&&<Auth mode={route==='/register'?'register':'login'} go={go} submit={register} otpSignIn={otpSignIn} resetPassword={resetUserPassword} pendingAuth={pendingAuth} verifyOtp={verifyOtp} resendOtp={resendOtp} cancelOtp={()=>setPendingAuth(null)}/>}{route==='/dashboard'&&<Customer session={session} bookings={bookings} update={updateBooking} go={go} membership={membership} cancelMembership={cancelMembership} addReview={addReview}/>}{route==='/provider'&&<Provider session={session} bookings={bookings} update={updateBooking} go={go} setSession={setSession}/>}{route==='/admin'&&<Admin session={session} go={go} services={services} bookings={bookings} users={users} messages={messages} saveService={saveService} toggleService={toggleService} removeService={removeService} updateBooking={updateBooking} updateUser={updateUser} removeUser={removeUser} updateMessage={updateMessage}/>}
 {route==='/profile'&&<Profile session={session} setSession={setSession} setUsers={setUsers} notify={flash} go={go} signOut={signOut}/>}{route==='/contact'&&<Contact session={session} submit={sendMessage}/>}{route==='/about'&&<About go={go}/>}
 {route!=='/'&&!['/services','/staff','/packages','/login','/register','/dashboard','/provider','/admin','/profile','/contact','/about'].includes(route)&&!detail&&!book&&<Empty title="This page wandered off." text="Let’s get you back to the good stuff." action="Back to Home EZ" click={()=>go('/')}/>} {(route.startsWith('/services/')||route.startsWith('/book/'))&&!item&&<Empty title="Service not found" text="Try browsing our current services." action="Browse services" click={()=>go('/services')}/>}
 </main><Footer go={go} openLegal={setLegal}/>{legal&&<LegalModal kind={legal} close={()=>setLegal('')}/>}{cartOpen&&<CartDrawer cart={cart} updateQty={updateCartQty} remove={removeFromCart} close={()=>setCartOpen(false)} checkout={checkoutCart}/>}<ChatWidget route={route}/></div>
}

function Header({session,path,go,signOut,mobile,setMobile,cartCount,openCart}){const account=session?.role==='Provider'?'/provider':session?.role==='Admin'?'/admin':'/dashboard';return <header className="header"><div className="header-inner"><button type="button" className="logo" onClick={()=>go('/')}><span><Home size={18}/></span>home<strong>ez</strong><small>HOME SERVICES MADE EASY</small></button><nav className={mobile?'nav open':'nav'}><button type="button" className={path==='/'?'active':''} onClick={()=>go('/')}>Home</button><button type="button" className={path.startsWith('/services')?'active':''} onClick={()=>go('/services')}>Services</button><button type="button" className={path==='/staff'?'active':''} onClick={()=>go('/staff')}>Staff</button><button type="button" className={path==='/packages'?'active':''} onClick={()=>go('/packages')}>Packages</button><button type="button" className={path==='/about'?'active':''} onClick={()=>go('/about')}>How it works</button><button type="button" className={path==='/contact'?'active':''} onClick={()=>go('/contact')}>Contact</button><div className="mobile-only mobile-auth">{session?<><button type="button" onClick={()=>go(account)}>My account ({session.name.split(' ')[0]})</button><button type="button" onClick={()=>{setMobile(false);signOut()}}>Sign out</button></>:<><button type="button" className={path==='/login'?'active':''} onClick={()=>go('/login')}>Sign in</button><button type="button" className={path==='/register'?'active':''} onClick={()=>go('/register')}>Create account</button></>}</div></nav><div className="header-right"><a className="phone" href="tel:18001234567"><Phone size={14}/>1800-123-4567</a><button type="button" className="cart-btn" aria-label={`Open cart (${cartCount} items)`} onClick={openCart}><ShoppingCart size={17}/>{cartCount>0&&<span className="cart-badge">{cartCount}</span>}</button>{session?<><button type="button" className="account" aria-label="My account" onClick={()=>go(account)}><UserRound size={17}/>{session.name.split(' ')[0]}</button><button type="button" className="logout" aria-label="Sign out" onClick={signOut}><LogOut size={16}/></button></>:<><button type="button" className="login-link" onClick={()=>go('/login')}>Sign in</button><button type="button" className="btn btn-dark header-book" onClick={()=>go('/services')}>Book a service <ArrowRight size={15}/></button></>}<button type="button" className="menu" onClick={()=>setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button></div></div></header>}

function HomePage({services,go,membership,bookPackage,joinMembership,cancelMembership,addToCart}){const[query,setQuery]=useState(''),[reviewIdx,setReviewIdx]=useState(0);const currentReview=testimonials[reviewIdx];const nextReview=()=>setReviewIdx(i=>(i+1)%testimonials.length);const prevReview=()=>setReviewIdx(i=>(i-1+testimonials.length)%testimonials.length);return <><section className="hero"><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=90" alt="Bright modern home"/><div className="hero-overlay"/><div className="hero-content"><div className="eyebrow light">GOOD HELP. RIGHT AT HOME.</div><h1>Your home.<br/><em>Our responsibility.</em></h1><p>Reliable home services, just a few clicks away.</p><form className="hero-search" onSubmit={event=>{event.preventDefault();go(`/services${query?`?q=${encodeURIComponent(query)}`:''}`)}}><Search size={18}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="What does your home need today?"/><button className="btn btn-red">Find a pro <ArrowRight size={15}/></button></form><div className="hero-points"><span><Check size={14}/>Verified professionals</span><span><Check size={14}/>Upfront prices</span><span><Check size={14}/>Helpful support</span></div></div><div className="hero-caption">CARE FOR EVERY CORNER OF HOME <span>4.9 ★ CUSTOMER RATING</span></div></section><div className="trust">{[['25k+','happier homes'],['1,200+','local professionals'],['4.9 ★','average rating'],['7 days','here when you need us']].map(([a,b])=><div key={a}><b>{a}</b><span>{b}</span></div>)}</div><section className="section"><div className="section-head"><div><div className="eyebrow">A LITTLE HELP GOES A LONG WAY</div><h2>What can we help <em>fix?</em></h2><p>Good people for all the things that make a house feel like home.</p></div><button className="text-link" onClick={()=>go('/services')}>Explore every service <ArrowRight size={16}/></button></div><div className="cards">{services.filter(item=>item.available).slice(0,4).map((item,index)=><ServiceCard key={item.id} item={item} index={index} go={go}/>)}</div><PackagesSection membership={membership} bookPackage={bookPackage} joinMembership={joinMembership} cancelMembership={cancelMembership} go={go} addToCart={addToCart} compact/></section><section className="how"><div className="how-image"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" alt="A welcoming living room"/><div className="image-note"><ShieldCheck size={21}/><span><b>People you can feel good about</b><small>Every pro is carefully reviewed.</small></span></div></div><div className="how-copy"><div className="eyebrow">WE KEEP IT SIMPLE</div><h2>Great help,<br/><em>without the hassle.</em></h2><p>Getting your home back on track should be the easy part.</p>{[['01','Tell us what you need','Choose a service and a time that works for you.'],['02','Meet your matched pro','Connect with a trusted local professional.'],['03','Enjoy a job well done','Track your booking and share how we did.']].map(([n,title,text])=><div className="step" key={n}><b>{n}</b><span><strong>{title}</strong><small>{text}</small></span></div>)}<button className="btn btn-dark" onClick={()=>go('/services')}>Book your first service <ArrowRight size={15}/></button></div></section><section className="section"><div className="eyebrow">THE HOME EZ PROMISE</div><h2>Peace of mind comes <em>standard.</em></h2><div className="features">{[[ShieldCheck,'People you can trust','We review every professional before they join our network.'],[Sparkles,'No surprises','See service details and prices upfront.'],[Clock3,'Your time matters','Book a time that fits your day and follow updates.'],[Heart,'We’re here for you','Our support team is ready to make things right.']].map(([Icon,title,text])=><Feature key={title} Icon={Icon} title={title} text={text}/>)}</div></section><section className="review"><div><div className="eyebrow">KIND WORDS FROM HOME</div><h2>“They made it<br/><em>feel easy.”</em></h2><div className="review-nav"><button type="button" className="review-arrow" aria-label="Previous review" onClick={prevReview}><ArrowRight size={16} className="flip-x"/></button><span className="review-count">{reviewIdx+1} / {testimonials.length}</span><button type="button" className="review-arrow next" aria-label="Next review" onClick={nextReview}><ArrowRight size={16}/></button></div></div><article><div className="review-card-top"><div className="stars">{'★'.repeat(currentReview.stars)}</div><button type="button" className="review-card-next" aria-label="Next review" onClick={nextReview}><ArrowRight size={16}/></button></div><blockquote>{currentReview.quote}</blockquote><div className="review-person"><span>{currentReview.initials}</span><b>{currentReview.name}<small>{currentReview.meta}</small></b><BadgeCheck size={18}/></div></article></section><section className="cta"><div><div className="eyebrow light">YOUR HOME IS IN GOOD HANDS</div><h2>Let’s get that little<br/>thing <em>sorted.</em></h2></div><button className="btn btn-light" onClick={()=>go('/services')}>Find your service <ArrowRight size={15}/></button></section></>}

function ServiceCard({item,index,go}){const Icon=iconFor(item);return <article className="service-card" tabIndex="0" onClick={()=>go(`/services/${slug(item.name)}`)} onKeyDown={event=>event.key==='Enter'&&go(`/services/${slug(item.name)}`)}><div className="service-image"><img src={item.image||photos[index%photos.length]} alt={item.name}/><span className="serial">0{index+1}</span><span className="service-icon"><Icon size={18}/></span></div><div className="service-body"><div className="rating-row"><b><Star size={13} fill="currentColor"/>{item.rating||'New'}</b><span>{Number(item.reviews||0).toLocaleString()} reviews</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="card-bottom"><span>Starting at<strong>{currency(item.price)}</strong></span><button type="button" aria-label={`View ${item.name}`} onClick={event=>{event.stopPropagation();go(`/services/${slug(item.name)}`)}}><ArrowRight size={17}/></button></div></div></article>}
function Listing({services,go,searchQuery='',onBookEstimate}){const[query,setQuery]=useState(searchQuery),[category,setCategory]=useState('All services'),[sort,setSort]=useState('Popular');useEffect(()=>{setQuery(searchQuery)},[searchQuery]);const visible=services.filter(item=>item.available&&(category==='All services'||item.name===category)&&`${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='Price: low to high'?a.price-b.price:sort==='Price: high to low'?b.price-a.price:b.rating-a.rating);return <div className="wrap listing"><div className="eyebrow">GOOD HELP, RIGHT THIS WAY</div><h1>Find your <em>service.</em></h1><p>Pick what your home needs. We’ll help you find the right person for the job.</p><div className="listing-tools"><label><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search services"/></label><select value={sort} onChange={event=>setSort(event.target.value)}><option>Popular</option><option>Price: low to high</option><option>Price: high to low</option></select></div><div className="pills"><button className={category==='All services'?'selected':''} onClick={()=>setCategory('All services')}>All services</button>{groups.map(([name])=><button key={name} className={category===name?'selected':''} onClick={()=>setCategory(name)}>{name}</button>)}</div>{visible.length?<div className="cards listing-cards">{visible.map((item,index)=><ServiceCard key={item.id} item={item} index={index} go={go}/>)}</div>:<Empty title="No services found" text="Try a different search or category." action="Clear search" click={()=>{setQuery('');setCategory('All services')}}/>}<CostEstimator onBook={onBookEstimate}/></div>}
function CostEstimator({onBook}){
 const serviceNames=Object.keys(estimatorData)
 const [serviceName,setServiceName]=useState(serviceNames[0])
 const [sizeIndex,setSizeIndex]=useState(0)
 const [selectedIds,setSelectedIds]=useState([])
 const [urgent,setUrgent]=useState(false)
 const config=estimatorData[serviceName]
 const size=homeSizes[sizeIndex]
 const toggleAddon=id=>setSelectedIds(prev=>prev.includes(id)?prev.filter(item=>item!==id):[...prev,id])
 const handleServiceChange=event=>{setServiceName(event.target.value);setSelectedIds([])}
 const selectedAddons=config.addons.filter(addon=>selectedIds.includes(addon.id))
 const addonsTotal=selectedAddons.reduce((sum,addon)=>sum+addon.price,0)
 const total=(config.base*size.multiplier)+addonsTotal+(urgent?250:0)
 const low=round50(total)
 const high=round50(total*1.15)
 const range=`${currency(low)} – ${currency(high)}`
 const handleBook=()=>onBook({serviceName,homeSize:size.label,sizeMultiplier:size.multiplier,addons:selectedAddons.map(item=>item.label),addonsTotal,urgent,duration:config.duration,low,high,range})
 return <section className="estimator" aria-labelledby="estimator-title">
  <div className="estimator-head">
   <div>
    <div className="eyebrow">TRANSPARENT PRICING</div>
    <h2 id="estimator-title">Quick Cost <em>Estimator.</em></h2>
    <p>Get a ballpark range before you book — adjusted for your home size and add-ons.</p>
   </div>
   <span className="estimator-chip"><Clock3 size={14}/>Est. {config.duration}</span>
  </div>
  <div className="estimator-grid">
   <div className="estimator-control">
    <label htmlFor="estimator-service" className="estimator-label">Select service</label>
    <select id="estimator-service" className="estimator-select" value={serviceName} onChange={handleServiceChange}>
     {serviceNames.map(name=><option key={name} value={name}>{name} (base {currency(estimatorData[name].base)})</option>)}
    </select>
   </div>
   <div className="estimator-control">
    <span className="estimator-label" id="estimator-size-label">Home size</span>
    <div className="estimator-pills" role="group" aria-labelledby="estimator-size-label">
     {homeSizes.map((opt,idx)=><button key={opt.label} type="button" className={sizeIndex===idx?'selected':''} aria-pressed={sizeIndex===idx} onClick={()=>setSizeIndex(idx)}>{opt.label}</button>)}
    </div>
   </div>
  </div>
  <div className="estimator-addons">
   <span className="estimator-label">Optional add-ons</span>
   <div className="estimator-checks">
    {config.addons.map(addon=>{const checked=selectedIds.includes(addon.id);return <label key={addon.id} className={`estimator-check ${checked?'checked':''}`}>
     <input type="checkbox" checked={checked} onChange={()=>toggleAddon(addon.id)}/>
     <span><b>{addon.label}</b><small>+{currency(addon.price)}</small></span>
    </label>})}
    <label className={`estimator-check urgent ${urgent?'checked':''}`}>
     <input type="checkbox" checked={urgent} onChange={event=>setUrgent(event.target.checked)}/>
     <span><b>Same-day urgent dispatch</b><small>+{currency(250)}</small></span>
    </label>
   </div>
  </div>
  <div className="estimator-footer">
   <div className="estimator-result" aria-live="polite">
    <small>Estimated price range</small>
    <strong>{range}</strong>
    <span>{serviceName} · {size.label}{selectedAddons.length?` · ${selectedAddons.length} add-on${selectedAddons.length>1?'s':''}`:''}{urgent?' · Urgent':''}</span>
   </div>
   <button type="button" className="btn btn-dark estimator-cta" onClick={handleBook}>Book Estimate <ArrowRight size={15}/></button>
  </div>
 </section>
}
function Detail({item,services,reviews,go,addToCart}){const itemReviews=(reviews||[]).filter(r=>r.serviceName===item.name);return <div className="wrap detail"><button className="back" onClick={()=>go('/services')}>← All services</button><div className="detail-grid"><div><img className="detail-photo" src={item.image} alt={item.name}/><div className="eyebrow detail-label">HOME EZ VERIFIED SERVICE</div><h1>{item.name}</h1><p className="detail-intro">{item.description}. Book a vetted local professional for careful work and a smoother day at home.</p><div className="detail-rating"><span className="stars">★★★★★</span><b>{item.rating||'New'}</b><small>({Number(item.reviews||0)+itemReviews.length} reviews)</small></div><div className="mini-features"><Feature Icon={BadgeCheck} title="Verified pros" text="Screened professionals"/><Feature Icon={Clock3} title="Flexible visits" text="Choose your time"/><Feature Icon={ShieldCheck} title="Home EZ support" text="Here if you need us"/></div><div className="expect"><h2>What to expect</h2><p>Tell us about the job when you book. Your matched professional will confirm details and tell you if parts or extra work are needed.</p><ul><li>Clear communication before the visit</li><li>Careful work by a local professional</li><li>Booking updates in your account</li></ul></div>{itemReviews.length>0&&<div className="expect"><h2>Recent customer reviews</h2>{itemReviews.map(rev=><div className="message" key={rev.id}><div className="stars">{'★'.repeat(rev.rating)}{'☆'.repeat(5-rev.rating)}</div><b>{rev.customerName}</b><p>{rev.comment}</p></div>)}</div>}</div><aside className="price-box"><div className="eyebrow">A GOOD PLACE TO START</div><strong>{currency(item.price)}</strong><small>starting price</small><p>Final pricing can depend on the work and materials required. Your pro will confirm before extra work begins.</p><hr/><span><Check size={15}/>Trusted local professionals</span><span><Check size={15}/>Choose a visit time</span><span><Check size={15}/>Online QR or Cash payment</span><button className="btn btn-red full" onClick={()=>go(`/book/${slug(item.name)}`)}>Book this service <ArrowRight size={15}/></button><button type="button" className="btn btn-outline full" onClick={()=>addToCart({id:item.id,name:item.name,price:item.price,type:'Service'})}><ShoppingCart size={15}/>Add to cart</button><div className="secure"><ShieldCheck size={14}/>Your home is in good hands</div></aside></div><section className="related"><h2>Other things we can <em>help with.</em></h2><div className="cards">{services.filter(service=>service.id!==item.id).slice(0,3).map((service,index)=><ServiceCard key={service.id} item={service} index={index} go={go}/>)}</div></section></div>}
function Book({item,session,estimate,go,submit}){const[form,setForm]=useState({name:session?.name||'',email:session?.email||'',phone:session?.phone||'',date:'',time:'',address:session?.address||'',notes:''}),[paymentMethod,setPaymentMethod]=useState('online'),[qrSeed,setQrSeed]=useState(()=>Date.now()),[error,setError]=useState('');const activeEstimate=estimate&&estimate.serviceName===item.name?estimate:null;const payable=activeEstimate?activeEstimate.low:item.price;const change=event=>setForm({...form,[event.target.name]:event.target.value});return <div className="wrap booking"><button className="back" onClick={()=>go(`/services/${slug(item.name)}`)}>← Back to {item.name}</button><div className="eyebrow">YOU’RE ONE STEP AWAY</div><h1>Let’s book your <em>visit.</em></h1><p>Share a few details so we can get the right help to your door.</p><div className="booking-grid"><form className="panel" onSubmit={event=>{event.preventDefault();if(Object.entries(form).some(([key,value])=>key!=='notes'&&!value.trim()))return setError('Please fill in each required field.');setError('');submit({...form,serviceId:item.id,paymentMethod})}}><h2>Your contact details</h2><div className="fields"><Field label="Your name" name="name" value={form.name} onChange={change} required/><Field label="Email address" name="email" type="email" value={form.email} onChange={change} required/><Field label="Phone number" name="phone" type="tel" value={form.phone} onChange={change} required/></div><h2 className="subhead">Choose a time</h2><div className="fields"><Field label="Preferred date" name="date" type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={change} required/><label className="field"><span>Time slot</span><select name="time" value={form.time} onChange={change} required><option value="">Choose a time</option>{['8:00 AM - 10:00 AM','10:00 AM - 12:00 PM','12:00 PM - 2:00 PM','2:00 PM - 4:00 PM','4:00 PM - 6:00 PM'].map(value=><option key={value}>{value}</option>)}</select></label></div><h2 className="subhead">Where should we come?</h2><label className="field"><span>Service address</span><textarea name="address" rows="2" value={form.address} onChange={change} placeholder="House number, street, area and city" required/></label><label className="field"><span>Anything else we should know? <small>Optional</small></span><textarea name="notes" rows="3" value={form.notes} onChange={change} placeholder="Tell us what needs attention"/></label><PaymentSection method={paymentMethod} setMethod={setPaymentMethod} amount={payable} seed={qrSeed} refreshQr={()=>setQrSeed(Date.now())}/>{error&&<p className="error">{error}</p>}<button className="btn btn-red full">{paymentMethod==='online'?'Confirm & pay with QR':'Confirm booking (Pay Cash)'} <ArrowRight size={15}/></button><small className="fine">Your professional will confirm scope and any added cost before work begins.</small></form><aside className="summary"><div className="summary-service"><img src={item.image} alt=""/><b>{item.name}<small>Home EZ service</small></b></div>{activeEstimate?<><div className="sum-row"><span>Home size</span><b>{activeEstimate.homeSize}</b></div>{activeEstimate.addons.length>0&&<div className="sum-row"><span>Add-ons</span><b>{activeEstimate.addons.join(', ')}</b></div>}{activeEstimate.urgent&&<div className="sum-row"><span>Urgency</span><b>Same-day (+₹250)</b></div>}<div className="sum-row"><span>Est. duration</span><b>{activeEstimate.duration}</b></div><div className="sum-total"><span>Estimated range</span><b>{activeEstimate.range}</b></div></>:<><div className="sum-row"><span>Starting price</span><b>{currency(item.price)}</b></div><div className="sum-row"><span>Booking fee</span><b>₹0</b></div><div className="sum-total"><span>Estimated total</span><b>{currency(item.price)}</b></div></>}<p>Payment method: <b>{paymentMethod==='online'?'Online Pay (QR / UPI)':'Offline Pay (Cash)'}</b></p><div className="secure"><ShieldCheck size={15}/>{paymentMethod==='online'?'Scan QR to pay online':'Pay cash after service'}</div></aside></div></div>}
function Field({label,name,value,onChange,type='text',required=false,...rest}){return <label className="field"><span>{label}</span><input type={type} name={name} value={value} onChange={onChange} required={required} {...rest}/></label>}
function Auth({mode,go,submit,otpSignIn,resetPassword,pendingAuth,verifyOtp,resendOtp,cancelOtp}){
 const codes=['+91','+1','+44','+61','+971']
 const [form,setForm]=useState({name:'',email:'',countryCode:'+91',phone:'',password:'',role:'Customer',category:'Plumbing'})
 const [loginTab,setLoginTab]=useState('password')
 const [otpChannel,setOtpChannel]=useState('email')
 const [forgot,setForgot]=useState(false)
 const [newPassword,setNewPassword]=useState('')
 const [otpState,setOtpState]=useState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})
 const [error,setError]=useState('')
 const [busy,setBusy]=useState(false)
 const change=event=>{
  const {name,value}=event.target
  setForm(prev=>({...prev,[name]:value}))
  if((name==='email'&&otpState.channel==='email')||((name==='phone'||name==='countryCode')&&otpState.channel==='phone')){
   setOtpState(prev=>({...prev,verified:false,token:'',code:'',error:''}))
  }
 }
 useEffect(()=>{
  if(otpState.cooldown<=0)return
  const timer=setTimeout(()=>setOtpState(prev=>({...prev,cooldown:prev.cooldown-1})),1000)
  return()=>clearTimeout(timer)
 },[otpState.cooldown])
 useEffect(()=>{
  setError('')
  setForgot(false)
  setOtpState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})
 },[mode])
 const requestInlineOtp=async channel=>{
  const target=channel==='phone'?`${form.countryCode}${form.phone.replace(/\s+/g,'')}`:form.email.trim().toLowerCase()
  if(channel==='email'&&(!target||!target.includes('@')))return setOtpState(prev=>({...prev,error:'Enter a valid email address first.'}))
  if(channel==='phone'&&form.phone.replace(/\D/g,'').length<8)return setOtpState(prev=>({...prev,error:'Enter a valid phone number first.'}))
  setOtpState(prev=>({...prev,busy:true,error:'',channel,target,verified:false}))
  try{
   const res=await fetch('/api/send-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel,target,name:form.name||'Home EZ user'})})
   const data=await res.json()
   if(!res.ok||!data.ok)return setOtpState(prev=>({...prev,busy:false,error:data.error||'Could not send OTP.'}))
   setOtpState({channel,target,token:data.token,code:'',notice:data.notice||'',previewCode:data.previewCode||'',sent:Boolean(data.sent),verified:false,error:'',cooldown:60,busy:false})
  }catch{
   setOtpState(prev=>({...prev,busy:false,error:'Could not reach OTP service. Please try again.'}))
  }
 }
 const confirmInlineOtp=async()=>{
  if(!/^\d{6}$/.test(otpState.code.trim()))return setOtpState(prev=>({...prev,error:'Enter the 6-digit code.'}))
  setOtpState(prev=>({...prev,busy:true,error:''}))
  try{
   const res=await fetch('/api/verify-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel:otpState.channel,target:otpState.target,code:otpState.code.trim(),token:otpState.token})})
   const data=await res.json()
   if(!res.ok||!data.verified)return setOtpState(prev=>({...prev,busy:false,error:data.error||'Incorrect verification code.'}))
   setOtpState(prev=>({...prev,busy:false,verified:true,error:''}))
   return true
  }catch{
   setOtpState(prev=>({...prev,busy:false,error:'Could not verify code. Please try again.'}))
   return false
  }
 }
 if(pendingAuth){
  return <div className="auth"><div className="auth-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Warm home interior"/><div><div className="eyebrow light">TWO-STEP VERIFICATION</div><h2>Keeping your Home EZ account <em>safe.</em></h2></div></div><div className="auth-form-wrap"><button type="button" className="back" onClick={cancelOtp}>← Use a different account</button><div className="eyebrow">OTP VERIFICATION</div><h1>Enter your <em>code.</em></h1><p>{pendingAuth.sent?`We sent a 6-digit verification code to ${pendingAuth.target||pendingAuth.person.email}.`:`Verify your account (${pendingAuth.target||pendingAuth.person.email}).`}</p>{pendingAuth.notice&&<div className="otp-note">{pendingAuth.notice}{pendingAuth.previewCode&&<strong> {pendingAuth.previewCode}</strong>}</div>}<form className="auth-form" onSubmit={async event=>{event.preventDefault();if(!/^\d{6}$/.test(otpState.code.trim()))return setError('Enter the 6-digit code.');setError('');setBusy(true);try{const data=await verifyOtp(otpState.code.trim());if(!data.verified)setError(data.error||'Incorrect verification code.')}catch{setError('Could not verify code. Please try again.')}finally{setBusy(false)}}}><label className="field"><span>6-digit OTP</span><input className="otp-input" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" value={otpState.code} onChange={event=>setOtpState(prev=>({...prev,code:event.target.value.replace(/\D/g,'')}))} required/></label>{error&&<p className="otp-error">{error}</p>}<button className="btn btn-red full" disabled={busy}>{busy?'Verifying...':'Verify & continue'} <ArrowRight size={15}/></button></form><div className="auth-switch">Didn’t get the code? <button type="button" onClick={resendOtp}>Resend OTP</button></div></div></div>
 }
 if(mode==='login'&&forgot){
  return <div className="auth"><div className="auth-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Warm home interior"/><div><div className="eyebrow light">ACCOUNT RECOVERY</div><h2>Reset your password <em>safely.</em></h2></div></div><div className="auth-form-wrap"><button type="button" className="back" onClick={()=>{setForgot(false);setError('')}}>← Back to Sign in</button><div className="eyebrow">FORGOT PASSWORD</div><h1>Reset via <em>OTP.</em></h1><p>Verify your email with a 6-digit code, then choose a new password.</p><form className="auth-form" onSubmit={async event=>{event.preventDefault();if(!otpState.verified){setError('Verify your email OTP first.');return}if(newPassword.length<6){setError('Use a password with at least 6 characters.');return}setError('');setBusy(true);try{const res=await resetPassword(form.email,newPassword);if(!res.ok)return setError(res.error);setForgot(false);setNewPassword('');setOtpState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})}finally{setBusy(false)}}}><div className="field"><span>Email address</span><div className="input-with-btn"><input type="email" name="email" value={form.email} onChange={change} autoComplete="email" placeholder="you@example.com" required/><button type="button" className="btn btn-outline small" disabled={otpState.busy||otpState.cooldown>0} onClick={()=>requestInlineOtp('email')}>{otpState.cooldown>0?`${otpState.cooldown}s`:'Send OTP'}</button></div></div>{otpState.token&&!otpState.verified&&<div className="otp-inline">{otpState.notice&&<div className="otp-note">{otpState.notice}{otpState.previewCode&&<strong> {otpState.previewCode}</strong>}</div>}<div className="input-with-btn"><input className="otp-input compact" type="text" inputMode="numeric" maxLength={6} placeholder="6-digit OTP" value={otpState.code} onChange={event=>setOtpState(prev=>({...prev,code:event.target.value.replace(/\D/g,'')}))}/><button type="button" className="btn btn-dark small" disabled={otpState.busy} onClick={confirmInlineOtp}>Verify</button></div></div>}{otpState.verified&&<p className="otp-success"><Check size={14}/> Email verified</p>}{otpState.error&&<p className="otp-error">{otpState.error}</p>}<Field label="New password" name="newPassword" type="password" value={newPassword} onChange={event=>setNewPassword(event.target.value)} autoComplete="new-password" required/>{error&&<p className="otp-error">{error}</p>}<button className="btn btn-red full" disabled={busy||!otpState.verified}>{busy?'Updating...':'Reset password'} <ArrowRight size={15}/></button></form></div></div>
 }
 return <div className="auth"><div className="auth-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85" alt="Warm home interior"/><div><div className="eyebrow light">GOOD PEOPLE MAKE A DIFFERENCE</div><h2>Good help makes a house feel even more like <em>home.</em></h2></div></div><div className="auth-form-wrap"><button type="button" className="back" onClick={()=>go('/')}>← Back home</button><div className="eyebrow">WELCOME TO HOME EZ</div><h1>{mode==='register'?'Make yourself at home.':'Welcome back.'}</h1><p>{mode==='register'?'Create an account and verify with a quick 6-digit OTP.':'Sign in with your password or a one-time verification code.'}</p>{mode==='login'&&<div className="auth-tabs" role="tablist" aria-label="Sign in method"><button type="button" role="tab" aria-selected={loginTab==='password'} className={loginTab==='password'?'active':''} onClick={()=>{setLoginTab('password');setError('')}}>Password</button><button type="button" role="tab" aria-selected={loginTab==='otp'} className={loginTab==='otp'?'active':''} onClick={()=>{setLoginTab('otp');setError('')}}>Email / Phone OTP</button></div>}<form className="auth-form" onSubmit={async event=>{
  event.preventDefault()
  if(mode==='register'){
   if(!form.name.trim())return setError('Please enter your name.')
   if(form.password.length<6)return setError('Use a password with at least 6 characters.')
   if(!otpState.verified)return setError('Please verify your email or phone with OTP before creating your account.')
   setError('');setBusy(true)
   try{await submit({...form,phone:`${form.countryCode}${form.phone.replace(/\s+/g,'')}`,otpVerified:true},mode)}finally{setBusy(false)}
   return
  }
  if(loginTab==='otp'){
   if(!otpState.token)return setError('Click Send OTP to receive your 6-digit code.')
   const ok=await confirmInlineOtp()
   if(ok){await otpSignIn(otpState.channel,otpState.target,form.role)}
   return
  }
  if(form.password.length<6)return setError('Use a password with at least 6 characters.')
  setError('');setBusy(true)
  try{await submit(form,mode)}finally{setBusy(false)}
 }}>
 {mode==='register'&&<>
  <Field label="Full name" name="name" value={form.name} onChange={change} autoComplete="name" required/>
  <div className="field"><span>Phone number {otpState.verified&&otpState.channel==='phone'&&<em className="verified-badge"><Check size={12}/>Verified</em>}</span><div className="input-with-btn"><div className="phone-group"><select name="countryCode" className="country-select" value={form.countryCode} onChange={change} aria-label="Country code">{codes.map(c=><option key={c} value={c}>{c}</option>)}</select><input type="tel" name="phone" value={form.phone} onChange={change} autoComplete="tel-national" placeholder="98765 43210" required/></div><button type="button" className="btn btn-outline small" disabled={otpState.busy||(otpState.channel==='phone'&&otpState.cooldown>0)} onClick={()=>requestInlineOtp('phone')}>{otpState.channel==='phone'&&otpState.cooldown>0?`${otpState.cooldown}s`:'Send OTP'}</button></div></div>
  <div className="field"><span>Email address {otpState.verified&&otpState.channel==='email'&&<em className="verified-badge"><Check size={12}/>Verified</em>}</span><div className="input-with-btn"><input type="email" name="email" value={form.email} onChange={change} autoComplete="email" placeholder="you@example.com" required/><button type="button" className="btn btn-outline small" disabled={otpState.busy||(otpState.channel==='email'&&otpState.cooldown>0)} onClick={()=>requestInlineOtp('email')}>{otpState.channel==='email'&&otpState.cooldown>0?`${otpState.cooldown}s`:'Send OTP'}</button></div></div>
  {otpState.token&&!otpState.verified&&<div className="otp-inline">{otpState.notice&&<div className="otp-note">{otpState.notice}{otpState.previewCode&&<strong> {otpState.previewCode}</strong>}</div>}<div className="input-with-btn"><input className="otp-input compact" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="Enter 6-digit OTP" value={otpState.code} onChange={event=>setOtpState(prev=>({...prev,code:event.target.value.replace(/\D/g,'')}))}/><button type="button" className="btn btn-dark small" disabled={otpState.busy} onClick={confirmInlineOtp}>Verify</button></div><small className="fine">Code sent to {otpState.target} · expires in 10 minutes.</small></div>}
  {otpState.verified&&<p className="otp-success"><Check size={14}/> {otpState.channel==='phone'?'Phone number':'Email address'} verified</p>}
  {otpState.error&&<p className="otp-error">{otpState.error}</p>}
  {form.role==='Provider'&&<label className="field"><span>Main service category</span><select name="category" value={form.category} onChange={change}>{groups.map(([name])=><option key={name}>{name}</option>)}</select></label>}
  <Field label="Password" name="password" type="password" value={form.password} onChange={change} autoComplete="new-password" required/>
 </>}
 {mode==='login'&&loginTab==='password'&&<>
  <Field label="Email address" name="email" type="email" value={form.email} onChange={change} autoComplete="email" required/>
  <Field label="Password" name="password" type="password" value={form.password} onChange={change} autoComplete="current-password" required/>
  <div className="forgot-row"><button type="button" className="forgot-link" onClick={()=>{setForgot(true);setError('');setOtpState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})}}>Forgot password?</button></div>
 </>}
 {mode==='login'&&loginTab==='otp'&&<>
  <div className="channel-toggle">
   <button type="button" className={otpChannel==='email'?'active':''} onClick={()=>{setOtpChannel('email');setOtpState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})}}>Email</button>
   <button type="button" className={otpChannel==='phone'?'active':''} onClick={()=>{setOtpChannel('phone');setOtpState({channel:'',target:'',token:'',code:'',notice:'',previewCode:'',sent:false,verified:false,error:'',cooldown:0,busy:false})}}>Phone</button>
  </div>
  {otpChannel==='email'?<div className="field"><span>Email address</span><div className="input-with-btn"><input type="email" name="email" value={form.email} onChange={change} autoComplete="email" placeholder="you@example.com" required/><button type="button" className="btn btn-outline small" disabled={otpState.busy||otpState.cooldown>0} onClick={()=>requestInlineOtp('email')}>{otpState.cooldown>0?`${otpState.cooldown}s`:'Send OTP'}</button></div></div>:<div className="field"><span>Phone number</span><div className="input-with-btn"><div className="phone-group"><select name="countryCode" className="country-select" value={form.countryCode} onChange={change} aria-label="Country code">{codes.map(c=><option key={c} value={c}>{c}</option>)}</select><input type="tel" name="phone" value={form.phone} onChange={change} autoComplete="tel-national" placeholder="98765 43210" required/></div><button type="button" className="btn btn-outline small" disabled={otpState.busy||otpState.cooldown>0} onClick={()=>requestInlineOtp('phone')}>{otpState.cooldown>0?`${otpState.cooldown}s`:'Send OTP'}</button></div></div>}
  {otpState.token&&<div className="otp-inline">{otpState.notice&&<div className="otp-note">{otpState.notice}{otpState.previewCode&&<strong> {otpState.previewCode}</strong>}</div>}<input className="otp-input" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" value={otpState.code} onChange={event=>setOtpState(prev=>({...prev,code:event.target.value.replace(/\D/g,'')}))} required/></div>}
  {otpState.error&&<p className="otp-error">{otpState.error}</p>}
 </>}
 <label className="field"><span>{mode==='register'?'I’m joining as':'Continue as'}</span><select name="role" value={form.role} onChange={change}><option>Customer</option><option>Provider</option>{mode==='login'&&<option>Admin</option>}</select></label>
 {error&&<p className="otp-error">{error}</p>}
 <button className="btn btn-red full" disabled={busy||otpState.busy}>{busy?'Please wait...':mode==='register'?'Create my account':loginTab==='otp'?'Verify & Sign in':'Sign in'} <ArrowRight size={15}/></button>
 </form><div className="auth-switch">{mode==='register'?'Already have an account?':'New to Home EZ?'} <button type="button" onClick={()=>{cancelOtp();go(mode==='register'?'/login':'/register')}}>{mode==='register'?'Sign in':'Create an account'}</button></div><small className="fine">Protected by 6-digit OTP verification (10-minute expiry).</small></div></div>
}
function PackagesSection({membership,bookPackage,joinMembership,cancelMembership,go,addToCart,compact=false}){
 return <div className={`plans-block ${compact?'plans-inline':''}`}>
  <div className="section-head plans-head">
   <div>
    <div className="eyebrow">SAVE MORE EVERY VISIT</div>
    <h2>Packages &amp; <em>memberships.</em></h2>
    <p>Bundle everyday home care or unlock year-round member perks and priority support.</p>
   </div>
   {compact&&<button className="text-link" onClick={()=>go('/packages')}>Compare all plans <ArrowRight size={16}/></button>}
  </div>
  <div className="plans-subhead"><Package size={15}/><span>Service Packages</span></div>
  <div className="plans-grid">
   {servicePackages.map(pkg=><article className="plan-card" key={pkg.id}>
    <div className="plan-top"><span className="plan-badge">{pkg.tag}</span><span className="plan-save">{pkg.save}</span></div>
    <h3>{pkg.name}</h3>
    <p>{pkg.description}</p>
    <div className="plan-price"><strong>{currency(pkg.price)}</strong><del>{currency(pkg.oldPrice)}</del><span>/ bundle</span></div>
    <ul className="plan-list">{pkg.items.map(line=><li key={line}><Check size={14}/>{line}</li>)}</ul>
    <div className="plan-btn-row">
     <button type="button" className="btn btn-outline small" onClick={()=>addToCart&&addToCart({id:pkg.id,name:pkg.name,price:pkg.price,type:'Package'})}><ShoppingCart size={13}/>Add</button>
     <button className="btn btn-dark full" onClick={()=>bookPackage(pkg)}>Book package <ArrowRight size={15}/></button>
    </div>
   </article>)}
  </div>
  <div className="plans-subhead mem-subhead"><Crown size={15}/><span>Home EZ Memberships</span></div>
  <div className="plans-grid">
   {memberships.map(plan=>{const active=membership?.id===plan.id;return <article className={`plan-card member-card ${plan.featured?'featured':''}`} key={plan.id}>
    <div className="plan-top"><span className={`plan-badge ${plan.featured?'red':''}`}>{plan.tag}</span>{active&&<span className="plan-active">Active</span>}</div>
    <h3>{plan.name}</h3>
    <p>{plan.description}</p>
    <div className="plan-price"><strong>{currency(plan.price)}</strong><span>{plan.period}</span></div>
    <ul className="plan-list">{plan.perks.map(line=><li key={line}><Check size={14}/>{line}</li>)}</ul>
    {active?<button className="btn btn-outline full" onClick={cancelMembership}>Cancel membership</button>:<button className={`btn full ${plan.featured?'btn-red':'btn-outline'}`} onClick={()=>joinMembership(plan)}>Join membership <ArrowRight size={15}/></button>}
   </article>})}
  </div>
 </div>
}
function PackagesPage({membership,bookPackage,joinMembership,cancelMembership,go,addToCart}){
 return <div className="wrap"><button className="back" onClick={()=>go('/')}>← Back home</button><PackagesSection membership={membership} bookPackage={bookPackage} joinMembership={joinMembership} cancelMembership={cancelMembership} go={go} addToCart={addToCart}/></div>
}
function StaffPage({go,tips,sendTip}){
 const [filter,setFilter]=useState('All staff')
 const [active,setActive]=useState(null)
 const [tipTarget,setTipTarget]=useState(null)
 const visible=staffMembers.filter(member=>filter==='All staff'||member.service===filter)
 const totalTipped=id=>(tips||[]).filter(t=>t.staffId===id).reduce((sum,t)=>sum+Number(t.amount||0),0)
 return <div className="wrap staff-page">
  <button type="button" className="back" onClick={()=>go('/')}>← Back home</button>
  <div className="eyebrow">BACKGROUND-CHECKED PROFESSIONALS</div>
  <h1>Know your <em>staff.</em></h1>
  <p>Meet the trained, verified specialists who show up at your door.</p>
  <div className="pills staff-pills">
   <button type="button" className={filter==='All staff'?'selected':''} onClick={()=>setFilter('All staff')}>All staff</button>
   {groups.map(([name])=><button type="button" key={name} className={filter===name?'selected':''} onClick={()=>setFilter(name)}>{name}</button>)}
  </div>
  <div className="staff-grid">
   {visible.map(member=>{const tipped=totalTipped(member.id);return <article className="staff-card" key={member.id}>
    <div className="staff-card-top">
     <span className="staff-avatar">{member.initials}</span>
     <div>
      <h3>{member.name} {member.verified&&<BadgeCheck size={15} className="staff-verified"/>}</h3>
      <span className="staff-role">{member.role}</span>
     </div>
    </div>
    <p className="staff-bio">{member.bio}</p>
    <div className="staff-meta">
     <span><Star size={13} fill="currentColor"/><b>{member.rating}</b></span>
     <span><CheckCircle2 size={13}/>{member.jobs} jobs</span>
     <span><Clock3 size={13}/>{member.experience}</span>
    </div>
    <div className="staff-area"><MapPin size={13}/><span>{member.area}</span>{tipped>0&&<span className="staff-tipped"><Heart size={11} fill="currentColor"/>Tipped {currency(tipped)}</span>}</div>
    <div className="staff-actions">
     <button type="button" className="btn btn-outline small" onClick={()=>setActive(member)}>View profile</button>
     <button type="button" className="btn btn-tip small" onClick={()=>setTipTarget(member)}><Heart size={13}/>Tip</button>
     <button type="button" className="btn btn-dark small" onClick={()=>go(`/book/${slug(member.service)}`)}>Book {member.name.split(' ')[0]} <ArrowRight size={13}/></button>
    </div>
   </article>})}
  </div>
  {active&&<StaffModal member={active} tipped={totalTipped(active.id)} close={()=>setActive(null)} openTip={()=>{const m=active;setActive(null);setTipTarget(m)}} book={()=>{const svc=active.service;setActive(null);go(`/book/${slug(svc)}`)}}/>}
  {tipTarget&&<TipModal member={tipTarget} close={()=>setTipTarget(null)} submit={data=>{sendTip(data);setTipTarget(null)}}/>}
 </div>
}
function StaffModal({member,tipped,close,openTip,book}){
 return <div className="modal" onClick={close}>
  <div className="form-modal staff-modal" onClick={event=>event.stopPropagation()}>
   <button type="button" className="close" aria-label="Close profile" onClick={close}><X size={18}/></button>
   <div className="staff-modal-head">
    <span className="staff-avatar lg">{member.initials}</span>
    <div>
     <div className="eyebrow">VERIFIED HOME EZ PRO</div>
     <h2>{member.name}</h2>
     <span className="staff-role">{member.role}</span>
    </div>
   </div>
   <p className="staff-modal-bio">{member.bio}</p>
   <div className="staff-modal-stats">
    <div><b>{member.rating} ★</b><small>Rating</small></div>
    <div><b>{member.jobs}</b><small>Completed</small></div>
    <div><b>{member.experience}</b><small>Experience</small></div>
   </div>
   <div className="staff-detail-list">
    <div><MapPin size={14}/><span><strong>Service area:</strong> {member.area}</span></div>
    <div><Clock3 size={14}/><span><strong>Working hours:</strong> {member.hours}</span></div>
    <div><ShieldCheck size={14}/><span><strong>Languages:</strong> {member.languages.join(', ')}</span></div>
   </div>
   <div className="staff-skills">{member.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
   <div className="staff-modal-actions">
    <button type="button" className="btn btn-tip" onClick={openTip}><Heart size={15}/>{tipped>0?`Tip again (${currency(tipped)} sent)`:'Leave a tip'}</button>
    <button type="button" className="btn btn-red" onClick={book}>Book with {member.name.split(' ')[0]} <ArrowRight size={15}/></button>
   </div>
  </div>
 </div>
}
function TipModal({member,close,submit}){
 const presets=[50,100,200,500]
 const [amount,setAmount]=useState(100)
 const [custom,setCustom]=useState('')
 const [note,setNote]=useState('')
 const [error,setError]=useState('')
 const finalAmount=custom!==''?Number(custom):amount
 const handleSubmit=event=>{
  event.preventDefault()
  if(!finalAmount||finalAmount<10)return setError('Please enter a tip of at least ₹10.')
  setError('')
  submit({staffId:member.id,staffName:member.name,service:member.service,amount:Math.round(finalAmount),note:note.trim()})
 }
 return <div className="modal" onClick={close}>
  <form className="form-modal tip-modal" onClick={event=>event.stopPropagation()} onSubmit={handleSubmit}>
   <button type="button" className="close" aria-label="Close tip modal" onClick={close}><X size={18}/></button>
   <div className="staff-modal-head">
    <span className="staff-avatar lg">{member.initials}</span>
    <div>
     <div className="eyebrow">APPRECIATE GREAT WORK</div>
     <h2>Tip {member.name.split(' ')[0]}</h2>
     <span className="staff-role">100% goes directly to {member.name}</span>
    </div>
   </div>
   <div className="tip-presets" role="group" aria-label="Preset tip amounts">
    {presets.map(val=><button key={val} type="button" className={custom===''&&amount===val?'selected':''} aria-pressed={custom===''&&amount===val} onClick={()=>{setAmount(val);setCustom('')}}>{currency(val)}</button>)}
   </div>
   <label className="field"><span>Custom amount (₹) <small>Optional</small></span><input type="number" min="10" step="10" placeholder="Enter another amount" value={custom} onChange={event=>setCustom(event.target.value)}/></label>
   <label className="field"><span>Add a thank-you note <small>Optional</small></span><textarea rows="2" placeholder={`Say thanks to ${member.name.split(' ')[0]}...`} value={note} onChange={event=>setNote(event.target.value)}/></label>
   {error&&<p className="error">{error}</p>}
   <button type="submit" className="btn btn-red full"><Heart size={15}/>Send {currency(finalAmount>0?Math.round(finalAmount):0)} tip <ArrowRight size={15}/></button>
   <small className="fine">Demo tip saved in this browser. Payment gateway integration can be connected for live payouts.</small>
  </form>
 </div>
}
function Customer({session,bookings,update,go,membership,cancelMembership,addReview}){const[reviewFor,setReviewFor]=useState(null);if(!session)return <LoginPrompt go={go}/>;const mine=bookings.filter(item=>item.customerId===session.id||item.customerEmail===session.email);return <div className="wrap dashboard"><div className="dashboard-head"><div><div className="eyebrow">YOUR HOME, ALL IN ONE PLACE</div><h1>Good to see you, <em>{session.name.split(' ')[0]}.</em></h1><p>Here’s what’s happening with your home services.</p></div><div className="head-actions"><button className="btn btn-outline" onClick={()=>go('/profile')}>Edit profile</button><button className="btn btn-red" onClick={()=>go('/services')}>Book a service <Plus size={15}/></button></div></div>{membership&&<div className="member-banner"><Crown size={18}/><div><b>{membership.name} active</b><small>{membership.perks[0]} · {currency(membership.price)} {membership.period}</small></div><button className="text-link" onClick={()=>go('/packages')}>Manage plan</button><button className="btn btn-outline small" onClick={cancelMembership}>Cancel</button></div>}<div className="stats"><Stat Icon={ClipboardList} value={mine.length} text="Total bookings"/><Stat Icon={Clock3} value={mine.filter(item=>['Pending','Accepted','In progress'].includes(item.status)).length} text="In progress"/><Stat Icon={CheckCircle2} value={mine.filter(item=>item.status==='Completed').length} text="Completed"/></div><div className="dashboard-section-head"><div><h2>Your bookings</h2><p>Track and manage your service visits.</p></div><button className="text-link" onClick={()=>go('/services')}>Find another service <ArrowRight size={15}/></button></div>{mine.length?<div className="booking-list">{mine.map(item=><BookingRow key={item.id} item={item} update={update} onReview={setReviewFor}/>)}</div>:<Empty title="No bookings yet" text="When you book a service, you’ll find it here." action="Explore services" click={()=>go('/services')}/>}{reviewFor&&<ReviewModal booking={reviewFor} close={()=>setReviewFor(null)} submit={data=>{addReview(data);setReviewFor(null)}}/>}</div>}
function Provider({session,bookings,update,go,setSession}){if(!session)return <LoginPrompt go={go}/>;const mine=bookings.filter(item=>item.providerId===session.id||item.providerEmail===session.email||(!item.providerId&&item.status==='Pending')),available=session.available!==false;return <div className="wrap dashboard"><div className="dashboard-head"><div><div className="eyebrow">YOUR PROFESSIONAL WORKSPACE</div><h1>Welcome, <em>{session.name.split(' ')[0]}.</em></h1><p>Manage your schedule and help local homes run smoother.</p></div><button className={`availability ${available?'':'off'}`} onClick={()=>setSession({...session,available:!available})}><i/>{available?'Available for jobs':'Not accepting jobs'}</button></div><div className="provider-card"><span className="avatar">{session.name[0]}</span><div><b>{session.name}</b><small>{session.category||'Home service professional'} · {session.city||'Local area'}</small></div><span className={`status ${session.approved?'completed':'pending'}`}>{session.approved?'Approved pro':'Application review pending'}</span><button className="text-link" onClick={()=>go('/profile')}>Edit profile</button></div><div className="stats"><Stat Icon={ClipboardList} value={mine.length} text="Requests received"/><Stat Icon={Clock3} value={mine.filter(item=>['Accepted','In progress'].includes(item.status)).length} text="Active jobs"/><Stat Icon={CheckCircle2} value={mine.filter(item=>item.status==='Completed').length} text="Completed"/></div><div className="dashboard-section-head"><div><h2>Service requests</h2><p>Respond to jobs and update your work status.</p></div></div>{mine.length?<div className="booking-list">{mine.map(item=><BookingRow key={item.id} item={item} update={update} provider/>)}</div>:<Empty title="No requests yet" text="New customer requests will appear here once they are matched to your services."/>}</div>}
function BookingRow({item,update,provider=false,onReview}){return <article className="booking-row"><div className="booking-row-top"><code>{item.id}</code><span className={`status ${item.status.toLowerCase().replaceAll(' ','-')}`}>{item.status}</span></div><div className="booking-main"><div className="booking-service"><span><Wrench size={17}/></span><div><b>{item.serviceName||item.serviceCategory}</b><small>{provider?item.customerName:item.providerName}</small></div></div><span><CalendarDays size={15}/>{item.appointmentDate||item.date||'TBD'}</span><span><Clock3 size={15}/>{item.timeSlot||item.time||'Flexible'}</span><b>{currency(item.amount||item.totalAmount)}</b></div><div className="booking-footer"><span><MapPin size={14}/>{item.address||item.customerAddress}{item.paymentMethod&&<> · <b>{item.paymentMethod}</b></>}</span><div>{provider&&item.status==='Pending'&&<><button className="btn btn-red small" onClick={()=>update(item.id,'Accepted')}>Accept</button><button className="btn btn-outline small" onClick={()=>update(item.id,'Cancelled')}>Decline</button></>}{provider&&item.status==='Accepted'&&<button className="btn btn-dark small" onClick={()=>update(item.id,'In progress')}>Start job</button>}{provider&&item.status==='In progress'&&<button className="btn btn-dark small" onClick={()=>update(item.id,'Completed')}>Mark complete</button>}{!provider&&(item.status==='Pending'||item.status==='Accepted')&&<button className="btn btn-outline small" onClick={()=>update(item.id,'Cancelled')}>Cancel booking</button>}{!provider&&item.status==='Completed'&&!item.reviewed&&onReview&&<button className="btn btn-red small" onClick={()=>onReview(item)}>Leave review</button>}{!provider&&item.reviewed&&<span className="status completed">Reviewed</span>}</div></div></article>}
function Admin({session,go,services,bookings,users,messages,saveService,toggleService,removeService,updateBooking,updateUser,removeUser,updateMessage}){const[tab,setTab]=useState('Overview'),[edit,setEdit]=useState(null);if(!session)return <LoginPrompt go={go}/>;return <div className="admin"><aside className="admin-menu"><div className="eyebrow">HOME EZ ADMIN</div><h2>Workspace</h2>{['Overview','Services','Bookings','People','Complaints'].map((name,i)=>{const Icon=[LayoutDashboard,Wrench,CalendarDays,UserRound,Phone][i];return <button className={tab===name?'active':''} key={name} onClick={()=>setTab(name)}><Icon size={16}/>{name}</button>})}</aside><div className="admin-main"><div className="admin-title"><div><div className="eyebrow">PLATFORM OPERATIONS</div><h1>{tab}</h1></div>{tab==='Services'&&<button className="btn btn-red" onClick={()=>setEdit({id:'',name:'',category:groups[0][0],price:'',description:'',image:''})}><Plus size={15}/>Add a service</button>}</div>{tab==='Overview'&&<><div className="stats admin-stats"><Stat Icon={UserRound} value={users.length} text="Registered users"/><Stat Icon={ClipboardList} value={bookings.length} text="All bookings"/><Stat Icon={Wrench} value={services.length} text="Service listings"/></div><div className="panel"><h2>Recent bookings</h2>{bookings.slice(0,5).map(item=><BookingRow key={item.id} item={item} update={updateBooking} provider/>)}{!bookings.length&&<p className="muted">New requests will show here.</p>}</div></>}{tab==='Services'&&<div className="panel table-wrap"><table><thead><tr><th>Service</th><th>Category</th><th>Starting price</th><th>Availability</th><th>Actions</th></tr></thead><tbody>{services.map(item=><tr key={item.id}><td><img className="table-photo" src={item.image} alt=""/>{item.name}</td><td>{item.category||item.name}</td><td>{currency(item.price)}</td><td><button className={`status ${item.available?'completed':'cancelled'}`} style={{border:0}} onClick={()=>toggleService(item.id)}>{item.available?'Available':'Hidden'}</button></td><td><button className="icon-button" onClick={()=>setEdit(item)} aria-label="Edit"><Pencil size={14}/></button><button className="icon-button" onClick={()=>removeService(item.id)} aria-label="Delete"><Trash2 size={14}/></button></td></tr>)}</tbody></table></div>}{tab==='Bookings'&&<div className="booking-list">{bookings.length?bookings.map(item=><BookingRow key={item.id} item={item} update={updateBooking} provider/>):<Empty title="No bookings yet" text="Customer bookings will appear here."/>}</div>}{tab==='People'&&<div className="panel">{users.length?users.map(person=><div className="person" key={person.id}><span className="avatar">{person.name[0]}</span><b>{person.name}<small>{person.email}</small></b><span className="role">{person.role}</span><span>{person.phone}</span>{person.role==='Provider'&&<button className={`btn small ${person.approved?'btn-outline':'btn-dark'}`} onClick={()=>updateUser(person.id,{approved:!person.approved})}>{person.approved?'Revoke':'Approve'}</button>}<button className="icon-button" onClick={()=>removeUser(person.id)} aria-label="Remove user"><Trash2 size={14}/></button></div>):<p className="muted">Registered accounts will appear here.</p>}</div>}{tab==='Complaints'&&<div className="panel">{messages.length?messages.map(message=><div className="message" key={message.id}><b>{message.subject}</b><small>{message.name} · {message.email}</small><p>{message.message}</p><div className="msg-actions"><span className={`status ${message.status==='Resolved'?'completed':'pending'}`}>{message.status}</span>{message.status!=='In review'&&<button className="btn btn-outline small" onClick={()=>updateMessage(message.id,'In review')}>Mark in review</button>}{message.status!=='Resolved'&&<button className="btn btn-dark small" onClick={()=>updateMessage(message.id,'Resolved')}>Mark resolved</button>}</div></div>):<Empty title="No open messages" text="Customer messages will appear here."/>}</div>}</div>{edit&&<ServiceForm value={edit} close={()=>setEdit(null)} save={value=>{saveService(value);setEdit(null)}}/>}</div>}
function ServiceForm({value,close,save}){const[form,setForm]=useState(value),change=event=>setForm({...form,[event.target.name]:event.target.value});return <div className="modal" onClick={close}><form className="form-modal" onClick={event=>event.stopPropagation()} onSubmit={event=>{event.preventDefault();save({...form,price:Number(form.price)})}}><button type="button" className="close" onClick={close}><X size={18}/></button><h2>{value.id?'Update service':'Add a service'}</h2><Field label="Service name" name="name" value={form.name} onChange={change} required/><label className="field"><span>Category</span><select name="category" value={form.category} onChange={change}>{groups.map(([name])=><option key={name}>{name}</option>)}</select></label><Field label="Starting price" name="price" type="number" value={form.price} onChange={change} required/><label className="field"><span>Description</span><textarea name="description" value={form.description} onChange={change} required/></label><Field label="Image URL" name="image" value={form.image} onChange={change}/><button className="btn btn-red full">Save listing</button></form></div>}
function Profile({session,setSession,setUsers,notify,go,signOut}){const[form,setForm]=useState({name:session?.name||'',email:session?.email||'',phone:session?.phone||'',city:session?.city||'',address:session?.address||'',category:session?.category||groups[0][0]});if(!session)return <LoginPrompt go={go}/>;const change=event=>setForm({...form,[event.target.name]:event.target.value});return <div className="wrap profile"><div className="eyebrow">YOUR HOME EZ ACCOUNT</div><h1>Your <em>profile.</em></h1><p>Keep your contact details and service location current.</p><form className="panel" onSubmit={event=>{event.preventDefault();const next={...session,...form};setSession(next);setUsers(list=>list.map(person=>person.id===session.id?next:person));notify('Your profile has been updated.')}}><div className="fields">{[['Full name','name'],['Email address','email'],['Phone number','phone'],['City','city']].map(([label,name])=><Field key={name} label={label} name={name} value={form[name]} onChange={change} required={name==='name'||name==='email'}/>)}{session.role==='Provider'&&<label className="field"><span>Service category</span><select name="category" value={form.category} onChange={change}>{groups.map(([name])=><option key={name}>{name}</option>)}</select></label>}<label className="field wide"><span>Home or service address</span><textarea name="address" rows="3" value={form.address} onChange={change}/></label></div><div className="head-actions"><button className="btn btn-red">Save changes <Check size={15}/></button><button type="button" className="btn btn-outline" onClick={signOut}>Sign out</button></div></form></div>}
function ReviewModal({booking,close,submit}){const[rating,setRating]=useState(5),[comment,setComment]=useState('');return <div className="modal" onClick={close}><form className="form-modal" onClick={event=>event.stopPropagation()} onSubmit={event=>{event.preventDefault();submit({bookingId:booking.id,serviceName:booking.serviceName,rating:Number(rating),comment:comment.trim()||'Great service!'})}}><button type="button" className="close" onClick={close}><X size={18}/></button><h2>Review {booking.serviceName}</h2><label className="field"><span>Rating</span><select value={rating} onChange={event=>setRating(event.target.value)}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} Star{n>1?'s':''}</option>)}</select></label><label className="field"><span>Your experience</span><textarea rows="4" value={comment} onChange={event=>setComment(event.target.value)} placeholder="Share what went well..." required/></label><button className="btn btn-red full">Submit review</button></form></div>}
function LegalModal({kind,close}){const privacy=kind==='privacy';return <div className="modal" onClick={close}><div className="form-modal" onClick={event=>event.stopPropagation()}><button type="button" className="close" onClick={close}><X size={18}/></button><h2>{privacy?'Privacy Notice':'Terms of Use'}</h2><p className="muted">{privacy?'This Home EZ preview stores accounts, bookings, reviews, and membership preferences locally in your browser. No data is transmitted to external servers.':'Service prices shown are starting estimates. Confirm final scope with your assigned professional before work begins. You may cancel pending or accepted requests from your dashboard.'}</p><button className="btn btn-dark full" onClick={close}>Got it</button></div></div>}
function Contact({session,submit}){const[form,setForm]=useState({name:session?.name||'',email:session?.email||'',subject:'',message:''}),[sent,setSent]=useState(false),change=event=>setForm({...form,[event.target.name]:event.target.value});return <div className="wrap contact"><div className="eyebrow">A REAL PERSON IS HERE TO HELP</div><h1>Let’s talk about <em>home.</em></h1><p>Questions, feedback or a service concern? Send our team a note.</p><div className="contact-grid"><form className="panel" onSubmit={event=>{event.preventDefault();submit(form);setSent(true)}}><div className="fields"><Field label="Your name" name="name" value={form.name} onChange={change} required/><Field label="Email address" name="email" type="email" value={form.email} onChange={change} required/></div><Field label="What can we help with?" name="subject" value={form.subject} onChange={change} required/><label className="field"><span>Your message</span><textarea name="message" rows="6" value={form.message} onChange={change} required/></label>{sent&&<p className="success">Thanks. Your message has been sent to support.</p>}<button className="btn btn-red">Send your message <ArrowRight size={15}/></button></form><aside className="contact-aside"><div><Phone size={18}/><span><small>CALL OUR SUPPORT TEAM</small><b>1800-123-4567</b><small>Daily, 8 AM - 8 PM</small></span></div><div><Clock3 size={18}/><span><small>WE’RE HERE EVERY DAY</small><b>Real help, seven days a week</b><small>We’ll get back to you soon.</small></span></div><article><ShieldCheck size={22}/><h3>Your home comes first.</h3><p>If it’s about a booking, include the reference number so we can help faster.</p></article></aside></div></div>}
function About({go}){return <><section className="about-hero"><div className="eyebrow light">THE IDEA BEHIND HOME EZ</div><h1>Home should feel like<br/><em>the easy part.</em></h1><p>We’re here to take the guesswork out of finding good help for the place you care about most.</p><button className="btn btn-red" onClick={()=>go('/services')}>Find a service <ArrowRight size={15}/></button></section><section className="about-story"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85" alt="A warm home"/><div><div className="eyebrow">A BETTER KIND OF HELP</div><h2>Good work begins with <em>good people.</em></h2><p>Home EZ helps households find reliable service professionals and helps skilled local providers build their work. We focus on clear information, thoughtful matching and support that stays close by.</p><b>25,000+ <small>happier households</small></b><b>1,200+ <small>local professionals</small></b></div></section></>}
function Footer({go,openLegal}){return <footer className="footer"><div className="footer-grid"><div><button className="logo footer-logo" onClick={()=>go('/')}><span><Home size={18}/></span>home<strong>ez</strong><small>HOME SERVICES MADE EASY</small></button><p>Good people for the place you care about most.</p></div><div><b>Explore</b><button onClick={()=>go('/')}>Home</button><button onClick={()=>go('/services')}>All services</button><button onClick={()=>go('/staff')}>Know your staff</button><button onClick={()=>go('/packages')}>Packages &amp; plans</button><button onClick={()=>go('/about')}>How it works</button></div><div><b>Your account</b><button onClick={()=>go('/login')}>Sign in</button><button onClick={()=>go('/register')}>Create an account</button><button onClick={()=>go('/dashboard')}>My bookings</button></div><div><b>Need a hand?</b><p>Our team is here every day, 8 AM to 8 PM.</p><a href="tel:18001234567">1800-123-4567</a><button onClick={()=>go('/contact')}>Send us a message →</button></div></div><div className="footer-bottom">© {new Date().getFullYear()} Home EZ. Made with care for every home.<span className="footer-legal"><button onClick={()=>openLegal('privacy')}>Privacy</button> · <button onClick={()=>openLegal('terms')}>Terms</button></span></div></footer>}
function Feature({Icon,title,text}){return <div className="feature"><span><Icon size={18}/></span><b>{title}</b><p>{text}</p></div>}
function Stat({Icon,value,text}){return <div className="stat"><span><Icon size={18}/></span><b>{value}<small>{text}</small></b></div>}
function Empty({title,text,action,click}){return <div className="empty"><ClipboardList size={27}/><h2>{title}</h2><p>{text}</p>{action&&<button className="btn btn-dark" onClick={click}>{action}</button>}</div>}
function LoginPrompt({go}){return <Empty title="Sign in to continue" text="Your account keeps bookings and profile details together." action="Sign in" click={()=>go('/login')}/>}
const quickPrompts=['AC repair price','Deep home cleaning','Contact support']
const welcomeMsg={role:'assistant',content:'Hi! Need help picking a service, checking prices, or getting a quick estimate?'}
function ChatWidget({route}){
 const [open,setOpen]=useState(false)
 const [messages,setMessages]=useState([welcomeMsg])
 const [input,setInput]=useState('')
 const [loading,setLoading]=useState(false)
 const endRef=useRef(null)
 useEffect(()=>{setOpen(false)},[route])
 useEffect(()=>{if(open)endRef.current?.scrollIntoView({behavior:'smooth'})},[messages,loading,open])
 const resetChat=()=>{setMessages([welcomeMsg]);setInput('');setLoading(false)}
 const sendText=async text=>{
  const trimmed=text.trim()
  if(!trimmed||loading)return
  const next=[...messages,{role:'user',content:trimmed}]
  setMessages(next)
  setInput('')
  setLoading(true)
  try{
   const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next})})
   const data=await res.json()
   setMessages(prev=>[...prev,{role:'assistant',content:data?.reply||'Sorry, I could not respond right now. Please try again or call 1800-123-4567.'}])
  }catch{
   setMessages(prev=>[...prev,{role:'assistant',content:'Sorry, I am having trouble connecting right now. Please try again or call 1800-123-4567 (8 AM to 8 PM).'}])
  }finally{
   setLoading(false)
  }
 }
 const showChips=messages.length===1&&!loading
 return <div className="chat-widget">
  {open&&<section className="chat-panel" aria-label="Home EZ Assistant">
   <header className="chat-header">
    <div>
     <strong>Home EZ Assistant</strong>
     <span><i/>Online • Replies instantly</span>
    </div>
    <div className="chat-head-actions">
     <button type="button" className="chat-reset" aria-label="Clear chat" title="Clear chat" onClick={resetChat}><RotateCcw size={14}/></button>
     <button type="button" className="chat-close" aria-label="Close chat" onClick={()=>setOpen(false)}><X size={17}/></button>
    </div>
   </header>
   <div className="chat-messages">
    {messages.map((msg,idx)=><div key={idx} className={`chat-bubble ${msg.role}`}>{msg.content}</div>)}
    {loading&&<div className="chat-bubble assistant thinking">Thinking...</div>}
    <div ref={endRef}/>
   </div>
   {showChips&&<div className="chat-chips">{quickPrompts.map(prompt=><button key={prompt} type="button" onClick={()=>sendText(prompt)}>{prompt}</button>)}</div>}
   <form className="chat-input-bar" onSubmit={event=>{event.preventDefault();sendText(input)}}>
    <input value={input} onChange={event=>setInput(event.target.value)} placeholder="Ask about plumbing, AC, cleaning..." aria-label="Ask Home EZ Assistant"/>
    <button type="submit" className="chat-send" aria-label="Send message" disabled={!input.trim()||loading}><Send size={15}/></button>
   </form>
  </section>}
  <button type="button" className="chat-fab" aria-label={open?'Close Home EZ Assistant':'Open Home EZ Assistant'} aria-expanded={open} onClick={()=>setOpen(prev=>!prev)}>{open?<X size={22}/>:<MessageCircle size={22}/>}</button>
 </div>
}
function RandomQR({seed,size=148}){
 const n=21
 const inFinder=(r,c)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7)
 const finderBit=(r,c)=>{const lr=r>=n-7?r-(n-7):r,lc=c>=n-7?c-(n-7):c;if(lr===0||lr===6||lc===0||lc===6)return true;return lr>=2&&lr<=4&&lc>=2&&lc<=4}
 let s=Number(seed)||1234567
 const next=()=>{s=(s*1664525+1013904223)>>>0;return(s>>>16)&1}
 const cells=[]
 for(let r=0;r<n;r++){for(let c=0;c<n;c++){const fill=inFinder(r,c)?finderBit(r,c):((r===7||c===7)?false:next()===1);if(fill)cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1"/>)}}
 return <svg className="qr-svg" width={size} height={size} viewBox={`-1 -1 ${n+2} ${n+2}`} role="img" aria-label="Demo UPI QR code"><rect x="-1" y="-1" width={n+2} height={n+2} fill="#fff"/>{cells}</svg>
}
function PaymentSection({method,setMethod,amount,seed,refreshQr}){
 return <div className="payment-box">
  <h2 className="subhead">Payment method</h2>
  <div className="pay-options" role="radiogroup" aria-label="Payment method">
   <button type="button" role="radio" aria-checked={method==='online'} className={method==='online'?'pay-option active':'pay-option'} onClick={()=>setMethod('online')}>
    <QrCode size={18}/>
    <span><b>Online Pay (QR)</b><small>Scan UPI / QR to pay now</small></span>
   </button>
   <button type="button" role="radio" aria-checked={method==='offline'} className={method==='offline'?'pay-option active':'pay-option'} onClick={()=>setMethod('offline')}>
    <Banknote size={18}/>
    <span><b>Offline Pay (Cash)</b><small>Pay cash after service</small></span>
   </button>
  </div>
  {method==='online'?<div className="qr-card">
   <RandomQR seed={seed}/>
   <div className="qr-meta">
    <b>Scan to pay {currency(amount)}</b>
    <span>UPI ID: <code>homeez.demo@upi</code></span>
    <small>Demo QR code generated for this order. Works with any UPI scanner UI preview.</small>
    <button type="button" className="text-link" onClick={refreshQr}>Generate new QR →</button>
   </div>
  </div>:<div className="cash-card">
   <Banknote size={18}/>
   <div>
    <b>Cash / Pay on delivery</b>
    <p>Pay {currency(amount)} directly to your Home EZ professional after the work is completed.</p>
   </div>
  </div>}
 </div>
}
function CartDrawer({cart,updateQty,remove,close,checkout}){
 const [method,setMethod]=useState('online')
 const [qrSeed,setQrSeed]=useState(()=>Date.now())
 const total=cart.reduce((sum,entry)=>sum+entry.price*entry.qty,0)
 return <div className="drawer-overlay" onClick={close}>
  <aside className="cart-drawer" onClick={event=>event.stopPropagation()} aria-label="Your cart">
   <header className="cart-head">
    <div><strong>Your Cart</strong><small>{cart.reduce((sum,entry)=>sum+entry.qty,0)} item{cart.reduce((sum,entry)=>sum+entry.qty,0)===1?'':'s'}</small></div>
    <button type="button" className="close" aria-label="Close cart" onClick={close}><X size={18}/></button>
   </header>
   <div className="cart-body">
    {cart.length?<>
     <div className="cart-items">
      {cart.map(entry=><div className="cart-item" key={entry.id}>
       <div><b>{entry.name}</b><small>{entry.type} · {currency(entry.price)}</small></div>
       <div className="cart-item-controls">
        <button type="button" aria-label="Decrease quantity" onClick={()=>updateQty(entry.id,-1)}>−</button>
        <span>{entry.qty}</span>
        <button type="button" aria-label="Increase quantity" onClick={()=>updateQty(entry.id,1)}>+</button>
        <button type="button" className="icon-button" aria-label={`Remove ${entry.name}`} onClick={()=>remove(entry.id)}><Trash2 size={13}/></button>
       </div>
      </div>)}
     </div>
     <div className="cart-total"><span>Total payable</span><strong>{currency(total)}</strong></div>
     <PaymentSection method={method} setMethod={setMethod} amount={total} seed={qrSeed} refreshQr={()=>setQrSeed(Date.now())}/>
    </>:<div className="empty cart-empty"><ShoppingCart size={28}/><h2>Your cart is empty</h2><p>Add services or packages to pay online with QR or offline with cash.</p></div>}
   </div>
   {cart.length>0&&<footer className="cart-foot">
    <button type="button" className="btn btn-red full" onClick={()=>checkout(method)}>{method==='online'?`Paid via QR · Place order (${currency(total)})`:`Confirm Cash Order (${currency(total)})`} <ArrowRight size={15}/></button>
   </footer>}
  </aside>
 </div>
}

