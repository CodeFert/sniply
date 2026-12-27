// Curated, local-only templates. Stable keys also make a future shared catalog possible.
const item = (key, label, shortcut, content) => ({ key, label, shortcut, content });
export const STARTER_PACKS = [
  {id:'everyday', label:'Everyday productivity', description:'Emails, introductions, reminders and everyday writing.', snippets:[
    item('thanks','Quick thank-you','/thanks','Thank you for your help! I really appreciate it.'),
    item('followup','Follow-up email','/followup','Hi {formtext: name=recipient; default=Jordan},\n\nJust following up on {formtext: name=topic; default=our conversation}. Let me know when you have a chance.\n\nThank you!'),
    item('meeting','Meeting recap','/recap','Meeting recap — {time: MMMM D, YYYY}\n\nTopic: {formtext: name=topic; default=Project update}\nDecisions: {formparagraph: name=decisions}\nNext steps: {formparagraph: name=next_steps}\nOwner: {formtext: name=owner}'),
    item('intro','Introduction','/intro','Hi {formtext: name=recipient; default=Jordan},\n\nI wanted to introduce you to {formtext: name=person; default=Taylor}. I think you would have a lot to discuss regarding {formtext: name=topic; default=your work}.'),
    item('signature','Email sign-off','/signoff','Best regards,\n{formtext: name=your_name; default=Your name}\n{formtext: name=role; default=Your role}'),
  ]},
  {id:'support', label:'Customer support', description:'Friendly, consistent replies for support and service teams.', snippets:[
    item('received','Ticket received','/ticketreceived','Hi {formtext: name=customer; default=Jordan},\n\nThanks for reaching out. I have received your message and will review the details. Your reference number is {formtext: name=ticket; default=12345}.'),
    item('details','Request more details','/ticketdetails','Could you share a few more details about the issue? Please include what you were trying to do, what happened, and any error message you saw. Do not include passwords or payment information.'),
    item('update','Case update','/ticketupdate','Hi {formtext: name=customer; default=Jordan},\n\nHere is the latest update: {formparagraph: name=update}\n\nNext step: {formtext: name=next_step; default=We will follow up after reviewing the issue}.'),
    item('resolved','Resolution follow-up','/ticketresolved','Hi {formtext: name=customer; default=Jordan},\n\nWe have completed the following: {formparagraph: name=resolution}\n\nPlease let us know if the issue continues.'),
    item('feedback','Request feedback','/servicefeedback','Thank you for working with us. If you have a moment, we would love to hear how we could improve your experience.'),
  ]},
  {id:'sales', label:'Sales & business', description:'Prospect outreach, quotes and client communication.', snippets:[
    item('outreach','Initial outreach','/saleshello','Hi {formtext: name=contact; default=Jordan},\n\nI am reaching out about {formtext: name=topic; default=our services}. Would you be open to a brief conversation to see whether we can help?'),
    item('quote','Quote summary','/salesquote','Quote for {formtext: name=client; default=Client}\nItem: {formtext: name=item; default=Service}\nQuantity: {formtext: name=quantity; default=2}\nUnit price: {formtext: name=unit_price; default=100}\nEstimated total: {= quantity * unit_price; format=$,.2f}\n{formtoggle: name=include_note; default=no}Note: {formparagraph: name=note}{endformtoggle}'),
    item('demo','Demo invitation','/salesdemo','Hi {formtext: name=contact; default=Jordan},\n\nI would be happy to walk you through {formtext: name=product; default=the product}. What time works best for a quick demo?'),
    item('proposal','Proposal follow-up','/salesproposal','Hi {formtext: name=contact; default=Jordan},\n\nHave you had a chance to review the proposal? I would be glad to answer any questions or discuss next steps.'),
    item('handoff','Client handoff','/clienthandoff','Client: {formtext: name=client; default=Client}\nGoal: {formparagraph: name=goal}\nPrimary contact: {formtext: name=contact}\nNext action: {formparagraph: name=next_action}'),
  ]},
  {id:'healthcare', label:'Healthcare & administration', description:'Scheduling and administrative templates, not medical advice.', snippets:[
    item('schedule','Appointment scheduling','/apptrequest','Hello,\n\nPlease let us know which days and times usually work best for you so we can help coordinate your appointment.'),
    item('remind','Appointment reminder','/apptremind','This is a reminder of your upcoming appointment on {formdate: YYYY-MM-DD; name=appointment_date} at {formtext: name=time; default=10 AM}. Please contact our office if you need to reschedule.'),
    item('records','Records request','/recordsrequest','To help coordinate your care, please contact our office for instructions on securely submitting the requested records. Do not send confidential information through an unsecured channel.'),
    item('callback','Callback message','/officecallback','Thank you for your message. Our office has received your request. Please provide a convenient callback time using the approved contact method.'),
    item('arrival','Visit preparation','/visitprep','Please arrive {formtext: name=minutes; default=15} minutes before your scheduled appointment and bring any documents your office has requested. Contact the clinic if you have questions.'),
  ]},
  {id:'education', label:'Education & learning', description:'Feedback, announcements and study templates.', snippets:[
    item('feedback','Constructive feedback','/classfeedback','Great work on {formtext: name=assignment; default=the assignment}.\n\nStrength: {formparagraph: name=strength}\nArea to improve: {formparagraph: name=improvement}\nNext step: {formtext: name=next_step}'),
    item('reminder','Assignment reminder','/classremind','Reminder: {formtext: name=assignment; default=Your assignment} is due {formdate: YYYY-MM-DD; name=due_date}. Please review the instructions and ask if anything is unclear.'),
    item('office','Office hours invitation','/classoffice','If you have questions about the material, please feel free to attend office hours on {formtext: name=day; default=Wednesday} at {formtext: name=time; default=2 PM}.'),
    item('notes','Study notes','/studynotes','Topic: {formtext: name=topic; default=Lesson topic}\nKey concepts: {formparagraph: name=concepts}\nQuestions to review: {formparagraph: name=questions}\nNext review date: {formdate: YYYY-MM-DD; name=review_date}'),
    item('announce','Class announcement','/classnews','Hello everyone,\n\n{formparagraph: name=announcement}\n\nPlease let me know if you have any questions.'),
  ]},
  {id:'tech', label:'Software & IT', description:'Bug reports, code reviews and technical handoffs.', snippets:[
    item('bug','Bug report','/bugreport','Summary: {formtext: name=summary; default=Describe the issue}\nEnvironment: {formtext: name=environment; default=Browser or OS}\nSteps to reproduce:\n{formparagraph: name=steps}\nExpected: {formparagraph: name=expected}\nActual: {formparagraph: name=actual}'),
    item('review','Code review feedback','/codereview','Thanks for the change!\n\nWhat looks good: {formparagraph: name=positive}\nSuggestion: {formparagraph: name=suggestion}\n{formtoggle: name=blocking; default=no}Please address the suggestion before merging.{endformtoggle}'),
    item('incident','Incident status update','/incidentupdate','Status update — {time: YYYY-MM-DD HH:mm}\nImpact: {formparagraph: name=impact}\nCurrent status: {formparagraph: name=status}\nNext update: {formtext: name=next_update}'),
    item('pr','Pull request description','/prsummary','## Summary\n{formparagraph: name=summary}\n\n## Testing\n{formparagraph: name=testing}\n\n## Notes\n{formparagraph: name=notes}'),
    item('handoff','Technical handoff','/techhandoff','Component: {formtext: name=component; default=Feature}\nCurrent state: {formparagraph: name=state}\nOpen issues: {formparagraph: name=issues}\nNext actions: {formparagraph: name=actions}'),
  ]},
  {id:'hr', label:'People & recruiting', description:'Interviews, onboarding and internal communications.', snippets:[
    item('interview','Interview invitation','/interviewinvite','Hi {formtext: name=candidate; default=Jordan},\n\nThank you for your interest in {formtext: name=role; default=the role}. We would like to arrange an interview. Please share your availability.'),
    item('welcome','New teammate welcome','/teamwelcome','Welcome, {formtext: name=teammate; default=Jordan}! We are excited to have you join the team. Please reach out if you have questions as you get settled.'),
    item('oneonone','One-on-one agenda','/oneonone','Check-in — {time: MMMM D, YYYY}\nWins: {formparagraph: name=wins}\nChallenges: {formparagraph: name=challenges}\nPriorities: {formparagraph: name=priorities}\nSupport needed: {formparagraph: name=support}'),
    item('schedule','Interview confirmation','/interviewconfirm','Hi {formtext: name=candidate; default=Jordan},\n\nYour interview is scheduled for {formdate: YYYY-MM-DD; name=date} at {formtext: name=time; default=10 AM}. Please let us know if you need to reschedule.'),
    item('onboard','Onboarding checklist','/teamchecklist','Onboarding checklist for {formtext: name=employee; default=New teammate}\n- Confirm start details\n- Review equipment and account setup\n- Share team resources\n- Schedule orientation\n- Assign a point of contact'),
  ]},
  {id:'content', label:'Content creators & marketing', description:'Captions, briefs, editorial calendars and outreach.', snippets:[
    item('caption','Social post outline','/postoutline','Hook: {formtext: name=hook; default=Start with a question}\nKey point: {formparagraph: name=message}\nCall to action: {formtext: name=cta; default=Share your thoughts}'),
    item('brief','Creative brief','/creativebrief','Campaign: {formtext: name=campaign; default=New campaign}\nAudience: {formtext: name=audience}\nGoal: {formparagraph: name=goal}\nFormat: {formmenu: Video; Graphic; Article; Email; name=format; default=Video}\nDeadline: {formdate: YYYY-MM-DD; name=deadline}'),
    item('guest','Podcast guest invitation','/guestinvite','Hi {formtext: name=guest; default=Jordan},\n\nI would love to invite you to join us for an episode about {formtext: name=topic; default=your area of expertise}. Would you be interested in discussing it?'),
    item('calendar','Editorial calendar entry','/editorialentry','Publish date: {formdate: YYYY-MM-DD; name=publish_date}\nTopic: {formtext: name=topic}\nChannel: {formmenu: Blog; Instagram; LinkedIn; YouTube; Newsletter; name=channel; default=Blog}\nAssets needed: {formparagraph: name=assets}'),
    item('collab','Collaboration reply','/collabreply','Thanks for reaching out about a collaboration. Could you share more about your idea, target audience, timeline and expected deliverables?'),
  ]},
];

const sourceKey = (pack, snippet) => pack.id + ':' + snippet.key;
export function availableStarterItems(db, pack) {
  const known = new Set([...(db.snippets || []), ...(db.archived || [])].map(s => s.starterKey));
  return pack.snippets.filter(s => !known.has(sourceKey(pack, s)));
}
export function addStarterPacks(db, packIds) {
  const folders = [...(db.folders || [])], snippets = [...(db.snippets || [])], added = [];
  const history = [...snippets, ...(db.archived || [])];
  const reserved = new Set(history.map(s => (s.shortcut || '').toLowerCase()));
  const ids = new Set(history.map(s => s.id));
  for (const pack of STARTER_PACKS.filter(p => packIds.includes(p.id))) {
    const items = availableStarterItems({ ...db, snippets }, pack);
    if (!items.length) continue;
    let folder = folders.find(f => f.starterPack === pack.id);
    if (!folder) {
      let folderId = 'starter-' + pack.id, n = 2;
      while (folders.some(f => f.id === folderId)) folderId = 'starter-' + pack.id + '-' + n++;
      folder = { id: folderId, name: pack.label, starterPack: pack.id, shared: false };
      folders.push(folder);
    }
    for (const template of items) {
      let shortcut = template.shortcut, n = 2;
      while (reserved.has(shortcut.toLowerCase())) shortcut = '/' + n++ + '-' + template.shortcut.slice(1);
      reserved.add(shortcut.toLowerCase());
      let snippetId = 'starter-' + pack.id + '-' + template.key, suffix = 2;
      const root = snippetId;
      while (ids.has(snippetId)) snippetId = root + '-' + suffix++;
      ids.add(snippetId);
      const snippet = { id:snippetId, folderId:folder.id, label:template.label, shortcut,
        content:template.content, starterKey:sourceKey(pack,template), history:[],tests:[],sites:[],
        blockedSites:[],paths:[],fieldDefaults:{},trigger:'tab' };
      snippets.push(snippet); added.push(snippet);
    }
  }
  return { db: { ...db, folders, snippets, starterOnboarding:'complete' }, added };
}
