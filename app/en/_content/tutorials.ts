// English guide texts for /en/tutorials/<slug> (T-N085 batch 2). Source: Dana's drafts in
// office/outputs/cchub/en/batch2/<slug>.md. Same order and structure as the Hebrew guides.
// To change a guide's text, edit it here; the page layout is in app/en/_components/TutorialPage.tsx.

export type Tutorial = {
  title: string; description: string; ogTitle: string; ogDescription: string;
  badge: string; h1: string; intro: string;
  stepsTitle: string; steps: string[];
  box1Title: string; box1Text: string; box2Title: string; tips: string[];
  ctaTitle: string; ctaText: string; ctaLabel: string; ctaHref: string;
};

export const tutorials: Record<string, Tutorial> = {
  "add-client": {
    "title": "How to Add a New Client in CCHUB | Guide",
    "description": "A short guide to adding a new client in CCHUB: open a client file, enter the details and link the information your plan includes.",
    "ogTitle": "How to Add a New Client in CCHUB | Guide | CCHUB",
    "ogDescription": "A short guide to adding a new client in CCHUB: open a client file, enter the details and link the information your plan includes.",
    "badge": "Basic guide · 4 min",
    "h1": "How to add a new client in CCHUB",
    "intro": "The client is the foundation of the system. Once you open a client file, you can connect tasks, contacts, digital assets and more information to it, depending on your plan.",
    "stepsTitle": "Steps",
    "steps": [
      "Click the global plus button and choose Add client, or go to the Clients page.",
      "Open the new client form.",
      "Fill in the client name, contact person, phone, email and any basic detail that matters to you.",
      "Save the client and make sure an organized client file was created.",
      "From the client file, add a task, a contact or other information included in your plan."
    ],
    "box1Title": "Who is it for?",
    "box1Text": "For any business that wants to manage regular clients in an organized way and not lose information between emails, WhatsApp and spreadsheets.",
    "box2Title": "Important tips",
    "tips": [
      "Use a clear, consistent client name, so the client is easy to find in search.",
      "If a client has several contacts, save them in an organized way and not only in free-text notes.",
      "Do not overload the file with unnecessary information at the start. Begin with the important details and complete the rest later."
    ],
    "ctaTitle": "Next step: add a task to a client",
    "ctaText": "Once you have a client file, you can start managing the work itself.",
    "ctaLabel": "To the guide on adding a task",
    "ctaHref": "/en/tutorials/add-task"
  },
  "import-excel": {
    "title": "How to Import Clients from Excel into CCHUB | Guide",
    "description": "A guide to importing clients from Excel into CCHUB: prepare the file, match the columns, check before loading and start in an organized way.",
    "ogTitle": "How to Import Clients from Excel into CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to importing clients from Excel into CCHUB: prepare the file, match the columns, check before loading and start in an organized way.",
    "badge": "Basic guide · 4 min",
    "h1": "How to import clients from Excel into CCHUB",
    "intro": "Importing from Excel lets you start quickly with existing information, without manually entering clients you already have in your files.",
    "stepsTitle": "Steps to import",
    "steps": [
      "Prepare a clean Excel file with clients only and no unnecessary rows.",
      "Make sure it has the basic columns, such as client name, contact person, phone and email.",
      "Go to the Clients screen and click Import from Excel.",
      "Check that the Excel columns match the fields in the system.",
      "Confirm the load and check how many clients were imported successfully.",
      "Open a few sample clients and make sure the information went to the right place."
    ],
    "box1Title": "Who is it for?",
    "box1Text": "For a business that already keeps a client list in Excel and wants to move it into an organized system, with tasks and more information depending on the plan.",
    "box2Title": "Tips before loading",
    "tips": [
      "Before importing, it is worth backing up the original file.",
      "Do not include duplicate clients if there is no need.",
      "For columns you are not sure about, it is better to keep them as notes and not delete important information."
    ],
    "ctaTitle": "After the import: check one client file in depth",
    "ctaText": "Open a sample client, check that the data is correct, and then start adding tasks and documents.",
    "ctaLabel": "To the guide on adding a task",
    "ctaHref": "/en/tutorials/add-task"
  },
  "add-task": {
    "title": "How to Add a Task to a Client in CCHUB | Guide",
    "description": "A guide to adding a task to a client in CCHUB: choose the client and asset, set a status and due date, and record notes, time and costs.",
    "ogTitle": "How to Add a Task to a Client in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to adding a task to a client in CCHUB: choose the client and asset, set a status and due date, and record notes, time and costs.",
    "badge": "Basic guide · 4 min",
    "h1": "How to add a task to a client in CCHUB",
    "intro": "A good task does not stand alone. It is connected to a client, to the relevant asset, to a date, to a status and to notes that explain what needs to be done.",
    "stepsTitle": "Steps to add a task",
    "steps": [
      "Click the global plus button and choose New task, or go to the Tasks page.",
      "Open the new task form.",
      "Choose the client the task belongs to.",
      "If needed, link the task to a digital asset such as a website, a domain or a system.",
      "Fill in a clear title, a description, a status and a due date.",
      "Add time worked or a cost, if those fields matter for your billing.",
      "Save the task and keep following it until it is closed."
    ],
    "box1Title": "Who is it for?",
    "box1Text": "For anyone who manages ongoing work for clients and wants to know what is open, who is responsible, which client it belongs to, and how much time or cost has gone into it.",
    "box2Title": "Tips for managing well",
    "tips": [
      "A task title should be a clear action, not a general sentence.",
      "Link a task to an asset to understand which website, domain or system it is about.",
      "Tasks with time and costs help you understand profitability and billing for a client."
    ],
    "ctaTitle": "One organized task saves a lot of searching",
    "ctaText": "When a task is connected to a client, an asset and notes, it is much easier to understand what is going on and what needs to be done.",
    "ctaLabel": "Back to the learning center",
    "ctaHref": "/en/tutorials"
  },
  "time-costs": {
    "title": "How to Track Work Time and Costs in CCHUB | Guide",
    "description": "A guide to tracking work time, estimated hours and costs inside CCHUB tasks, for order, control and billing.",
    "ogTitle": "How to Track Work Time and Costs in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to tracking work time, estimated hours and costs inside CCHUB tasks, for order, control and billing.",
    "badge": "Advanced guide · 4 min",
    "h1": "How to track work time and costs in CCHUB",
    "intro": "Tracking time and costs helps you understand how much work went into each client and task, and what the right basis for billing is.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the relevant task from the client file or from the Tasks page.",
      "Check that the task is linked to the right client and to the relevant digital asset.",
      "Fill in an hour estimate before work begins, if you need it for planning.",
      "Update the actual time worked after the task is done.",
      "Add a cost or a work rate when the task is related to billing.",
      "At the end, check that the status, description and time are up to date before closing the task."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This guide helps turn scattered work into a clear, documented process, connected to the client, the tasks and the important information in the system.",
    "box2Title": "Important tips",
    "tips": [
      "Update time close to when the work is done, not at the end of the month.",
      "Tasks with time and cost help you identify less profitable clients or services.",
      "Do not mix several different jobs in one task if you want to understand costs correctly."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the guide on closing a task",
    "ctaHref": "/en/tutorials/close-task"
  },
  "close-task": {
    "title": "How to Close a Task and Keep History in CCHUB | Guide",
    "description": "A guide to closing tasks in CCHUB without losing notes, decisions, time worked or the link to the client.",
    "ogTitle": "How to Close a Task and Keep History in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to closing tasks in CCHUB without losing notes, decisions, time worked or the link to the client.",
    "badge": "Basic guide · 3 min",
    "h1": "How to close a task and keep its history in CCHUB",
    "intro": "Closing a task does not delete the work. It keeps a clear history of what was done, when and for whom.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the task you have finished working on.",
      "Check that the description includes what was actually done.",
      "Update time worked or cost if the task is part of your billing.",
      "Add a short closing note if there is a decision or an important detail for later.",
      "Change the status to completed.",
      "Check that the task still appears in the client's history for future reference."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This guide helps turn scattered work into a clear, documented process, connected to the client, the tasks and the important information in the system.",
    "box2Title": "Important tips",
    "tips": [
      "Do not close a task without a minimal description of what was done.",
      "Save important decisions in the knowledge base if you will use them later.",
      "A closed task is a source of information, not just a check mark."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the guide on a daily work routine",
    "ctaHref": "/en/tutorials/daily-workflow"
  },
  "daily-workflow": {
    "title": "How to Build a Daily Work Routine in CCHUB | Guide",
    "description": "A guide to building a daily work routine in CCHUB with the overview, open tasks, clients and statuses.",
    "ogTitle": "How to Build a Daily Work Routine in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to building a daily work routine in CCHUB with the overview, open tasks, clients and statuses.",
    "badge": "Basic guide · 4 min",
    "h1": "How to build a daily work routine in CCHUB",
    "intro": "A good daily routine starts with the big picture: what is open, what is urgent, and which client each item belongs to.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the Overview page at the start of the day.",
      "Check open tasks and upcoming due dates.",
      "Mark the tasks that must be handled today.",
      "Open each relevant client and check for missing information, documents or access details.",
      "Update statuses during the day instead of leaving everything to memory.",
      "At the end of the day, close or update tasks so the next day starts clean."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This guide helps turn scattered work into a clear, documented process, connected to the client, the tasks and the important information in the system.",
    "box2Title": "Important tips",
    "tips": [
      "Start with tasks that have a due date, not with tasks that look easy.",
      "Do not manage tasks in WhatsApp in parallel with the system.",
      "A small update in real time saves a big search later."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "Back to the learning center",
    "ctaHref": "/en/tutorials"
  },
  "client-documents": {
    "title": "How to Save Documents by Client in CCHUB | Guide",
    "description": "A guide to keeping links to documents, quotes and files by client in CCHUB.",
    "ogTitle": "How to Save Documents by Client in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to keeping links to documents, quotes and files by client in CCHUB.",
    "badge": "Basic guide · 4 min",
    "h1": "How to save documents by client in CCHUB",
    "intro": "When links to documents are kept in the client file, you know right away which file belongs to whom, without moving the file out of the storage you chose.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the file of the client the document belongs to.",
      "Open the documents area, or add a new document.",
      "Give the document a clear name that explains what it contains.",
      "Paste a secure link to the relevant file in Google Drive or in your storage service.",
      "Add a short note if there is important business context.",
      "Check that the document appears in the client file and can be found in search."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "The document stays in your storage service, and CCHUB keeps its link in the right context of the client and the work.",
    "box2Title": "Important tips",
    "tips": [
      "A good document name saves search time later.",
      "Do not keep sensitive documents outside the context of the client.",
      "Keep old quotes too, for comparison and history."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the guide on saving passwords",
    "ctaHref": "/en/tutorials/save-passwords"
  },
  "save-passwords": {
    "title": "How to Save Passwords and Access in CCHUB | Guide",
    "description": "An Enterprise guide to managing encrypted login details by client and digital asset in CCHUB.",
    "ogTitle": "How to Save Passwords and Access in CCHUB | Guide | CCHUB",
    "ogDescription": "An Enterprise guide to managing encrypted login details by client and digital asset in CCHUB.",
    "badge": "Enterprise guide · 4 min",
    "h1": "How to save passwords and access details in CCHUB",
    "intro": "On the Enterprise plan you can save access details with AES-256 encryption, link them to a client and an asset, and limit who can view them by permission.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the client file or the relevant digital asset.",
      "Open the encrypted access area, available on the Enterprise plan.",
      "Add a clear name for the access, such as WordPress, a domain or an advertising account.",
      "Fill in the username, the login link and any required details.",
      "Save the access and make sure only people with the right permission can view it.",
      "Check that the access was not also saved in untidy places, such as messages or open files."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "Encryption does not replace permission management. Give access only to those who really need it, and remove permissions when a team member leaves their role.",
    "box2Title": "Important tips",
    "tips": [
      "Do not write passwords in a task name or in open notes.",
      "Keep each access under the matching digital asset.",
      "When an access changes, update it right away to avoid confusion."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the guide on digital assets",
    "ctaHref": "/en/tutorials/digital-assets"
  },
  "digital-assets": {
    "title": "How to Manage Digital Assets in CCHUB | Guide",
    "description": "A guide to managing digital assets in CCHUB: websites, domains, systems, accounts and platforms, by client.",
    "ogTitle": "How to Manage Digital Assets in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to managing digital assets in CCHUB: websites, domains, systems, accounts and platforms, by client.",
    "badge": "Advanced guide · 4 min",
    "h1": "How to manage digital assets in CCHUB",
    "intro": "A digital asset is any website, domain, system or platform that is related to a client and needs organized management.",
    "stepsTitle": "Steps",
    "steps": [
      "Open the file of the client the asset belongs to.",
      "Open the digital assets area.",
      "Add a clear asset name, such as main website, domain or management system.",
      "Fill in the asset type, the URL and any important details.",
      "Link the relevant tasks, documents and passwords to the asset.",
      "Check that the client file shows the asset as part of the overall picture."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This guide helps turn scattered work into a clear, documented process, connected to the client, the tasks and the important information in the system.",
    "box2Title": "Important tips",
    "tips": [
      "A digital asset should be connected to its tasks and access details.",
      "Do not manage a website and a domain only as a general note on the client.",
      "Also save third-party systems, such as advertising accounts and platforms."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the guide on customizing terms",
    "ctaHref": "/en/tutorials/custom-terms"
  },
  "custom-terms": {
    "title": "How to Customize Names and Terms in CCHUB | Guide",
    "description": "A guide to adapting names, words and terms in CCHUB to your business's and team's internal language.",
    "ogTitle": "How to Customize Names and Terms in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to adapting names, words and terms in CCHUB to your business's and team's internal language.",
    "badge": "Advanced guide · 4 min",
    "h1": "How to customize names and terms in CCHUB",
    "intro": "Different businesses use different words. Customizing terms lets the system speak your business's language.",
    "stepsTitle": "Steps",
    "steps": [
      "Decide which words in the system do not suit your business's language.",
      "Choose fixed internal terms that your team knows.",
      "Update the names and words in the places the system supports.",
      "Check that the change is clear to new users too.",
      "Stay consistent and do not change terms too often."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This guide helps turn scattered work into a clear, documented process, connected to the client, the tasks and the important information in the system.",
    "box2Title": "Important tips",
    "tips": [
      "Good terms shorten team training.",
      "Do not choose internal names that only one person understands.",
      "Keep the words simple and clear."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the Make / Zapier guide",
    "ctaHref": "/en/tutorials/make-zapier"
  },
  "make-zapier": {
    "title": "How to Work with Make and Zapier in CCHUB | Guide",
    "description": "A checklist for planning and connecting automations with Make or Zapier on the Premium and Enterprise plans.",
    "ogTitle": "How to Work with Make and Zapier in CCHUB | Guide | CCHUB",
    "ogDescription": "A checklist for planning and connecting automations with Make or Zapier on the Premium and Enterprise plans.",
    "badge": "Checklist · 4 min",
    "h1": "How to work with Make and Zapier in CCHUB",
    "intro": "Automations on the Premium and Enterprise plans let you connect outside processes. The names of the actions and the way authentication works may change depending on the connector and the version available in your account.",
    "stepsTitle": "Steps",
    "steps": [
      "Define which process you want to automate: a new lead, a task, a client or an update.",
      "Make sure your account is on the Premium or Enterprise plan.",
      "Choose the connector and the authentication available for your account inside Make or Zapier.",
      "Create a scenario and connect the outside data source to the action supported in CCHUB.",
      "Run a test with a single record before real use.",
      "Check that the information went to the right place and did not create duplicates."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "This is an operational checklist. Before permanent activation, check the actions shown in your connector and run a scenario with a single record.",
    "box2Title": "Important tips",
    "tips": [
      "Do not connect an automation before you define a clear business process.",
      "Always start with a small test.",
      "Duplicate leads and clients are a sign that the automation conditions need improving."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "To the user permissions guide",
    "ctaHref": "/en/tutorials/user-permissions"
  },
  "user-permissions": {
    "title": "How to Manage User Permissions in CCHUB | Guide",
    "description": "A guide to managing users, teams and advanced permissions in CCHUB on the Enterprise plan.",
    "ogTitle": "How to Manage User Permissions in CCHUB | Guide | CCHUB",
    "ogDescription": "A guide to managing users, teams and advanced permissions in CCHUB on the Enterprise plan.",
    "badge": "Enterprise guide · 4 min",
    "h1": "How to manage user permissions in CCHUB",
    "intro": "Permissions help you control who can view, edit, import, export or connect integrations in the system.",
    "stepsTitle": "Steps",
    "steps": [
      "Map the types of users in your business: Super Admin, Admin, Employee, Freelancer or Client.",
      "Decide who needs full access and who needs limited access.",
      "Add users or teams in the system.",
      "Set permissions by role and business need.",
      "Check the import, export and integration permissions for the right users.",
      "Run a check as a sample user to make sure there is no unnecessary access."
    ],
    "box1Title": "Why does it matter?",
    "box1Text": "On the Enterprise plan you can match access to a role and restrict sensitive actions such as import, export and connecting integrations.",
    "box2Title": "Important tips",
    "tips": [
      "Not every user needs export permission.",
      "Permissions should fit the role and not only a specific person.",
      "Review permissions again when the team changes."
    ],
    "ctaTitle": "Continue to the next guide",
    "ctaText": "The more information you connect to a client, the more CCHUB becomes a real work hub and not just a list of data.",
    "ctaLabel": "Back to the learning center",
    "ctaHref": "/en/tutorials"
  }
};
