// config.js - Edit this file with your personal information

const CONFIG = {
    // Personal Information
    name: "Antwi Desmond",
    bio: "I'm a passionate DevOps engineer focused on building scalable infrastructure and automating deployment pipelines. With expertise in cloud platforms, containerization, and infrastructure as code, I create reliable systems that power modern applications.",
    
    // Profile Image - Update with your photo path
    profileImage: "photo.jpg",
    
    // Contact Information
    email: "desmondantwi07@example.com",
    
    // Social Media Links - Update with your actual profiles
    social: {
        github: "https://github.com/Dessy71",
        linkedin: "https://www.linkedin.com/in/desmond-antwi-5520651b3",
        twitter: "https://twitter.com/7th_desmond?s=21&t=3UEmecoq6I-N_B6aWThqew"
    },
    
    // GitHub Configuration for activity display
    github: {
        username: "Dessy71",
        // Note: GitHub stats will be fetched from API if username is provided
    },
    
    // Progress Tracking - Update these as you complete skills
    // Format: { month: number, week: number, completed: true/false }
    // Set completed: true when you finish a skill
    progress: {
        // Month 1: Foundation Skills
        "linux-fundamentals": { month: 1, week: 2, completed: true },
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
    
    // Skills Configuration with Icons and Details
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
    
    // Roadmap Months Configuration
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
    
    // Current Status
    currentMonth: 1,
    currentWeek: 1
};

// Function to update progress
function updateProgress(skillId, completed) {
    if (CONFIG.progress[skillId]) {
        CONFIG.progress[skillId].completed = completed;
        CONFIG.skills[skillId].completed = completed;
        // Trigger re-render of the page (handled in app.js)
        console.log(`Updated: ${skillId} - ${completed ? 'Completed' : 'Incomplete'}`);
    }
}

// Function to update current position
function setCurrentPosition(month, week) {
    CONFIG.currentMonth = month;
    CONFIG.currentWeek = week;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, updateProgress, setCurrentPosition };
}
