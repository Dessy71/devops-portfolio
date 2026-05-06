// EXAMPLE CONFIG - Copy this and fill in your info

// ============================================
// EXAMPLE: How to fill out config.js
// ============================================

/*
This is what a filled-out config.js looks like:

const CONFIG = {
    // EXAMPLE VALUES
    name: "John DevOps",
    bio: "Passionate DevOps engineer building cloud infrastructure. 6-month learning journey from foundation skills to Kubernetes mastery.",
    profileImage: "https://avatars.githubusercontent.com/u/123456?v=4",
    email: "john@devops.com",
    
    social: {
        github: "https://github.com/johndevops",
        linkedin: "https://linkedin.com/in/johndevops",
        twitter: "https://x.com/johndevops"
    },
    
    github: {
        username: "johndevops"
    },
    
    // PROGRESS TRACKING
    // Mark completed: true when you finish learning each skill
    progress: {
        // Month 1
        "linux-fundamentals": { month: 1, week: 2, completed: true },    // ✓ Done
        "file-management": { month: 1, week: 2, completed: true },       // ✓ Done
        "process-management": { month: 1, week: 2, completed: true },    // ✓ Done
        "networking": { month: 1, week: 3, completed: true },           // ✓ Done
        "shell-scripting": { month: 1, week: 4, completed: true },      // ✓ Done
        "git": { month: 1, week: 4, completed: true },                  // ✓ Done
        
        // Month 2
        "aws-fundamentals": { month: 2, week: 2, completed: true },     // ✓ Done
        "docker": { month: 2, week: 4, completed: false },              // In Progress
        "docker-compose": { month: 2, week: 4, completed: false },      // Not Started
        
        // Month 3 onwards - not started
        "terraform": { month: 3, week: 2, completed: false },
        "github-actions": { month: 3, week: 3, completed: false },
        "ecs": { month: 3, week: 4, completed: false },
        
        "kubernetes": { month: 4, week: 1, completed: false },
        "prometheus-grafana": { month: 4, week: 3, completed: false },
        "argocd-helm": { month: 4, week: 4, completed: false },
        
        "python-devops": { month: 5, week: 2, completed: false },
        "aws-lambda": { month: 5, week: 2, completed: false },
        "serverless-patterns": { month: 5, week: 4, completed: false },
        
        "monitoring-system": { month: 6, week: 1, completed: false },
        "gitops-platform": { month: 6, week: 2, completed: false },
        "microservices": { month: 6, week: 3, completed: false },
        "serverless-pipeline": { month: 6, week: 4, completed: false },
        "devsecops": { month: 6, week: 4, completed: false }
    },
    
    skills: {
        // All skills with icons...
        // (same as original config.js)
    },
    
    roadmap: [
        // All roadmap data...
        // (same as original config.js)
    ],
    
    currentMonth: 2,
    currentWeek: 1
};
*/

// ============================================
// TEMPLATE: Copy everything below and fill in
// ============================================

const CONFIG = {
    // STEP 1: Enter your name
    name: "Your Name Here",
    
    // STEP 2: Enter your bio (2-3 sentences)
    bio: "I'm passionate about DevOps and cloud infrastructure. Learning journey through 6 months of structured skill development.",
    
    // STEP 3: Add profile photo
    // Option A: Use online URL (example):
    //   profileImage: "https://avatars.githubusercontent.com/u/123456?v=4"
    // Option B: Save as file (example):
    //   profileImage: "myphoto.jpg"
    profileImage: "photo.jpg",
    
    // STEP 4: Enter your email
    email: "your.email@example.com",
    
    // STEP 5: Add your social media
    social: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourprofile",
        twitter: "https://x.com/yourhandle"
    },
    
    // STEP 6: Add GitHub username (for stats)
    github: {
        username: "yourusername"
    },
    
    // STEP 7: Track your progress
    // Change completed: true when you finish each skill
    progress: {
        // Month 1: Foundation Skills
        "linux-fundamentals": { month: 1, week: 2, completed: false },
        "file-management": { month: 1, week: 2, completed: false },
        "process-management": { month: 1, week: 2, completed: false },
        "networking": { month: 1, week: 3, completed: false },
        "shell-scripting": { month: 1, week: 4, completed: false },
        "git": { month: 1, week: 4, completed: false },
        
        // Month 2: Cloud & Containerization
        "aws-fundamentals": { month: 2, week: 2, completed: false },
        "docker": { month: 2, week: 4, completed: false },
        "docker-compose": { month: 2, week: 4, completed: false },
        
        // Month 3: IaC & CI/CD
        "terraform": { month: 3, week: 2, completed: false },
        "github-actions": { month: 3, week: 3, completed: false },
        "ecs": { month: 3, week: 4, completed: false },
        
        // Month 4: Kubernetes
        "kubernetes": { month: 4, week: 1, completed: false },
        "prometheus-grafana": { month: 4, week: 3, completed: false },
        "argocd-helm": { month: 4, week: 4, completed: false },
        
        // Month 5: Python & Serverless
        "python-devops": { month: 5, week: 2, completed: false },
        "aws-lambda": { month: 5, week: 2, completed: false },
        "serverless-patterns": { month: 5, week: 4, completed: false },
        
        // Month 6: Projects
        "monitoring-system": { month: 6, week: 1, completed: false },
        "gitops-platform": { month: 6, week: 2, completed: false },
        "microservices": { month: 6, week: 3, completed: false },
        "serverless-pipeline": { month: 6, week: 4, completed: false },
        "devsecops": { month: 6, week: 4, completed: false }
    },
    
    skills: {
        "linux-fundamentals": {
            name: "Linux",
            icon: "fab fa-linux",
            category: "Foundation",
            month: 1,
            completed: false
        },
        "networking": {
            name: "Networking",
            icon: "fas fa-network-wired",
            category: "Foundation",
            month: 1,
            completed: false
        },
        "shell-scripting": {
            name: "Shell Scripting",
            icon: "fas fa-terminal",
            category: "Foundation",
            month: 1,
            completed: false
        },
        "git": {
            name: "Git & Version Control",
            icon: "fab fa-git-alt",
            category: "Foundation",
            month: 1,
            completed: false
        },
        "aws-fundamentals": {
            name: "AWS",
            icon: "fab fa-aws",
            category: "Cloud",
            month: 2,
            completed: false
        },
        "docker": {
            name: "Docker",
            icon: "fab fa-docker",
            category: "Containerization",
            month: 2,
            completed: false
        },
        "terraform": {
            name: "Terraform",
            icon: "fas fa-cube",
            category: "Infrastructure as Code",
            month: 3,
            completed: false
        },
        "github-actions": {
            name: "GitHub Actions",
            icon: "fas fa-robot",
            category: "CI/CD",
            month: 3,
            completed: false
        },
        "ecs": {
            name: "ECS",
            icon: "fas fa-layer-group",
            category: "Orchestration",
            month: 3,
            completed: false
        },
        "kubernetes": {
            name: "Kubernetes",
            icon: "fas fa-dharmachakra",
            category: "Orchestration",
            month: 4,
            completed: false
        },
        "prometheus-grafana": {
            name: "Prometheus & Grafana",
            icon: "fas fa-chart-line",
            category: "Monitoring",
            month: 4,
            completed: false
        },
        "argocd-helm": {
            name: "ArgoCD & Helm",
            icon: "fas fa-scroll",
            category: "GitOps",
            month: 4,
            completed: false
        },
        "python-devops": {
            name: "Python Automation",
            icon: "fab fa-python",
            category: "Automation",
            month: 5,
            completed: false
        },
        "aws-lambda": {
            name: "AWS Lambda",
            icon: "fas fa-flash",
            category: "Serverless",
            month: 5,
            completed: false
        }
    },
    
    roadmap: [
        {
            month: 1,
            title: "Foundation Skills",
            icon: "fas fa-foundation",
            weeks: [
                { week: 1, skills: ["Linux Fundamentals", "File & Directory Management", "File Permissions"] },
                { week: 2, skills: ["Process Management", "System Monitoring", "Text Processing Tools"] },
                { week: 3, skills: ["Networking Fundamentals", "IP Addressing", "DNS & Firewalls"] },
                { week: 4, skills: ["Shell Scripting", "Git Basics", "GitHub Workflows"] }
            ]
        },
        {
            month: 2,
            title: "Cloud & Containerization",
            icon: "fas fa-cloud",
            weeks: [
                { week: 1, skills: ["AWS EC2", "VPC", "IAM Basics"] },
                { week: 2, skills: ["S3", "RDS", "Load Balancers"] },
                { week: 3, skills: ["Docker Fundamentals", "Dockerfile Creation", "Container Registry"] },
                { week: 4, skills: ["Docker Compose", "Multi-container Apps", "Container Networking"] }
            ]
        },
        {
            month: 3,
            title: "Infrastructure as Code & CI/CD",
            icon: "fas fa-code-branch",
            weeks: [
                { week: 1, skills: ["Terraform Basics", "HCL Syntax", "Providers"] },
                { week: 2, skills: ["State Management", "Variables & Modules", "Reusable Infrastructure"] },
                { week: 3, skills: ["GitHub Actions", "CI/CD Pipelines", "Deployment Strategies"] },
                { week: 4, skills: ["ECS Fundamentals", "Task Definitions", "Service Discovery"] }
            ]
        },
        {
            month: 4,
            title: "Kubernetes & Advanced Orchestration",
            icon: "fas fa-dharmachakra",
            weeks: [
                { week: 1, skills: ["Kubernetes Basics", "Pods & Deployments", "Services"] },
                { week: 2, skills: ["StatefulSets", "DaemonSets", "Horizontal Scaling"] },
                { week: 3, skills: ["Prometheus", "Grafana Dashboards", "Alert Management"] },
                { week: 4, skills: ["ArgoCD", "GitOps Workflows", "Helm Charts"] }
            ]
        },
        {
            month: 5,
            title: "Python Automation & Serverless",
            icon: "fas fa-bolt",
            weeks: [
                { week: 1, skills: ["Python Fundamentals", "APIs & JSON", "Error Handling"] },
                { week: 2, skills: ["AWS Lambda", "Event Sources", "Boto3"] },
                { week: 3, skills: ["SQS & SNS", "EventBridge", "Architecture Patterns"] },
                { week: 4, skills: ["Step Functions", "Cost Optimization", "Advanced Patterns"] }
            ]
        },
        {
            month: 6,
            title: "Portfolio Projects",
            icon: "fas fa-briefcase",
            weeks: [
                { week: 1, skills: ["Monitoring System", "Infrastructure Automation", "Alerting"] },
                { week: 2, skills: ["GitOps Implementation", "Multi-environment Setup", "Best Practices"] },
                { week: 3, skills: ["Microservices Platform", "Containerization", "Orchestration"] },
                { week: 4, skills: ["Serverless Pipeline", "DevSecOps", "Compliance Automation"] }
            ]
        }
    ],
    
    // Current position in roadmap
    currentMonth: 1,
    currentWeek: 1
};

// Function to update progress
function updateProgress(skillId, completed) {
    if (CONFIG.progress[skillId]) {
        CONFIG.progress[skillId].completed = completed;
        CONFIG.skills[skillId].completed = completed;
        console.log(`✓ Updated: ${skillId}`);
    }
}

// Function to update current position
function setCurrentPosition(month, week) {
    CONFIG.currentMonth = month;
    CONFIG.currentWeek = week;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, updateProgress, setCurrentPosition };
}
