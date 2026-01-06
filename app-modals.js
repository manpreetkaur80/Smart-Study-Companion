// Habits Page
function renderHabits(container) {
    const longestStreak = appData.habits.length > 0 ? Math.max(...appData.habits.map(h => h.streak)) : 0;
    const today = new Date().toISOString().split('T')[0];
    const completedToday = appData.habits.filter(h => h.completedDates.includes(today)).length;
    
    container.innerHTML = `
        <div class="slide-up">
            <div class="flex items-center justify-between mb-6">
                <h1 class="card-title">Habit Tracker</h1>
                <button onclick="showAddHabitModal()" class="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    New Habit
                </button>
            </div>
            
            <!-- Stats -->
            <div class="grid grid-4 mb-6">
                <div class="card" style="background: linear-gradient(135deg, var(--color-accent) 0%, #d62a38 100%); color: white;">
                    <div class="mb-2">🔥 Longest Streak</div>
                    <div style="font-size: 2rem; font-weight: 700;">${longestStreak} days</div>
                </div>
                <div class="card" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%); color: white;">
                    <div class="mb-2">✓ Active Habits</div>
                    <div style="font-size: 2rem; font-weight: 700;">${appData.habits.length}</div>
                </div>
                <div class="card" style="background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%); color: white;">
                    <div class="mb-2">🏆 Badges Earned</div>
                    <div style="font-size: 2rem; font-weight: 700;">0</div>
                </div>
                <div class="card" style="background: linear-gradient(135deg, #10B981 0%, #14B8A6 100%); color: white;">
                    <div class="mb-2">📅 Today's Progress</div>
                    <div style="font-size: 2rem; font-weight: 700;">${completedToday}/${appData.habits.length}</div>
                </div>
            </div>
            
            <!-- Habits List -->
            <div class="card">
                <h2 class="card-title mb-4">Your Habits</h2>
                ${appData.habits.length === 0 ? `
                    <div class="empty-state">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                        </svg>
                        <h3>No habits yet</h3>
                        <p>Start building positive habits today!</p>
                    </div>
                ` : `
                    <div class="grid grid-2">
                        ${appData.habits.map(habit => {
                            const isCompletedToday = habit.completedDates.includes(today);
                            const bgColor = isCompletedToday ? 'rgba(16, 185, 129, 0.1)' : 'var(--color-gray-100)';
                            const borderColor = isCompletedToday ? '#10B981' : 'var(--color-gray-200)';
                            
                            return `
                                <div class="card" style="background-color: ${bgColor}; border: 2px solid ${borderColor};">
                                    <div class="flex items-start justify-between mb-3">
                                        <div style="flex: 1;">
                                            <h3 style="font-weight: 700; font-size: 1.125rem; margin-bottom: 0.5rem;">${habit.name}</h3>
                                            <div class="flex items-center gap-2">
                                                <span class="badge" style="background-color: var(--color-gray-200); color: var(--color-gray-700); text-transform: capitalize;">
                                                    ${habit.frequency}
                                                </span>
                                                <div class="flex items-center gap-1" style="color: var(--color-accent);">
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                                                    </svg>
                                                    <span style="font-weight: 700;">${habit.streak} day streak</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button onclick="deleteHabit('${habit.id}')" style="color: var(--color-accent); border: none; background: none; cursor: pointer;">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    
                                    <button onclick="completeHabit('${habit.id}')" ${isCompletedToday ? 'disabled' : ''} 
                                            class="btn ${isCompletedToday ? 'badge-success' : 'btn-primary'}" 
                                            style="width: 100%; ${isCompletedToday ? 'cursor: not-allowed;' : ''}">
                                        ${isCompletedToday ? '✓ Completed Today!' : 'Mark Complete'}
                                    </button>
                                    
                                    <!-- Last 7 days -->
                                    <div class="flex gap-1 mt-3">
                                        ${[...Array(7)].map((_, i) => {
                                            const date = new Date();
                                            date.setDate(date.getDate() - (6 - i));
                                            const dateStr = date.toISOString().split('T')[0];
                                            const isCompleted = habit.completedDates.includes(dateStr);
                                            const isToday = dateStr === today;
                                            
                                            return `
                                                <div style="flex: 1; height: 32px; border-radius: 0.5rem; background-color: ${
                                                    isCompleted ? '#10B981' : isToday ? 'var(--color-secondary)' : 'var(--color-gray-200)'
                                                };" title="${date.toLocaleDateString()}"></div>
                                            `;
                                        }).join('')}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>
        </div>
    `;
}

// Notifications Page
function renderNotifications(container) {
    const unreadNotifs = appData.notifications.filter(n => !n.read);
    const readNotifs = appData.notifications.filter(n => n.read);
    
    container.innerHTML = `
        <div class="slide-up">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h1 class="card-title">Notifications</h1>
                    <p style="color: var(--color-gray-600); margin-top: 0.25rem;">
                        ${unreadNotifs.length} unread notification${unreadNotifs.length !== 1 ? 's' : ''}
                    </p>
                </div>
                <div class="flex gap-2">
                    ${unreadNotifs.length > 0 ? `
                        <button onclick="markAllNotificationsRead()" class="btn btn-primary">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                            Mark All Read
                        </button>
                    ` : ''}
                    ${appData.notifications.length > 0 ? `
                        <button onclick="clearAllNotifications()" class="btn btn-danger">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                            Clear All
                        </button>
                    ` : ''}
                </div>
            </div>
            
            ${appData.notifications.length === 0 ? `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <h3>No notifications</h3>
                    <p>You're all caught up!</p>
                </div>
            ` : `
                ${unreadNotifs.length > 0 ? `
                    <h2 style="font-weight: 700; margin-bottom: 1rem;">Unread</h2>
                    <div class="mb-6">
                        ${unreadNotifs.map(notif => renderNotification(notif, false)).join('')}
                    </div>
                ` : ''}
                
                ${readNotifs.length > 0 ? `
                    <h2 style="font-weight: 700; margin-bottom: 1rem;">Read</h2>
                    <div>
                        ${readNotifs.map(notif => renderNotification(notif, true)).join('')}
                    </div>
                ` : ''}
            `}
            
            <!-- Info Card -->
            <div class="card mt-6" style="background-color: rgba(69, 123, 157, 0.1); border: 1px solid rgba(69, 123, 157, 0.2);">
                <h3 style="font-weight: 700; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    About Notifications
                </h3>
                <div style="color: var(--color-primary-dark); font-size: 0.875rem;">
                    <p>• You'll receive alerts for upcoming exams and study sessions</p>
                    <p>• Habit reminders help you maintain your streaks</p>
                    <p>• Achievement notifications celebrate your milestones</p>
                    <p>• Exam countdowns help you prepare in advance</p>
                </div>
            </div>
        </div>
    `;
}

function renderNotification(notif, isRead) {
    const colors = {
        exam: { bg: 'rgba(230, 57, 70, 0.1)', border: 'var(--color-accent)' },
        session: { bg: 'rgba(69, 123, 157, 0.1)', border: 'var(--color-primary)' },
        habit: { bg: 'rgba(245, 158, 11, 0.1)', border: '#F59E0B' },
        achievement: { bg: 'rgba(139, 92, 246, 0.1)', border: '#8B5CF6' }
    };
    
    const color = colors[notif.type] || colors.session;
    
    return `
        <div class="card mb-3" style="background-color: ${color.bg}; border: 2px solid ${color.border}; ${isRead ? 'opacity: 0.6;' : ''}">
            <div class="flex items-start gap-4">
                <div>
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">${notif.title}</h3>
                    <p style="font-size: 0.875rem; color: var(--color-gray-700); margin-bottom: 0.5rem;">${notif.message}</p>
                    <div class="text-xs" style="color: var(--color-gray-600);">
                        ${new Date(notif.createdAt).toLocaleString()}
                    </div>
                </div>
                <div class="flex gap-2">
                    ${!isRead ? `
                        <button onclick="markNotificationRead('${notif.id}')" style="color: #10B981; border: none; background: none; cursor: pointer;" title="Mark as read">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                        </button>
                    ` : ''}
                    <button onclick="deleteNotification('${notif.id}')" style="color: var(--color-accent); border: none; background: none; cursor: pointer;" title="Delete">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Notification Badge Update
function updateNotificationBadge() {
    const unread = appData.notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notifBadge');
    
    if (badge) {
        if (unread > 0) {
            badge.textContent = unread;
            badge.style.display = 'inline';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Modal Functions
function showModal(title, content, footer = '') {
    const modalHTML = `
        <div class="modal-overlay" onclick="closeModal(event)">
            <div class="modal" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2 class="modal-title">${title}</h2>
                    <button onclick="closeModal()" class="modal-close">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="modal-body">${content}</div>
                ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
            </div>
        </div>
    `;
    
    document.getElementById('modalContainer').innerHTML = modalHTML;
}

function closeModal(event) {
    if (!event || event.target.classList.contains('modal-overlay')) {
        document.getElementById('modalContainer').innerHTML = '';
    }
}

function showAddSubjectModal() {
    const content = `
        <form id="addSubjectForm" onsubmit="handleAddSubject(event)">
            <div class="form-group">
                <label>Subject Name</label>
                <input type="text" id="subjectName" required placeholder="e.g., Database Management" autofocus>
            </div>
        </form>
    `;
    
    const footer = `
        <button type="submit" form="addSubjectForm" class="btn btn-primary" style="flex: 1;">Add Subject</button>
        <button type="button" onclick="closeModal()" class="btn btn-ghost" style="flex: 1;">Cancel</button>
    `;
    
    showModal('Add New Subject', content, footer);
}

function handleAddSubject(event) {
    event.preventDefault();
    const name = document.getElementById('subjectName').value;
    
    const subject = {
        id: Date.now().toString(),
        name,
        color: subjectColors[Math.floor(Math.random() * subjectColors.length)],
        topics: []
    };
    
    appData.subjects.push(subject);
    saveToStorage();
    closeModal();
    navigateTo('subjects');
}

function showAddTopicModal(subjectId) {
    const content = `
        <form id="addTopicForm" onsubmit="handleAddTopic(event, '${subjectId}')">
            <div class="form-group">
                <label>Topic Name</label>
                <input type="text" id="topicName" required placeholder="e.g., Normalization" autofocus>
            </div>
        </form>
    `;
    
    const footer = `
        <button type="submit" form="addTopicForm" class="btn btn-primary" style="flex: 1;">Add Topic</button>
        <button type="button" onclick="closeModal()" class="btn btn-ghost" style="flex: 1;">Cancel</button>
    `;
    
    showModal('Add New Topic', content, footer);
}

function handleAddTopic(event, subjectId) {
    event.preventDefault();
    const name = document.getElementById('topicName').value;
    
    const subject = appData.subjects.find(s => s.id === subjectId);
    if (subject) {
        subject.topics.push({
            id: Date.now().toString(),
            name,
            completed: false
        });
        saveToStorage();
        closeModal();
        navigateTo('subjects');
    }
}

function showAddNoteModal(subjectId) {
    const content = `
        <form id="addNoteForm" onsubmit="handleAddNote(event, '${subjectId}')">
            <div class="form-group">
                <label>Note Title</label>
                <input type="text" id="noteTitle" required placeholder="Note title" autofocus>
            </div>
            <div class="form-group">
                <label>Content</label>
                <textarea id="noteContent" required rows="8" placeholder="Note content..."></textarea>
            </div>
        </form>
    `;
    
    const footer = `
        <button type="submit" form="addNoteForm" class="btn btn-primary" style="flex: 1;">Save Note</button>
        <button type="button" onclick="closeModal()" class="btn btn-ghost" style="flex: 1;">Cancel</button>
    `;
    
    showModal('Add New Note', content, footer);
}

function handleAddNote(event, subjectId) {
    event.preventDefault();
    const title = document.getElementById('noteTitle').value;
    const content = document.getElementById('noteContent').value;
    
    appData.notes.push({
        id: Date.now().toString(),
        subjectId,
        title,
        content,
        createdAt: new Date().toISOString()
    });
    
    saveToStorage();
    closeModal();
    navigateTo('subjects');
}

function showAddSessionModal() {
    const today = new Date().toISOString().split('T')[0];
    
    const content = `
        <form id="addSessionForm" onsubmit="handleAddSession(event)">
            <div class="form-group">
                <label>Subject</label>
                <select id="sessionSubject" required>
                    <option value="">Select subject</option>
                    ${appData.subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label>Topic</label>
                <input type="text" id="sessionTopic" required placeholder="What will you study?">
            </div>
            <div class="form-group">
                <label>Date</label>
                <input type="date" id="sessionDate" required min="${today}">
            </div>
            <div class="grid grid-2">
                <div class="form-group">
                    <label>Start Time</label>
                    <input type="time" id="sessionStart" required>
                </div>
                <div class="form-group">
                    <label>End Time</label>
                    <input type="time" id="sessionEnd" required>
                </div>
            </div>
        </form>
    `;
    
    const footer = `
        <button type="submit" form="addSessionForm" class="btn btn-primary" style="flex: 1;">Schedule</button>
        <button type="button" onclick="closeModal()" class="btn btn-ghost" style="flex: 1;">Cancel</button>
    `;
    
    showModal('Schedule Study Session', content, footer);
}

function handleAddSession(event) {
    event.preventDefault();
    
    appData.studySessions.push({
        id: Date.now().toString(),
        subjectId: document.getElementById('sessionSubject').value,
        topicName: document.getElementById('sessionTopic').value,
        date: document.getElementById('sessionDate').value,
        startTime: document.getElementById('sessionStart').value,
        endTime: document.getElementById('sessionEnd').value,
        completed: false
    });
    
    saveToStorage();
    closeModal();
    navigateTo('planner');
}

function showAddHabitModal() {
    const content = `
        <form id="addHabitForm" onsubmit="handleAddHabit(event)">
            <div class="form-group">
                <label>Habit Name</label>
                <input type="text" id="habitName" required placeholder="e.g., Revise DBMS, Practice coding" autofocus>
            </div>
            <div class="form-group">
                <label>Frequency</label>
                <select id="habitFrequency" required>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                </select>
            </div>
        </form>
    `;
    
    const footer = `
        <button type="submit" form="addHabitForm" class="btn btn-primary" style="flex: 1;">Create Habit</button>
        <button type="button" onclick="closeModal()" class="btn btn-ghost" style="flex: 1;">Cancel</button>
    `;
    
    showModal('Create New Habit', content, footer);
}

function handleAddHabit(event) {
    event.preventDefault();
    
    appData.habits.push({
        id: Date.now().toString(),
        name: document.getElementById('habitName').value,
        frequency: document.getElementById('habitFrequency').value,
        streak: 0,
        completedDates: []
    });
    
    appData.notifications.unshift({
        id: Date.now().toString(),
        title: 'New Habit Created! 🎯',
        message: `Start building your "${document.getElementById('habitName').value}" habit today!`,
        type: 'achievement',
        read: false,
        createdAt: new Date().toISOString()
    });
    
    saveToStorage();
    updateNotificationBadge();
    closeModal();
    navigateTo('habits');
}

function showPomodoroModal() {
    let pomodoroTime = 25 * 60;
    let isRunning = false;
    let interval = null;
    
    const updateDisplay = () => {
        const mins = Math.floor(pomodoroTime / 60);
        const secs = pomodoroTime % 60;
        const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        document.getElementById('pomodoroTime').textContent = timeStr;
        document.getElementById('pomodoroStatus').textContent = isRunning ? 'Focus time! Stay concentrated.' : 'Ready to start?';
        
        document.getElementById('startBtn').style.display = isRunning ? 'none' : 'inline-flex';
        document.getElementById('pauseBtn').style.display = isRunning ? 'inline-flex' : 'none';
    };
    
    window.startPomodoro = () => {
        isRunning = true;
        interval = setInterval(() => {
            pomodoroTime--;
            if (pomodoroTime <= 0) {
                clearInterval(interval);
                isRunning = false;
                pomodoroTime = 25 * 60;
                alert('Pomodoro session complete! Take a 5-minute break.');
            }
            updateDisplay();
        }, 1000);
        updateDisplay();
    };
    
    window.pausePomodoro = () => {
        clearInterval(interval);
        isRunning = false;
        updateDisplay();
    };
    
    window.resetPomodoro = () => {
        clearInterval(interval);
        isRunning = false;
        pomodoroTime = 25 * 60;
        updateDisplay();
    };
    
    const content = `
        <div class="text-center">
            <div style="font-size: 4rem; font-weight: 700; color: var(--color-primary); margin: 2rem 0;" id="pomodoroTime">25:00</div>
            <div id="pomodoroStatus" style="color: var(--color-gray-600); margin-bottom: 2rem;">Ready to start?</div>
            
            <div class="flex gap-3 mb-4">
                <button id="startBtn" onclick="startPomodoro()" class="btn btn-primary" style="flex: 1;">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    Start
                </button>
                <button id="pauseBtn" onclick="pausePomodoro()" class="btn btn-secondary" style="flex: 1; display: none;">
                    Pause
                </button>
                <button onclick="resetPomodoro()" class="btn btn-ghost" style="flex: 1;">
                    Reset
                </button>
            </div>
            
            <p class="text-xs" style="color: var(--color-gray-500);">Standard Pomodoro: 25 min focus + 5 min break</p>
        </div>
    `;
    
    showModal('Focus Mode (Pomodoro)', content);
}

// CRUD Operations
function deleteSubject(id) {
    if (confirm('Delete this subject and all its data?')) {
        appData.subjects = appData.subjects.filter(s => s.id !== id);
        appData.notes = appData.notes.filter(n => n.subjectId !== id);
        appData.studySessions = appData.studySessions.filter(s => s.subjectId !== id);
        saveToStorage();
        navigateTo('subjects');
    }
}

function toggleTopic(subjectId, topicId) {
    const subject = appData.subjects.find(s => s.id === subjectId);
    if (subject) {
        const topic = subject.topics.find(t => t.id === topicId);
        if (topic) {
            topic.completed = !topic.completed;
            saveToStorage();
            navigateTo('subjects');
        }
    }
}

function deleteNote(id) {
    appData.notes = appData.notes.filter(n => n.id !== id);
    saveToStorage();
    navigateTo('subjects');
}

function toggleSession(id) {
    const session = appData.studySessions.find(s => s.id === id);
    if (session) {
        session.completed = !session.completed;
        saveToStorage();
        navigateTo('planner');
    }
}

function deleteSession(id) {
    if (confirm('Delete this session?')) {
        appData.studySessions = appData.studySessions.filter(s => s.id !== id);
        saveToStorage();
        navigateTo('planner');
    }
}

function completeHabit(id) {
    const today = new Date().toISOString().split('T')[0];
    const habit = appData.habits.find(h => h.id === id);
    
    if (!habit) return;
    
    if (habit.completedDates.includes(today)) {
        alert('Already completed today!');
        return;
    }
    
    habit.completedDates.push(today);
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (habit.lastCompletedDate === yesterdayStr) {
        habit.streak++;
    } else {
        habit.streak = 1;
    }
    
    habit.lastCompletedDate = today;
    
    if ([7, 14, 21, 30].includes(habit.streak)) {
        appData.notifications.unshift({
            id: Date.now().toString(),
            title: `🎉 ${habit.streak}-Day Streak!`,
            message: `Amazing! You've maintained "${habit.name}" for ${habit.streak} days!`,
            type: 'achievement',
            read: false,
            createdAt: new Date().toISOString()
        });
        updateNotificationBadge();
    }
    
    saveToStorage();
    navigateTo('habits');
}

function deleteHabit(id) {
    if (confirm('Delete this habit?')) {
        appData.habits = appData.habits.filter(h => h.id !== id);
        saveToStorage();
        navigateTo('habits');
    }
}

function markNotificationRead(id) {
    const notif = appData.notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        saveToStorage();
        updateNotificationBadge();
        navigateTo('notifications');
    }
}

function deleteNotification(id) {
    appData.notifications = appData.notifications.filter(n => n.id !== id);
    saveToStorage();
    updateNotificationBadge();
    navigateTo('notifications');
}

function markAllNotificationsRead() {
    appData.notifications.forEach(n => n.read = true);
    saveToStorage();
    updateNotificationBadge();
    navigateTo('notifications');
}

function clearAllNotifications() {
    if (confirm('Clear all notifications?')) {
        appData.notifications = [];
        saveToStorage();
        updateNotificationBadge();
        navigateTo('notifications');
    }
}
