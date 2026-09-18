import { PORTFOLIO_KNOWLEDGE } from './portfolioKnowledge.js';

// Random helper for natural variation in answers
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Intelligent, Human-Like Semantic Storyteller Engine for Ask Sandeep AI
 * Generates genuine, impressive, narrative responses without repetitive bullet points.
 */
export function processPortfolioQuery(userText) {
  const query = (userText || '').trim();
  const q = query.toLowerCase();
  const cleanWord = q.replace(/[^a-z0-9\s]/g, '').trim();

  // ============================================================
  // 1. GREETINGS & CASUAL CHITCHAT (Short, Natural, Friendly)
  // ============================================================
  if (
    cleanWord === 'hi' ||
    cleanWord === 'hello' ||
    cleanWord === 'hey' ||
    cleanWord === 'hii' ||
    cleanWord === 'hiii' ||
    cleanWord === 'heyy' ||
    cleanWord === 'hey there' ||
    cleanWord === 'hello there' ||
    cleanWord === 'namaste' ||
    cleanWord === 'namaskar' ||
    cleanWord === 'hola' ||
    cleanWord === 'sup' ||
    cleanWord === 'yo' ||
    cleanWord === 'good morning' ||
    cleanWord === 'good afternoon' ||
    cleanWord === 'good evening' ||
    q.startsWith('hi ') ||
    q.startsWith('hello ') ||
    q.startsWith('hey ')
  ) {
    const greetings = [
      `Hey there! 👋 I'm Sandeep's AI assistant. What would you like to know about his projects, technical skills, or experience?`,
      `Hi! Great to connect with you. How can I help you explore Sandeep's work today?`,
      `Hello! 👋 I'm here to represent Sandeep. Ask me anything about what he builds, his skills, or his background!`
    ];
    return {
      reply: pick(greetings),
      actions: [
        { label: "💻 Show Projects", section: "projects" },
        { label: "🛠️ Technical Skills", section: "skills" },
        { label: "📬 Contact Sandeep", section: "contact" }
      ]
    };
  }

  // Gratitude & Polite acknowledgements
  if (
    cleanWord === 'thanks' || 
    cleanWord === 'thank you' || 
    cleanWord === 'thx' || 
    cleanWord === 'thank you so much' || 
    cleanWord === 'great' || 
    cleanWord === 'awesome' || 
    cleanWord === 'cool' || 
    cleanWord === 'ok' || 
    cleanWord === 'okay' ||
    cleanWord === 'nice' ||
    cleanWord === 'perfect' ||
    cleanWord === 'got it'
  ) {
    const thanksReplies = [
      `You're very welcome! Feel free to ask if you want to know more about Sandeep's background or projects.`,
      `Glad I could help! 😊 Let me know if you'd like to check out his resume or connect with him directly.`,
      `Anytime! Sandeep is always open to chatting about exciting opportunities and collaborations.`
    ];
    return {
      reply: pick(thanksReplies),
      actions: [
        { label: "💻 View Projects", section: "projects" },
        { label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
      ]
    };
  }

  // How are you / Bot Identity
  if (q.includes('how are you') || q.includes('how r u') || q.includes('how are u')) {
    return {
      reply: `I'm doing fantastic, thank you! Ready to walk you through Sandeep's work, skills, and background. What are you curious about?`,
      actions: [
        { label: "💻 Show Projects", section: "projects" },
        { label: "🛠️ Technical Skills", section: "skills" }
      ]
    };
  }

  if (q.includes('who are you') || q.includes('what are you') || q.includes('who made you') || q.includes('what can you do')) {
    return {
      reply: `I'm **Ask Sandeep AI**, Sandeep's personal portfolio assistant. Think of me as his digital co-pilot—here to give you authentic insights into his full-stack projects, cybersecurity work, leadership at TechHub, and his developer journey!`,
      actions: [
        { label: "💻 Explore Projects", section: "projects" },
        { label: "🛠️ View Skills", section: "skills" },
        { label: "📬 Contact Sandeep", section: "contact" }
      ]
    };
  }

  // ============================================================
  // 2. COMMUNICATION, SOFT SKILLS & LEADERSHIP (Eloquent Narrative)
  // ============================================================
  if (
    q.includes('communication') || 
    q.includes('soft skill') || 
    q.includes('interpersonal') || 
    q.includes('speak') || 
    q.includes('talk') || 
    q.includes('presentation') || 
    q.includes('teamwork') || 
    q.includes('collaborat') || 
    q.includes('behavioral') || 
    q.includes('people skill') ||
    q.includes('leadership') ||
    q.includes('lead')
  ) {
    const commReplies = [
      `Sandeep has genuinely strong communication and interpersonal abilities. As **Co-Lead at TechHub**, he actively leads technical workshops, simplifies complex software concepts for junior developers, and coordinates team hackathons. He also holds a **90% distinction in the UNICEF/Wadhwani Employability Skills certification**, which validates his workplace collaboration, emotional intelligence, and professional ethics. Combined with his background as a competitive state athlete, he brings a high-energy, listening-first team dynamic to any engineering group.`,
      `Communication and leadership come naturally to Sandeep. Rather than just writing isolated code, he thrives in collaborative environments—mentoring fellow engineering students and leading tech workshops as the **Co-Lead of TechHub**. His formal 90% score in UNICEF's Employability Skills course reinforces his strengths in team problem-solving, structured presentations, and empathetic leadership.`
    ];
    return {
      reply: pick(commReplies),
      actions: [
        { label: "⏳ View Experience", section: "experience" },
        { label: "📜 View Certificates", section: "certificates" },
        { label: "💬 Chat on WhatsApp", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.whatsappUrl }
      ]
    };
  }

  // ============================================================
  // 3. WHY HIRE SANDEEP / VALUE PROPOSITION
  // ============================================================
  if (
    q.includes('why hire') || 
    q.includes('why should i hire') || 
    q.includes('strength') || 
    q.includes('unique') || 
    q.includes('why choose') || 
    q.includes('qualities') || 
    q.includes('value') ||
    q.includes('hire him')
  ) {
    const hireReplies = [
      `What sets Sandeep apart is his **speed of execution and multi-domain versatility**. He doesn't just build frontend interfaces in React and Next.js—he understands backend API performance with Node and FastAPI, and brings an ethical hacker's perspective to system security. Add to that his discipline as a **State Silver Medalist sprinter** and his community leadership at TechHub, and you get a developer who learns exponentially fast, communicates clearly, and relentlessly ships quality code.`,
      `Hiring Sandeep gives your team a proactive builder who takes full ownership. He pairs modern full-stack proficiency (React, TypeScript, MongoDB, Node.js) with practical cybersecurity training from EduSkills and hands-on AI integration (YOLO models). His athletic background translates directly into intense focus, stamina during crunch periods, and an infectious positive attitude in team standups.`
    ];
    return {
      reply: pick(hireReplies),
      actions: [
        { label: "💻 Explore Projects", section: "projects" },
        { label: "📄 Download Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl },
        { label: "📧 Email Sandeep", url: `mailto:${PORTFOLIO_KNOWLEDGE.contactAndSocials.email}` }
      ]
    };
  }

  // ============================================================
  // 4. RECRUITER AVAILABILITY & HIRING STATUS
  // ============================================================
  if (
    q.includes('available') || 
    q.includes('availability') || 
    q.includes('open for') || 
    q.includes('looking for') || 
    q.includes('hire') || 
    q.includes('relocat') || 
    q.includes('remote') ||
    q.includes('full time') ||
    q.includes('notice period') ||
    q.includes('open to work') ||
    q.includes('can he join')
  ) {
    return {
      reply: `Sandeep is **actively available and excited for new engineering opportunities**! He is looking for Software Engineering Internships and Junior Full-Stack/Frontend Developer roles. He is fully equipped for **Remote**, **Hybrid**, or **On-site** engagements and is ready to jump into an interview immediately.`,
      actions: [
        { label: "📧 Email Sandeep", url: `mailto:${PORTFOLIO_KNOWLEDGE.contactAndSocials.email}` },
        { label: "💬 Chat on WhatsApp", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.whatsappUrl },
        { label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
      ]
    };
  }

  // ============================================================
  // 5. ATHLETICS & SPORTS ACHIEVEMENT
  // ============================================================
  if (
    q.includes('sport') || 
    q.includes('athletic') || 
    q.includes('medal') || 
    q.includes('100m') || 
    q.includes('sprint') || 
    q.includes('race') || 
    q.includes('running') || 
    q.includes('extracurricular') || 
    q.includes('achievement')
  ) {
    return {
      reply: `Sandeep is a **State Silver Medalist in the 100m competitive sprint**! Sprinting at a competitive level has deeply shaped his mindset—teaching him the value of daily relentless consistency, staying calm under intense pressure, and pushing past physical and mental plateaus. He channels that exact same high-energy drive into every codebase he touches.`,
      actions: [
        { label: "🎓 View About Section", section: "about" },
        { label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
      ]
    };
  }

  // ============================================================
  // 6. CROSS-FILTERING PROJECTS
  // ============================================================
  if (q.includes('which project') || q.includes('what project') || q.includes('projects use') || q.includes('projects using') || q.includes('built with')) {
    if (q.includes('react')) {
      return {
        reply: `Sandeep heavily leveraged React across his **Portfolio Website** (built with React/Next.js and Framer Motion) and his **Lost and Found System** (where React powers the interactive Leaflet mapping interface). Both showcase his strong handle on component lifecycle, custom hooks, and state architecture.`,
        actions: [{ label: "🚀 Browse Projects", section: "projects" }, { label: "🐙 GitHub", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }]
      };
    }
    if (q.includes('mongo') || q.includes('database')) {
      return {
        reply: `He utilized MongoDB Atlas in both the **Lost and Found System** (for geospatial item records and user schemas) and the **Movie Ticket Booking System** (for managing show schedules, seat availability, and customer reservations).`,
        actions: [{ label: "🚀 Browse Projects", section: "projects" }, { label: "🐙 GitHub", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }]
      };
    }
    if (q.includes('python') || q.includes('fastapi') || q.includes('yolo') || q.includes('ai') || q.includes('ml')) {
      return {
        reply: `In the AI domain, Sandeep engineered the **Real-time Object Detection** platform using Python, FastAPI, YOLO deep-learning neural models, and OpenCV for instant video frame inference. He also created **AI Galaxy**, a centralized discovery ecosystem for generative AI tools.`,
        actions: [{ label: "🚀 Browse Projects", section: "projects" }, { label: "🐙 GitHub", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }]
      };
    }
  }

  // ============================================================
  // 7. SPECIFIC PROJECTS (Engaging Product Stories)
  // ============================================================
  if (q.includes('lost') || q.includes('found') || q.includes('leaflet')) {
    const p = PORTFOLIO_KNOWLEDGE.projects.find(x => x.id === 'lost-and-found-system');
    return {
      reply: `The **Lost and Found System** was born out of a real community challenge—helping people recover misplaced valuables. Sandeep built it with a full-stack MERN architecture and integrated interactive **Leaflet Maps**, allowing users to drop accurate geographic pins right where items were lost or found, drastically improving recovery odds.`,
      actions: [
        { label: "🐙 View Repository", url: p.githubUrl },
        { label: "🚀 Projects Section", section: "projects" }
      ]
    };
  }

  if (q.includes('object detection') || q.includes('yolo') || q.includes('opencv') || q.includes('vision') || q.includes('detection')) {
    const p = PORTFOLIO_KNOWLEDGE.projects.find(x => x.id === 'real-time-object-detection');
    return {
      reply: `**Real-time Object Detection** showcases Sandeep's dive into computer vision. Instead of basic static image scripts, he orchestrated **YOLO deep-learning neural networks** with OpenCV for live frame recognition, serving predictions through an asynchronous **Python FastAPI backend** connected to a modern Next.js frontend interface.`,
      actions: [
        { label: "🐙 View Repository", url: p.githubUrl },
        { label: "🚀 Projects Section", section: "projects" }
      ]
    };
  }

  if (q.includes('cinesquare') || q.includes('movie') || q.includes('ticket') || q.includes('cinema') || q.includes('booking')) {
    return {
      reply: `The **Movie Ticket Booking System** is a full-stack reservation engine where Sandeep focused on user experience and transaction flow. It enables moviegoers to browse current releases, explore show timings, pick cinema seats with live visual feedback, and reserve tickets seamlessly through Express.js and MongoDB Atlas.`,
      actions: [
        { label: "🐙 View GitHub Profile", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl },
        { label: "🚀 Projects Section", section: "projects" }
      ]
    };
  }

  if (q.includes('ai galaxy') || q.includes('galaxy') || q.includes('tools directory')) {
    const p = PORTFOLIO_KNOWLEDGE.projects.find(x => x.id === 'ai-galaxy');
    return {
      reply: `**AI Galaxy** is a curated discovery portal designed by Sandeep to help developers, creators, and students navigate the explosion of AI tools. It organizes top generative AI apps across chatbots, coding assistants, image generators, and research productivity tools into a clean, searchable web hub.`,
      actions: [
        { label: "🚀 Open AI Galaxy", url: p.liveUrl },
        { label: "🐙 View Repository", url: p.githubUrl }
      ]
    };
  }

  // General Projects Overview
  if (q.includes('project') || q.includes('portfolio work') || q.includes('what has he built') || q.includes('show me projects') || q.includes('apps') || q.includes('projects batao')) {
    return {
      reply: `Sandeep has engineered five standout applications spanning full-stack web and AI: his map-integrated **Lost and Found System**, the neural **Real-time Object Detection** platform with YOLO and FastAPI, the **Movie Ticket Booking System**, the **AI Galaxy** tool hub, and his modern animated **Portfolio Website**. Each project tackles a distinct technical challenge with clean architecture.`,
      actions: [
        { label: "🚀 Browse Projects", section: "projects" },
        { label: "🐙 Sandeep's GitHub", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }
      ]
    };
  }

  // ============================================================
  // 8. TECHNICAL SKILLS & STACK (Deep Context)
  // ============================================================
  if (q.includes('react') || q.includes('next.js') || q.includes('nextjs')) {
    return {
      reply: `React and Next.js are at the heart of Sandeep's frontend engineering. Certified through LetsUpgrade's React Bootcamp, he specializes in building sleek, high-framerate interfaces with custom React hooks, Framer Motion transitions, and modern Tailwind styling that feels effortless to use.`,
      actions: [
        { label: "🛠️ View Skills", section: "skills" },
        { label: "📜 React Certificate", url: "/certificates/react-bootcamp.pdf" }
      ]
    };
  }

  if (
    q.includes('cyber') || 
    q.includes('security') || 
    q.includes('hack') || 
    q.includes('kali') || 
    q.includes('pentest') || 
    q.includes('vulnerability')
  ) {
    return {
      reply: `Cybersecurity is one of Sandeep's defining strengths. Having completed an intensive **10-Week Ethical Hacking Internship** at EduSkills Academy, he is skilled in Kali Linux tools, network traffic analysis, vulnerability assessments, and web application security. He also holds a 92.5% distinction in UNICEF's Cyber Safety certification and attended IIT Kanpur's cybersecurity workshop.`,
      actions: [
        { label: "🔐 EduSkills Certificate", url: "/certificates/eduskills.pdf" },
        { label: "🛡️ Cyber Safety Cert", url: "/certificates/Digital Literacy and Cyber Safety.pdf" },
        { label: "⏳ View Experience", section: "experience" }
      ]
    };
  }

  if (q.includes('python') || q.includes('fastapi')) {
    return {
      reply: `In Python, Sandeep writes clean, high-performance code for AI and backend systems. He has engineered real-time YOLO computer vision pipelines with OpenCV, built async REST APIs with FastAPI, and holds a 97.5% certification in AI Design Fundamentals from Adobe & YuWaah.`,
      actions: [
        { label: "🚀 Object Detection Project", section: "projects" },
        { label: "🐙 Python Repositories", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }
      ]
    };
  }

  if (q.includes('sql') || q.includes('mongo') || q.includes('database') || q.includes('mysql')) {
    return {
      reply: `Sandeep handles both relational and document databases with confidence—writing complex SQL joins, indexing queries, and designing scalable schemas in MySQL (backed by a certified SQL Bootcamp), alongside MongoDB Atlas for rapid, flexible full-stack data modeling.`,
      actions: [
        { label: "📜 SQL Certificate", url: "/certificates/sql-bootcamp.pdf" },
        { label: "🛠️ View Skills", section: "skills" }
      ]
    };
  }

  if (q.includes('tailwind') || q.includes('css') || q.includes('html') || q.includes('styling') || q.includes('design')) {
    return {
      reply: `Sandeep has an eye for clean, modern user interfaces. He uses **Tailwind CSS (90% proficiency)** to build responsive glassmorphism layouts, subtle neon glows, fluid mobile breakpoints, and high-framerate micro-interactions paired with Framer Motion.`,
      actions: [
        { label: "🛠️ View Skills", section: "skills" },
        { label: "💻 Explore Projects", section: "projects" }
      ]
    };
  }

  if (q.includes('javascript') || q.includes('typescript') || q.includes(' js ') || q.includes(' ts ')) {
    return {
      reply: `JavaScript and TypeScript (85% proficiency) form the foundation of Sandeep's engineering. He writes clean, modular, and asynchronous ES6+ code with strong typing, ensuring frontends and backend services communicate reliably.`,
      actions: [
        { label: "🛠️ View Skills", section: "skills" },
        { label: "🐙 GitHub Repos", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }
      ]
    };
  }

  if (q.includes('java') || q.includes(' c ') || q.startsWith('c ') || q === 'c' || q.includes('dsa') || q.includes('programming languages')) {
    return {
      reply: `Sandeep has strong foundational grounding in **C (90%)** and **Java (80%)** for core Data Structures, Algorithms, and Object-Oriented design principles from his Computer Science curriculum at GIET University.`,
      actions: [
        { label: "🛠️ View Skills", section: "skills" }
      ]
    };
  }

  if (q.includes('skill') || q.includes('technolog') || q.includes('stack') || q.includes('languages') || q.includes('frontend') || q.includes('backend') || q.includes('tools') || q.includes('skills kya')) {
    return {
      reply: `Sandeep is a versatile full-stack developer fluent in **React, Next.js, Tailwind CSS, TypeScript, and Node.js** on the web side, with strong systems foundations in **Python, C, Java, and SQL**. He uniquely bridges web development with **Cybersecurity (ethical hacking with Kali Linux)** and **AI/ML (YOLO object detection)**.`,
      actions: [
        { label: "🛠️ Skills Section", section: "skills" },
        { label: "🐙 GitHub Activity", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl }
      ]
    };
  }

  // ============================================================
  // 9. EXPERIENCE & LEADERSHIP
  // ============================================================
  if (q.includes('experience') || q.includes('intern') || q.includes('job') || q.includes('techhub') || q.includes('sail') || q.includes('eduskills') || q.includes('work history')) {
    return {
      reply: `Sandeep's journey blends developer leadership and technical training: he currently serves as **Co-Lead at TechHub** driving developer workshops and student mentorship; completed a **10-Week Ethical Hacking Internship** at EduSkills Academy focusing on penetration testing and Kali Linux; and completed industrial systems training as a **Vocational Trainee at SAIL Rourkela Steel Plant**.`,
      actions: [
        { label: "⏳ Experience Timeline", section: "experience" },
        { label: "💼 LinkedIn Profile", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.linkedinUrl }
      ]
    };
  }

  // ============================================================
  // 10. CERTIFICATIONS
  // ============================================================
  if (q.includes('certif') || q.includes('course') || q.includes('bootcamp') || q.includes('credential')) {
    return {
      reply: `Sandeep holds top verified credentials across engineering, design, and security: including **React and SQL Bootcamps** by LetsUpgrade, **Digital Literacy & Cyber Safety (92.5%)** by UNICEF, **AI Design Fundamentals (97.5%)** by Adobe, **Employability Skills (90%)** by Wadhwani/UNICEF, and verified **Ethical Hacking** from EduSkills.`,
      actions: [
        { label: "📜 View Certificates", section: "certificates" },
        { label: "📄 React Certificate", url: "/certificates/react-bootcamp.pdf" },
        { label: "📄 SQL Certificate", url: "/certificates/sql-bootcamp.pdf" }
      ]
    };
  }

  // ============================================================
  // 11. EDUCATION & COLLEGE
  // ============================================================
  if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('degree') || q.includes('study') || q.includes('b.tech') || q.includes('giet') || q.includes('kaha padhta')) {
    return {
      reply: `Sandeep is pursuing his **Bachelor of Technology (B.Tech)** degree at **GIET University** in Gunupur, Odisha, where he focuses on Computer Science, modern Full-Stack Software Engineering, and Cybersecurity.`,
      actions: [
        { label: "🎓 About Sandeep", section: "about" },
        { label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
      ]
    };
  }

  // ============================================================
  // 12. CONTACT & SOCIALS
  // ============================================================
  if (q.includes('contact') || q.includes('email') || q.includes('message') || q.includes('phone') || q.includes('whatsapp') || q.includes('reach') || q.includes('connect') || q.includes('contact kaise')) {
    return {
      reply: `You can reach Sandeep directly at **[sandeepbihari2005@gmail.com](mailto:sandeepbihari2005@gmail.com)** or instant message him on **WhatsApp at [+91 7846866085](https://wa.me/917846866085)**. He is also active on LinkedIn and GitHub!`,
      actions: [
        { label: "💬 WhatsApp", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.whatsappUrl },
        { label: "📧 Send Email", url: `mailto:${PORTFOLIO_KNOWLEDGE.contactAndSocials.email}` },
        { label: "💼 LinkedIn", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.linkedinUrl }
      ]
    };
  }

  if (q.includes('github') || q.includes('repo') || q.includes('commit') || q.includes('open source')) {
    return {
      reply: `Check out Sandeep's open-source repositories and code on GitHub at **[github.com/sandeepbihari2005](https://github.com/sandeepbihari2005)** where he has over 500+ commits across full-stack applications, AI scripts, and web tooling.`,
      actions: [
        { label: "🐙 Visit GitHub Profile", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl },
        { label: "💻 Explore Projects", section: "projects" }
      ]
    };
  }

  if (q.includes('linkedin')) {
    return {
      reply: `You can connect with Sandeep and review his network on LinkedIn at **[linkedin.com/in/sandeep-bihari-984b53240](https://www.linkedin.com/in/sandeep-bihari-984b53240)**.`,
      actions: [
        { label: "💼 Connect on LinkedIn", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.linkedinUrl }
      ]
    };
  }

  if (q.includes('resume') || q.includes('cv')) {
    return {
      reply: `Here is Sandeep's verified up-to-date resume, complete with his technical credentials, projects, and work history:`,
      actions: [
        { label: "📄 Download / View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl },
        { label: "💼 LinkedIn Profile", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.linkedinUrl }
      ]
    };
  }

  // ============================================================
  // 13. WHO IS SANDEEP / SUMMARY
  // ============================================================
  if (
    q.includes('who is sandeep') || 
    q.includes('who is he') || 
    q.includes('tell me about sandeep') || 
    q.includes('introduce sandeep') || 
    q.includes('about sandeep') || 
    q.includes('about yourself') || 
    q.includes('bio') ||
    q.includes('overview') ||
    q.includes('sandeep ke baare') ||
    q.includes('sandeep kon hai')
  ) {
    return {
      reply: `Sandeep Kumar Bihari is a full-stack developer and B.Tech student at GIET University who builds high-performance web applications with React, Next.js, and Node.js. What makes him special is his blend of modern frontend craftsmanship with ethical hacking cybersecurity intuition and athletic grit as a State Silver Medalist sprinter.`,
      actions: [
        { label: "💻 View Projects", section: "projects" },
        { label: "🛠️ Technical Skills", section: "skills" },
        { label: "📄 Download Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl }
      ]
    };
  }

  // ============================================================
  // 14. DEFAULT / UNKNOWN (Short & Conversational)
  // ============================================================
  return {
    reply: `I don't have that exact detail in Sandeep's portfolio right now, but I can tell you all about his **projects**, **skills**, **leadership**, or connect you with him directly at [sandeepbihari2005@gmail.com](mailto:sandeepbihari2005@gmail.com)!`,
    actions: [
      { label: "💻 Show Projects", section: "projects" },
      { label: "🛠️ Technical Skills", section: "skills" },
      { label: "📬 Contact Sandeep", section: "contact" }
    ]
  };
}
