// github.js - Handles GitHub data fetching and activity visualization

class GitHubManager {
    constructor() {
        this.githubName = document.getElementById('githubName');
        this.githubBio = document.getElementById('githubBio');
        this.githubAvatar = document.getElementById('githubAvatar');
        this.repoCount = document.getElementById('repoCount');
        this.followerCount = document.getElementById('followerCount');
        this.followingCount = document.getElementById('followingCount');
        this.activityMap = document.getElementById('activityMap');
        this.username = CONFIG.github?.username || 'yourusername';
    }

    async init() {
        if (this.username && this.username !== 'yourusername') {
            await this.fetchGitHubData();
            this.generateActivityMap();
        } else {
            this.setupPlaceholder();
        }
    }

    async fetchGitHubData() {
        try {
            // Fetch user data
            const response = await fetch(`https://api.github.com/users/${this.username}`);
            
            if (!response.ok) {
                console.warn(`GitHub user not found: ${this.username}`);
                this.setupPlaceholder();
                return;
            }

            const data = await response.json();

            // Update user information
            this.githubName.textContent = data.name || this.username;
            this.githubBio.textContent = data.bio || 'DevOps Engineer | Building Infrastructure';
            this.githubAvatar.src = data.avatar_url;
            this.githubAvatar.onerror = () => {
                this.githubAvatar.src = 'https://via.placeholder.com/80';
            };

            // Update stats
            this.repoCount.textContent = data.public_repos;
            this.followerCount.textContent = data.followers;
            this.followingCount.textContent = data.following;

            // Update GitHub profile link
            const githubLink = document.querySelector('a[href*="github.com"]');
            if (githubLink) {
                githubLink.href = `https://github.com/${this.username}`;
            }

            console.log('GitHub data loaded successfully');
        } catch (error) {
            console.error('Error fetching GitHub data:', error);
            this.setupPlaceholder();
        }
    }

    setupPlaceholder() {
        // Set placeholder values
        this.githubName.textContent = 'Your GitHub Name';
        this.githubBio.textContent = 'Update config.js with your GitHub username';
        this.githubAvatar.src = 'https://via.placeholder.com/80';
        this.repoCount.textContent = '0';
        this.followerCount.textContent = '0';
        this.followingCount.textContent = '0';
    }

    generateActivityMap() {
        /**
         * Generate a GitHub-style activity map
         * 52 weeks x 7 days = 364 days (~1 year)
         */
        this.activityMap.innerHTML = '';
        
        const weeks = 52;
        const days = 7;
        const today = new Date();

        for (let week = 0; week < weeks; week++) {
            for (let day = 0; day < days; day++) {
                const date = new Date(today);
                date.setDate(date.getDate() - (weeks - week) * 7 + day);

                const cell = document.createElement('div');
                cell.className = 'activity-cell';

                // Randomly assign activity levels for demo (0-4)
                // In real implementation, fetch from GitHub API
                const activityLevel = this.getActivityLevel(date);
                
                if (activityLevel > 0) {
                    cell.classList.add(`level-${activityLevel}`);
                }

                // Add tooltip with date
                cell.title = date.toLocaleDateString();
                
                this.activityMap.appendChild(cell);
            }
        }

        // Add legend
        this.addActivityLegend();
    }

    getActivityLevel(date) {
        /**
         * This is a demo function that assigns random activity levels
         * In production, you would fetch actual GitHub contribution data
         * using the GitHub GraphQL API with proper authentication
         */
        
        // For demo: randomly assign levels based on date
        const dayOfWeek = date.getDay();
        const dayOfMonth = date.getDate();
        
        // Create a pattern: more activity on weekdays, less on weekends
        const baseLevel = dayOfWeek === 0 || dayOfWeek === 6 ? 0 : 2;
        
        // Add variation based on date
        const variation = Math.floor((dayOfMonth % 5) * Math.random());
        
        return Math.min(baseLevel + variation, 4);
    }

    addActivityLegend() {
        // Add legend at the bottom of activity map
        const legendHTML = `
            <div style="
                display: flex;
                gap: 10px;
                margin-top: 20px;
                padding-top: 20px;
                border-top: 2px solid var(--border-color);
                font-size: 0.85rem;
                color: var(--text-secondary);
                flex-wrap: wrap;
            ">
                <span style="display: flex; align-items: center; gap: 5px;">
                    Less
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: rgba(0, 212, 255, 0.1);"></div>
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: rgba(0, 212, 255, 0.3);"></div>
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: rgba(0, 212, 255, 0.6);"></div>
                    <div style="width: 12px; height: 12px; border-radius: 2px; background: #00d4ff;"></div>
                    More
                </span>
            </div>
        `;

        const container = this.activityMap.parentElement;
        if (container) {
            const legend = document.createElement('div');
            legend.innerHTML = legendHTML;
            this.activityMap.parentElement.appendChild(legend);
        }
    }

    // Method to update GitHub username and reload data
    async updateUsername(newUsername) {
        this.username = newUsername;
        CONFIG.github.username = newUsername;
        await this.fetchGitHubData();
        this.generateActivityMap();
    }

    // Method to get repository data (if needed)
    async fetchRepositories(limit = 6) {
        try {
            const response = await fetch(`https://api.github.com/users/${this.username}/repos?sort=updated&per_page=${limit}`);
            
            if (!response.ok) {
                console.warn('Could not fetch repositories');
                return [];
            }

            const repos = await response.json();
            return repos;
        } catch (error) {
            console.error('Error fetching repositories:', error);
            return [];
        }
    }
}

// Create global instance
let githubManager;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        githubManager = new GitHubManager();
        githubManager.init();
    });
} else {
    githubManager = new GitHubManager();
    githubManager.init();
}
