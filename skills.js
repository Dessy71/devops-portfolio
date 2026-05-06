// skills.js - Handles hexagon skill visualization

class SkillsManager {
    constructor() {
        this.skillsGrid = document.getElementById('skillsGrid');
        this.toolsGrid = document.getElementById('toolsGrid');
        this.skills = CONFIG.skills;
    }

    init() {
        this.renderSkillsHexagons();
        this.renderToolsSection();
    }

    renderSkillsHexagons() {
        this.skillsGrid.innerHTML = '';

        // Sort skills by month for better organization
        const sortedSkills = Object.entries(this.skills).sort((a, b) => {
            return a[1].month - b[1].month;
        });

        sortedSkills.forEach(([skillId, skill]) => {
            const isCompleted = CONFIG.progress[skillId]?.completed || false;
            const isUpcoming = !isCompleted && skill.month > CONFIG.currentMonth;

            const wrapper = document.createElement('div');
            wrapper.className = 'skill-hexagon-wrapper';

            const hexagon = document.createElement('div');
            hexagon.className = 'skill-hexagon';
            if (isCompleted) hexagon.classList.add('achieved');
            if (isUpcoming) hexagon.classList.add('upcoming');

            hexagon.setAttribute('data-skill', skillId);
            hexagon.setAttribute('title', skill.name);

            const hexagonInner = document.createElement('div');
            hexagonInner.className = 'skill-hexagon-inner';

            const icon = document.createElement('i');
            icon.className = `skill-icon ${skill.icon}`;

            const name = document.createElement('div');
            name.className = 'skill-name';
            name.textContent = skill.name;

            const level = document.createElement('div');
            level.className = 'skill-level';
            level.textContent = isCompleted ? 'Achieved' : (isUpcoming ? 'Upcoming' : 'In Progress');

            hexagonInner.appendChild(icon);
            hexagonInner.appendChild(name);
            hexagonInner.appendChild(level);

            hexagon.appendChild(hexagonInner);

            // Add click handler for interactive updates
            hexagon.addEventListener('click', () => {
                this.toggleSkillStatus(skillId);
            });

            wrapper.appendChild(hexagon);
            this.skillsGrid.appendChild(wrapper);
        });
    }

    renderToolsSection() {
        this.toolsGrid.innerHTML = '';

        // Get tools for current month and upcoming month
        const currentMonthSkills = this.getMonthSkills(CONFIG.currentMonth);
        const nextMonthSkills = CONFIG.currentMonth < 6 ? this.getMonthSkills(CONFIG.currentMonth + 1) : [];

        // Combine and deduplicate
        const allTools = [...currentMonthSkills, ...nextMonthSkills];
        const uniqueTools = [...new Set(allTools)];

        uniqueTools.forEach(skillId => {
            const skill = this.skills[skillId];
            if (!skill) return;

            const isCompleted = CONFIG.progress[skillId]?.completed || false;
            const isCurrentMonth = skill.month === CONFIG.currentMonth;

            const badge = document.createElement('div');
            badge.className = 'tool-badge';
            if (isCompleted) badge.classList.add('achieved');
            if (!isCurrentMonth && !isCompleted) badge.classList.add('upcoming');

            const icon = document.createElement('i');
            icon.className = skill.icon;
            icon.style.marginRight = '5px';

            const text = document.createTextNode(skill.name);

            badge.appendChild(icon);
            badge.appendChild(text);

            this.toolsGrid.appendChild(badge);
        });
    }

    getMonthSkills(month) {
        return Object.entries(this.skills)
            .filter(([_, skill]) => skill.month === month)
            .map(([skillId, _]) => skillId);
    }

    toggleSkillStatus(skillId) {
        const currentStatus = CONFIG.progress[skillId]?.completed || false;
        const newStatus = !currentStatus;

        updateProgress(skillId, newStatus);
        CONFIG.skills[skillId].completed = newStatus;

        // Re-render both hexagons and tools
        this.renderSkillsHexagons();
        this.renderToolsSection();

        // Update progress bar
        if (roadmapManager) {
            roadmapManager.updateProgress();
        }

        // Show feedback
        this.showUpdateFeedback(skillId, newStatus);
    }

    showUpdateFeedback(skillId, isCompleted) {
        const hexagon = document.querySelector(`[data-skill="${skillId}"]`);
        if (!hexagon) return;

        // Add visual feedback
        hexagon.style.animation = 'none';
        setTimeout(() => {
            hexagon.style.animation = '';
        }, 10);

        // Create temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${isCompleted ? '#00d084' : '#ff6b35'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            font-weight: 600;
            z-index: 2000;
            animation: slideIn 0.3s ease-in-out;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        `;
        notification.textContent = isCompleted ? 
            `🎉 Skill Unlocked: ${CONFIG.skills[skillId].name}` : 
            `↩️ Skill Removed: ${CONFIG.skills[skillId].name}`;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    getCompletedSkillsCount() {
        return Object.values(CONFIG.progress).filter(s => s.completed).length;
    }

    getTotalSkillsCount() {
        return Object.keys(CONFIG.progress).length;
    }

    getSkillsByMonth(month) {
        return Object.entries(this.skills)
            .filter(([_, skill]) => skill.month === month)
            .map(([id, skill]) => ({ id, ...skill }));
    }
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create global instance
let skillsManager;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        skillsManager = new SkillsManager();
        skillsManager.init();
    });
} else {
    skillsManager = new SkillsManager();
    skillsManager.init();
}
