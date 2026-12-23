
export interface Project {
  id: string
  title: string
  shortDescription: string
  longDescription: string
  image: string | null
  tools: string[]
  liveUrl: string | null
  githubUrl: string | null
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'GreenPulse',
    shortDescription:
      'AI-Powered Smart Greenhouse Monitoring System',
    longDescription: `🌱 GreenPulse | AI-Powered Smart Greenhouse Monitoring System

Excited to share GreenPulse, an IoT-based Smart Greenhouse Monitoring System developed as part of our 4th-year Internet of Things (IoT) module at the Sri Lanka Institute of Information Technology (SLIIT).

GreenPulse is designed to make greenhouse monitoring smarter and more efficient by combining IoT, cloud computing, real-time data monitoring, and Artificial Intelligence.

🔧 Key Technologies and Features:

• ESP32-S3 and Sensors – Monitoring temperature, humidity, soil moisture, soil temperature, and light intensity.
• FreeRTOS – Managing sensor monitoring and device operations.
• MQTT and HiveMQ Cloud – Enabling real-time communication between the IoT device and cloud services.
• Python Backend – Processing sensor data and integrating system services.
• Gemini AI – Generating intelligent plant care recommendations based on environmental conditions.
• Node-RED Dashboard – Visualizing real-time sensor readings, device status, and plant care insights.

💡 Through this project, we gained valuable hands-on experience in embedded systems, IoT communication, cloud integration, AI-powered decision support, and collaborative software development.

One of the most rewarding parts of this journey was working together as a team, overcoming technical challenges, and integrating different components into one connected system.`,
    image: '/images/project-1/project-1-a1.jpeg',
    tools: [
      'ESP32-S3',
      'FreeRTOS',
      'MQTT',
      'HiveMQ Cloud',
      'Python',
      'Gemini AI',
      'Node-RED'
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/Janith-Navoda/Greenpulse',
    featured: true,
  },
  {
    id: 'project-2',                    // used in the URL: /projects/project-1
    title: 'UniEats',
    shortDescription: 'Campus Canteen Management System',
    longDescription: 'UniEats is a web-based application designed to improve campus dining by reducing food waste, minimising waiting times, and enabling students to access affordable meals through group discounts and pre-ordering mechanisms.',
    image: '/images/project-2/project-2-a1.png',                        // null shows "No preview". See below for real images.
    tools: ['MERN Stack'],        // shown as badges
    liveUrl: null,       // null to hide the button
    githubUrl: 'https://github.com/Janith-Navoda/unieats', // null to hide the button
    featured: true,
  },
  
{
  id: 'project-3',
  title: 'TenseLab',

  shortDescription:
    'An AI-powered web app for practising English grammar.',

  longDescription: `# TenseLab

An AI-powered web app for practising English grammar. Learners work through three kinds of exercises, get instant grammar feedback, and can practise in short scripted conversations.

**Live demo:** https://tenselab.pages.dev/ (the free backend sleeps when idle, so the first load can take up to a minute).

## Features

- **Word Arrangement:** Tap shuffled words into a correct sentence. Several correct orders are accepted.
- **Fill in the Blanks:** Choose the missing word from options, or type it.
- **Scenario Practice:** Pick a scenario (phone call, travel, job interview) and answer a 10 to 20 turn conversation that mixes both exercise types.
- **Grammar feedback:** Every answer shows the tense or grammar point, the word-order pattern, a short rule and, when wrong, what the mistake was.
- **Three difficulty levels** and a "Report a problem" button on questions and conversations.
- **Responsive, minimal UI** with light and dark themes that follow the device.

## How it works

### Answer checking

Accuracy comes first, so the AI is used only when code cannot decide:

1. Normalise the answer (case, punctuation, spacing).
2. Compare it with the stored correct answers and accepted alternatives.
3. If it doesn't match and could still be valid (for example a different word order or a typed word that isn't listed), ask Gemini for a structured JSON verdict, validated with Pydantic: \`correct\`, \`incorrect\`, \`changed_meaning\` (grammatical but a different meaning) or \`needs_review\` when the model isn't sure.
4. Evaluation always happens on the server. The browser never receives the accepted answers.

### Question generation

Exercises and conversations are generated ahead of time in batches, not while a learner waits:

1. Gemini generates a batch with a strict JSON schema.
2. Code checks the structure (length, option count, one correct option, consistent words).
3. A second AI call reviews grammar, labels and, for fill in the blanks, that no wrong option also fits.
4. Only approved items are saved. Duplicates are skipped.
5. When a learner's unseen items run low, a background refill generates more, within configurable limits and cooldowns.
6. An item reported three times is hidden automatically.

### Reliability and protection

- API keys stay on the server; CORS only allows the configured site.
- Per-visitor rate limits, plus a global cap on live AI calls. If the cap is reached or Gemini is unavailable, checking falls back to "needs review" and the app keeps working.
- Batch jobs retry busy-server errors and can switch to a backup model.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, TanStack Query |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy, Alembic |
| Database | PostgreSQL on Supabase |
| AI | Google Gemini (structured JSON output) |
| Testing | Pytest, Vitest, Testing Library |
| Hosting | Cloudflare Pages (frontend), Render (backend), Supabase (database), all on free tiers |

The backend is a modular monolith: exercise serving and checking, scenarios, generation, automatic checks, AI access, rate limiting and models are separate modules. AI calls go through one helper and an evaluator interface, so another provider could be added without rewriting the app.`,

  image: '/images/project-3/project-3-a1.webp',

  tools: [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Python',
    'FastAPI',
    'PostgreSQL'
  ],

  liveUrl: 'https://tenselab.pages.dev/',

  githubUrl:
    'https://github.com/Janith-Navoda/English-Learning-Web-Application',

  featured: true,
},

]
