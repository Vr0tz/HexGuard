# 🛡️ HexGuard - Advanced Malware Scanner

A powerful, full-stack web application for scanning and analyzing files for malware using VirusTotal's multi-engine antivirus scanning. HexGuard provides detailed threat intelligence, MITRE ATT&CK tactics analysis, and comprehensive file behavior reporting.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-v24.11.1-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.4.21-purple.svg)

## ✨ Features

### 🚀 Core Scanning Capabilities
- **Multi-Engine Scanning**: Scan files with 70+ antivirus engines simultaneously
- **File Upload**: Drag-and-drop or click to upload files up to 650MB
- **Hash Lookup**: Search for known file hashes (SHA-256, SHA-1, MD5) in VirusTotal's database
- **Real-time Results**: Get instant scan results with live polling for new uploads

### 📊 Advanced Threat Analysis
- **Detailed Detection Results**: See what each antivirus engine detected
- **MITRE ATT&CK Framework**: Understand exact attack techniques and tactics used
- **Malware Behavior**: See what the malware tries to do (injection, registry modification, data theft, etc.)
- **Sandbox Analysis**: Behavioral analysis results from multiple sandboxes
- **File Classifications**: Tags and categorizations (trojan, ransomware, worm, etc.)
- **Threat Detection Rules**: Crowdsourced YARA rules that identified specific behaviors

### 📁 Comprehensive File Information
- File hashes (SHA-256, MD5, SHA-1)
- File size and type detection
- Magic bytes analysis
- Submission and analysis timestamps
- File creation and modification dates

### 🎨 Modern User Interface
- Clean, responsive design built with React and Tailwind CSS
- Smooth animations with Framer Motion
- Real-time scanning status updates
- Color-coded threat levels (Red = Malicious, Orange = Suspicious, Green = Safe)
- Mobile-friendly layout

## 🏗️ Architecture

### Frontend Stack
- **React 18.2.0** - Modern UI framework
- **Vite 5.4.21** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **React Dropzone** - File upload handling

### Backend Stack
- **Express.js 5.2.1** - Node.js web framework
- **Multer 2.0.2** - File upload middleware
- **Axios** - HTTP client for API calls
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### External Services
- **VirusTotal API v3** - Multi-engine antivirus scanning and threat intelligence

## 🚀 Getting Started

### Prerequisites
- Node.js v24.11.1 or higher
- npm or yarn package manager
- VirusTotal API key (free account at [virustotal.com](https://www.virustotal.com))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/HexGuard.git
cd HexGuard
```

2. **Backend Setup**
```bash
cd backend
npm install
```

3. **Configure Backend**
Create a `.env` file in the backend directory:
```env
VT_API_KEY=your_virustotal_api_key_here
PORT=3000
```

4. **Frontend Setup**
```bash
cd ../frontend
npm install
```

5. **Configure Frontend (Optional)**
Create a `.env.local` file in the frontend directory:
```env
VITE_VT_API_KEY=your_virustotal_api_key_here
```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd backend
npm start
# or
node server.js
```
Backend will run on `http://localhost:3000`

**Terminal 2 - Start Frontend Development Server:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

Open your browser and navigate to `http://localhost:5173` to use HexGuard!

## 📖 Usage

### Scanning a File
1. Navigate to the upload section
2. Drag and drop a file or click to browse
3. Wait for the scan to complete
4. View detailed results including:
   - Detection status from all antivirus engines
   - MITRE ATT&CK tactics and techniques
   - Malware behavior analysis
   - File information and hashes

### Searching by Hash
1. Click on the "Search by Hash" section
2. Enter a file hash (SHA-256, SHA-1, or MD5)
3. Click "Search Hash"
4. View historical results if the hash is in VirusTotal's database

## 🔧 API Endpoints

### Backend Endpoints

**POST `/scan`**
- Upload a file for scanning
- Returns: Analysis ID or existing file report
- Multipart form data

**GET `/analyses/:id`**
- Poll for analysis results
- Returns: Current analysis status and results
- Used for checking new uploads

**POST `/lookup-hash`**
- Look up a file hash in VirusTotal
- Body: `{ "hash": "sha256_hash_here" }`
- Returns: File report if found

**GET `/`**
- Health check endpoint
- Returns: API running message

## 🛠️ Building for Production

### Frontend Build
```bash
cd frontend
npm run build
```
Creates optimized production build in `frontend/dist/`

### Backend Production
```bash
cd backend
npm start
```
Ensure environment variables are set for production

## 📦 Project Structure

```
HexGuard/
├── backend/
│   ├── server.js           # Express server
│   ├── package.json        # Backend dependencies
│   └── .env                # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   ├── index.css       # Global styles
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── FileUpload.jsx
│   │   │   ├── HashLookup.jsx
│   │   │   └── ScanResults.jsx
│   │   └── lib/
│   │       └── utils.js    # Utility functions
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite configuration
│   └── tailwind.config.js  # Tailwind CSS configuration
```

## 🔐 Security Features

- **API Key Protection**: Backend handles all API requests securely
- **File Size Validation**: Files limited to 650MB (VirusTotal limit)
- **Input Validation**: Hash format validation
- **CORS Protection**: Secure cross-origin requests
- **Error Handling**: Comprehensive error messages without exposing sensitive data

## 📊 Scanning Capabilities

### Antivirus Engines
Scans with 70+ industry-leading antivirus engines including:
- Norton
- McAfee
- Kaspersky
- Bitdefender
- Avast
- And many more...

### Detection Categories
- **Malicious**: Confirmed malware
- **Suspicious**: Potentially unwanted behavior
- **Undetected**: No threats found

### Malware Types
- Trojans
- Ransomware
- Spyware
- Worms
- Adware
- And more...

## 🎯 MITRE ATT&CK Integration

HexGuard displays threat tactics and techniques using the MITRE ATT&CK framework, helping you understand:
- **Execution**: How malware runs
- **Persistence**: How it maintains access
- **Privilege Escalation**: How it gains elevated permissions
- **Defense Evasion**: How it hides itself
- **Credential Access**: How it steals credentials
- **Discovery**: How it gathers system information
- **Data Exfiltration**: How it steals data
- **And more...**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

### Development Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Authors & Contributors

### Project Lead
- **vr0tz** - Project creator and main developer

### Contributors
- React Development & Frontend Architecture
- Backend API Design & Implementation
- VirusTotal Integration
- UI/UX Design
- Security & Performance Optimization

## 🙏 Acknowledgments

- **VirusTotal** - For providing the powerful multi-engine scanning API
- **MITRE ATT&CK** - For the comprehensive framework for understanding malware tactics
- **React Team** - For the excellent JavaScript framework
- **Vite** - For the blazingly fast build tool
- **Open Source Community** - For all the amazing libraries and tools

## 📞 Support

If you encounter any issues or have questions:
1. Check existing GitHub issues
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 🔄 Future Enhancements

- [ ] File history and saved scans
- [ ] Batch file scanning
- [ ] Advanced filtering and search
- [ ] Export reports to PDF
- [ ] Real-time threat feeds
- [ ] Custom threat intelligence rules
- [ ] Browser extension
- [ ] API rate limiting and authentication
- [ ] Database for storing scan history
- [ ] User accounts and dashboards

## ⚠️ Disclaimer

HexGuard is provided for educational and authorized security research purposes only. Users are responsible for ensuring their use complies with all applicable laws and regulations. Unauthorized scanning of systems you do not own or have permission to test is illegal.

## 📄 Additional Resources

- [VirusTotal API Documentation](https://developers.virustotal.com/reference)
- [MITRE ATT&CK Framework](https://attack.mitre.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

---

**Made with ❤️ by vr0tz and contributors**

⭐ If you find this project useful, please consider giving it a star on GitHub!

