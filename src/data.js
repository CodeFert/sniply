export const COMMANDS = [
  {cat:"Reusable",name:"Reuse field",help:"Ask once, use anywhere",syntax:""},
  {cat:"Reusable",name:"Shared value",help:"Use a value from your library",syntax:""},
  { cat: "Basic", name: "Date/Time", syntax: "{time: MMMM D, YYYY}", help: "Insert date and time" },
  { cat: "Basic", name: "Clipboard", syntax: "{clipboard}", help: "Insert clipboard content" },
  { cat: "Basic", name: "Place cursor", syntax: "{cursor}", help: "Cursor location after insertion" },
  { cat: "Forms", name: "Text field", syntax: "{formtext: name=name; default=; placeholder=}", help: "Single line text field" },
  { cat: "Forms", name: "Paragraph field", syntax: "{formparagraph: name=notes}", help: "Multi line text field" },
  { cat: "Forms", name: "Dropdown menu", syntax: "{formmenu: Option 1; Option 2; name=choice}", help: "Options in a menu" },
  { cat: "Forms", name: "Toggle field", syntax: "{formtoggle: name=include; default=no}Optional text{endformtoggle}", help: "Toggle snippet sections" },
  { cat: "Forms", name: "Date/Time field", syntax: "{formdate: YYYY-MM-DD; name=when}", help: "Date/Time chooser" },
  { cat: "Autopilot", name: "Click element", syntax: "{click: selector=#submit}", help: "Click any element on any browser tab" },
  { cat: "Autopilot", name: "Key press", syntax: "{key: tab}", help: "Simulate keyboard presses" },
  { cat: "Autopilot", name: "Wait", syntax: "{wait: 1s}", help: "Pause snippet execution" },
  { cat: "Dynamic logic", name: "Formula", syntax: "{= expression}", help: "Dynamic calculation" },
  { cat: "Dynamic logic", name: "If/Else", syntax: "{if: condition}Yes{else}No{endif}", help: "Hide/show contents" },
  { cat: "Dynamic logic", name: "Repeat", syntax: "{repeat: 3}Item {= index}\n{endrepeat}", help: "Repeat multiple times" },
  { cat: "Dynamic logic", name: "Error Message", syntax: "{error: Message; block=yes}", help: "Show an error message" },
  { cat: "Miscellaneous", name: "Import snippet", syntax: "{import: /sig}", help: "Embed another snippet" },
  { cat: "Miscellaneous", name: "Snippet properties", syntax: "{snippet: shortcut}", help: "Insert snippet information" },
  { cat: "Miscellaneous", name: "Note", syntax: "{note}Not inserted{endnote}", help: "Note that is not inserted" },
  { cat: "Miscellaneous", name: "Website", syntax: "{site: domain}", help: "Insert website information" },
];

export const SEED = {
  user: { name: "", email: "", title: "" },
  settings: { trigger: "tab", caseSensitive: false },
  stats: { inserts: 0, chars: 0 },
  starterOnboarding: "pending",
  folders: [{ id: "personal", name: "My snippets", shared: false }],
  snippets: [],
};

export function loadDb() {
  try { return JSON.parse(localStorage.getItem("tb-pro")) || structuredClone(SEED); }
  catch { return structuredClone(SEED); }
}

