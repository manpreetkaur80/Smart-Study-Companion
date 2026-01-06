// Data Store
let appData = {
    user: null,
    subjects: [],
    notes: [],
    studySessions: [],
    habits: [],
    notifications: []
};

// Color palette for subjects
const subjectColors = [
    '#457B9D', '#1D3557', '#A8DADC', '#E63946', '#10B981', 
    '#8B5CF6', '#F59E0B', '#EC4899', '#06B6D4', '#EF4444'
];

// Motivational quotes
const quotes = [
    "Success is the sum of small efforts repeated day in and day out.",
    "The expert in anything was once a beginner.",
    "Education is the passport to the future.",
    "Study while others are sleeping; work while others are loafing.",
    "Your future is created by what you do today, not tomorrow.",
    "The beautiful thing about learning is that no one can take it away from you.",
    "Don't watch the clock; do what it does. Keep going.",
    "Success doesn't come from what you do occasionally, it comes from what you do consistently."
];

// Initialize app
function initApp() {
    loadDataFromStorage();
    
    if (appData.user) {
        showMainApp();
        navigateTo('dashboard');
    } else {
        document.getElementById('loginScreen').style.display = 'block';
        document.getElementById('mainApp').style.display = 'none';
    }
    
    updateNotificationBadge();
}

// LocalStorage functions
function saveToStorage() {
    localStorage.setItem('appData', JSON.stringify(appData));
}

function loadDataFromStorage() {
    const saved = localStorage.getItem('appData');
    if (saved) {
        appData = JSON.parse(saved);
    }
}

// Login functions
function showProfileStep() {
    document.getElementById('welcomeStep').style.display = 'none';
    document.getElementById('profileStep').style.display = 'block';
}

function handleLogin(event) {
    event.preventDefault();
    
    appData.user = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        year: document.getElementById('userYear').value,
        goals: document.getElementById('userGoals').value
    };
    
    // Add demo data for first time users
    if (appData.subjects.length === 0) {
        addDemoData();
    }
    
    saveToStorage();
    showMainApp();
    navigateTo('dashboard');
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        appData = {
            user: null,
            subjects: [],
            notes: [],
            studySessions: [],
            habits: [],
            notifications: []
        };
        localStorage.clear();
        location.reload();
    }
}

function showMainApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
}

// Demo data
function addDemoData() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    appData.subjects = [
        {
            id: '1',
            name: 'Database Management',
            color: '#457B9D',
            topics: [
                { id: '1-1', name: 'Relational Model', completed: true },
                { id: '1-2', name: 'SQL Queries', completed: true },
                { id: '1-3', name: 'Normalization', completed: false },
                { id: '1-4', name: 'Transactions', completed: false }
            ]
        },
        {
            id: '2',
            name: 'Data Structures',
            color: '#1D3557',
            topics: [
                { id: '2-1', name: 'Arrays & Linked Lists', completed: true },
                { id: '2-2', name: 'Stacks & Queues', completed: true },
                { id: '2-3', name: 'Trees', completed: false },
                { id: '2-4', name: 'Graphs', completed: false },
                { id: '2-5', name: 'Hashing', completed: false }
            ]
        },
        {
            id: '3',
            name: 'Operating Systems',
            color: '#10B981',
            topics: [
                { id: '3-1', name: 'Process Management', completed: true },
                { id: '3-2', name: 'Memory Management', completed: false },
                { id: '3-3', name: 'File Systems', completed: false }
            ]
        }
    ];
    
    appData.notes = [
        {
            id: 'n1',
            subjectId: '1',
            title: 'ACID Properties',
            content: 'Atomicity, Consistency, Isolation, Durability - fundamental properties of database transactions.',
            createdAt: new Date().toISOString()
        },
        {
            id: 'n2',
            subjectId: '2',
            title: 'Big O Notation',
            content: 'Time complexity: O(1) constant, O(log n) logarithmic, O(n) linear, O(n²) quadratic.',
            createdAt: new Date().toISOString()
        }
    ];
    
    appData.studySessions = [
        {
            id: 's1',
            subjectId: '1',
            topicName: 'Normalization',
            date: tomorrowStr,
            startTime: '14:00',
            endTime: '16:00',
            completed: false
        },
        {
            id: 's2',
            subjectId: '2',
            topicName: 'Trees & BST',
            date: tomorrowStr,
            startTime: '17:00',
            endTime: '19:00',
            completed: false
        }
    ];
    
    appData.habits = [
        {
            id: 'h1',
            name: 'Revise DBMS concepts',
            frequency: 'daily',
            streak: 2,
            completedDates: [yesterdayStr],
            lastCompletedDate: yesterdayStr
        },
        {
            id: 'h2',
            name: 'Practice coding problems',
            frequency: 'daily',
            streak: 5,
            completedDates: [yesterdayStr],
            lastCompletedDate: yesterdayStr
        }
    ];
    
    appData.notifications = [
        {
            id: 'notif1',
            title: 'Welcome to Smart Study Companion! 🎉',
            message: 'Start your journey to academic excellence. Add subjects, schedule sessions, and build study habits!',
            type: 'achievement',
            read: false,
            createdAt: new Date().toISOString()
        }
    ];
}

// Navigation
function navigateTo(page, event) {
    if (event) event.preventDefault();
    
    // Update active states
    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.querySelectorAll(`[data-page="${page}"]`).forEach(item => {
        item.classList.add('active');
    });
    
    // Close mobile menu
    document.getElementById('sidebar').classList.remove('open');
    
    // Render page
    const content = document.getElementById('mainContent');
    
    switch(page) {
        case 'dashboard':
            renderDashboard(content);
            break;
        case 'subjects':
            renderSubjects(content);
            break;
        case 'planner':
            renderPlanner(content);
            break;
        case 'progress':
            renderProgress(content);
            break;
        case 'habits':
            renderHabits(content);
            break;
        case 'notifications':
            renderNotifications(content);
            break;
    }
}

function toggleMobileMenu() {
    document.getElementById('sidebar').classList.toggle('open');
}

// Dashboard
function renderDashboard(container) {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    const totalTopics = appData.subjects.reduce((sum, s) => sum + s.topics.length, 0);
    const completedTopics = appData.subjects.reduce((sum, s) => 
        sum + s.topics.filter(t => t.completed).length, 0);
    const overallProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    
    const today = new Date().toISOString().split('T')[0];
    const upcomingSessions = appData.studySessions
        .filter(s => s.date >= today && !s.completed)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3);
    
    const longestStreak = appData.habits.length > 0 ? 
        Math.max(...appData.habits.map(h => h.streak)) : 0;
    
    const weeklyHours = appData.studySessions.filter(s => s.completed).length * 2;
    
    container.innerHTML = `
        <div class="slide-up">
            <!-- Welcome Banner -->
            <div class="card mb-6" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%); color: white;">
                <h1 style="font-size: 2rem; margin-bottom: 0.5rem;">
                    Welcome back, ${appData.user.name.split(' ')[0]}! 👋
                </h1>
                <p style="font-style: italic; opacity: 0.9;">"${quote}"</p>
            </div>
            
            <!-- Stats Grid -->
            <div class="grid grid-4 mb-6">
                <div class="stat-card">
                    <div class="stat-card-icon" style="background-color: rgba(69, 123, 157, 0.1);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M12 6v6l4 2"></path>
                        </svg>
                    </div>
                    <div class="stat-card-value">${overallProgress}%</div>
                    <div class="stat-card-label">Overall Progress</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-icon" style="background-color: rgba(230, 57, 70, 0.1);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2">
                            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                        </svg>
                    </div>
                    <div class="stat-card-value">${longestStreak}</div>
                    <div class="stat-card-label">Day Streak</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-icon" style="background-color: rgba(16, 185, 129, 0.1);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                    </div>
                    <div class="stat-card-value">${weeklyHours}h</div>
                    <div class="stat-card-label">This Week</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-card-icon" style="background-color: rgba(139, 92, 246, 0.1);">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                    </div>
                    <div class="stat-card-value">${appData.subjects.length}</div>
                    <div class="stat-card-label">Subjects</div>
                </div>
            </div>
            
            <!-- Main Content Grid -->
            <div class="grid grid-2 mb-6">
                <!-- Upcoming Sessions -->
                <div class="card">
                    <div class="card-header">
                        <h2 style="font-size: 1.25rem; font-weight: 700;">Upcoming Sessions</h2>
                    </div>
                    ${upcomingSessions.length === 0 ? `
                        <div class="empty-state" style="padding: 2rem;">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <p>No upcoming sessions</p>
                            <button onclick="navigateTo('planner')" class="btn btn-sm btn-primary mt-2">Schedule a session</button>
                        </div>
                    ` : upcomingSessions.map(session => {
                        const subject = appData.subjects.find(s => s.id === session.subjectId);
                        return `
                            <div class="mb-3" style="display: flex; gap: 0.75rem; padding: 0.75rem; background-color: var(--color-light); border-radius: 0.75rem;">
                                <div style="width: 4px; border-radius: 9999px; background-color: ${subject?.color || '#6B7280'};"></div>
                                <div style="flex: 1;">
                                    <div style="font-weight: 600; color: var(--color-primary-dark);">${subject?.name || 'Unknown'}</div>
                                    <div style="font-size: 0.875rem; color: var(--color-gray-600);">${session.topicName}</div>
                                    <div style="font-size: 0.75rem; color: var(--color-gray-600); margin-top: 0.25rem;">
                                        ${new Date(session.date).toLocaleDateString()} • ${session.startTime} - ${session.endTime}
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                    ${upcomingSessions.length > 0 ? `
                        <button onclick="navigateTo('planner')" class="btn btn-ghost" style="width: 100%; margin-top: 1rem;">
                            View All Sessions
                        </button>
                    ` : ''}
                </div>
                
                <!-- Subject Progress -->
                <div class="card">
                    <div class="card-header">
                        <h2 style="font-size: 1.25rem; font-weight: 700;">Subject Progress</h2>
                    </div>
                    ${appData.subjects.length === 0 ? `
                        <div class="empty-state" style="padding: 2rem;">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                            </svg>
                            <p>No subjects yet</p>
                            <button onclick="navigateTo('subjects')" class="btn btn-sm btn-primary mt-2">Add your first subject</button>
                        </div>
                    ` : appData.subjects.slice(0, 4).map(subject => {
                        const completed = subject.topics.filter(t => t.completed).length;
                        const total = subject.topics.length;
                        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                        
                        return `
                            <div class="mb-4">
                                <div class="flex items-center justify-between mb-2">
                                    <div class="flex items-center gap-2">
                                        <div style="width: 12px; height: 12px; border-radius: 50%; background-color: ${subject.color};"></div>
                                        <span style="font-weight: 600;">${subject.name}</span>
                                    </div>
                                    <span class="text-sm" style="color: var(--color-gray-600);">${progress}%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${progress}%; background-color: ${subject.color};"></div>
                                </div>
                                <div class="text-xs" style="color: var(--color-gray-600); margin-top: 0.25rem;">
                                    ${completed} / ${total} topics completed
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <!-- Active Habits -->
            <div class="card mb-6">
                <div class="card-header">
                    <h2 style="font-size: 1.25rem; font-weight: 700;">Active Habits</h2>
                </div>
                ${appData.habits.length === 0 ? `
                    <div class="empty-state" style="padding: 2rem;">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M16 12l-4-4-4 4M12 16V8"></path>
                        </svg>
                        <p>No habits tracked yet</p>
                        <button onclick="navigateTo('habits')" class="btn btn-sm btn-primary mt-2">Create your first habit</button>
                    </div>
                ` : `
                    <div class="grid grid-3">
                        ${appData.habits.slice(0, 3).map(habit => `
                            <div style="padding: 1rem; background: linear-gradient(135deg, rgba(230, 57, 70, 0.1) 0%, rgba(230, 57, 70, 0.05) 100%); border-radius: 1rem; border: 1px solid rgba(230, 57, 70, 0.2);">
                                <div class="flex items-center justify-between mb-2">
                                    <span style="font-weight: 600;">${habit.name}</span>
                                    <div class="flex items-center gap-1" style="color: var(--color-accent);">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                                        </svg>
                                        <span style="font-weight: 700;">${habit.streak}</span>
                                    </div>
                                </div>
                                <div class="text-xs" style="color: var(--color-gray-600); text-transform: capitalize;">${habit.frequency}</div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
            
            <!-- AI Suggestion -->
            <div class="card" style="background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%); border: 1px solid rgba(139, 92, 246, 0.2);">
                <h3 style="font-weight: 700; color: var(--color-primary-dark); margin-bottom: 0.5rem;">💡 Smart Suggestion</h3>
                <p style="color: var(--color-gray-700);">
                    ${appData.subjects.length === 0 
                        ? "Start by adding your subjects to organize your study materials effectively."
                        : overallProgress < 30
                        ? "You're making good progress! Consider scheduling more study sessions this week to boost your momentum."
                        : longestStreak === 0
                        ? "Build consistency by creating daily study habits. Small steps lead to big achievements!"
                        : "Great work! Keep maintaining your study streak and you'll reach your goals in no time."}
                </p>
            </div>
        </div>
    `;
}

// Continue in next part...
// Initialize on load
document.addEventListener('DOMContentLoaded', initApp);
