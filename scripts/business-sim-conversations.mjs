/**
 * Conversation phrase pools for the business simulation seed.
 *
 * Placeholders: {company} {firstName} {service} {category} {price} {days}
 * {style} {color} {industry} {deadline} {meetingDate} {meetingTime}.
 * Each pool holds several variants; the generator adapts the flow to the
 * order status and avoids repeating identical conversations.
 */

export const POOLS = {
  customerIntro: [
    "Hello! My name is {firstName} and I'm with {company}. We're looking for help with {service} for our {industry} brand.",
    "Hi there! I'm {firstName} from {company}. We've been following your studio and we'd love to discuss a {service} project.",
    "Good day! {firstName} here from {company}. We're planning to invest in {service} and your portfolio caught our attention.",
    "Hello SANA Digital! I'm {firstName}, marketing lead at {company}. We need professional support for {service}.",
  ],
  customerInquiry: [
    "Could you tell us more about how you approach {service} projects and what the process looks like?",
    "We'd like to understand your workflow for {service} — how do you usually start?",
    "Before we go further, can you share what's typically included in a {service} engagement?",
  ],
  adminGreeting: [
    "Hello {firstName}, welcome to SANA Digital — thank you for reaching out! We'd be happy to help {company} with {service}. Let me ask a few questions so we can shape the right approach.",
    "Hi {firstName}, great to hear from you! A {service} project for a {industry} brand sounds like a great fit for our studio. Let's dive into the details.",
    "Hello {firstName}, thanks for contacting SANA Digital! We have strong experience with {service} in the {industry} space. I'll walk you through how we can work together.",
  ],
  customerRequirements: [
    "Here's what we have in mind: we want a {style} direction with a {color} feel, and the final files need to be ready before {deadline}.",
    "Our goal is a {style} look that reflects our {industry} brand. We're leaning towards {color} tones. Timing matters — ideally delivered by {deadline}.",
    "We're aiming for something {style} and premium. {color} colors feel right for our audience. Can we target {deadline} for delivery?",
    "The key requirement is a {style} visual identity that works across our channels. We love {color} palettes. Our internal deadline is {deadline}.",
  ],
  adminClarification: [
    "Thanks, that's very helpful. A couple of clarifications: do you already have brand guidelines we should follow, and are there any reference projects you admire?",
    "Great direction. To make sure we nail it — who is the main audience, and do you have existing assets (logo, fonts) we should incorporate?",
    "Understood. Quick questions: how many variations would you like to review, and will this be used mainly for digital, print, or both?",
  ],
  customerClarificationAnswer: [
    "We have a basic logo but no formal guidelines yet. Our audience is mostly 25–40, and we'd love to see 2–3 distinct directions to start.",
    "No strict brand book yet — that's actually part of why we're here. Usage will be mostly digital, with some print for events.",
    "We have fonts we like and a rough color idea. We'd appreciate 3 initial directions, and we're happy to iterate from there.",
  ],
  customerReferences: [
    "In terms of references, we admire the clarity of premium {industry} brands — clean layouts, generous whitespace, confident typography.",
    "We like designs that feel {style} without being cold. Think refined textures and strong hierarchy rather than loud graphics.",
    "Our references lean {style}: strong photography, restrained color, and typography that feels crafted rather than generic.",
  ],
  adminStyle: [
    "Perfect — that gives us a clear creative direction. We'll explore {style} compositions with {color} accents, keeping the layouts flexible for both digital and print use.",
    "Love it. Our design team will build the concepts around {style} principles and a {color} palette, with scalability in mind.",
    "That's a strong starting point. We'll craft {style} concepts with careful attention to typography and a {color} color system.",
  ],
  adminPricing: [
    "On the investment side, a project like this typically falls around €{price} for the full scope we discussed. That includes the concepts, revisions, and final production files.",
    "Based on the scope, the investment would be approximately €{price}. This covers design, up to two revision rounds, and delivery of all source files.",
    "For everything we've outlined, the project budget is around €{price}. We can also split it into milestones if that's easier for your accounting.",
  ],
  customerPricingResponse: [
    "That sounds reasonable and within our range. Let's move forward with the proposal.",
    "The budget works for us. Could you send over the project summary so we can confirm internally this week?",
    "Thanks for the clarity. We were budgeting slightly more, so this is good news — we'd like to proceed.",
  ],
  adminTimeline: [
    "Great! On timing: we can complete this in roughly {days} working days from kickoff, with the first concepts presented along the way. Does that work with your schedule?",
    "Wonderful. The timeline would be about {days} working days, including review rounds. We'll keep you updated at every milestone.",
    "Perfect. We'd need around {days} working days for the complete delivery. We can start as soon as the brief is confirmed.",
  ],
  customerTimelineResponse: [
    "The timeline works for us. We're flexible on the exact start date as long as we hit {deadline}.",
    "That schedule fits our plans. Let's lock the kickoff for this week if possible.",
    "Perfect timing. We'll make sure to provide feedback quickly on each milestone so we stay on track.",
  ],
  adminMeetingPropose: [
    "I'd be happy to arrange a short Google Meet call so we can review your project requirements together. Once the meeting is confirmed, I'll share the meeting link here.",
    "To align on the creative direction, it would be great to hop on a Google Meet call. Once the meeting is confirmed, I'll share the meeting link here.",
    "How about a brief Google Meet session on {meetingDate} at {meetingTime} to walk through the details? Once the meeting is confirmed, I'll share the meeting link here.",
  ],
  customerMeetingConfirm: [
    "A call would be great. {meetingDate} at {meetingTime} works perfectly for me.",
    "Yes, let's do it — I'm available {meetingDate} at {meetingTime}. Looking forward to it.",
    "That's a good idea. {meetingDate} at {meetingTime} is confirmed on my side.",
  ],
  adminMeetingConfirmed: [
    "Meeting confirmed for {meetingDate} at {meetingTime}. I've noted it in the project schedule — the meeting link will appear here as soon as it's generated.",
    "Perfect, you're on the schedule for {meetingDate} at {meetingTime}. We'll prepare a short agenda and share it before the call.",
  ],
  adminConfirmation: [
    "Excellent — the project is confirmed! We'll kick things off and share the first progress update shortly. Excited to work with {company}.",
    "Great news — we've scheduled the project officially. Our design team will start right away and you'll hear from us at each milestone.",
    "Wonderful, everything is confirmed. The project is now in our production calendar and the team is briefed.",
  ],
  customerConfirmationAck: [
    "Thank you! We're excited to see the first concepts. Talk soon.",
    "Great, thanks for the smooth process so far. We'll keep an eye out for updates.",
    "Perfect. We'll gather any additional assets on our side and send them over.",
  ],
  adminProgress: [
    "Quick update: the project is progressing well. The {style} direction is taking shape and we're on track for the planned timeline.",
    "Just a progress note — the core concepts are underway and the {color} palette is looking great in context.",
    "Update from the studio: we've completed the first production stage and everything is moving according to plan.",
  ],
  adminPreviewReady: [
    "The first preview is ready for your review! We've prepared the main concept in a {style} direction — take a look and share your thoughts.",
    "Good news — the preview of the {service} design is ready. We'd love to hear your feedback before we move to the final polish.",
    "The design preview is here. We explored the {style} approach with {color} accents as discussed. Let us know what you think!",
  ],
  customerFeedbackPositive: [
    "We've reviewed the preview and we're very happy with the direction! The {style} feel came through beautifully.",
    "This looks great — the team loves where it's going. The {color} tones work really well for our brand.",
    "Wonderful work so far. The concept feels premium and very close to what we imagined.",
  ],
  customerRevisionRequest: [
    "Thanks for the preview. Overall we like it — could we try a slightly different treatment on the typography, and maybe warm up the {color} tones a little?",
    "Good progress! A few notes: the layout feels a touch dense in places, and we'd love to see an alternative with a more {style} feel.",
    "We reviewed it as a team. Could you adjust the proportions slightly and explore a variation with softer {color} accents?",
  ],
  adminRevisionResponse: [
    "Absolutely — those are easy refinements. We'll adjust the typography, revisit the {color} tones, and share an updated version shortly.",
    "Great feedback. We'll tighten the layout and prepare a more {style} alternative for comparison.",
    "Thanks for the clear notes. We'll incorporate all of it and send the updated design within the next working day.",
  ],
  adminUpdatedPreview: [
    "The updated version is ready! We've refined the typography and rebalanced the {color} palette based on your notes. Let us know how it feels now.",
    "Here's the revised design — the layout breathes more now and the {style} direction is much clearer. Looking forward to your thoughts.",
  ],
  customerRevisionsApproved: [
    "This is exactly what we were hoping for — approved! Please proceed with the final production files.",
    "Perfect, we approve the updated design. It feels polished and true to our brand.",
    "Approved with thanks! The refinements made a real difference. Ready for the final delivery whenever you are.",
  ],
  adminDelivery: [
    "The final files are ready! We've packaged everything — source files, exported formats, and a short usage guide. Thank you for the great collaboration.",
    "Delivery time! All final assets are prepared and organized. It's been a pleasure working with {company} on this {service} project.",
  ],
  customerFinalFeedback: [
    "Everything received, thank you! The quality exceeded our expectations and the process was very professional from start to finish.",
    "We've received the files — they look fantastic. Thank you for the patience and the excellent work!",
    "Great job, the whole team is happy with the result. We'll definitely be back for the next project.",
  ],
  adminClosing: [
    "Thank you, {firstName}! It was a pleasure working with you. If you ever need anything — a new campaign, updates, or just advice — we're here.",
    "Thanks to you and the {company} team for the trust. We look forward to collaborating again soon!",
  ],
  customerClosing: [
    "Likewise! We'll be in touch about the next phase soon. All the best!",
    "Thank you again — we'll recommend you to our partners. Goodbye for now!",
  ],
  cancellationCustomer: [
    "Hi {firstName}, an update from our side: due to internal changes we'll have to pause this project for now. Please consider the order cancelled — apologies for the inconvenience.",
    "Hello — circumstances have changed on our end and we need to cancel this order. We appreciate the work done so far and hope to collaborate in the future.",
  ],
  cancellationAdmin: [
    "Thank you for letting us know, {firstName}. We've cancelled the order and no further charges apply. If things change later, we'd be glad to pick this up again.",
    "Understood — we've processed the cancellation and closed the project. It was a pleasure discussing the work with you, and the door is always open.",
  ],
  cancellationAck: [
    "Thank you for understanding and for the professional handling. All the best to the team!",
  ],
  adminAwaitingFiles: [
    "Whenever you're ready, feel free to send over the brand assets and content you'd like us to use — we'll get started as soon as we receive them.",
    "We're set to begin on our side. Awaiting the reference files and final content from your team to kick things into gear.",
  ],
  adminAwaitingFeedback: [
    "Just checking in — we'd love your feedback on the latest version whenever you have a moment so we can keep the project moving.",
    "No rush at all, but whenever you've reviewed the materials, your notes will help us plan the next step.",
  ],
  reviewPendingCustomer: [
    "We're reviewing the design internally this week and will consolidate everyone's feedback into one set of notes for you.",
    "The preview is with our stakeholders now — we'll come back with consolidated feedback shortly.",
  ],
  adminReviewResponse: [
    "Perfect, take your time. Once we have your consolidated notes we'll turn the revisions around quickly.",
    "Sounds good — we'll schedule the revision round as soon as your review is complete.",
  ],
  followupCustomer: [
    "One more thing — we'd also need the files exported for both web and print use.",
    "Also, could you keep the layouts compatible with our social media templates?",
    "I forgot to mention: our brand uses a lot of photography, so please account for image-heavy layouts.",
    "Quick addition: we'll need the source files as well, not just the exports.",
  ],
  followupAdmin: [
    "To add to that — we'll include both light and dark variants in the delivery.",
    "One more note: we'll prepare the files in all standard formats so nothing is missing.",
    "Also worth mentioning — every milestone includes a short written summary so your team can track progress easily.",
  ],
  contactWhatsappCustomer: [
    "Would it be easier to discuss quick questions through WhatsApp?",
  ],
  contactWhatsappAdmin: [
    "We can coordinate through WhatsApp if you prefer. We can also keep the main project updates here so everything remains organized.",
  ],
  contactTelegramCustomer: [
    "Do you have Telegram? It would be handy for quick updates.",
  ],
  contactTelegramAdmin: [
    "Yes, you can find our Telegram contact in the contact section. We can also continue discussing your project here.",
  ],
  contactEmailCustomer: [
    "Could you send the design requirements by email as well? It's easier for me to forward internally.",
  ],
  contactEmailAdmin: [
    "Certainly. Once you confirm your preferred email address, we can share the project summary and requirements.",
  ],
};

/** Style adjectives per service category (natural variety in phrases). */
export const STYLE_WORDS = {
  "Graphic Design": ["modern", "elegant", "minimalist", "bold"],
  "3D Design": ["photorealistic", "premium", "cinematic", "elegant"],
  "Website Design": ["clean", "modern", "conversion-focused", "spacious"],
  "Mobile Applications": ["intuitive", "modern", "sleek", "user-friendly"],
  Multimedia: ["dynamic", "energetic", "polished", "cinematic"],
};

/** Color moods per category. */
export const COLOR_WORDS = {
  "Graphic Design": ["warm earthy", "deep navy and gold", "soft pastel", "monochrome"],
  "3D Design": ["marble and golden", "soft neutral", "dark luxury", "airy pastel"],
  "Website Design": ["blue and white", "dark elegant", "fresh green", "neutral"],
  "Mobile Applications": ["vibrant gradient", "calm blue", "dark mode", "soft violet"],
  Multimedia: ["bold contrast", "warm sunset", "cool cinematic", "vivid"],
};