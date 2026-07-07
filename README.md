<div align="center">

# 🚀 LinkedIn Job Automation

### 🔎 Discover recent Java contract opportunities and send reviewed Gmail applications automatically.

<br>

![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Google](https://img.shields.io/badge/Google-OAuth_2.0-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Gmail](https://img.shields.io/badge/Gmail-API-EA4335?style=for-the-badge&logo=gmail&logoColor=white)

<br>

**LinkedIn Search • Smart Filtering • Email Extraction • OAuth • Gmail API • Resume Attachment**

</div>

---

## ✨ About The Project

**LinkedIn Job Automation** is a Node.js automation workflow designed to simplify the process of discovering and applying to relevant contract opportunities.

The application searches LinkedIn content for recent **Java Developer** and **Contract** opportunities, filters posts published within the **last 24 hours**, extracts publicly provided contact email addresses, and prepares job applications for review.

After user confirmation, the application sends the email through the connected Gmail account with the candidate's resume attached.

> 🛡️ The project follows a **review-first workflow**. Applications are never immediately sent after discovering an email address.

---

## 🔄 How It Works

```text
┌─────────────────────┐
│   Connect Gmail     │
│   Google OAuth 2.0  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Search LinkedIn   │
│   using Playwright  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Filter Last 24 Hrs │
│ Java + Contract     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Extract Contact     │
│ Email Addresses     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Preview Application │
│ Review Before Send  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   User Confirmation │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Gmail API Sends     │
│ Email + Resume PDF  │
└─────────────────────┘
```

---

## ⚡ Features

- 🔐 **Google OAuth 2.0 Authentication**
- 🔄 **Connect or Change Gmail Account**
- 📧 **Gmail API Email Sending**
- 🤖 **Playwright Browser Automation**
- 🍪 **Reusable LinkedIn Authenticated Session**
- 🔎 **LinkedIn Content Search**
- ⏱️ **Last 24 Hours Post Filtering**
- ☕ **Java Developer Keyword Filtering**
- 💼 **Contract Opportunity Filtering**
- 📩 **Public Contact Email Extraction**
- 👀 **Application Preview**
- 🛡️ **Review-First Workflow**
- ✅ **Confirmation Before Sending**
- 📎 **Automatic PDF Resume Attachment**
- 📱 **Responsive Web Dashboard**

---

## 🖥️ Dashboard Workflow

The dashboard provides a simple interface for the complete automation workflow.

### 1️⃣ Connect Gmail

Click:

```text
Connect / Change Gmail
```

The user is redirected to Google's OAuth consent flow.

### 2️⃣ Search LinkedIn

Click:

```text
Search LinkedIn & Prepare Applications
```

Playwright opens LinkedIn and searches for matching content.

### 3️⃣ Review Applications

Matching opportunities are displayed as application cards containing:

- 📌 Job title
- 📧 Contact email
- 📝 Email subject
- 💬 Application body

### 4️⃣ Send Application

Click **Send Application**.

The application asks for confirmation before Gmail sends the email with the resume attached.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| 🟢 Node.js | Backend runtime |
| ⚡ Express.js | REST API |
| 🎭 Playwright | LinkedIn browser automation |
| 🔐 Google OAuth 2.0 | Gmail account authorization |
| 📧 Gmail API | Sending application emails |
| 🌐 HTML | Dashboard structure |
| 🎨 CSS | Dashboard styling |
| 🟨 JavaScript | Backend and frontend logic |

---

## 📂 Project Structure

```text
linkedin-job-automation/
│
├── 🌐 public/
│   └── index.html
│
├── 📄 resume/
│   └── Chirag_Arora_Resume.pdf
│
├── 📦 src/
│   │
│   ├── 🎮 controllers/
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   ├── emailController.js
│   │   └── jobController.js
│   │
│   ├── 🛣️ routes/
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   ├── emailRoutes.js
│   │   ├── healthRoutes.js
│   │   └── jobRoutes.js
│   │
│   ├── ⚙️ services/
│   │   ├── applicationService.js
│   │   ├── gmailService.js
│   │   ├── googleAuthService.js
│   │   ├── jobService.js
│   │   └── linkedinService.js
│   │
│   └── 🧰 utils/
│       └── emailUtils.js
│
├── 🔑 .env.example
├── 🙈 .gitignore
├── 📦 package.json
└── 🚀 server.js
```

---

## 🚀 Getting Started

### 📥 Clone The Repository

```bash
git clone YOUR_REPOSITORY_URL
cd linkedin-job-automation
```

### 📦 Install Dependencies

```bash
npm install
```

### 🎭 Install Playwright Chromium

```bash
npx playwright install chromium
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root.

Use `.env.example` as a reference.

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

PORT=5000
```

> ⚠️ Never commit your `.env` file or OAuth credentials.

---

## 🔐 Google OAuth Setup

1. ☁️ Create a project in the Google Cloud Console.
2. 📧 Enable the **Gmail API**.
3. 🔐 Configure **Google OAuth 2.0**.
4. Add the following authorized redirect URI:

```text
http://localhost:5000/api/auth/google/callback
```

5. Add approved test users if the OAuth application is in **Testing** mode.

### Gmail Permission

The application requests:

```text
https://www.googleapis.com/auth/gmail.send
```

This permission allows the connected Gmail account to send application emails.

---

## 📎 Resume Setup

Create a folder named:

```text
resume
```

Add the candidate resume as:

```text
resume/Chirag_Arora_Resume.pdf
```

> 🔒 The `resume/` directory is ignored from Git to prevent personal resume data from being published.

---

## ▶️ Run The Application

Start the development server:

```bash
npm run dev
```

Open the dashboard:

```text
http://localhost:5000
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| 🟢 GET | `/api/health` | Check API health |
| 🟢 GET | `/api/auth/google` | Start Google OAuth |
| 🟢 GET | `/api/auth/google/callback` | OAuth callback |
| 🟢 GET | `/api/jobs/linkedin` | Search LinkedIn posts |
| 🟢 GET | `/api/applications/preview` | Prepare applications |
| 🟠 POST | `/api/applications/send` | Send reviewed application |

### 📤 Send Application Request

```json
{
  "to": "contact@example.com",
  "subject": "Application for Java Developer Contract Role",
  "body": "Application email body"
}
```

---

## 🛡️ Security

Sensitive files are excluded from Git:

```text
.env
linkedin-auth.json
tokens.json
resume/
```

### Security Practices

- 🔐 OAuth credentials are never committed.
- 🍪 LinkedIn authenticated browser state is excluded from Git.
- 📄 Personal resume data is excluded from Git.
- 👀 Applications are reviewed before sending.
- ✅ User confirmation is required before every send action.

---

## 💡 Key Design Decision

### 🛡️ Review-First Automation

A fully automatic email sender could accidentally contact irrelevant people.

For example, a LinkedIn post may contain the keywords **Java Developer** and **Contract**, but the author may be searching for staffing agencies rather than accepting individual applications.

Therefore, this project intentionally uses:

```text
Discover → Filter → Extract → Preview → Confirm → Send
```

Instead of:

```text
Discover → Automatically Send
```

This makes the automation safer and gives the user control over every application.

---

## ⚠️ Current Demo Limitation

For the internship demonstration, Google OAuth tokens are stored temporarily in server memory.

This means the connected Gmail session is reset when the server restarts.

### Production Architecture

A production version would use:

- 👤 Application user authentication
- 🗄️ Database-backed user accounts
- 🔐 Encrypted OAuth token storage
- 🔗 OAuth tokens associated with individual users
- 🔄 Refresh token lifecycle management

---

## 🔮 Future Improvements

- 🤖 AI-generated job-specific application emails
- 📊 Application tracking dashboard
- 🗄️ PostgreSQL application history
- 🔔 Job discovery notifications
- 🧠 Resume-to-job skill matching
- 📈 Application analytics
- 👤 Multi-user authentication
- ☁️ Cloud deployment

---

## 👨‍💻 Author

<div align="center">

### Chirag Arora

**B.Tech Computer Science & Engineering**

Built as part of an internship automation assignment.

<br>

⭐ If you found this project useful, consider giving the repository a star!

</div>
