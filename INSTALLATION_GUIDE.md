# 🚀 Installation Guide - Academic Sync

> **Attendance Viewer Chrome Extension for CyberVidya**

---

## 👥 Credits
**Developed by**: Aniket Rajput & Ankit Kumar Singh

---

## 📦 Installation Instructions

Academic Sync is a Chrome extension that works on all Chromium-based browsers. Follow the steps below for your browser.

---

## 🌐 Supported Browsers
- ✅ **Google Chrome** (Recommended)
- ✅ **Microsoft Edge**
- ✅ **Brave Browser**
- ✅ **Opera**
- ✅ **Vivaldi**
- ✅ Any Chromium-based browser

---

## 📥 Installation Steps

### **Option 1: Load as Unpacked Extension (Recommended for Users)**

#### Step 1: Download & Build the Extension
1. Go to the GitHub repository
2. Click **Code** → **Download ZIP**
3. Extract the ZIP file to your computer
4. Navigate to the `frontend` folder
5. Open terminal/command prompt in the `frontend` folder
6. Run the following commands:
   ```bash
   npm install
   npm run build
   ```
7. This creates an `out` folder (the built extension)
8. **Note**: You'll load the `out` folder in Step 4 below, NOT the `frontend` folder

#### Step 2: Open Extensions Page
- **Chrome/Edge/Brave**: Type `chrome://extensions` in the address bar and press Enter
- **Opera**: Type `opera://extensions` in the address bar and press Enter
- **Vivaldi**: Type `vivaldi://extensions` in the address bar and press Enter

#### Step 3: Enable Developer Mode
- Look for **"Developer mode"** toggle in the top-right corner
- Click to **enable it** (toggle should turn blue)

#### Step 4: Load the Extension
1. Click **"Load unpacked"** button
2. Navigate to the folder where you extracted the extension
3. Go into the `frontend` folder
4. Select the **`out`** folder (the compiled build folder)
5. Click **"Select Folder"**

✅ **Done!** The extension should now appear in your extensions list.

---

## 🎯 How to Use

### **First Time Setup**
1. Click the **Academic Sync icon** in your browser's extension menu (top-right corner)
2. A popup will open showing your attendance
3. **Wait for data to load** (first load may take 5-10 seconds)
4. Make sure you're **logged into CyberVidya** in the same browser

### **Viewing Attendance**
- **Overall Attendance**: Large circular progress showing your total attendance percentage
- **Risk Status**: Green (Safe) or Red (At Risk if below 75%)
- **Per-Course Details**: Scroll down to see individual course attendance
- **Dark/Light Theme**: Toggle in the top-right corner of the popup

### **What the Extension Shows**
- 📊 Real-time attendance percentage for each course
- 🎯 Overall attendance across all courses
- 🔴 Risk indicator (Safe if above 75%, At Risk if below)
- 📈 Course-wise breakdown
- 🌙 Dark/Light mode support

---

## ⚙️ Requirements

### **Browser Requirements**
- Chromium-based browser (Chrome, Edge, Brave, etc.)
- Latest browser version (recommended)

### **Account Requirements**
- CyberVidya student account
- Must be logged into CyberVidya in your browser
- Active internet connection

### **System Requirements**
- Windows, macOS, or Linux
- 50 MB free disk space
- No additional software needed

---

## 🔧 Troubleshooting

### **Problem: Extension doesn't show any data**
**Solution**:
1. Make sure you're **logged into CyberVidya** (cybervidya.com)
2. Reload the extension popup (close and reopen)
3. Wait 5-10 seconds for data to load
4. Check your internet connection

### **Problem: "Manifest Error" appears**
**Solution**:
1. Make sure you've built the extension properly:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
2. You should see an `out` folder created
3. Load the `out` folder (not `frontend` folder)
4. If `out` folder doesn't exist, the build failed - check for errors in terminal

### **Problem: Extension icon doesn't appear**
**Solution**:
1. Go to `chrome://extensions`
2. Search for "Academic Sync"
3. If not visible, check that **"Show in toolbar"** or **"Pin"** is enabled
4. Click the pin icon next to the extension name

### **Problem: Works in Chrome but not in Brave/Edge**
**Solution**:
- The installation process is identical
- Make sure Developer Mode is enabled
- Try disabling and re-enabling the extension
- Reload the extension from `chrome://extensions`

### **Problem: Data shows "undefined" or loading stuck**
**Solution**:
1. Refresh the CyberVidya website in your browser
2. Wait for page to fully load
3. Close and reopen the extension popup
4. If still stuck, try logging out and back into CyberVidya

---

## 🔐 Privacy & Security

### **What the extension collects**
- ✅ Attendance data from CyberVidya (only from your account)
- ✅ Stored locally in your browser (Chrome Storage API)
- ❌ **NO data sent to external servers**
- ❌ **NO personal information collected**
- ❌ **NO tracking or analytics**

### **Permissions Explained**
- `"scripting"`: Allows extension to read attendance data from CyberVidya
- `"storage"`: Stores data locally on your computer
- `"activeTab"`: Only works on CyberVidya pages

---

## 📋 Features List

### ✅ Currently Available
- Real-time attendance tracking
- Per-course attendance breakdown
- Overall attendance percentage
- Risk status indicator (Safe/At Risk)
- Dark/Light theme toggle
- Local data caching
- Responsive design

### 🔄 Planned Features
- Attendance trend graphs
- Smart alerts for low attendance
- Course filtering & sorting
- Attendance summary statistics
- Goal setting
- HTML report generation

---

## 🆘 Getting Help

If you encounter issues:

1. **Check the troubleshooting section** above
2. **Verify you're logged into CyberVidya**
3. **Try reloading the extension** (disable and enable)
4. **Clear browser cache** and try again
5. **Report issues** on the GitHub repository

---

## 💡 Tips & Tricks

### **For Chrome/Edge/Brave**
- Pin the extension icon to your toolbar for quick access
- Right-click the extension icon → **Manage** to change settings
- Use keyboard shortcut to open extension (shown in extension details)

### **For Better Performance**
- Keep CyberVidya tab active while using the extension
- Disable other extensions if experiencing slow load
- Update your browser to the latest version

### **For Multiple Accounts**
- Use browser profiles to manage different accounts
- Each profile can have its own extension data

---

## 📞 Support

### **Found a Bug?**
1. Go to the GitHub repository
2. Click **Issues** tab
3. Click **New Issue**
4. Describe the problem and steps to reproduce
5. Include your browser version

### **Have a Feature Request?**
1. Go to GitHub repository
2. Click **Discussions** tab
3. Share your feature idea
4. Developers will review and prioritize

---

## 🎓 How It Works (Technical)

The extension works in two parts:

### **Part 1: Content Script** (`content.js`)
- Runs in the background
- Scrapes attendance data from CyberVidya website
- Stores data in Chrome's local storage

### **Part 2: Popup UI** (Next.js React)
- Beautiful, responsive interface
- Displays data from content script
- Real-time updates
- Dark/Light theme

**No backend server needed!** Everything runs locally on your computer.

---

## ✨ Version History

### **v1.0** (Current)
- Initial release
- Real-time attendance tracking
- Dark/Light theme support
- Local data caching
- Chrome, Edge, Brave support

---

## 📄 License

Open source project - Feel free to modify and use for educational purposes.

---

## 🙏 Acknowledgments

- **Built with**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Charts**: Chart.js & react-chartjs-2
- **For**: CyberVidya Students

---

## 📞 Contact

**Developers**: Aniket Rajput & Ankit Kumar Singh

---

**Last Updated**: January 28, 2026

**Need Help?** Follow the installation steps above or check the Troubleshooting section! 🚀
