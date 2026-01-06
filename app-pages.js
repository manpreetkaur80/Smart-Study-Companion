// Subjects Page
function renderSubjects(container) {
    container.innerHTML = `
        <div class="slide-up">
            <div class="flex items-center justify-between mb-6">
                <h1 class="card-title">Subjects & Notes</h1>
                <button onclick="showAddSubjectModal()" class="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    Add Subject
                </button>
            </div>
            
            ${appData.subjects.length === 0 ? `
                <div class="empty-state">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                    </svg>
                    <h3>No subjects yet</h3>
                    <p>Start by adding your first subject</p>
                </div>
            ` : `
                <div class="grid grid-3 mb-6">
                    ${appData.subjects.map(subject => {
                        const completed = subject.topics.filter(t => t.completed).length;
                        const total = subject.topics.length;
                        const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                        const subjectNotes = appData.notes.filter(n => n.subjectId === subject.id);
                        
                        return `
                            <div class="card" style="padding: 0; overflow: hidden;">
                                <div style="padding: 1rem; background-color: ${subject.color}15;">
                                    <div class="flex items-center justify-between mb-3">
                                        <h3 style="font-weight: 700; font-size: 1.125rem;">${subject.name}</h3>
                                        <button onclick="deleteSubject('${subject.id}')" class="btn-icon" style="color: var(--color-accent);">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="progress-bar mb-2">
                                        <div class="progress-fill" style="width: ${progress}%; background-color: ${subject.color};"></div>
                                    </div>
                                    <div class="flex items-center justify-between text-sm" style="color: var(--color-gray-600);">
                                        <span>${progress}%</span>
                                        <span>${completed} / ${total} topics</span>
                                    </div>
                                </div>
                                
                                <div style="padding: 1rem; max-height: 12rem; overflow-y: auto;">
                                    ${subject.topics.map(topic => `
                                        <div onclick="toggleTopic('${subject.id}', '${topic.id}')" 
                                             style="display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem; cursor: pointer; border-radius: 0.5rem; margin-bottom: 0.25rem;"
                                             onmouseover="this.style.backgroundColor='var(--color-gray-100)'"
                                             onmouseout="this.style.backgroundColor='transparent'">
                                            ${topic.completed ? `
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2">
                                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                                </svg>
                                            ` : `
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gray-400)" stroke-width="2">
                                                    <circle cx="12" cy="12" r="10"></circle>
                                                </svg>
                                            `}
                                            <span style="flex: 1; font-size: 0.875rem; ${topic.completed ? 'text-decoration: line-through; color: var(--color-gray-500);' : ''}">${topic.name}</span>
                                        </div>
                                    `).join('')}
                                    <button onclick="showAddTopicModal('${subject.id}')" class="btn btn-ghost btn-sm" style="width: 100%; margin-top: 0.5rem;">
                                        + Add Topic
                                    </button>
                                </div>
                                
                                <div style="padding: 1rem; border-top: 1px solid var(--color-gray-200);">
                                    <div class="flex items-center justify-between">
                                        <span class="text-sm" style="color: var(--color-gray-600);">
                                            📄 ${subjectNotes.length} notes
                                        </span>
                                        <button onclick="showAddNoteModal('${subject.id}')" class="text-sm" style="color: var(--color-primary); border: none; background: none; cursor: pointer;">
                                            + Add Note
                                        </button>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <!-- Notes Library -->
                <div class="card">
                    <h2 class="card-title mb-4">Notes Library</h2>
                    ${appData.notes.length === 0 ? `
                        <div class="empty-state" style="padding: 2rem;">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                            <p>No notes found</p>
                        </div>
                    ` : `
                        <div class="grid grid-3">
                            ${appData.notes.map(note => {
                                const subject = appData.subjects.find(s => s.id === note.subjectId);
                                return `
                                    <div class="card" style="background-color: var(--color-gray-100);">
                                        <div class="flex items-start justify-between mb-2">
                                            <h4 style="font-weight: 600; flex: 1;">${note.title}</h4>
                                            <button onclick="deleteNote('${note.id}')" style="color: var(--color-accent); border: none; background: none; cursor: pointer;">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                                    <polyline points="3 6 5 6 21 6"></polyline>
                                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                </svg>
                                            </button>
                                        </div>
                                        <p class="text-sm mb-2" style="color: var(--color-gray-600); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                                            ${note.content}
                                        </p>
                                        ${subject ? `
                                            <div class="flex items-center gap-2 text-xs">
                                                <div style="width: 8px; height: 8px; border-radius: 50%; background-color: ${subject.color};"></div>
                                                <span style="color: var(--color-gray-500);">${subject.name}</span>
                                            </div>
                                        ` : ''}
                                        <div class="text-xs" style="color: var(--color-gray-400); margin-top: 0.5rem;">
                                            ${new Date(note.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
            `}
        </div>
    `;
}

// Planner Page
function renderPlanner(container) {
    const today = new Date().toISOString().split('T')[0];
    const upcomingSessions = appData.studySessions
        .filter(s => !s.completed)
        .sort((a, b) => a.date.localeCompare(b.date));
    const completedSessions = appData.studySessions
        .filter(s => s.completed)
        .sort((a, b) => b.date.localeCompare(a.date));
    
    container.innerHTML = `
        <div class="slide-up">
            <div class="flex items-center justify-between mb-6">
                <h1 class="card-title">Study Planner</h1>
                <div class="flex gap-2">
                    <button onclick="showPomodoroModal()" class="btn btn-secondary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        Focus Mode
                    </button>
                    <button onclick="showAddSessionModal()" class="btn btn-primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Schedule Session
                    </button>
                </div>
            </div>
            
            <div class="card">
                <h2 class="card-title mb-4">Study Sessions</h2>
                
                ${upcomingSessions.length === 0 && completedSessions.length === 0 ? `
                    <div class="empty-state">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <h3>No sessions scheduled</h3>
                        <p>Schedule your first study session to get started</p>
                    </div>
                ` : `
                    ${upcomingSessions.length > 0 ? `
                        <h3 style="font-weight: 700; margin-bottom: 1rem; color: var(--color-primary);">Upcoming (${upcomingSessions.length})</h3>
                        <div class="mb-6">
                            ${upcomingSessions.map(session => renderSessionCard(session, false)).join('')}
                        </div>
                    ` : ''}
                    
                    ${completedSessions.length > 0 ? `
                        <h3 style="font-weight: 700; margin-bottom: 1rem; color: #10B981;">Completed (${completedSessions.length})</h3>
                        <div>
                            ${completedSessions.map(session => renderSessionCard(session, true)).join('')}
                        </div>
                    ` : ''}
                `}
            </div>
        </div>
    `;
}

function renderSessionCard(session, isCompleted) {
    const subject = appData.subjects.find(s => s.id === session.subjectId);
    const sessionDate = new Date(session.date);
    const today = new Date().toISOString().split('T')[0];
    const isPast = session.date < today;
    
    const bgColor = isCompleted ? 'rgba(16, 185, 129, 0.1)' : isPast ? 'rgba(230, 57, 70, 0.1)' : 'rgba(69, 123, 157, 0.1)';
    const borderColor = isCompleted ? '#10B981' : isPast ? 'var(--color-accent)' : 'var(--color-primary)';
    
    return `
        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background-color: ${bgColor}; border-left: 4px solid ${borderColor}; border-radius: 0.75rem; margin-bottom: 0.75rem;">
            <button onclick="toggleSession('${session.id}')" style="width: 24px; height: 24px; border-radius: 50%; border: 2px solid ${isCompleted ? '#10B981' : 'var(--color-gray-400)'}; background-color: ${isCompleted ? '#10B981' : 'transparent'}; cursor: pointer; display: flex; align-items: center; justify-center; flex-shrink: 0;">
                ${isCompleted ? `
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                ` : ''}
            </button>
            
            <div style="width: 4px; height: 48px; border-radius: 9999px; background-color: ${subject?.color || '#6B7280'}; flex-shrink: 0;"></div>
            
            <div style="flex: 1;">
                <div style="font-weight: 600; color: var(--color-primary-dark);">${subject?.name || 'Unknown Subject'}</div>
                <div style="font-size: 0.875rem; color: var(--color-gray-600);">${session.topicName}</div>
                <div style="font-size: 0.75rem; color: var(--color-gray-600); margin-top: 0.25rem;">
                    📅 ${sessionDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • 
                    🕐 ${session.startTime} - ${session.endTime}
                </div>
            </div>
            
            <button onclick="deleteSession('${session.id}')" style="color: var(--color-accent); border: none; background: none; cursor: pointer;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </button>
        </div>
    `;
}

// Progress Page
function renderProgress(container) {
    const totalTopics = appData.subjects.reduce((sum, s) => sum + s.topics.length, 0);
    const completedTopics = appData.subjects.reduce((sum, s) => 
        sum + s.topics.filter(t => t.completed).length, 0);
    const overallProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    const completedSessions = appData.studySessions.filter(s => s.completed);
    const totalStudyHours = completedSessions.length * 2;
    
    container.innerHTML = `
        <div class="slide-up">
            <h1 class="card-title mb-6">Progress Tracker</h1>
            
            <!-- Overall Progress -->
            <div class="card mb-6" style="background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%); color: white;">
                <div class="flex items-center gap-8" style="flex-wrap: wrap;">
                    <div style="position: relative; width: 192px; height: 192px;">
                        <svg width="192" height="192" style="transform: rotate(-90deg);">
                            <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.2)" stroke-width="16" fill="none"></circle>
                            <circle cx="96" cy="96" r="88" stroke="white" stroke-width="16" fill="none" 
                                    stroke-dasharray="${overallProgress * 5.53} 553" stroke-linecap="round"></circle>
                        </svg>
                        <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                            <div style="font-size: 3rem; font-weight: 700;">${overallProgress}%</div>
                            <div style="font-size: 0.875rem; opacity: 0.9;">Complete</div>
                        </div>
                    </div>
                    
                    <div style="flex: 1;">
                        <h2 style="font-size: 1.875rem; font-weight: 700; margin-bottom: 1rem;">Overall Syllabus Progress</h2>
                        <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 1.125rem;">
                            <div>✓ ${completedTopics} of ${totalTopics} topics completed</div>
                            <div>📚 ${appData.subjects.length} subjects in progress</div>
                            <div>⏱️ ${totalStudyHours} hours studied</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Subject-wise Progress -->
            <div class="card mb-6">
                <h2 class="card-title mb-6">Subject-wise Progress</h2>
                ${appData.subjects.length === 0 ? `
                    <div class="empty-state">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        <h3>No subjects to track yet</h3>
                        <p>Add subjects to see your progress</p>
                    </div>
                ` : appData.subjects.map(subject => {
                    const completed = subject.topics.filter(t => t.completed).length;
                    const total = subject.topics.length;
                    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                    
                    return `
                        <div class="mb-6" style="padding-bottom: 1.5rem; border-bottom: 1px solid var(--color-gray-200);">
                            <div class="flex items-center justify-between mb-3">
                                <div class="flex items-center gap-3">
                                    <div style="width: 16px; height: 16px; border-radius: 50%; background-color: ${subject.color};"></div>
                                    <h3 style="font-weight: 600; font-size: 1.125rem;">${subject.name}</h3>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 1.875rem; font-weight: 700; color: ${subject.color};">${progress}%</div>
                                    <div class="text-xs" style="color: var(--color-gray-500);">${completed}/${total} topics</div>
                                </div>
                            </div>
                            
                            <div style="position: relative; margin-bottom: 1rem;">
                                <div class="progress-bar" style="height: 1rem;">
                                    <div class="progress-fill" style="width: ${progress}%; background-color: ${subject.color}; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.5rem;">
                                        ${progress > 10 ? `<span style="color: white; font-size: 0.75rem; font-weight: 600;">${progress}%</span>` : ''}
                                    </div>
                                </div>
                            </div>
                            
                            <div class="grid grid-4">
                                ${subject.topics.slice(0, 4).map(topic => `
                                    <div class="badge ${topic.completed ? 'badge-success' : ''}" style="justify-content: flex-start; ${!topic.completed ? 'background-color: var(--color-gray-100); color: var(--color-gray-600);' : ''}">
                                        ${topic.completed ? '✓' : '○'} ${topic.name.length > 15 ? topic.name.substring(0, 15) + '...' : topic.name}
                                    </div>
                                `).join('')}
                                ${subject.topics.length > 4 ? `
                                    <div class="text-center" style="padding: 0.5rem; color: var(--color-gray-500);">
                                        +${subject.topics.length - 4} more
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <!-- Statistics -->
            <div class="grid grid-4">
                <div class="card" style="background-color: rgba(69, 123, 157, 0.1); border: 1px solid rgba(69, 123, 157, 0.2);">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--color-primary); margin-bottom: 0.25rem;">${completedSessions.length}</div>
                    <div class="text-sm" style="color: var(--color-primary-dark);">Sessions Completed</div>
                </div>
                <div class="card" style="background-color: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2);">
                    <div style="font-size: 2rem; font-weight: 700; color: #10B981; margin-bottom: 0.25rem;">${completedTopics}</div>
                    <div class="text-sm" style="color: var(--color-primary-dark);">Topics Mastered</div>
                </div>
                <div class="card" style="background-color: rgba(139, 92, 246, 0.1); border: 1px solid rgba(139, 92, 246, 0.2);">
                    <div style="font-size: 2rem; font-weight: 700; color: #8B5CF6; margin-bottom: 0.25rem;">${totalStudyHours}h</div>
                    <div class="text-sm" style="color: var(--color-primary-dark);">Total Study Time</div>
                </div>
                <div class="card" style="background-color: rgba(230, 57, 70, 0.1); border: 1px solid rgba(230, 57, 70, 0.2);">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--color-accent); margin-bottom: 0.25rem;">${totalTopics - completedTopics}</div>
                    <div class="text-sm" style="color: var(--color-primary-dark);">Topics Remaining</div>
                </div>
            </div>
        </div>
    `;
}

// Continue with Habits and Notifications pages...
