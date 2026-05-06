# 🚀 DevOps Engineering Journey Portfolio

A futuristic, interactive portfolio website to showcase your 6-month DevOps engineering roadmap with real-time progress tracking, hexagon-based skill visualization, and GitHub activity integration.

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML structure
├── styles.css          # All styling with responsive design
├── config.js           # Configuration file (EDIT THIS)
├── app.js              # Main application logic
├── roadmap.js          # Roadmap and timeline manager
├── skills.js           # Skills hexagon visualization
├── github.js           # GitHub integration
└── README.md           # This file
```

## 🎨 Design Features

- **Dark Modern Theme**: Professional dark blue with cyan accents
- **Responsive Design**: Optimized for mobile (480px), tablet (768px), and desktop (1920px+)
- **Hexagon Skills**: 3D hexagon shapes that glow when skills are achieved
- **Timeline Visualization**: 6-month roadmap with weekly breakdowns
- **GitHub Integration**: Real-time GitHub stats and contribution activity
- **Smooth Animations**: Floating elements, transitions, and scroll effects
- **No Purple Colors**: Uses cyan (#00d4ff), orange (#ff6b35), green (#00d084)

## 🔧 Quick Start

### 1. **Setup Your Information**
Edit `config.js` with your details:

```javascript
const CONFIG = {
    name: "Your Name",
    bio: "Your bio here",
    profileImage: "path/to/your/photo.jpg",
    email: "your.email@example.com",
    social: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourprofile",
        twitter: "https://x.com/yourhandle"
    },
    github: {
        username: "yourusername"  // For GitHub API integration
    }
};
```

### 2. **Add Your Profile Photo**
- Place your profile image in the project folder
- Update `profileImage` path in `config.js`
- Image recommendations: 300x300px, square format

### 3. **Update Progress**
To mark skills as completed, use any of these methods:

**Method 1: Edit config.js**
```javascript
progress: {
    "linux-fundamentals": { month: 1, week: 2, completed: true },  // Change to true
    "docker": { month: 2, week: 4, completed: true },
}
```

**Method 2: Use Browser Console** (easiest)
```javascript
updateSkill('linux-fundamentals', true);
```

**Method 3: Click Hexagons**
Click on any skill hexagon in the skills section to toggle completion status.

## 📊 Progress Management Functions

### In Browser Console (F12):

```javascript
// Update a single skill
updateSkill('docker', true);           // Mark as complete
updateSkill('docker', false);          // Mark as incomplete

// Advance to next month
nextMonth();

// Set specific position
setWeek(2, 3);                         // Go to Month 2, Week 3

// Complete entire month
completeMonth(1);                      // Complete all Month 1 skills

// Get progress summary
getProgress();                         // Returns current stats

// Update GitHub profile
updateGithubUser('newyusername');      // Update your GitHub account
```

## 🛠️ Customization Guide

### Change Color Scheme
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00d4ff;           /* Main cyan */
    --accent-color: #ff6b35;            /* Orange */
    --success-color: #00d084;           /* Green for completed */
    --secondary-color: #1e3a5f;         /* Dark blue */
    --bg-dark: #0a0e27;                 /* Background */
}
```

### Modify Fonts
Update font families in `styles.css`:

```css
:root {
    --font-primary: 'Your Font', sans-serif;
    --font-mono: 'Courier New', monospace;
}
```

### Adjust Spacing/Sizing
Change sizing units:

```css
:root {
    --spacing-lg: 2rem;                 /* Larger spacing */
    --section-title: 2.5rem;            /* Title sizes */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (adjusted grid)
- **Mobile**: 480px - 767px (single column)
- **Mobile Small**: < 480px (minimal layout)

## 🎯 Skills Hexagon States

### Achieved (Completed)
- ✅ Glowing gradient (green/cyan)
- Box-shadow with glow effect
- Icon highlighted
- Shows "Achieved" status

### In Progress (Current Month)
- Semi-transparent blue
- Normal state
- Shows "In Progress"

### Upcoming (Future)
- Opaque (50% visibility)
- Faded colors
- Shows "Upcoming"

## 🐙 GitHub Integration

### Automatic Features
- User profile data (name, bio, avatar)
- Repository count
- Followers/Following counts
- Contribution activity map (simulated for demo)

### Setup GitHub Stats
1. Update `config.js` with your GitHub username
2. Site automatically fetches your public GitHub data
3. No authentication needed (uses public API)

**Note**: The activity map is simulated for demo. For real data, you'd need GitHub GraphQL API with authentication.

## 📤 Adding Your Photo

1. **Recommended Format**:
   - Size: 300x300px (minimum 200x200px)
   - Format: JPG, PNG, or WebP
   - Keep under 200KB

2. **Local File**:
   - Save image in project folder
   - Update `config.js`: `profileImage: "photo.jpg"`

3. **Online URL**:
   - Use full URL: `"https://example.com/photo.jpg"`

## 🔗 Social Media Links

Update these in `config.js`:

```javascript
social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://x.com/yourhandle"
},
email: "your.email@example.com"
```

Links appear in:
- About section (social buttons)
- Contact section (detailed links)
- GitHub profile link

## 📈 Roadmap Structure

The 6-month roadmap includes:

### Month 1: Foundation Skills
- Linux Fundamentals
- Networking
- Shell Scripting
- Git & GitHub

### Month 2: Cloud & Containerization
- AWS Fundamentals
- Docker
- Docker Compose

### Month 3: Infrastructure as Code & CI/CD
- Terraform
- GitHub Actions
- AWS ECS

### Month 4: Kubernetes & Advanced Orchestration
- Kubernetes
- Prometheus & Grafana
- ArgoCD & Helm

### Month 5: Python Automation & Serverless
- Python for DevOps
- AWS Lambda
- Serverless Patterns

### Month 6: Portfolio Projects
- Monitoring System
- GitOps Platform
- Microservices
- ServerLess Pipeline
- DevSecOps

## 🎓 How to Use as a Recruiter Showcase

1. **Update Your Info**: Set name, bio, photo in config
2. **Link Social Media**: Add GitHub, LinkedIn, X profiles
3. **Track Progress**: As you complete skills, mark them complete
4. **Show Journey**: The timeline shows your month-by-month progression
5. **Demonstrate Skills**: Hexagons light up with achievements
6. **GitHub Profile**: Auto-displays your GitHub activity

## 💾 Saving Your Progress

Your progress is stored in `config.js` in the `progress` object. 

### To Save to File:
1. Open DevTools (F12)
2. Run in console: `JSON.stringify(CONFIG.progress, null, 2)`
3. Copy the output
4. Paste into `config.js` `progress` object

### To Backup:
- Keep a copy of `config.js` in a safe location
- Your progress is stored locally in the config file

## 🚀 Deployment

### Local Testing
1. Open `index.html` in browser
2. Or use Live Server extension in VS Code

### Deploy Online
1. **GitHub Pages**:
   - Push to GitHub repo
   - Enable Pages in repository settings
   - Access at `yourusername.github.io/portfolio`

2. **Vercel/Netlify**:
   - Connect GitHub repo
   - Auto-deploys on push

3. **Traditional Hosting**:
   - Upload all files via FTP
   - Maintain folder structure

## 🐛 Troubleshooting

### Skills not showing as completed
- Check `config.js` progress object
- Ensure spelling matches exactly
- Refresh page (Ctrl+F5)

### GitHub data not loading
- Verify username in `config.js`
- Check GitHub profile is public
- GitHub API has rate limits (60 requests/hour)

### Styling looks off on mobile
- Clear browser cache
- Use private/incognito window
- Check media queries in `styles.css`

### Images not loading
- Use full URLs (https://...)
- Check file paths are correct
- Verify CORS if using external images

## 📚 Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern layout (Grid, Flexbox), animations
- **Vanilla JavaScript**: No frameworks or dependencies
- **GitHub API**: Public data fetching
- **Font Awesome**: Icons

## 🎯 Best Practices

1. **Regular Updates**: Update progress weekly as you learn
2. **Keep Social Links**: Always link to active profiles
3. **Professional Photo**: Use high-quality headshot
4. **Clear Bio**: Highlight your focus areas
5. **Honest Progress**: Only mark skills as complete when truly proficient

## 📞 Support

For questions or improvements:
1. Check console for error messages
2. Verify config.js syntax
3. Clear browser cache and refresh
4. Try different browser

## 📄 License

Free to use for personal portfolio purposes.

## ✨ Features Recap

✅ Futuristic design with gradients and animations
✅ Real-time progress tracking
✅ Hexagon skill visualization with glow effects
✅ 6-month DevOps roadmap
✅ GitHub profile integration
✅ Social media links
✅ Fully responsive design
✅ No frameworks required
✅ Easy to update and customize
✅ Console commands for quick updates

---

**Made with 💙 for your DevOps Journey**

Good luck with your DevOps learning path! Share this portfolio with recruiters and watch them be impressed! 🚀
