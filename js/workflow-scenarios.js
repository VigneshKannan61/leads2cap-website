/* Leads2Cap Shared Workflow Scenario Data (32 Sub-Niches) */
window.LEADS2CAP_WORKFLOW_SCENARIOS = {
  "medspas-aesthetic-clinics": {
    business: "Radiance MedSpa",
    caller: "Sarah Mitchell",
    phone: "(512) 555-0164",
    steps: [
      { title: "A new call comes in", desc: "A prospective patient calls your MedSpa about a consultation." },
      { title: "The receptionist answers", desc: "The receptionist answers routine questions and understands what the caller needs." },
      { title: "The inquiry is saved", desc: "Your team can review the caller\u2019s details and consultation request." },
      { title: "Booking or follow-up", desc: "The caller receives a booking link or your team follows up." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Radiance MedSpa. How can I help you today?" },
      { speaker: "Sarah Mitchell", text: "Hi, I\u2019d like to request a Botox consultation for Thursday afternoon." },
      { speaker: "Receptionist", text: "I\u2019d be glad to help with your consultation request. May I have your full name and phone number so our team can confirm your time?" },
      { speaker: "Sarah Mitchell", text: "Sarah Mitchell, (512) 555-0164." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Sarah Mitchell" },
      { label: "Phone", value: "(512) 555-0164" },
      { label: "Request", value: "Botox consultation" },
      { label: "Preferred time", value: "Thursday afternoon" },
      { label: "Source", value: "AI receptionist" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Booking link shared", done: true },
      { text: "Front desk notified", done: true },
      { text: "Consultation", badge: "Awaiting confirmation" }
    ]
  },
  "dental-orthodontic-practices": {
    business: "BrightSmile Dental",
    caller: "Emily Carter",
    phone: "(512) 555-0112",
    steps: [
      { title: "A patient calls", desc: "A new patient calls your dental practice about a routine cleaning." },
      { title: "The receptionist answers", desc: "The receptionist captures new-patient status and preferred appointment day." },
      { title: "The inquiry is saved", desc: "Your scheduling team can review the patient\u2019s details in one place." },
      { title: "Scheduling follow-up", desc: "The dental appointment request is sent to your scheduling team." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling BrightSmile Dental. How can I help you today?" },
      { speaker: "Emily Carter", text: "Hi, I\u2019m a new patient and I\u2019d like to schedule a routine dental cleaning." },
      { speaker: "Receptionist", text: "We\u2019d be glad to help. What day works best for you, and may I have your name?" },
      { speaker: "Emily Carter", text: "Emily Carter, and Tuesday morning works best." }
    ],
    inquiryBadge: "Scheduling review",
    fields: [
      { label: "Name", value: "Emily Carter" },
      { label: "Phone", value: "(512) 555-0112" },
      { label: "Patient status", value: "New patient" },
      { label: "Appointment type", value: "Routine dental cleaning" },
      { label: "Preferred day", value: "Tuesday morning" },
      { label: "Status", value: "Sent to scheduling team" }
    ],
    outcomes: [
      { text: "Patient inquiry saved", done: true },
      { text: "Scheduling team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Appointment", badge: "Awaiting confirmation" }
    ]
  },
  "chiropractic-physical-therapy-clinics": {
    business: "MotionCare Therapy",
    caller: "Jason Brooks",
    phone: "(512) 555-0118",
    steps: [
      { title: "A patient calls", desc: "A caller contacts your clinic to request an initial physical therapy visit." },
      { title: "The receptionist answers", desc: "The receptionist captures appointment category, preferred time, and status." },
      { title: "The inquiry is saved", desc: "Your front desk reviews the initial appointment request in your dashboard." },
      { title: "Clinic follow-up", desc: "Your team confirms the evaluation time with the patient." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling MotionCare Therapy. How can I assist you?" },
      { speaker: "Jason Brooks", text: "I\u2019d like to request an initial physical therapy appointment." },
      { speaker: "Receptionist", text: "Of course. Have you visited us before, and what time of day do you prefer?" },
      { speaker: "Jason Brooks", text: "I\u2019m a new patient, and Wednesday afternoon works well." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Jason Brooks" },
      { label: "Phone", value: "(512) 555-0118" },
      { label: "Category", value: "Initial PT evaluation" },
      { label: "Preferred time", value: "Wednesday afternoon" },
      { label: "New patient", value: "Yes" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Evaluation request saved", done: true },
      { text: "Front desk notified", done: true },
      { text: "SMS follow-up sent", done: true },
      { text: "Initial visit", badge: "Awaiting confirmation" }
    ]
  },
  "dermatology-wellness-clinics": {
    business: "ClearView Dermatology",
    caller: "Rachel Kim",
    phone: "(512) 555-0124",
    steps: [
      { title: "A patient calls", desc: "A prospective patient calls about a dermatology consultation." },
      { title: "The receptionist answers", desc: "The receptionist captures appointment category, preferred day, and location." },
      { title: "The inquiry is saved", desc: "The consultation request is routed to your clinic staff." },
      { title: "Staff follow-up", desc: "Your clinic team confirms the visit and handles any clinical questions." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling ClearView Dermatology. How can I help you today?" },
      { speaker: "Rachel Kim", text: "I\u2019d like to request a dermatology consultation at your North Austin clinic." },
      { speaker: "Receptionist", text: "I can pass that along to our clinic staff. What day works best for you?" },
      { speaker: "Rachel Kim", text: "Friday morning, please. My name is Rachel Kim." }
    ],
    inquiryBadge: "Routed to staff",
    fields: [
      { label: "Name", value: "Rachel Kim" },
      { label: "Phone", value: "(512) 555-0124" },
      { label: "Category", value: "Dermatology consultation" },
      { label: "Preferred day", value: "Friday morning" },
      { label: "Location", value: "North Austin" },
      { label: "Status", value: "Routed to clinic staff" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Routed to clinic staff", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Consultation", badge: "Awaiting confirmation" }
    ]
  },
  "outpatient-specialty-clinics": {
    business: "Summit Specialty Clinic",
    caller: "Mark Taylor",
    phone: "(512) 555-0131",
    steps: [
      { title: "A patient calls", desc: "A new patient asks how to arrange a specialist visit." },
      { title: "The receptionist answers", desc: "The receptionist captures scheduling category, location, and callback time." },
      { title: "The inquiry is saved", desc: "Your scheduling coordinators see the full request in the dashboard." },
      { title: "Coordinator callback", desc: "Your scheduling team follows up to coordinate the specialist visit." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Summit Specialty Clinic. How can I help you?" },
      { speaker: "Mark Taylor", text: "Hi, I\u2019m a new patient and wanted to ask how to arrange a specialist visit." },
      { speaker: "Receptionist", text: "I can have our scheduling team call you back. Which location and callback time work best?" },
      { speaker: "Mark Taylor", text: "Main campus, and afternoons after 2 PM. I\u2019m Mark Taylor." }
    ],
    inquiryBadge: "Callback requested",
    fields: [
      { label: "Name", value: "Mark Taylor" },
      { label: "Phone", value: "(512) 555-0131" },
      { label: "Category", value: "Specialist visit" },
      { label: "Callback time", value: "Afternoons after 2 PM" },
      { label: "Location", value: "Main campus" },
      { label: "Status", value: "Callback requested" }
    ],
    outcomes: [
      { text: "Callback request saved", done: true },
      { text: "Scheduling team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Specialist visit", badge: "Callback pending" }
    ]
  },
  "hvac": {
    business: "Evergreen Heating & Cooling",
    caller: "David Carter",
    phone: "(512) 555-0198",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls your HVAC company about an AC or heating issue." },
      { title: "The receptionist answers", desc: "The receptionist captures ZIP code, equipment type, and preferred visit time." },
      { title: "The inquiry is saved", desc: "Your dispatch team can review the service request in one place." },
      { title: "Booking or dispatch", desc: "The technician visit request is sent to your dispatch team." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Evergreen Heating & Cooling. How can I help you today?" },
      { speaker: "David Carter", text: "Our air conditioner is running, but it\u2019s not cooling the house." },
      { speaker: "Receptionist", text: "I can send that to our dispatch team. May I have your name, ZIP code, and preferred visit time?" },
      { speaker: "David Carter", text: "David Carter, ZIP 78704, anytime tomorrow morning." }
    ],
    inquiryBadge: "Sent to dispatch",
    fields: [
      { label: "Name", value: "David Carter" },
      { label: "Phone", value: "(512) 555-0198" },
      { label: "Service ZIP", value: "78704" },
      { label: "Equipment", value: "Central AC" },
      { label: "Preferred time", value: "Tomorrow morning" },
      { label: "Status", value: "Sent to dispatch" }
    ],
    outcomes: [
      { text: "Service request saved", done: true },
      { text: "Dispatch team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Technician visit", badge: "Awaiting confirmation" }
    ]
  },
  "plumbing": {
    business: "BlueFlow Plumbing",
    caller: "Hannah Lopez",
    phone: "(512) 555-0145",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls about a leaking kitchen sink." },
      { title: "The receptionist answers", desc: "The receptionist captures service area, issue category, and visit window." },
      { title: "The inquiry is saved", desc: "Your plumbing team reviews the repair request in the dashboard." },
      { title: "Dispatch follow-up", desc: "Your team confirms the plumber visit with the homeowner." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling BlueFlow Plumbing. How can I help you today?" },
      { speaker: "Hannah Lopez", text: "My kitchen sink is leaking underneath and I need a plumber to take a look." },
      { speaker: "Receptionist", text: "I can log that for our team. What is your name, neighborhood, and preferred visit time?" },
      { speaker: "Hannah Lopez", text: "Hannah Lopez, South Congress, this afternoon if possible." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Hannah Lopez" },
      { label: "Phone", value: "(512) 555-0145" },
      { label: "Service area", value: "South Congress" },
      { label: "Issue", value: "Kitchen sink leak" },
      { label: "Preferred time", value: "This afternoon" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Plumbing request saved", done: true },
      { text: "Dispatch team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Plumber visit", badge: "Awaiting confirmation" }
    ]
  },
  "electrical": {
    business: "BrightLine Electric",
    caller: "Kevin Patel",
    phone: "(512) 555-0149",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls to request ceiling fan installation." },
      { title: "The receptionist answers", desc: "The receptionist captures property ZIP code, installation type, and preferred day." },
      { title: "The inquiry is saved", desc: "Your electrical team reviews the project details in one place." },
      { title: "Appointment follow-up", desc: "Your team confirms the electrician appointment." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling BrightLine Electric. How can I help you?" },
      { speaker: "Kevin Patel", text: "I need two ceiling fans installed in our bedrooms." },
      { speaker: "Receptionist", text: "We\u2019d be glad to help. What is your ZIP code and preferred day?" },
      { speaker: "Kevin Patel", text: "78745, and Friday works best. My name is Kevin Patel." }
    ],
    inquiryBadge: "Appointment request",
    fields: [
      { label: "Name", value: "Kevin Patel" },
      { label: "Phone", value: "(512) 555-0149" },
      { label: "Property ZIP", value: "78745" },
      { label: "Installation", value: "Ceiling fan install" },
      { label: "Preferred day", value: "Friday" },
      { label: "Status", value: "Appointment request" }
    ],
    outcomes: [
      { text: "Installation request saved", done: true },
      { text: "Estimator notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Electrician visit", badge: "Awaiting confirmation" }
    ]
  },
  "roofing": {
    business: "Summit Ridge Roofing",
    caller: "Brian Miller",
    phone: "(512) 555-0153",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls to request a roof inspection estimate." },
      { title: "The receptionist answers", desc: "The receptionist captures property area, property type, and inspection day." },
      { title: "The inquiry is saved", desc: "Your estimators review the inspection request in the dashboard." },
      { title: "Inspection follow-up", desc: "Your team confirms the roof inspection window." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Summit Ridge Roofing. How can I help you?" },
      { speaker: "Brian Miller", text: "I\u2019d like to request a roof inspection estimate for my home." },
      { speaker: "Receptionist", text: "Certainly. What area is your home in, and what day works best for an inspection?" },
      { speaker: "Brian Miller", text: "Round Rock, single-family home, Monday morning. I\u2019m Brian Miller." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Brian Miller" },
      { label: "Phone", value: "(512) 555-0153" },
      { label: "Property area", value: "Round Rock" },
      { label: "Property type", value: "Single-family home" },
      { label: "Preferred day", value: "Monday morning" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Inspection request saved", done: true },
      { text: "Estimator notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Roof inspection", badge: "Awaiting confirmation" }
    ]
  },
  "pest-control": {
    business: "ClearHome Pest Services",
    caller: "Laura Nguyen",
    phone: "(512) 555-0158",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner asks about an ant infestation and available appointments." },
      { title: "The receptionist answers", desc: "The receptionist captures ZIP code, pest category, and preferred visit time." },
      { title: "The inquiry is saved", desc: "Your pest control team reviews the consultation request." },
      { title: "Booking or follow-up", desc: "Your team confirms the inspection or treatment visit." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling ClearHome Pest Services. How can I help?" },
      { speaker: "Laura Nguyen", text: "We\u2019re seeing ants in our kitchen and want to schedule a service." },
      { speaker: "Receptionist", text: "I can help get that started. What is your ZIP code and preferred visit time?" },
      { speaker: "Laura Nguyen", text: "78750, and Thursday morning. My name is Laura Nguyen." }
    ],
    inquiryBadge: "Consultation requested",
    fields: [
      { label: "Name", value: "Laura Nguyen" },
      { label: "Phone", value: "(512) 555-0158" },
      { label: "Service ZIP", value: "78750" },
      { label: "Pest category", value: "Ants" },
      { label: "Preferred time", value: "Thursday morning" },
      { label: "Status", value: "Consultation requested" }
    ],
    outcomes: [
      { text: "Pest request saved", done: true },
      { text: "Route team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Service visit", badge: "Awaiting confirmation" }
    ]
  },
  "landscaping-lawn-care": {
    business: "GreenPath Landscaping",
    caller: "Chris Evans",
    phone: "(512) 555-0161",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls to request weekly lawn maintenance." },
      { title: "The receptionist answers", desc: "The receptionist captures property location, service type, and frequency." },
      { title: "The inquiry is saved", desc: "Your estimating team reviews the recurring service request." },
      { title: "Estimate follow-up", desc: "Your team follows up with a lawn care estimate." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling GreenPath Landscaping. How can I help you?" },
      { speaker: "Chris Evans", text: "I\u2019m looking for weekly lawn maintenance for my yard." },
      { speaker: "Receptionist", text: "I\u2019d be glad to pass that to our team. Where is the property located?" },
      { speaker: "Chris Evans", text: "Cedar Park. My name is Chris Evans." }
    ],
    inquiryBadge: "Estimate requested",
    fields: [
      { label: "Name", value: "Chris Evans" },
      { label: "Phone", value: "(512) 555-0161" },
      { label: "Location", value: "Cedar Park" },
      { label: "Service type", value: "Lawn maintenance" },
      { label: "Frequency", value: "Weekly" },
      { label: "Status", value: "Estimate requested" }
    ],
    outcomes: [
      { text: "Lawn request saved", done: true },
      { text: "Estimator notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Walk-through", badge: "Awaiting confirmation" }
    ]
  },
  "cleaning-services": {
    business: "FreshSpace Cleaning",
    caller: "Megan Scott",
    phone: "(512) 555-0166",
    steps: [
      { title: "A customer calls", desc: "A customer requests cleaning for a three-bedroom home." },
      { title: "The receptionist answers", desc: "The receptionist captures service area, property size, and cleaning preference." },
      { title: "The inquiry is saved", desc: "Your cleaning team reviews the estimate request in the dashboard." },
      { title: "Booking or estimate", desc: "Your team confirms the cleaning slot or estimate." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling FreshSpace Cleaning. How can I help?" },
      { speaker: "Megan Scott", text: "I\u2019d like to request a cleaning for my three-bedroom home." },
      { speaker: "Receptionist", text: "Of course. What area are you in, and are you looking for a standard or deep clean?" },
      { speaker: "Megan Scott", text: "Westlake, standard clean. My name is Megan Scott." }
    ],
    inquiryBadge: "Estimate requested",
    fields: [
      { label: "Name", value: "Megan Scott" },
      { label: "Phone", value: "(512) 555-0166" },
      { label: "Service area", value: "Westlake" },
      { label: "Property size", value: "3-bedroom home" },
      { label: "Preference", value: "Standard clean" },
      { label: "Status", value: "Estimate requested" }
    ],
    outcomes: [
      { text: "Cleaning request saved", done: true },
      { text: "Team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Cleaning slot", badge: "Awaiting confirmation" }
    ]
  },
  "personal-injury-law-firms": {
    business: "Crestwood Injury Law",
    caller: "Daniel Reyes",
    phone: "(512) 555-0170",
    steps: [
      { title: "A caller reaches out", desc: "A caller requests an initial consultation following a vehicle accident." },
      { title: "The receptionist answers", desc: "The receptionist collects basic contact info and broad matter category." },
      { title: "The inquiry is saved", desc: "Your legal intake team reviews the consultation request." },
      { title: "Attorney callback", desc: "Your team follows up for an initial consultation." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Crestwood Injury Law. How may I direct your call?" },
      { speaker: "Daniel Reyes", text: "I was in a vehicle accident and would like to request an initial consultation." },
      { speaker: "Receptionist", text: "I can arrange for our intake team to call you back. May I have your name, city, and preferred callback time?" },
      { speaker: "Daniel Reyes", text: "Daniel Reyes, Austin, this afternoon." }
    ],
    inquiryBadge: "Callback requested",
    fields: [
      { label: "Name", value: "Daniel Reyes" },
      { label: "Phone", value: "(512) 555-0170" },
      { label: "Matter category", value: "Vehicle accident" },
      { label: "Location", value: "Austin" },
      { label: "Callback time", value: "This afternoon" },
      { label: "Status", value: "Attorney callback requested" }
    ],
    outcomes: [
      { text: "Intake summary saved", done: true },
      { text: "Legal team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Attorney callback", badge: "Callback pending" }
    ]
  },
  "family-law-firms": {
    business: "Oakbridge Family Law",
    caller: "Claire Bennett",
    phone: "(512) 555-0173",
    steps: [
      { title: "A potential client calls", desc: "A caller requests an initial divorce consultation." },
      { title: "The receptionist answers", desc: "The receptionist captures broad matter category, preferred time, and contact preference." },
      { title: "The inquiry is saved", desc: "Your family law team reviews the consultation request." },
      { title: "Consultation follow-up", desc: "Your team confirms the consultation time." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Oakbridge Family Law. How can I assist you?" },
      { speaker: "Claire Bennett", text: "I\u2019d like to request an initial divorce consultation." },
      { speaker: "Receptionist", text: "I can submit that request for our team. What time works best, and how do you prefer we reach you?" },
      { speaker: "Claire Bennett", text: "Claire Bennett, weekday mornings by phone." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Claire Bennett" },
      { label: "Phone", value: "(512) 555-0173" },
      { label: "Matter category", value: "Divorce consultation" },
      { label: "Preferred time", value: "Weekday mornings" },
      { label: "Contact pref.", value: "Phone call" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Paralegal notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Consultation", badge: "Awaiting confirmation" }
    ]
  },
  "immigration-corporate-legal-practices": {
    business: "Horizon Legal Partners",
    caller: "Arjun Mehta",
    phone: "(512) 555-0176",
    steps: [
      { title: "A business owner calls", desc: "A business owner requests a consultation about employment immigration." },
      { title: "The receptionist answers", desc: "The receptionist captures business name, service category, and preferred time." },
      { title: "The inquiry is saved", desc: "The consultation request is routed to your legal team." },
      { title: "Attorney follow-up", desc: "Your team follows up to schedule the consultation." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Horizon Legal Partners. How can I help you today?" },
      { speaker: "Arjun Mehta", text: "I\u2019d like to request a consultation about employment immigration services for my company." },
      { speaker: "Receptionist", text: "I\u2019d be glad to route that. May I have your name, company name, and preferred time?" },
      { speaker: "Arjun Mehta", text: "Arjun Mehta with Apex Systems, tomorrow afternoon." }
    ],
    inquiryBadge: "Request routed",
    fields: [
      { label: "Name", value: "Arjun Mehta" },
      { label: "Phone", value: "(512) 555-0176" },
      { label: "Business", value: "Apex Systems" },
      { label: "Category", value: "Employment immigration" },
      { label: "Preferred time", value: "Tomorrow afternoon" },
      { label: "Status", value: "Routed to attorneys" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Legal team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Consultation", badge: "Awaiting confirmation" }
    ]
  },
  "criminal-defense-firms": {
    business: "Westfield Defense Law",
    caller: "Trevor Hayes",
    phone: "(512) 555-0179",
    steps: [
      { title: "A caller reaches out", desc: "A caller requests to speak with a defense attorney." },
      { title: "The receptionist answers", desc: "The receptionist captures callback number, inquiry category, and contact preference." },
      { title: "The inquiry is saved", desc: "A priority callback request is routed to your staff." },
      { title: "Priority callback", desc: "Your defense team follows up promptly." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Westfield Defense Law. How can I assist you?" },
      { speaker: "Trevor Hayes", text: "I need to speak with a defense attorney as soon as possible." },
      { speaker: "Receptionist", text: "I will route a priority callback request to our staff right away. May I have your name and best callback number?" },
      { speaker: "Trevor Hayes", text: "Trevor Hayes, (512) 555-0179, please call me." }
    ],
    inquiryBadge: "Priority callback",
    fields: [
      { label: "Name", value: "Trevor Hayes" },
      { label: "Callback", value: "(512) 555-0179" },
      { label: "Category", value: "Defense consultation" },
      { label: "Contact method", value: "Phone call" },
      { label: "Preference", value: "Immediate callback" },
      { label: "Status", value: "Routed to staff" }
    ],
    outcomes: [
      { text: "Priority request saved", done: true },
      { text: "Staff alerted", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Attorney callback", badge: "Priority pending" }
    ]
  },
  "real-estate-estate-planning-attorneys": {
    business: "Heritage Estate Law",
    caller: "Patricia Gomez",
    phone: "(512) 555-0182",
    steps: [
      { title: "A client calls", desc: "A potential client requests a consultation about preparing a will." },
      { title: "The receptionist answers", desc: "The receptionist captures service category, location, and preferred day." },
      { title: "The inquiry is saved", desc: "Your estate planning team reviews the consultation request." },
      { title: "Consultation follow-up", desc: "Your team confirms the consultation appointment." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Heritage Estate Law. How can I help you?" },
      { speaker: "Patricia Gomez", text: "I\u2019d like to request a consultation about preparing a will." },
      { speaker: "Receptionist", text: "I can help submit that request. What city are you in, and which day works best?" },
      { speaker: "Patricia Gomez", text: "Austin, and Thursday works well. I\u2019m Patricia Gomez." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Patricia Gomez" },
      { label: "Phone", value: "(512) 555-0182" },
      { label: "Category", value: "Will preparation" },
      { label: "Location", value: "Austin" },
      { label: "Preferred day", value: "Thursday" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Legal team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Consultation", badge: "Awaiting confirmation" }
    ]
  },
  "residential-real-estate-brokerages": {
    business: "HarborPoint Realty",
    caller: "Olivia Martin",
    phone: "(512) 555-0185",
    steps: [
      { title: "A buyer calls", desc: "A prospective buyer requests a property showing." },
      { title: "The receptionist answers", desc: "The receptionist identifies the property reference and preferred viewing time." },
      { title: "The inquiry is saved", desc: "The showing request is sent to your brokerage agent." },
      { title: "Agent follow-up", desc: "Your agent confirms the showing time with the buyer." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling HarborPoint Realty. How can I help you today?" },
      { speaker: "Olivia Martin", text: "I saw your listing on Maplewood Lane and would like to request a showing." },
      { speaker: "Receptionist", text: "I\u2019ll send that to our agent right away. What viewing time works best for you?" },
      { speaker: "Olivia Martin", text: "Saturday at 11 AM. My name is Olivia Martin." }
    ],
    inquiryBadge: "Sent to agent",
    fields: [
      { label: "Name", value: "Olivia Martin" },
      { label: "Phone", value: "(512) 555-0185" },
      { label: "Property", value: "Maplewood Lane listing" },
      { label: "Inquiry", value: "Buyer showing" },
      { label: "Preferred time", value: "Saturday 11 AM" },
      { label: "Status", value: "Sent to agent" }
    ],
    outcomes: [
      { text: "Showing request saved", done: true },
      { text: "Listing agent notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Property showing", badge: "Awaiting confirmation" }
    ]
  },
  "commercial-real-estate-teams": {
    business: "MetroSpace Commercial",
    caller: "Nathaniel Ross",
    phone: "(512) 555-0188",
    steps: [
      { title: "A business owner calls", desc: "A business owner asks about office space availability." },
      { title: "The receptionist answers", desc: "The receptionist captures company, desired location, and space needs." },
      { title: "The inquiry is saved", desc: "Your commercial team reviews the space inquiry." },
      { title: "Broker callback", desc: "A commercial agent follows up with available options." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling MetroSpace Commercial. How can I assist you?" },
      { speaker: "Nathaniel Ross", text: "We\u2019re looking for about 3,500 square feet of office space downtown." },
      { speaker: "Receptionist", text: "I can have a commercial agent call you back. May I have your name and company?" },
      { speaker: "Nathaniel Ross", text: "Nathaniel Ross with Ross & Co." }
    ],
    inquiryBadge: "Callback requested",
    fields: [
      { label: "Name", value: "Nathaniel Ross" },
      { label: "Company", value: "Ross & Co." },
      { label: "Phone", value: "(512) 555-0188" },
      { label: "Location", value: "Downtown" },
      { label: "Space needed", value: "~3,500 sq ft office" },
      { label: "Status", value: "Agent callback requested" }
    ],
    outcomes: [
      { text: "CRE inquiry saved", done: true },
      { text: "Commercial broker notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Broker callback", badge: "Callback pending" }
    ]
  },
  "property-management-companies": {
    business: "Evergreen Property Management",
    caller: "Carlos Rivera",
    phone: "(512) 555-0190",
    steps: [
      { title: "A tenant calls", desc: "A tenant reports a non-urgent maintenance issue." },
      { title: "The receptionist answers", desc: "The receptionist captures unit reference, issue category, and access preference." },
      { title: "The inquiry is saved", desc: "The maintenance request is recorded for staff review." },
      { text: "Staff follow-up", desc: "Your property management team schedules the repair." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Evergreen Property Management. How can I help?" },
      { speaker: "Carlos Rivera", text: "I\u2019m in Unit 204B and my bathroom exhaust fan stopped working." },
      { speaker: "Receptionist", text: "I\u2019ll log that for our maintenance team. Is it okay for maintenance to enter if you\u2019re not home?" },
      { speaker: "Carlos Rivera", text: "Yes, permission to enter is fine. I\u2019m Carlos Rivera." }
    ],
    inquiryBadge: "Recorded for review",
    fields: [
      { label: "Name", value: "Carlos Rivera" },
      { label: "Callback", value: "(512) 555-0190" },
      { label: "Unit", value: "Unit 204B" },
      { label: "Category", value: "Non-urgent maintenance" },
      { label: "Access", value: "Permission to enter" },
      { label: "Status", value: "Recorded for staff review" }
    ],
    outcomes: [
      { text: "Maintenance request saved", done: true },
      { text: "Property manager notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Work order", badge: "Under staff review" }
    ]
  },
  "real-estate-investors-wholesalers": {
    business: "Northstar Property Group",
    caller: "Linda Foster",
    phone: "(512) 555-0192",
    steps: [
      { title: "A homeowner calls", desc: "A homeowner calls to discuss selling a property." },
      { title: "The receptionist answers", desc: "The receptionist captures property area, type, and preferred callback time." },
      { title: "The inquiry is saved", desc: "Your acquisitions team reviews the seller inquiry." },
      { title: "Acquisitions follow-up", desc: "Your team follows up to discuss the property." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Northstar Property Group. How can I help you today?" },
      { speaker: "Linda Foster", text: "I received your letter and want to discuss selling my duplex." },
      { speaker: "Receptionist", text: "I\u2019d be glad to have our acquisitions team call you. What area is it in and when is best to call?" },
      { speaker: "Linda Foster", text: "East Austin, tomorrow morning. My name is Linda Foster." }
    ],
    inquiryBadge: "Follow-up requested",
    fields: [
      { label: "Name", value: "Linda Foster" },
      { label: "Phone", value: "(512) 555-0192" },
      { label: "Property area", value: "East Austin" },
      { label: "Property type", value: "Duplex" },
      { label: "Callback time", value: "Tomorrow morning" },
      { label: "Status", value: "Acquisitions follow-up" }
    ],
    outcomes: [
      { text: "Seller inquiry saved", done: true },
      { text: "Acquisitions team notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Seller callback", badge: "Callback pending" }
    ]
  },
  "mortgage-title-services": {
    business: "BridgePoint Mortgage Services",
    caller: "Steven Clark",
    phone: "(512) 555-0194",
    steps: [
      { title: "A borrower calls", desc: "A customer requests an introductory mortgage consultation." },
      { title: "The receptionist answers", desc: "The receptionist captures inquiry type, general purpose, and callback time." },
      { title: "The inquiry is saved", desc: "Your mortgage specialist reviews the consultation request." },
      { title: "Specialist callback", desc: "Your loan officer follows up at the preferred time." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling BridgePoint Mortgage Services. How can I help?" },
      { speaker: "Steven Clark", text: "I\u2019d like to request an introductory mortgage consultation for a home purchase." },
      { speaker: "Receptionist", text: "I can arrange for a specialist to call you. What time works best?" },
      { speaker: "Steven Clark", text: "Afternoons after 3 PM. I\u2019m Steven Clark." }
    ],
    inquiryBadge: "Callback requested",
    fields: [
      { label: "Name", value: "Steven Clark" },
      { label: "Phone", value: "(512) 555-0194" },
      { label: "Inquiry type", value: "Introductory consultation" },
      { label: "Purpose", value: "Home purchase" },
      { label: "Callback time", value: "After 3 PM" },
      { label: "Status", value: "Specialist callback requested" }
    ],
    outcomes: [
      { text: "Consultation request saved", done: true },
      { text: "Loan officer notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Specialist callback", badge: "Callback pending" }
    ]
  },
  "marketing-leadgen-agencies": {
    business: "GrowthBridge Marketing",
    caller: "Amanda Price",
    phone: "(512) 555-0134",
    steps: [
      { title: "A prospect calls", desc: "A business owner requests paid advertising management services." },
      { title: "The receptionist answers", desc: "The receptionist captures company, requested service, and preferred call time." },
      { title: "The inquiry is saved", desc: "Your agency team reviews the discovery call request." },
      { title: "Discovery follow-up", desc: "Your team confirms the discovery call." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling GrowthBridge Marketing. How can I help you?" },
      { speaker: "Amanda Price", text: "We\u2019re looking for paid advertising management for our clinics." },
      { speaker: "Receptionist", text: "I\u2019d be glad to set up a discovery call. May I have your name, company, and preferred time?" },
      { speaker: "Amanda Price", text: "Amanda Price with BrightCare, Thursday morning." }
    ],
    inquiryBadge: "Discovery requested",
    fields: [
      { label: "Name", value: "Amanda Price" },
      { label: "Company", value: "BrightCare" },
      { label: "Phone", value: "(512) 555-0134" },
      { label: "Service", value: "Paid ads management" },
      { label: "Preferred time", value: "Thursday morning" },
      { label: "Status", value: "Discovery call requested" }
    ],
    outcomes: [
      { text: "Agency lead saved", done: true },
      { text: "Sales team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Discovery call", badge: "Awaiting confirmation" }
    ]
  },
  "web-app-development-agencies": {
    business: "PixelForge Digital",
    caller: "Ryan Cooper",
    phone: "(512) 555-0137",
    steps: [
      { title: "A founder calls", desc: "A business owner requests a website redesign." },
      { title: "The receptionist answers", desc: "The receptionist captures company, project type, and desired timeline." },
      { title: "The inquiry is saved", desc: "Your project team reviews the consultation request." },
      { title: "Consultation follow-up", desc: "Your team schedules a technical scoping call." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling PixelForge Digital. How can I help you today?" },
      { speaker: "Ryan Cooper", text: "We need a full website redesign for our B2B company." },
      { speaker: "Receptionist", text: "I can submit that for our team. What is your company name and target timeline?" },
      { speaker: "Ryan Cooper", text: "Cooper Logistics, looking to launch next quarter. I\u2019m Ryan Cooper." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Ryan Cooper" },
      { label: "Company", value: "Cooper Logistics" },
      { label: "Phone", value: "(512) 555-0137" },
      { label: "Project type", value: "Website redesign" },
      { label: "Timeline", value: "Next quarter" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Project inquiry saved", done: true },
      { text: "Solutions team notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Scoping call", badge: "Awaiting confirmation" }
    ]
  },
  "pr-branding-agencies": {
    business: "StudioNorth Branding",
    caller: "Sophia Turner",
    phone: "(512) 555-0140",
    steps: [
      { title: "A company calls", desc: "A company requests a brand identity redesign." },
      { title: "The receptionist answers", desc: "The receptionist captures company, project category, and discussion time." },
      { title: "The inquiry is saved", desc: "Your brand strategy team reviews the request." },
      { title: "Strategy call follow-up", desc: "Your team confirms the brand strategy call." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling StudioNorth Branding. How can I assist you?" },
      { speaker: "Sophia Turner", text: "We\u2019re planning a brand identity redesign ahead of our product launch." },
      { speaker: "Receptionist", text: "I\u2019d be glad to pass that along. May I have your name, company, and preferred call time?" },
      { speaker: "Sophia Turner", text: "Sophia Turner at Verve Foods, Tuesday afternoon." }
    ],
    inquiryBadge: "Call requested",
    fields: [
      { label: "Name", value: "Sophia Turner" },
      { label: "Company", value: "Verve Foods" },
      { label: "Phone", value: "(512) 555-0140" },
      { label: "Category", value: "Brand identity redesign" },
      { label: "Preferred time", value: "Tuesday afternoon" },
      { label: "Status", value: "Strategy call requested" }
    ],
    outcomes: [
      { text: "Brand inquiry saved", done: true },
      { text: "Creative lead notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Strategy call", badge: "Awaiting confirmation" }
    ]
  },
  "b2b-saas-growth-agencies": {
    business: "ScalePath Growth",
    caller: "Eric Wallace",
    phone: "(512) 555-0144",
    steps: [
      { title: "A SaaS founder calls", desc: "A SaaS founder requests help with customer acquisition." },
      { title: "The receptionist answers", desc: "The receptionist captures company, growth objective, and preferred call time." },
      { title: "The inquiry is saved", desc: "Your growth team reviews the consultation request." },
      { title: "Consultation follow-up", desc: "Your team confirms the growth consultation." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling ScalePath Growth. How can I help you today?" },
      { speaker: "Eric Wallace", text: "I\u2019m a SaaS founder looking for help with B2B customer acquisition." },
      { speaker: "Receptionist", text: "I can schedule a growth consultation request. What is your company name and preferred call time?" },
      { speaker: "Eric Wallace", text: "Eric Wallace at MetricFlow, Friday morning." }
    ],
    inquiryBadge: "Consultation requested",
    fields: [
      { label: "Name", value: "Eric Wallace" },
      { label: "Company", value: "MetricFlow" },
      { label: "Phone", value: "(512) 555-0144" },
      { label: "Objective", value: "Customer acquisition" },
      { label: "Preferred time", value: "Friday morning" },
      { label: "Status", value: "Consultation requested" }
    ],
    outcomes: [
      { text: "SaaS inquiry saved", done: true },
      { text: "Growth partner notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Growth consult", badge: "Awaiting confirmation" }
    ]
  },
  "recruitment-staffing-agencies": {
    business: "TalentBridge Staffing",
    caller: "Monica Bell",
    phone: "(512) 555-0147",
    steps: [
      { title: "An employer calls", desc: "An employer needs help hiring software developers." },
      { title: "The receptionist answers", desc: "The receptionist captures company, role category, and hiring timeline." },
      { title: "The inquiry is saved", desc: "Your recruiting team reviews the job order request." },
      { title: "Recruiter callback", desc: "A recruiter follows up to discuss the roles." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling TalentBridge Staffing. How can I help?" },
      { speaker: "Monica Bell", text: "We need help hiring three full-stack software developers." },
      { speaker: "Receptionist", text: "I\u2019ll have a recruiter call you back. May I have your name, company, and hiring timeline?" },
      { speaker: "Monica Bell", text: "Monica Bell at CloudGrid, looking to hire this month." }
    ],
    inquiryBadge: "Callback requested",
    fields: [
      { label: "Name", value: "Monica Bell" },
      { label: "Company", value: "CloudGrid" },
      { label: "Phone", value: "(512) 555-0147" },
      { label: "Role category", value: "Software developers" },
      { label: "Timeline", value: "This month" },
      { label: "Status", value: "Recruiter callback requested" }
    ],
    outcomes: [
      { text: "Job order saved", done: true },
      { text: "Recruiting lead notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Recruiter callback", badge: "Callback pending" }
    ]
  },
  "auto-repair-collision-shops": {
    business: "Premier Collision Care",
    caller: "Greg Dawson",
    phone: "(512) 555-0151",
    steps: [
      { title: "A driver calls", desc: "A customer requests an estimate for collision repair." },
      { title: "The receptionist answers", desc: "The receptionist captures vehicle model, service category, and inspection time." },
      { title: "The inquiry is saved", desc: "Your shop advisors review the estimate request." },
      { title: "Inspection follow-up", desc: "Your team confirms the vehicle inspection slot." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Premier Collision Care. How can I help you today?" },
      { speaker: "Greg Dawson", text: "I need an estimate for rear bumper collision repair on my 2022 Honda Accord." },
      { speaker: "Receptionist", text: "I can submit an inspection request for you. What day works best to bring it by?" },
      { speaker: "Greg Dawson", text: "Wednesday morning. My name is Greg Dawson." }
    ],
    inquiryBadge: "Inspection requested",
    fields: [
      { label: "Name", value: "Greg Dawson" },
      { label: "Phone", value: "(512) 555-0151" },
      { label: "Vehicle", value: "2022 Honda Accord" },
      { label: "Service", value: "Collision repair estimate" },
      { label: "Preferred time", value: "Wednesday morning" },
      { label: "Status", value: "Inspection requested" }
    ],
    outcomes: [
      { text: "Estimate request saved", done: true },
      { text: "Service advisor notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Vehicle inspection", badge: "Awaiting confirmation" }
    ]
  },
  "dealership-service-centers": {
    business: "Summit Auto Service",
    caller: "Karen Reed",
    phone: "(512) 555-0155",
    steps: [
      { title: "A vehicle owner calls", desc: "A vehicle owner requests scheduled maintenance." },
      { title: "The receptionist answers", desc: "The receptionist captures vehicle model, maintenance type, and preferred day." },
      { title: "The inquiry is saved", desc: "Your service lane team reviews the appointment request." },
      { title: "Service follow-up", desc: "Your advisors confirm the service bay slot." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Summit Auto Service. How can I assist you?" },
      { speaker: "Karen Reed", text: "I\u2019d like to schedule a 30,000-mile maintenance service for my 2021 Toyota RAV4." },
      { speaker: "Receptionist", text: "I\u2019d be glad to submit that request. Which day works best for you?" },
      { speaker: "Karen Reed", text: "Friday morning. My name is Karen Reed." }
    ],
    inquiryBadge: "Request submitted",
    fields: [
      { label: "Name", value: "Karen Reed" },
      { label: "Phone", value: "(512) 555-0155" },
      { label: "Vehicle", value: "2021 Toyota RAV4" },
      { label: "Maintenance", value: "30,000-mile service" },
      { label: "Preferred day", value: "Friday morning" },
      { label: "Status", value: "Request submitted" }
    ],
    outcomes: [
      { text: "Service request saved", done: true },
      { text: "Service lane notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Service bay", badge: "Awaiting confirmation" }
    ]
  },
  "mobile-mechanics": {
    business: "RoadReady Mobile Mechanics",
    caller: "Tyler Brooks",
    phone: "(512) 555-0159",
    steps: [
      { title: "A customer calls", desc: "A customer requests mobile battery replacement." },
      { title: "The receptionist answers", desc: "The receptionist captures vehicle model, service area, and preferred visit time." },
      { title: "The inquiry is saved", desc: "Your mobile mechanic reviews the dispatch request." },
      { title: "Dispatch follow-up", desc: "Your team confirms the mobile visit window." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling RoadReady Mobile Mechanics. How can I help?" },
      { speaker: "Tyler Brooks", text: "My 2019 Ford F-150 needs a mobile battery replacement at my driveway." },
      { speaker: "Receptionist", text: "I can send that to our mechanic. What area are you in and when would you like a visit?" },
      { speaker: "Tyler Brooks", text: "Pflugerville, anytime this afternoon. I\u2019m Tyler Brooks." }
    ],
    inquiryBadge: "Visit requested",
    fields: [
      { label: "Name", value: "Tyler Brooks" },
      { label: "Phone", value: "(512) 555-0159" },
      { label: "Vehicle", value: "2019 Ford F-150" },
      { label: "Service area", value: "Pflugerville" },
      { label: "Preferred time", value: "This afternoon" },
      { label: "Status", value: "Mobile visit requested" }
    ],
    outcomes: [
      { text: "Dispatch request saved", done: true },
      { text: "Mechanic notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Mobile visit", badge: "Awaiting confirmation" }
    ]
  },
  "tire-alignment-shops": {
    business: "Precision Tire & Alignment",
    caller: "Nicole Ward",
    phone: "(512) 555-0162",
    steps: [
      { title: "A driver calls", desc: "A driver requests tire replacement and alignment." },
      { title: "The receptionist answers", desc: "The receptionist captures vehicle model, service type, and preferred time." },
      { title: "The inquiry is saved", desc: "Your service counter reviews the tire appointment request." },
      { title: "Bay follow-up", desc: "Your team confirms the tire and alignment slot." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling Precision Tire & Alignment. How can I help?" },
      { speaker: "Nicole Ward", text: "I need four new tires and a wheel alignment on my 2020 Subaru Outback." },
      { speaker: "Receptionist", text: "I can submit that appointment request. What day and time work best?" },
      { speaker: "Nicole Ward", text: "Saturday morning. My name is Nicole Ward." }
    ],
    inquiryBadge: "Appointment requested",
    fields: [
      { label: "Name", value: "Nicole Ward" },
      { label: "Phone", value: "(512) 555-0162" },
      { label: "Vehicle", value: "2020 Subaru Outback" },
      { label: "Service", value: "Tires & alignment" },
      { label: "Preferred time", value: "Saturday morning" },
      { label: "Status", value: "Appointment requested" }
    ],
    outcomes: [
      { text: "Tire request saved", done: true },
      { text: "Counter notified", done: true },
      { text: "Booking link shared", done: true },
      { text: "Service bay", badge: "Awaiting confirmation" }
    ]
  },
  "fleet-maintenance": {
    business: "FleetCare Solutions",
    caller: "Victor Alvarez",
    phone: "(512) 555-0168",
    steps: [
      { title: "A fleet manager calls", desc: "A fleet manager requests maintenance support for multiple vehicles." },
      { title: "The receptionist answers", desc: "The receptionist captures company, fleet size, and requested services." },
      { title: "The inquiry is saved", desc: "Your fleet service manager reviews the account request." },
      { title: "Manager follow-up", desc: "Your fleet manager follows up to coordinate service." }
    ],
    chat: [
      { speaker: "Receptionist", text: "Thank you for calling FleetCare Solutions. How can I assist you?" },
      { speaker: "Victor Alvarez", text: "We\u2019re looking for ongoing preventive maintenance for our 12 delivery vans." },
      { speaker: "Receptionist", text: "I\u2019ll have our fleet service manager follow up. May I have your name and company?" },
      { speaker: "Victor Alvarez", text: "Victor Alvarez with Metro Courier." }
    ],
    inquiryBadge: "Follow-up requested",
    fields: [
      { label: "Name", value: "Victor Alvarez" },
      { label: "Company", value: "Metro Courier" },
      { label: "Phone", value: "(512) 555-0168" },
      { label: "Fleet size", value: "12 delivery vans" },
      { label: "Services", value: "Preventive maintenance" },
      { label: "Status", value: "Manager follow-up" }
    ],
    outcomes: [
      { text: "Fleet inquiry saved", done: true },
      { text: "Fleet manager notified", done: true },
      { text: "SMS confirmation sent", done: true },
      { text: "Account follow-up", badge: "Callback pending" }
    ]
  }
};
