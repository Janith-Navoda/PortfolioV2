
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
    id: 'project-3',                    // used in the URL: /projects/project-1
    title: 'TenseLab',
    shortDescription: 'An AI-powered web app for practising English grammar. Learners work through three kinds of exercises, get instant grammar feedback, and can practise in short scripted conversations.',
    longDescription: 'TenseLab is a web-based application designed to improve English grammar learning by providing interactive exercises and instant feedback.',
    image: '/images/project-3/project-3-a1.png',                        // null shows "No preview". See below for real images.
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL'],        // shown as badges
    liveUrl: 'https://tenselab.pages.dev/',       // null to hide the button
    githubUrl: 'https://github.com/Janith-Navoda/English-Learning-Web-Application', // null to hide the button
    featured: true,
  },

]
