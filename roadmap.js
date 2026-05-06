// roadmap.js - Handles roadmap rendering and timeline logic

class RoadmapManager {
    constructor() {
        this.timeline = document.getElementById('timeline');
        this.progressFill = document.getElementById('progressFill');
        this.progressPercent = document.getElementById('progressPercent');
        this.skillsCount = document.getElementById('skillsCount');
        this.currentMonthDisplay = document.getElementById('currentMonth');
        this.months = CONFIG.roadmap;
    }

    init() {
        this.renderTimeline();
        this.updateProgress();
    }

    renderTimeline() {
        this.timeline.innerHTML = '';

        this.months.forEach((monthData, monthIndex) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            
            const isCurrentMonth = monthIndex + 1 === CONFIG.currentMonth;
            if (isCurrentMonth) {
                timelineItem.classList.add('active');
            }

            const monthNumber = monthIndex + 1;
            const isCompleted = monthNumber < CONFIG.currentMonth;

            let monthHTML = `
                <div class="timeline-month">
                    <i class="${monthData.icon}"></i>
                    <span>Month ${monthNumber}: ${monthData.title}</span>
                </div>
                <h3>${monthData.title}</h3>
                <div class="timeline-content">
            `;

            monthData.weeks.forEach((weekData) => {
                const weekNumber = weekData.week;
                const weekProgressId = `month${monthNumber}week${weekNumber}`;
                const isWeekCompleted = this.isWeekCompleted(monthNumber, weekNumber);
                
                monthHTML += `
                    <div class="week-item" data-week="${weekNumber}">
                        <strong>Week ${weekNumber}:</strong> ${weekData.skills.join(' • ')}
                    </div>
                `;
            });

            monthHTML += `</div>`;
            
            timelineItem.innerHTML = monthHTML;
            this.timeline.appendChild(timelineItem);
        });
    }

    isWeekCompleted(month, week) {
        // Check if all skills for this week are completed
        const monthData = this.months[month - 1];
        const weekData = monthData.weeks.find(w => w.week === week);
        
        if (!weekData) return false;
        
        // For now, consider a week completed if we're past it
        return month < CONFIG.currentMonth || 
               (month === CONFIG.currentMonth && week < CONFIG.currentWeek);
    }

    updateProgress() {
        // Calculate overall progress
        const totalSkills = Object.keys(CONFIG.progress).length;
        const completedSkills = Object.values(CONFIG.progress).filter(s => s.completed).length;
        const progressPercentage = totalSkills > 0 ? (completedSkills / totalSkills) * 100 : 0;

        // Update progress bar
        this.progressFill.style.width = `${progressPercentage}%`;
        this.progressPercent.textContent = Math.round(progressPercentage);

        // Update skills count
        this.skillsCount.textContent = completedSkills;

        // Update current month
        this.currentMonthDisplay.textContent = CONFIG.currentMonth;
    }

    // Public method to update a skill status
    markSkillComplete(skillId) {
        updateProgress(skillId, true);
        this.updateProgress();
        this.renderTimeline();
    }

    markSkillIncomplete(skillId) {
        updateProgress(skillId, false);
        this.updateProgress();
        this.renderTimeline();
    }

    advanceMonth() {
        if (CONFIG.currentMonth < 6) {
            CONFIG.currentMonth++;
            CONFIG.currentWeek = 1;
            this.updateProgress();
            this.renderTimeline();
        }
    }

    setWeek(month, week) {
        CONFIG.currentMonth = month;
        CONFIG.currentWeek = week;
        this.updateProgress();
        this.renderTimeline();
    }
}

// Create global instance
let roadmapManager;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        roadmapManager = new RoadmapManager();
        roadmapManager.init();
    });
} else {
    roadmapManager = new RoadmapManager();
    roadmapManager.init();
}
