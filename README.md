# 🎙️ FinAssist AI — Multi-Agent Financial Voice Assistant

> A production-grade, multi-agent financial voice assistant built **from scratch** using **Groq API, LangGraph, LangChain, React, Node.js, and FastAPI**.

![License](https://img.shields.io/badge/License-MIT-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933)
![LangGraph](https://img.shields.io/badge/LangGraph-Agentic_AI-orange)
![Groq](https://img.shields.io/badge/Groq-LLM_API-red)

---

# 🚀 Overview

FinAssist AI is a **production-grade AI-powered financial voice assistant** that combines **Voice AI, Agentic AI, Multi-Agent Systems, and Financial Intelligence** to deliver personalized financial guidance through natural conversations.

Unlike traditional chatbots, FinAssist was **built from scratch** with a custom voice pipeline, intelligent agent orchestration, conversation memory, and financial reasoning capabilities.

The assistant supports both **voice and text interactions**, intelligently routing user requests to specialized AI agents that collaborate to generate accurate financial recommendations.

To benchmark the performance of the system against an industry-standard Voice AI platform, **Vapi AI** was integrated only for **phone-call comparison**. The complete assistant—including workflows, orchestration, memory, and backend—was independently developed.

---

# ✨ Features

## 🎙️ Voice AI

- Real-time Speech-to-Text (STT)
- Text-to-Speech (TTS)
- Natural Voice Conversations
- Low-Latency Responses
- Voice Streaming
- Context-Aware Conversations

---

## 🤖 Multi-Agent Architecture

Specialized AI agents collaborate to solve financial tasks.

- 🧠 Memory Agent
- 💳 Banking Agent
- 💰 Budget Agent
- 🏦 Loan Agent
- 📈 Investment Agent
- 🛡 Insurance Agent
- 🎯 Goal Planning Agent
- ❤️ Financial Health Agent
- 📅 Financial Planner Agent
- ⚙️ Multi-Agent Orchestrator

---

## 🧠 Agentic AI

- LangGraph Stateful Workflows
- LangChain
- Intelligent Agent Routing
- Tool Calling
- Conversation Memory
- Prompt Engineering
- Context Management
- Multi-Agent Collaboration

---

## 💰 Financial Intelligence

- Budget Analysis
- EMI Calculator
- SIP Calculator
- Fixed Deposit Calculator
- Loan Eligibility Checker
- Savings Prediction
- Financial Health Score
- Goal Planning
- Investment Recommendations

---

## ⚡ Backend Engineering

- REST APIs
- Express.js Backend
- FastAPI Services
- Modular Architecture
- Secure API Layer
- External Tool Integration

---

# 🏗 System Architecture

```text
                     User

               Voice / Text Input

                       │

             Speech-to-Text (STT)

                       │

              Intent Detection

                       │

            LangGraph Orchestrator

        ┌──────────┬──────────┐
        │          │          │

   Memory      Financial      Tools
    Agent        Agents

        └──────────┴──────────┘

                 Groq API

                     │

          Financial Recommendation

                     │

            Text-to-Speech (TTS)

                     │

               Voice Response
```

---

# 🔄 Workflow

```text
User Query

↓

Speech Recognition

↓

Intent Detection

↓

Conversation Memory

↓

Agent Selection

↓

Tool Execution

↓

Groq LLM Reasoning

↓

Financial Recommendation

↓

Voice Response
```

---

# ⚖️ Comparison with Vapi AI

FinAssist AI was benchmarked against **Vapi AI** using identical financial prompts and conversational workflows.

| Feature | FinAssist AI | Vapi AI |
|----------|--------------|----------|
| Custom Voice Pipeline | ✅ Yes | Managed |
| Multi-Agent Workflows | ✅ LangGraph | Limited |
| Conversation Memory | ✅ Yes | ✅ Yes |
| Tool Calling | ✅ Yes | ✅ Yes |
| Financial Agents | ✅ Yes | Custom Required |
| Backend Control | ✅ Full | Limited |
| REST APIs | ✅ Yes | Limited |
| Prompt Engineering | ✅ Full Control | Partial |
| Phone Call Support | Optional | ✅ Native |
| LLM | Groq API | Configurable |

### Results

- Comparable conversational quality
- Similar response latency
- Accurate tool execution
- Similar reasoning capability
- Greater flexibility through custom workflows
- Complete ownership of backend architecture

---

# 🛠 Tech Stack

## AI & LLM

- Groq API
- LangGraph
- LangChain
- Prompt Engineering

---

## Voice AI

- Speech-to-Text
- Text-to-Speech
- Custom Voice Pipeline
- Voice Streaming
- Vapi AI (Phone Call Comparison)

---

## Frontend

- React
- Vite
- Tailwind CSS

---

## Backend

- Node.js
- Express.js
- FastAPI
- REST APIs

---

## Database / Memory

- Conversation Memory
- User Session Storage

---

# 📂 Project Structure

```text
FinAssist-AI/

├── frontend/
│   ├── components/
│   ├── pages/
│   ├── dashboard/
│   ├── chat/
│   ├── voice/
│   └── hooks/

├── backend/
│   ├── agents/
│   ├── workflows/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── tools/
│   ├── middleware/
│   └── utils/

├── docs/

├── README.md

└── package.json
```

---

# 💬 Example Queries

> My monthly income is ₹80,000 and my expenses are ₹35,000. How much can I save?

> Can I afford a ₹20 lakh home loan?

> Suggest an SIP investment plan.

> Calculate my EMI.

> What is my financial health score?

> Help me build a retirement plan.

> Which investment option is better for my goals?

---

# 🚀 Key Highlights

- ✅ Built Custom Voice Assistant from Scratch
- ✅ Multi-Agent Financial AI
- ✅ LangGraph Workflows
- ✅ Groq API Integration
- ✅ Conversation Memory
- ✅ Financial Tool Calling
- ✅ React Dashboard
- ✅ Express + FastAPI Backend
- ✅ REST API Architecture
- ✅ Production-Ready Project
- ✅ Compared Against Vapi AI

---

# 📸 Screenshots

Add screenshots here.

- 🏠 Home Page <img width="1901" height="910" alt="image" src="https://github.com/user-attachments/assets/bb61e356-7251-4a15-94eb-cf993b65ed97" />

- 💬 Chat Interface <img width="1905" height="912" alt="image" src="https://github.com/user-attachments/assets/74e41192-f883-423d-bc0d-82618388838b" />

- 📞 Vapi Phone Call Demo  <img width="1901" height="907" alt="image" src="https://github.com/user-attachments/assets/65d96247-727e-4dd5-8283-70822fbc7ee4" />


---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

- Agentic AI
- Voice AI
- Multi-Agent Systems
- LangGraph
- LangChain
- Groq API
- Backend Engineering
- REST API Design
- AI System Architecture
- Conversation Memory
- Tool Calling
- Production AI Deployment

---

# 🔮 Future Improvements

- Authentication & User Profiles
- RAG-based Financial Knowledge Base
- Real-Time Market Data Integration
- Investment Portfolio Tracking
- Expense Categorization
- WhatsApp Integration
- Mobile Application
- Multilingual Voice Support
- Streaming Voice Conversations
- MCP (Model Context Protocol) Integration

---

# 👨‍💻 Author

## Venkata Naveen Tummala

**AI Engineer | Agentic AI | Multi-Agent Systems | Machine Learning | Backend Development**

### GitHub

https://github.com/venkatanaveen2078909-rgb

### LinkedIn

https://linkedin.com/in/venkata-naveen-tummala-139869379

---

# ⭐ Support

If you found this project useful, please consider giving it a **⭐ Star** on GitHub.

Your support motivates me to build more open-source AI systems and share production-grade Agentic AI projects with the community.
