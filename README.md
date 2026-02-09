Smart Office — Offline Document Creation System

Smart Office is an offline, browser-based document creation and editing system designed for secure, on-premise environments where internet access is restricted or unavailable.

It runs entirely on a local Node.js server, is accessed via a browser over LAN, and focuses on reliability, determinism, and simplicity rather than cloud-dependent features.

⸻

Key Features
	•	Rich text document editing (headings, lists, basic formatting)
	•	Google Docs–like experience in the browser
	•	Template-based document creation (e.g., internal memos)
	•	Save and load documents via a local server
	•	Multiple users can access the system concurrently over LAN
	•	Fully offline operation (no CDN, no external APIs)

⸻

Tech Stack
	•	Frontend: Vanilla JavaScript + Quill (bundled locally)
	•	Backend: Node.js with Express
	•	Storage: File system (JSON files)
	•	Network: LAN-only (no internet dependency)

All third-party libraries are bundled locally and served by the Node.js server.
There is no CDN usage or external network access at runtime.

⸻

Project Structure

smart-office-poc/
├── server.js
├── package.json
├── public/
│   ├── index.html
│   ├── editor.js
│   ├── style.css
│   └── libs/
│       ├── quill.js
│       └── quill.snow.css
├── storage/
│   ├── documents/
│   └── templates/
│       └── memo.json
├── Smart_Office_Design_Document_MukktiNaadh.pdf
└── README.md

How to Run Locally

Prerequisites
	•	Node.js 16+
	•	Modern web browser (Chrome, Edge, Safari)

Steps
# Install dependencies
npm install express

# Start the server
node server.js
Open in browser:
http://localhost:3000
For LAN access, find the server machine’s IP and open:
http://<server-ip>:3000



⸻

How to Use
	1.	Click New to start a blank document
	2.	Type content using the editor toolbar
	3.	Enter a document title and click Save
	4.	Click Open to load existing documents
	5.	Click Load Memo Template to start from a predefined template

Documents are saved as JSON files on the server under storage/documents/.

⸻

What the POC Demonstrates
	•	Offline-first architecture
	•	Browser-based rich text editing
	•	Local persistence using file storage
	•	Template-based document creation
	•	Clean separation of frontend, backend, and storage

This POC is intentionally minimal and focuses on proving feasibility rather than completeness.

⸻

Known Limitations (By Design)
	•	No real-time collaboration (last-write-wins if two users edit the same document)
	•	No user authentication or permissions
	•	No document version history
	•	No full-text search
	•	Limited layout features (no page breaks, headers/footers)
	•	Voice input is designed but not fully implemented in the POC

These trade-offs keep v1 simple, predictable, and easy to deploy in offline environments.

⸻

Design Documentation

📄 Full system design, architecture decisions, and trade-offs are documented in:

Smart_Office_Design_Document_MukktiNaadh.pdf

This document explains:
	•	Offline-first design philosophy
	•	Editor and data format choices
	•	Voice input approach
	•	Template standardization
	•	Explicit v1 trade-offs and future evolution

⸻

Future Improvements

With more time, the system could be extended with:
	•	Document locking or optimistic concurrency control
	•	Approval workflows (draft → review → approved)
	•	Export to PDF/DOCX
	•	Search and indexing
	•	Improved offline voice dictation
	•	Optional on-prem AI assistance (opt-in, non-deterministic features only)

⸻

Author

MukktiNaadh Raghavarapu
February 2026