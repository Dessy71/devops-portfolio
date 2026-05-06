# 🚀 Quick Setup Guide (5 Minutes)

## Step 1: Update Your Basic Info (1 minute)

Open `config.js` and update these fields:

```javascript
name: "Your Name",
bio: "Short bio about you",
email: "your.email@example.com",
profileImage: "https://your-photo-url.jpg",  // Use any online image URL
```

## Step 2: Add Social Links (1 minute)

Still in `config.js`, update:

```javascript
social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourname",
    twitter: "https://x.com/yourhandle"
},
github: {
    username: "yourusername"  // For GitHub stats
}
```

## Step 3: Open in Browser (1 minute)

1. Open `index.html` in your browser
2. See your portfolio live!

## Step 4: Track Progress (2 minutes)

### Quick Method - Use Browser Console

1. Press `F12` to open Developer Tools
2. Go to "Console" tab
3. Copy and paste any of these commands:

```javascript
// Mark skills complete
updateSkill('docker', true);
updateSkill('kubernetes', true);
updateSkill('terraform', true);

// See all your progress
getProgress();

// Move to next month
nextMonth();

// Complete entire month
completeMonth(1);
```

### Or Edit config.js Directly

Change `completed: false` to `completed: true` for skills you've finished:

```javascript
"docker": { month: 2, week: 4, completed: true },  // Mark as done
```

## What's What?

| Section | What It Shows |
|---------|--------------|
| **Hero** | Your name and call-to-action |
| **About** | Your photo, bio, current tools, social links |
| **Roadmap** | 6 months of DevOps skills, timeline |
| **Skills** | Hexagon shapes showing achievement |
| **GitHub** | Your profile stats & activity map |
| **Contact** | Ways to reach you |

## Making Changes

### Change Profile Photo
- Use any online image URL: `profileImage: "https://...jpg"`
- Or save image in folder: `profileImage: "myphoto.jpg"`

### Change Colors
Edit `styles.css` around line 15:

```css
:root {
    --primary-color: #00d4ff;      /* Main bright blue */
    --accent-color: #ff6b35;       /* Orange accent */
    --success-color: #00d084;      /* Green for done */
}
```

### Add Your Photo (Local)
1. Save your photo as `photo.jpg` in the folder
2. Update `config.js`: `profileImage: "photo.jpg"`

## Test Everything

After editing:
1. Refresh browser (Ctrl+F5 or Cmd+Shift+R)
2. Check all sections load
3. Try a console command
4. Click on skill hexagons to toggle

## Files Explained

| File | Purpose |
|------|---------|
| `index.html` | Page structure - don't change |
| `styles.css` | Colors, layout, design - customize here |
| `config.js` | YOUR INFO - edit this for updates |
| `app.js` | Navigation & setup - don't change |
| `roadmap.js` | Timeline logic - don't change |
| `skills.js` | Hexagon display - don't change |
| `github.js` | GitHub API - don't change |
| `README.md` | Full documentation |

## Console Commands Cheat Sheet

```javascript
// Progress Updates
updateSkill('docker', true);           // Mark skill done
updateSkill('docker', false);          // Mark incomplete
completeMonth(1);                      // Mark entire month done
nextMonth();                           // Advance to next month
setWeek(2, 3);                        // Go to Month 2, Week 3

// View Progress
getProgress();                         // See all stats
CONFIG.progress;                       // See detailed progress
CONFIG.skills;                         // See all skills

// Update Account
updateGithubUser('newhusername');      // Change GitHub user
```

## Common Questions

**Q: How do I add my photo?**
A: Use any online image URL in `config.js` or save a file named `photo.jpg` and update the config.

**Q: Will my progress save?**
A: Yes! It's saved in `config.js`. Just edit that file with your progress.

**Q: Can I change the colors?**
A: Yes! Edit the CSS variables at the top of `styles.css`.

**Q: Where do I put my photo file?**
A: Same folder as `index.html`. Update `profileImage: "photo.jpg"` in config.

**Q: How do I deploy this online?**
A: Upload all files to GitHub/Netlify/Vercel or any web hosting.

## Next Steps

1. ✅ Update your name and bio
2. ✅ Add your social links
3. ✅ Add your photo
4. ✅ Test in browser
5. ✅ Share with recruiters!

## Share With Recruiters

Copy the link and send them:
- "Check out my DevOps learning journey here"
- "See my month-by-month progress"
- Showcase your commitment to learning

---

**That's it! You're ready to share your journey!** 🎉
