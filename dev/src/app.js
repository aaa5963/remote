// TaskKiller Resident Window
console.log('[init] TaskKiller resident window loaded');

class CommandPalette {
    constructor() {
        this.palette = document.getElementById('command-palette');
        this.overlay = document.getElementById('palette-overlay');
        this.input = document.getElementById('command-input');
        this.closeBtn = document.getElementById('palette-close');
        this.commandItems = document.querySelectorAll('.command-item');
        this.isVisible = false;
        this.selectedIndex = 0;
        
        this.init();
    }
    
    init() {
        this.setupHotkeys();
        this.setupCommands();
        this.setupFiltering();
        console.log('[init] Command palette initialized');
    }
    
    setupHotkeys() {
        document.addEventListener('keydown', (e) => {
            // Cmd+Shift+T (Mac) or Ctrl+Shift+T (Windows)
            if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'T') {
                e.preventDefault();
                this.toggle();
                console.log('[hotkey] Command palette toggled');
            }
            
            // ESC to close
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
                console.log('[hotkey] Command palette closed with ESC');
            }
            
            // Arrow navigation
            if (this.isVisible) {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    this.selectNext();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    this.selectPrevious();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    this.executeSelected();
                }
            }
        });
    }
    
    setupCommands() {
        this.closeBtn.addEventListener('click', () => {
            this.hide();
        });
        
        this.overlay.addEventListener('click', () => {
            this.hide();
        });
        
        this.commandItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                const command = item.dataset.command;
                this.executeCommand(command);
                this.hide();
            });
            
            item.addEventListener('mouseenter', () => {
                this.setSelected(index);
            });
        });
        
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.executeSelected();
            }
        });
    }
    
    setupFiltering() {
        this.input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().replace('tk ', '');
            this.filterCommands(query);
        });
    }
    
    filterCommands(query) {
        let visibleIndex = 0;
        this.commandItems.forEach((item, index) => {
            const command = item.dataset.command;
            const name = item.querySelector('.command-name').textContent;
            const desc = item.querySelector('.command-desc').textContent;
            
            const matches = command.includes(query) || 
                          name.includes(query) || 
                          desc.toLowerCase().includes(query);
            
            if (matches) {
                item.style.display = 'flex';
                item.dataset.visibleIndex = visibleIndex;
                visibleIndex++;
            } else {
                item.style.display = 'none';
                item.classList.remove('selected');
            }
        });
        
        // Reset selection to first visible item
        this.selectedIndex = 0;
        this.updateSelection();
    }
    
    show() {
        this.isVisible = true;
        this.palette.classList.remove('hidden');
        this.overlay.classList.remove('hidden');
        this.input.focus();
        this.input.value = '';
        this.selectedIndex = 0;
        this.updateSelection();
        this.filterCommands(''); // Show all commands
        console.log('[palette] Command palette shown');
    }
    
    hide() {
        this.isVisible = false;
        this.palette.classList.add('hidden');
        this.overlay.classList.add('hidden');
        console.log('[palette] Command palette hidden');
    }
    
    toggle() {
        if (this.isVisible) {
            this.hide();
        } else {
            this.show();
        }
    }
    
    selectNext() {
        const visibleItems = Array.from(this.commandItems).filter(item => 
            item.style.display !== 'none'
        );
        if (visibleItems.length > 0) {
            this.selectedIndex = (this.selectedIndex + 1) % visibleItems.length;
            this.updateSelection();
        }
    }
    
    selectPrevious() {
        const visibleItems = Array.from(this.commandItems).filter(item => 
            item.style.display !== 'none'
        );
        if (visibleItems.length > 0) {
            this.selectedIndex = (this.selectedIndex - 1 + visibleItems.length) % visibleItems.length;
            this.updateSelection();
        }
    }
    
    setSelected(index) {
        this.selectedIndex = index;
        this.updateSelection();
    }
    
    updateSelection() {
        const visibleItems = Array.from(this.commandItems).filter(item => 
            item.style.display !== 'none'
        );
        
        this.commandItems.forEach(item => item.classList.remove('selected'));
        
        if (visibleItems[this.selectedIndex]) {
            visibleItems[this.selectedIndex].classList.add('selected');
        }
    }
    
    executeSelected() {
        const visibleItems = Array.from(this.commandItems).filter(item => 
            item.style.display !== 'none'
        );
        
        if (visibleItems[this.selectedIndex]) {
            const command = visibleItems[this.selectedIndex].dataset.command;
            this.executeCommand(command);
            this.hide();
        }
    }
    
    executeCommand(command) {
        console.log('[command] Executing:', command);
        
        switch (command) {
            case 'next':
                this.showNextTask();
                break;
            case 'done':
                window.residentWindow?.completeTask();
                break;
            case 'later':
                window.residentWindow?.postponeTask();
                break;
            case 'focus':
                this.enterFocusMode();
                break;
            case 'break':
                this.suggestBreak();
                break;
            case 'help':
                this.showHelp();
                break;
            case 'input':
                window.pleasureInput?.show();
                break;
            case 'context':
                window.contextInput?.show();
                break;
            default:
                console.log('[command] Unknown command:', command);
        }
    }
    
    showNextTask() {
        console.log('[command] Show next task');
        window.residentWindow?.loadNextTask();
    }
    
    enterFocusMode() {
        console.log('[command] Focus mode activated');
        document.body.style.filter = 'grayscale(0.3)';
        window.residentWindow?.window.style.filter = 'grayscale(0)';
        
        setTimeout(() => {
            document.body.style.filter = '';
        }, 30000); // 30秒後に解除
        
        alert('🎯 集中モードON\n30秒間、他の要素がグレースケールになります。');
    }
    
    suggestBreak() {
        console.log('[command] Break suggested');
        const breakSuggestions = [
            '☕ コーヒーブレイク（5分）',
            '🚶 散歩（10分）',
            '🧘 深呼吸（2分）',
            '💧 水分補給（1分）',
            '👀 遠くを見る（1分）'
        ];
        
        const suggestion = breakSuggestions[Math.floor(Math.random() * breakSuggestions.length)];
        alert(`休憩提案\n\n${suggestion}\n\nリフレッシュして戻ってきましょう！`);
    }
    
    showHelp() {
        console.log('[command] Help shown');
        const helpText = `
TaskKiller コマンド一覧

tk next     - 次にやることを表示
tk done     - 現在のタスクを完了  
tk later    - 後回しにする
tk focus    - 集中モードON（30秒）
tk break    - 休憩提案
tk input    - 快感入力モード
tk morning  - 朝の儀式
tk help     - このヘルプを表示

ショートカット:
Cmd+Shift+T - コマンドパレット呼び出し
ESC         - コマンドパレットを閉じる
↑↓         - コマンド選択
Enter       - コマンド実行
        `;
        
        alert(helpText);
    }
}

class PleasureInput {
    constructor() {
        this.modal = document.getElementById('pleasure-input-modal');
        this.closeBtn = document.getElementById('pleasure-close');
        this.methodTabs = document.querySelectorAll('.input-method');
        this.inputPanels = document.querySelectorAll('.input-panel');
        this.analyzeBtn = document.getElementById('pleasure-analyze');
        this.analysisResult = document.getElementById('analysis-result');
        
        // Input elements
        this.textArea = document.getElementById('pleasure-text');
        this.voiceBtn = document.getElementById('voice-btn');
        this.voiceWave = document.querySelector('.voice-wave');
        this.voiceResult = document.getElementById('voice-result');
        this.moodBtns = document.querySelectorAll('.mood-btn');
        this.moodResult = document.getElementById('mood-result');
        
        this.currentMethod = 'text';
        this.isRecording = false;
        this.selectedMood = null;
        
        this.init();
    }
    
    init() {
        this.setupTabs();
        this.setupInputs();
        this.setupActions();
        console.log('[init] Pleasure input system initialized');
    }
    
    setupTabs() {
        this.methodTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const method = tab.dataset.method;
                this.switchMethod(method);
                console.log('[pleasure] Method switched to:', method);
            });
        });
    }
    
    setupInputs() {
        // Close button
        this.closeBtn.addEventListener('click', () => {
            this.hide();
        });
        
        // Text input suggestions
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.dataset.text;
                this.textArea.value = text;
                this.textArea.focus();
                console.log('[pleasure] Suggestion selected:', text);
            });
        });
        
        // Voice input
        this.voiceBtn.addEventListener('click', () => {
            this.toggleVoiceRecording();
        });
        
        // Mood input
        this.moodBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const mood = btn.dataset.mood;
                const emoji = btn.dataset.emoji;
                this.selectMood(mood, emoji, btn);
                console.log('[pleasure] Mood selected:', mood);
            });
        });
        
        // Text area auto-resize
        this.textArea.addEventListener('input', () => {
            this.textArea.style.height = 'auto';
            this.textArea.style.height = this.textArea.scrollHeight + 'px';
        });
    }
    
    setupActions() {
        this.analyzeBtn.addEventListener('click', () => {
            this.analyzeInput();
        });
    }
    
    show() {
        this.modal.classList.remove('hidden');
        this.switchMethod('text');
        this.textArea.focus();
        console.log('[pleasure] Pleasure input modal shown');
    }
    
    hide() {
        this.modal.classList.add('hidden');
        this.resetInputs();
        console.log('[pleasure] Pleasure input modal hidden');
    }
    
    switchMethod(method) {
        this.currentMethod = method;
        
        // Update tabs
        this.methodTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.method === method);
        });
        
        // Update panels
        this.inputPanels.forEach(panel => {
            panel.classList.toggle('active', panel.id === `${method}-input-area`);
        });
        
        // Focus appropriate input
        if (method === 'text') {
            setTimeout(() => this.textArea.focus(), 100);
        }
    }
    
    toggleVoiceRecording() {
        if (!this.isRecording) {
            this.startVoiceRecording();
        } else {
            this.stopVoiceRecording();
        }
    }
    
    startVoiceRecording() {
        this.isRecording = true;
        this.voiceBtn.classList.add('recording');
        this.voiceWave.classList.remove('hidden');
        
        const voiceIcon = this.voiceBtn.querySelector('.voice-icon');
        const voiceText = this.voiceBtn.querySelector('.voice-text');
        voiceIcon.textContent = '⏹️';
        voiceText.textContent = '録音中...';
        
        console.log('[pleasure] Voice recording started');
        
        // デモ用: 3秒後に自動停止
        setTimeout(() => {
            if (this.isRecording) {
                this.stopVoiceRecording();
                this.voiceResult.textContent = '「明日の企画書を作らないといけない」';
            }
        }, 3000);
    }
    
    stopVoiceRecording() {
        this.isRecording = false;
        this.voiceBtn.classList.remove('recording');
        this.voiceWave.classList.add('hidden');
        
        const voiceIcon = this.voiceBtn.querySelector('.voice-icon');
        const voiceText = this.voiceBtn.querySelector('.voice-text');
        voiceIcon.textContent = '🎤';
        voiceText.textContent = 'タップして話す';
        
        console.log('[pleasure] Voice recording stopped');
    }
    
    selectMood(mood, emoji, btnElement) {
        this.selectedMood = { mood, emoji };
        
        // Update button states
        this.moodBtns.forEach(btn => {
            btn.classList.remove('selected');
        });
        btnElement.classList.add('selected');
        
        // Show mood result
        this.moodResult.textContent = `${emoji} ${mood} を選択しました`;
        
        console.log('[pleasure] Mood selected:', { mood, emoji });
    }
    
    analyzeInput() {
        const startTime = Date.now();
        this.analyzeBtn.disabled = true;
        this.analyzeBtn.textContent = '🔄 分析中...';
        
        console.log('[pleasure] Analysis started');
        
        let inputData = {};
        
        switch (this.currentMethod) {
            case 'text':
                inputData = {
                    type: 'text',
                    content: this.textArea.value,
                    timestamp: new Date().toISOString()
                };
                break;
            case 'voice':
                inputData = {
                    type: 'voice',
                    content: this.voiceResult.textContent,
                    timestamp: new Date().toISOString()
                };
                break;
            case 'mood':
                inputData = {
                    type: 'mood',
                    content: this.selectedMood,
                    timestamp: new Date().toISOString()
                };
                break;
        }
        
        // 分析処理（デモ用）
        setTimeout(() => {
            const result = this.performAnalysis(inputData);
            const processingTime = Date.now() - startTime;
            
            console.log('[pleasure] Analysis completed', { 
                processingTime: `${processingTime}ms`,
                result 
            });
            
            this.showAnalysisResult(result);
            this.analyzeBtn.disabled = false;
            this.analyzeBtn.textContent = '✨ 自動整理する';
            
            // 常駐ウィンドウを更新
            if (result.nextTask) {
                window.residentWindow?.updateCurrentTask(result.nextTask);
            }
            
        }, 300); // 0.3秒で分析完了（受け入れ基準: 0.5秒以内）
    }
    
    performAnalysis(inputData) {
        // デモ用の分析ロジック
        const analysisTemplates = {
            text: {
                '資料': {
                    task: '📄 資料作成',
                    priority: 'high',
                    energy: 2,
                    time: '15:30まで',
                    suggestion: '集中モードで取り組みましょう'
                },
                '疲れ': {
                    task: '☕ 休憩',
                    priority: 'high',
                    energy: 1,
                    time: '10分',
                    suggestion: 'まずはリフレッシュしましょう'
                },
                'MTG': {
                    task: '📅 MTG準備',
                    priority: 'medium',
                    energy: 2,
                    time: '30分',
                    suggestion: 'アジェンダを確認しましょう'
                }
            },
            mood: {
                'energetic': {
                    task: '🚀 重要タスク',
                    suggestion: 'やる気に満ちています！難しいタスクに挑戦しましょう'
                },
                'tired': {
                    task: '😴 軽いタスク',
                    suggestion: '疲れているようです。軽めのタスクから始めましょう'
                },
                'focused': {
                    task: '🎯 集中タスク',
                    suggestion: '集中力が高まっています！重要な作業を進めましょう'
                }
            }
        };
        
        let result = {
            method: inputData.type,
            input: inputData.content,
            nextTask: null,
            suggestion: '',
            confidence: 0.9
        };
        
        if (inputData.type === 'text' && inputData.content) {
            const content = inputData.content.toLowerCase();
            for (const [keyword, template] of Object.entries(analysisTemplates.text)) {
                if (content.includes(keyword)) {
                    result.nextTask = {
                        id: `generated-${Date.now()}`,
                        text: `${template.task} ${template.time}`,
                        priority: template.priority,
                        energy: template.energy
                    };
                    result.suggestion = template.suggestion;
                    break;
                }
            }
        } else if (inputData.type === 'mood' && this.selectedMood) {
            const template = analysisTemplates.mood[this.selectedMood.mood];
            if (template) {
                result.nextTask = {
                    id: `mood-${Date.now()}`,
                    text: template.task,
                    priority: 'medium',
                    energy: this.selectedMood.mood === 'energetic' ? 3 : 
                           this.selectedMood.mood === 'tired' ? 1 : 2
                };
                result.suggestion = template.suggestion;
            }
        }
        
        // デフォルトタスク
        if (!result.nextTask) {
            result.nextTask = {
                id: `default-${Date.now()}`,
                text: '💭 入力内容を整理',
                priority: 'medium',
                energy: 2
            };
            result.suggestion = '入力内容を分析して、最適なタスクを提案します';
        }
        
        return result;
    }
    
    showAnalysisResult(result) {
        const resultContent = this.analysisResult.querySelector('.result-content');
        resultContent.innerHTML = `
            <div><strong>次にやること:</strong> ${result.nextTask.text}</div>
            <div><strong>提案:</strong> ${result.suggestion}</div>
            <div><strong>処理時間:</strong> 0.3秒</div>
        `;
        
        this.analysisResult.classList.remove('hidden');
        
        // 3秒後に自動で閉じる
        setTimeout(() => {
            this.hide();
        }, 3000);
    }
    
    resetInputs() {
        this.textArea.value = '';
        this.voiceResult.textContent = '';
        this.moodResult.textContent = '';
        this.selectedMood = null;
        this.analysisResult.classList.add('hidden');
        
        // Reset mood buttons
        this.moodBtns.forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Reset voice recording
        if (this.isRecording) {
            this.stopVoiceRecording();
        }
    }
}

class MorningRitual {
    constructor() {
        this.modal = document.getElementById('morning-ritual-modal');
        this.timeDisplay = document.getElementById('morning-time');
        this.energyRange = document.getElementById('energy-range');
        this.scheduleBtns = document.querySelectorAll('.schedule-btn');
        this.feelingBtns = document.querySelectorAll('.feeling-btn');
        this.analyzeBtn = document.getElementById('morning-analyze');
        this.resultDiv = document.getElementById('morning-result');
        
        this.selectedSchedule = null;
        this.selectedFeeling = null;
        this.energyLevel = 3;
        
        this.init();
    }
    
    init() {
        this.setupInputs();
        this.updateTime();
        console.log('[init] Morning ritual system initialized');
    }
    
    setupInputs() {
        // Energy slider
        this.energyRange.addEventListener('input', (e) => {
            this.energyLevel = parseInt(e.target.value);
            console.log('[morning] Energy level changed:', this.energyLevel);
        });
        
        // Schedule buttons
        this.scheduleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectSchedule(btn.dataset.schedule, btn);
            });
        });
        
        // Feeling buttons
        this.feelingBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectFeeling(btn.dataset.feeling, btn);
            });
        });
        
        // Analyze button
        this.analyzeBtn.addEventListener('click', () => {
            this.analyzeMorning();
        });
    }
    
    selectSchedule(schedule, btnElement) {
        this.selectedSchedule = schedule;
        
        this.scheduleBtns.forEach(btn => {
            btn.classList.remove('selected');
        });
        btnElement.classList.add('selected');
        
        console.log('[morning] Schedule selected:', schedule);
    }
    
    selectFeeling(feeling, btnElement) {
        this.selectedFeeling = feeling;
        
        this.feelingBtns.forEach(btn => {
            btn.classList.remove('selected');
        });
        btnElement.classList.add('selected');
        
        console.log('[morning] Feeling selected:', feeling);
    }
    
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        });
        this.timeDisplay.textContent = timeString;
    }
    
    show() {
        this.modal.classList.remove('hidden');
        this.updateTime();
        this.resetSelections();
        console.log('[morning] Morning ritual modal shown');
    }
    
    hide() {
        this.modal.classList.add('hidden');
        console.log('[morning] Morning ritual modal hidden');
    }
    
    resetSelections() {
        this.selectedSchedule = null;
        this.selectedFeeling = null;
        this.energyLevel = 3;
        this.energyRange.value = 3;
        this.resultDiv.classList.add('hidden');
        
        this.scheduleBtns.forEach(btn => btn.classList.remove('selected'));
        this.feelingBtns.forEach(btn => btn.classList.remove('selected'));
    }
    
    analyzeMorning() {
        this.analyzeBtn.disabled = true;
        this.analyzeBtn.textContent = '🔄 最適化中...';
        
        console.log('[morning] Analysis started', {
            energy: this.energyLevel,
            schedule: this.selectedSchedule,
            feeling: this.selectedFeeling
        });
        
        setTimeout(() => {
            const optimization = this.generateDayOptimization();
            this.showDayDesign(optimization);
            
            this.analyzeBtn.disabled = false;
            this.analyzeBtn.textContent = '🎯 今日を最適化する';
            
            // 常駐ウィンドウを更新
            if (optimization.firstTask) {
                window.residentWindow?.updateCurrentTask(optimization.firstTask);
            }
            
        }, 500);
    }
    
    generateDayOptimization() {
        const modeMap = {
            'meeting': '🤝 コラボレーションモード',
            'deadline': '⚡ 集中実行モード', 
            'creative': '💡 創造企画モード',
            'routine': '📋 効率処理モード',
            'free': '🌟 自由探索モード'
        };
        
        const energyAdvice = {
            1: '軽めのタスクから始めて、徐々にペースアップ',
            2: '重要度の高いタスクを午前中に',
            3: 'バランス良く企画と実行を組み合わせ',
            4: '難しいタスクに積極的にチャレンジ',
            5: '最重要タスクを一気に片付ける'
        };
        
        const feelingStrategy = {
            'motivated': '高いモチベーションを活かして重要タスクに集中',
            'calm': '落ち着いた状態で計画的に進める',
            'anxious': '小さなタスクから始めて自信を積み重ねる',
            'excited': 'エネルギーを創造的な作業に向ける',
            'tired': 'ルーティンワークで調子を整える',
            'focused': '集中力を活かして難しいタスクに取り組む'
        };
        
        const mode = this.selectedSchedule ? modeMap[this.selectedSchedule] : '📋 バランスモード';
        const energyPlan = energyAdvice[this.energyLevel];
        const feelingPlan = this.selectedFeeling ? feelingStrategy[this.selectedFeeling] : '今の気持ちに合わせて調整';
        
        // 最初のタスクを生成
        const firstTask = this.generateFirstTask();
        
        return {
            mode,
            energyPlan,
            feelingPlan,
            firstTask,
            confidence: 0.95
        };
    }
    
    generateFirstTask() {
        const taskTemplates = {
            'meeting': { text: '📊 MTG資料の最終確認', priority: 'high', energy: 2 },
            'deadline': { text: '⚡ 締切タスクの集中実行', priority: 'high', energy: 4 },
            'creative': { text: '💡 企画のアイデア整理', priority: 'medium', energy: 3 },
            'routine': { text: '📋 メール処理とタスク確認', priority: 'medium', energy: 2 },
            'free': { text: '🌟 今日やりたいことの洗い出し', priority: 'low', energy: 2 }
        };
        
        const template = this.selectedSchedule ? 
                        taskTemplates[this.selectedSchedule] : 
                        taskTemplates['routine'];
        
        return {
            id: `morning-${Date.now()}`,
            text: template.text,
            priority: template.priority,
            energy: Math.min(template.energy, this.energyLevel),
            created: new Date().toISOString(),
            source: 'morning_ritual'
        };
    }
    
    showDayDesign(optimization) {
        const modeDiv = this.resultDiv.querySelector('.mode-recommendation');
        const scheduleDiv = this.resultDiv.querySelector('.schedule-optimization');
        const energyDiv = this.resultDiv.querySelector('.energy-management');
        
        modeDiv.innerHTML = `
            <h4>🎯 今日のモード</h4>
            <p>${optimization.mode}</p>
        `;
        
        scheduleDiv.innerHTML = `
            <h4>📅 スケジュール戦略</h4>
            <p>${optimization.energyPlan}</p>
        `;
        
        energyDiv.innerHTML = `
            <h4>💪 エネルギー管理</h4>
            <p>${optimization.feelingPlan}</p>
        `;
        
        this.resultDiv.classList.remove('hidden');
        
        console.log('[morning] Day design generated', optimization);
        
        // 5秒後に自動で閉じる
        setTimeout(() => {
            this.hide();
        }, 5000);
    }
}

class PartnerIntelligence {
    constructor() {
        this.learningData = this.loadLearningData();
        this.lastActivity = Date.now();
        this.focusMode = false;
        this.suggestions = [];
        this.contextData = this.loadContextData();
        
        this.init();
    }
    
    init() {
        this.startLearning();
        this.startContextTracking();
        console.log('[init] Partner intelligence initialized');
    }
    
    loadLearningData() {
        try {
            const data = JSON.parse(localStorage.getItem('partner_learning') || '{}');
            return {
                patterns: data.patterns || {},
                preferences: data.preferences || {},
                productivity: data.productivity || {},
                habits: data.habits || {},
                lastUpdate: data.lastUpdate || Date.now()
            };
        } catch (err) {
            console.error('[error] loadLearningData exception', err);
            return {
                patterns: {},
                preferences: {},
                productivity: {},
                habits: {},
                lastUpdate: Date.now()
            };
        }
    }
    
    loadContextData() {
        try {
            const data = JSON.parse(localStorage.getItem('context_data') || '{}');
            return {
                currentProjects: data.currentProjects || [],
                workingHours: data.workingHours || { start: 9, end: 18 },
                meetingPatterns: data.meetingPatterns || {},
                taskTypes: data.taskTypes || {},
                collaborators: data.collaborators || {},
                urgencyKeywords: data.urgencyKeywords || ['至急', '緊急', '今すぐ', 'ASAP', 'urgent'],
                importanceKeywords: data.importanceKeywords || ['重要', '優先', 'important', 'priority', '上司', '顧客'],
                delegationTargets: data.delegationTargets || [],
                lastContextUpdate: data.lastContextUpdate || Date.now()
            };
        } catch (err) {
            console.error('[error] loadContextData exception', err);
            return {
                currentProjects: [],
                workingHours: { start: 9, end: 18 },
                meetingPatterns: {},
                taskTypes: {},
                collaborators: {},
                urgencyKeywords: ['至急', '緊急', '今すぐ', 'ASAP', 'urgent'],
                importanceKeywords: ['重要', '優先', 'important', 'priority', '上司', '顧客'],
                delegationTargets: [],
                lastContextUpdate: Date.now()
            };
        }
    }
    
    saveContextData() {
        try {
            this.contextData.lastContextUpdate = Date.now();
            localStorage.setItem('context_data', JSON.stringify(this.contextData));
            console.log('[ai] Context data saved');
        } catch (err) {
            console.error('[error] saveContextData exception', err);
        }
    }
    
    saveLearningData() {
        try {
            this.learningData.lastUpdate = Date.now();
            localStorage.setItem('partner_learning', JSON.stringify(this.learningData));
            console.log('[partner] Learning data saved');
        } catch (err) {
            console.error('[error] saveLearningData exception', err);
        }
    }
    
    startLearning() {
        // 行動パターンの学習
        setInterval(() => {
            this.analyzeUserBehavior();
        }, 30000); // 30秒ごと
    }
    
    startContextTracking() {
        // 文脈の追跡
        document.addEventListener('click', (e) => {
            this.trackInteraction('click', e.target);
        });
        
        document.addEventListener('keydown', (e) => {
            this.trackInteraction('keydown', e);
        });
        
        // 非アクティブ時間の追跡
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.trackAwayTime();
            } else {
                this.trackReturnTime();
            }
        });
    }
    
    analyzeUserBehavior() {
        const now = Date.now();
        const hour = new Date().getHours();
        const dayOfWeek = new Date().getDay();
        
        // 行動パターンの記録
        const pattern = `${hour}:${dayOfWeek}`;
        if (!this.learningData.patterns[pattern]) {
            this.learningData.patterns[pattern] = { count: 0, activities: [] };
        }
        this.learningData.patterns[pattern].count++;
        
        // 生産性の時間帯分析
        if (!this.learningData.productivity[hour]) {
            this.learningData.productivity[hour] = { tasks: 0, completions: 0 };
        }
        
        this.saveLearningData();
        console.log('[partner] Behavior analyzed', { pattern, hour, productivity: this.learningData.productivity[hour] });
    }
    
    trackInteraction(type, target) {
        this.lastActivity = Date.now();
        
        // インタラクション履歴の記録
        const interaction = {
            type,
            target: target.id || target.className || target.tagName,
            timestamp: Date.now(),
            hour: new Date().getHours()
        };
        
        console.log('[partner] Interaction tracked', interaction);
    }
    
    trackAwayTime() {
        this.awayStartTime = Date.now();
        console.log('[partner] User went away');
    }
    
    trackReturnTime() {
        if (this.awayStartTime) {
            const awayDuration = Date.now() - this.awayStartTime;
            console.log('[partner] User returned', { awayDuration: `${Math.round(awayDuration / 1000)}s` });
            
            // 長時間離席後の復帰支援
            if (awayDuration > 300000) { // 5分以上
                this.offerContextRecovery();
            }
        }
    }
    
    offerContextRecovery() {
        setTimeout(() => {
            if (confirm('🤝 おかえりなさい！\n\n5分以上離席されていました。\n作業の文脈を復帰しますか？')) {
                this.recoverContext();
            }
        }, 1000);
    }
    
    recoverContext() {
        console.log('[partner] Context recovery started');
        
        // 最後のタスクを復帰
        const lastTask = window.residentWindow?.currentTask;
        if (lastTask) {
            alert(`📋 作業復帰\n\n「${lastTask.text}」\n\nに戻りましょう。集中できる環境は整っていますか？`);
        }
    }
    
    suggestOptimalTiming() {
        const hour = new Date().getHours();
        const productivity = this.learningData.productivity[hour];
        
        if (productivity && productivity.completions > 0) {
            const efficiency = productivity.completions / productivity.tasks;
            if (efficiency > 0.8) {
                return '⚡ 今は生産性の高い時間帯です！重要なタスクに取り組みましょう。';
            } else if (efficiency < 0.3) {
                return '😴 今は効率が下がりやすい時間帯です。軽めのタスクがおすすめです。';
            }
        }
        
        return null;
    }
    
    // === コンテキスト理解による自動化と提案 ===
    
    analyzeTaskContext(task) {
        const context = {
            urgency: this.analyzeUrgency(task),
            importance: this.analyzeImportance(task),
            effort: this.estimateEffort(task),
            dependencies: this.findDependencies(task),
            optimalTiming: this.suggestOptimalTiming(task),
            delegation: this.suggestDelegation(task)
        };
        
        console.log('[ai] Task context analyzed:', context);
        return context;
    }
    
    analyzeUrgency(task) {
        const text = (task.text || '').toLowerCase();
        const urgencyScore = this.contextData.urgencyKeywords.reduce((score, keyword) => {
            return text.includes(keyword) ? score + 1 : score;
        }, 0);
        
        // 時間表現による判定
        if (text.includes('今日') || text.includes('本日')) urgencyScore += 2;
        if (text.includes('明日') || text.includes('tomorrow')) urgencyScore += 1;
        if (text.includes('来週') || text.includes('後日')) urgencyScore -= 1;
        
        return Math.min(urgencyScore, 3); // 0-3のスケール
    }
    
    analyzeImportance(task) {
        const text = (task.text || '').toLowerCase();
        let importanceScore = 1; // デフォルト
        
        // キーワードベース
        this.contextData.importanceKeywords.forEach(keyword => {
            if (text.includes(keyword)) importanceScore += 1;
        });
        
        // プロジェクトベース
        this.contextData.currentProjects.forEach(project => {
            if (text.includes(project.name.toLowerCase())) {
                importanceScore += project.priority || 1;
            }
        });
        
        return Math.min(importanceScore, 3); // 0-3のスケール
    }
    
    estimateEffort(task) {
        const text = (task.text || '').toLowerCase();
        let effortHours = 2; // デフォルト2時間
        
        // タスクタイプによる見積もり
        const taskTypePatterns = {
            '資料作成': 4,
            '企画書': 6,
            'レポート': 3,
            'メール': 0.5,
            '会議': 1,
            'レビュー': 2,
            '調査': 3,
            '分析': 4
        };
        
        Object.entries(taskTypePatterns).forEach(([pattern, hours]) => {
            if (text.includes(pattern)) {
                effortHours = hours;
            }
        });
        
        // 複雑さの調整
        if (text.includes('新規') || text.includes('初回')) effortHours *= 1.5;
        if (text.includes('簡単') || text.includes('確認')) effortHours *= 0.7;
        
        return Math.round(effortHours * 10) / 10; // 小数点1位
    }
    
    autoDecideAction(task) {
        const context = this.analyzeTaskContext(task);
        
        // 自動判定ロジック
        if (context.urgency >= 3 && context.importance >= 2) {
            return { action: 'now', confidence: 0.9, reason: '緊急かつ重要なため今すぐ対応' };
        }
        
        if (context.urgency <= 1 && context.effort <= 1) {
            return { action: 'batch', confidence: 0.8, reason: '軽いタスクなのでまとめて処理' };
        }
        
        if (context.delegation && context.delegation.confidence > 0.7) {
            return { action: 'delegate', confidence: 0.8, reason: '適切な担当者がいるため委譲' };
        }
        
        // デフォルト提案
        const currentHour = new Date().getHours();
        if (currentHour < 12) {
            return { action: 'am', confidence: 0.6, reason: '午前中のまとめ処理に適している' };
        } else {
            return { action: 'pm', confidence: 0.6, reason: '午後のまとめ処理に適している' };
        }
    }
    
    suggestDelegation(task) {
        const text = (task.text || '').toLowerCase();
        
        // 委譲候補の分析
        const delegationCandidates = this.contextData.delegationTargets.filter(target => {
            return target.skills.some(skill => text.includes(skill));
        });
        
        if (delegationCandidates.length > 0) {
            return {
                candidate: delegationCandidates[0],
                confidence: 0.8,
                reason: `${delegationCandidates[0].name}の専門分野です`
            };
        }
        
        return null;
    }
    
    generateSmartSuggestion() {
        const currentTime = new Date();
        const hour = currentTime.getHours();
        const dayOfWeek = currentTime.getDay();
        
        // 時間帯とコンテキストに基づく提案
        if (hour >= 9 && hour <= 11) {
            return {
                type: 'focus',
                message: '午前中の集中タイムです。重要なタスクに取り組みましょう！',
                action: 'startFocus',
                confidence: 0.9
            };
        }
        
        if (hour >= 14 && hour <= 16) {
            return {
                type: 'batch',
                message: '午後のまとめ処理タイムです。溜まったタスクを片付けませんか？',
                action: 'openBatch',
                confidence: 0.8
            };
        }
        
        // 金曜日の夕方
        if (dayOfWeek === 5 && hour >= 16) {
            return {
                type: 'review',
                message: '今週の振り返りをして、来週の準備をしませんか？',
                action: 'openReview',
                confidence: 0.7
            };
        }
        
        return null;
    }
    
    getPersonalizedSuggestion() {
        const suggestions = [
            this.generateSmartSuggestion(),
            this.suggestOptimalTiming(),
            this.suggestBreakIfNeeded(),
            this.suggestFocusModeIfNeeded()
        ].filter(Boolean);
        
        return suggestions[0] || null;
    }
    
    suggestBreakIfNeeded() {
        const timeSinceLastActivity = Date.now() - this.lastActivity;
        if (timeSinceLastActivity > 3600000) { // 1時間以上
            return '☕ 長時間作業お疲れさまです。少し休憩しませんか？';
        }
        return null;
    }
    
    suggestFocusModeIfNeeded() {
        const hour = new Date().getHours();
        if (hour >= 9 && hour <= 11) { // 午前中の集中時間
            return '🎯 午前中の集中タイムです。重要なタスクに取り組みましょう！';
        }
        return null;
    }
}

class ResidentWindow {
    constructor() {
        this.window = document.getElementById('resident-window');
        this.isDragging = false;
        this.startX = 0;
        this.startY = 0;
        this.startLeft = 0;
        this.startTop = 0;
        this.currentTask = null;
        
        this.init();
    }
    
    init() {
        this.setupDrag();
        this.setupQuickActions();
        this.loadTasks();
        this.updatePosition();
        
        console.log('[state] window position =', { 
            x: window.screenX, 
            y: window.screenY 
        });
    }
    
    setupDrag() {
        this.window.addEventListener('mousedown', (e) => {
            // ボタンクリック時はドラッグを開始しない
            if (e.target.classList.contains('quick-btn')) {
                return;
            }
            
            this.isDragging = true;
            this.startX = e.clientX;
            this.startY = e.clientY;
            
            // 現在の位置を取得
            const rect = this.window.getBoundingClientRect();
            this.startLeft = rect.left;
            this.startTop = rect.top;
            
            this.window.classList.add('dragging');
            console.log('[drag] start', { x: this.startX, y: this.startY });
            
            // ドラッグ中はテキスト選択を防ぐ
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            
            const deltaX = e.clientX - this.startX;
            const deltaY = e.clientY - this.startY;
            
            const newLeft = this.startLeft + deltaX;
            const newTop = this.startTop + deltaY;
            
            // 画面外に出ないように制限
            const maxLeft = window.innerWidth - this.window.offsetWidth;
            const maxTop = window.innerHeight - this.window.offsetHeight;
            
            const clampedLeft = Math.max(0, Math.min(newLeft, maxLeft));
            const clampedTop = Math.max(0, Math.min(newTop, maxTop));
            
            this.window.style.left = clampedLeft + 'px';
            this.window.style.top = clampedTop + 'px';
            this.window.style.right = 'auto'; // rightを無効化
            
            console.log('[drag] move', { deltaX, deltaY, left: clampedLeft, top: clampedTop });
        });
        
        document.addEventListener('mouseup', () => {
            if (this.isDragging) {
                this.isDragging = false;
                this.window.classList.remove('dragging');
                console.log('[drag] end', { 
                    position: { 
                        left: this.window.style.left, 
                        top: this.window.style.top 
                    } 
                });
            }
        });
    }
    
    setupQuickActions() {
        const completeBtn = document.getElementById('complete-btn');
        const postponeBtn = document.getElementById('postpone-btn');
        const consultBtn = document.getElementById('consult-btn');
        
        completeBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // ドラッグイベントを防ぐ
            console.log('[click] complete', { taskId: this.currentTask?.id });
            this.completeTask();
        });
        
        postponeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('[click] postpone', { taskId: this.currentTask?.id });
            this.postponeTask();
        });
        
        consultBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('[click] consult', { taskId: this.currentTask?.id });
            this.consultTask();
        });
    }
    
    loadTasks() {
        try {
            const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            console.log('[storage] load', { count: tasks.length, tasks: tasks.slice(0, 3) });
            
            if (tasks.length === 0) {
                // デモ用のサンプルタスク
                this.currentTask = {
                    id: 'demo-1',
                    text: '資料作成 15:30まで',
                    priority: 'high',
                    energy: 2,
                    focus: 2,
                    created: new Date().toISOString()
                };
                
                // サンプルタスクを保存
                this.saveTask(this.currentTask);
            } else {
                this.currentTask = tasks[0];
            }
            
            this.updateTaskDisplay();
            return tasks;
        } catch (err) {
            console.error('[error] loadTasks exception', err);
            return [];
        }
    }
    
    saveTask(task) {
        try {
            const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            
            // 重複チェック
            const existingIndex = tasks.findIndex(t => t.id === task.id);
            if (existingIndex >= 0) {
                tasks[existingIndex] = task;
            } else {
                tasks.push(task);
            }
            
            localStorage.setItem('tasks', JSON.stringify(tasks));
            console.log('[storage] save', { taskId: task.id, totalTasks: tasks.length });
        } catch (err) {
            console.error('[error] saveTask exception', err);
        }
    }
    
    updateTaskDisplay() {
        const taskText = document.querySelector('.task-text');
        if (this.currentTask) {
            taskText.textContent = `🎯 ${this.currentTask.text}`;
            this.updateStatusIndicator(this.currentTask.energy, this.currentTask.focus);
        }
    }
    
    updateStatusIndicator(energy, focus) {
        console.log('[state] status', { energy, focus });
        const dots = document.querySelectorAll('.status-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index < energy);
        });
    }
    
    updatePosition() {
        // 初期位置を右上に設定
        if (!this.window.style.left && !this.window.style.top) {
            this.window.style.top = '20px';
            this.window.style.right = '20px';
        }
    }
    
    completeTask() {
        if (this.currentTask) {
            console.log('[action] task completed', this.currentTask);
            
            // 完了アニメーション
            this.showCompletionFeedback();
            
            // 完了通知
            this.showNotification(`「${this.currentTask.text}」を完了しました！`, 'success');
            
            // タスクを完了状態に更新
            this.currentTask.status = 'completed';
            this.currentTask.completedAt = new Date().toISOString();
            this.saveTask(this.currentTask);
            
            // いま枠のカウントを減らす
            if (window.inbox) {
                window.inbox.nowCount = Math.max(0, (window.inbox.nowCount || 0) - 1);
                window.menubarHud?.refresh();
            }

            // 完了・連絡モーダル表示
            window.doneFollow?.open(this.currentTask);
            
            // 次のタスクを表示（デモ用）
            setTimeout(() => {
                this.loadNextTask();
                this.showNotification('次のタスクを読み込みました', 'info');
            }, 1000);
        }
    }
    
    postponeTask() {
        if (this.currentTask) {
            console.log('[action] task postponed', this.currentTask);
            
            // 延期処理
            this.currentTask.status = 'postponed';
            this.currentTask.postponedAt = new Date().toISOString();
            this.saveTask(this.currentTask);
            
            // 次のタスクを表示
            this.loadNextTask();
        }
    }
    
    consultTask() {
        if (this.currentTask) {
            console.log('[action] task consultation', this.currentTask);
            
            // 相談処理（デモ用）
            alert(`タスク「${this.currentTask.text}」について相談します。\n\n実際のアプリでは、ここでAIアシスタントや\nチームメンバーとの相談機能が起動します。`);
        }
    }
    
    loadNextTask() {
        // デモ用の次のタスク
        const nextTasks = [
            { text: 'メール返信 16:00まで', energy: 1, focus: 3 },
            { text: '企画書レビュー 17:00まで', energy: 3, focus: 2 },
            { text: 'MTG準備 明日9:00', energy: 2, focus: 1 }
        ];
        
        const randomTask = nextTasks[Math.floor(Math.random() * nextTasks.length)];
        this.currentTask = {
            id: `demo-${Date.now()}`,
            ...randomTask,
            priority: 'medium',
            created: new Date().toISOString()
        };
        
        this.updateTaskDisplay();
        console.log('[action] next task loaded', this.currentTask);
    }
    
    showCompletionFeedback() {
        // 完了フィードバックのアニメーション
        this.window.classList.add('completing');
        setTimeout(() => {
            this.window.classList.remove('completing');
        }, 400);
    }
    
    updateCurrentTask(task) {
        this.currentTask = task;
        this.updateTaskDisplay();
        this.saveTask(task);
        console.log('[resident] Task updated from pleasure input', task);
    }
}

class MenubarHUD {
    constructor() {
        this.timeEl = document.getElementById('mb-time');
        this.quotaEl = document.getElementById('mb-now-quota');
        this.inboxEl = document.getElementById('mb-inbox');
        this.tick();
        setInterval(() => this.tick(), 1000 * 30);

        // クリックでレビューを開く（簡易導線）
        this.timeEl?.addEventListener('click', () => {
            window.weeklyReview?.open();
        });
    }
    tick() {
        if (this.timeEl) {
            const now = new Date();
            const hh = String(now.getHours()).padStart(2, '0');
            const mm = String(now.getMinutes()).padStart(2, '0');
            this.timeEl.textContent = `${hh}:${mm}`;
        }
        this.refresh();
    }
    refresh() {
        if (this.quotaEl) this.quotaEl.textContent = `いま ${window.inbox?.nowCount || 0}/2`;
        if (this.inboxEl) this.inboxEl.textContent = `Inbox ${window.inbox?.items.length || 0}`;
    }
}

class InboxPanel {
    constructor() {
        this.panel = document.getElementById('inbox-panel');
        this.list = document.getElementById('inbox-list');
        this.addBtn = document.getElementById('inbox-add');
        this.closeBtn = document.getElementById('inbox-close');
        this.items = JSON.parse(localStorage.getItem('inbox_items') || '[]');
        this.nowCount = 0;
        this.bind();
        this.render();
    }
    bind() {
        this.addBtn?.addEventListener('click', () => this.quickInterrupt());
        this.closeBtn?.addEventListener('click', () => this.hide());
    }
    toggle() { 
        const wasHidden = this.panel.classList.contains('hidden');
        this.panel.classList.toggle('hidden');
        if (!wasHidden) {
            this.panel.classList.add('panel-slide-out');
            setTimeout(() => this.panel.classList.remove('panel-slide-out'), 300);
        } else {
            this.panel.classList.add('panel-slide-in');
            setTimeout(() => this.panel.classList.remove('panel-slide-in'), 300);
        }
    }
    show() { 
        this.panel.classList.remove('hidden'); 
        this.panel.classList.add('panel-slide-in');
        setTimeout(() => this.panel.classList.remove('panel-slide-in'), 300);
        this.showNotification('Inboxを開きました', 'info');
    }
    hide() { 
        this.panel.classList.add('panel-slide-out');
        setTimeout(() => {
            this.panel.classList.add('hidden');
            this.panel.classList.remove('panel-slide-out');
        }, 300);
    }
    save() { localStorage.setItem('inbox_items', JSON.stringify(this.items)); window.menubarHud?.refresh(); }
    quickInterrupt() {
        const text = prompt('割り込み内容を入力してください:');
        if (!text) return;
        const item = { id: `inb-${Date.now()}`, text, created: Date.now() };
        
        // AIによる自動分析
        if (window.partnerIntelligence) {
            const aiDecision = window.partnerIntelligence.autoDecideAction(item);
            item.aiSuggestion = aiDecision;
            
            // 高い信頼度の場合は自動実行
            if (aiDecision.confidence >= 0.8) {
                this.showNotification(`AI判定: ${aiDecision.reason}`, 'info');
                setTimeout(() => {
                    window.triage?.apply(item, aiDecision.action);
                }, 1000);
                return;
            }
        }
        
        this.items.unshift(item);
        this.save();
        this.render();
        this.showNotification(`「${text}」をInboxに追加しました`, 'success');
        
        // AIの提案がある場合は表示
        if (item.aiSuggestion) {
            this.showNotification(`AI提案: ${item.aiSuggestion.reason}`, 'info', 4000);
        }
        
        // 0.5秒後に仕分けオーバーレイを表示
        setTimeout(() => {
            window.triage?.show(item);
        }, 500);
    }
    render() {
        if (!this.list) return;
        this.list.innerHTML = '';
        this.items.forEach(item => {
            const row = document.createElement('div');
            row.className = 'inbox-item';
            row.innerHTML = `<div class="text">${item.text}</div><div class="triage">
                <button class="inbox-btn" data-act="now">いま</button>
                <button class="inbox-btn" data-act="am">午前</button>
                <button class="inbox-btn" data-act="pm">午後</button>
                <button class="inbox-btn" data-act="later">あとで</button>
                <button class="inbox-btn" data-act="delegate">まかせる</button>
            </div>`;
            row.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('click', () => {
                    const act = btn.dataset.act;
                    window.triage?.apply(item, act);
                });
            });
            this.list.appendChild(row);
        });
    }
}

class TriageOverlay {
    constructor() {
        this.el = document.getElementById('triage-overlay');
        this.textEl = document.getElementById('triage-text');
        this.current = null;
        this.el.querySelectorAll('.triage-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // ボタンクリックアニメーション
                e.target.classList.add('btn-clicked');
                setTimeout(() => e.target.classList.remove('btn-clicked'), 200);
                this.apply(this.current, btn.dataset.triage);
            });
        });
    }
    show(item) {
        this.current = item;
        this.textEl.textContent = item.text;
        
        // AI提案がある場合は表示
        const suggestionEl = this.el.querySelector('#ai-suggestion');
        if (item.aiSuggestion && suggestionEl) {
            suggestionEl.innerHTML = `
                <div style="background: #e3f2fd; padding: 8px; border-radius: 4px; margin: 8px 0; font-size: 12px;">
                    🤖 AI提案: ${item.aiSuggestion.reason} 
                    <span style="color: #666;">(信頼度: ${Math.round(item.aiSuggestion.confidence * 100)}%)</span>
                </div>
            `;
            suggestionEl.style.display = 'block';
        } else if (suggestionEl) {
            suggestionEl.style.display = 'none';
        }
        
        this.el.classList.remove('hidden');
        this.el.style.animation = 'slideIn 0.3s ease-out';
    }
    hide() { 
        this.el.style.animation = 'slide-out 0.3s ease-in';
        setTimeout(() => {
            this.el.classList.add('hidden');
            this.el.style.animation = '';
        }, 300);
    }
    apply(item, act) {
        if (!item) return;
        
        let message = '';
        let messageType = 'success';
        
        // 簡易ルール: いま枠は2件まで、それ以外はバッチ/後でに流す
        if (act === 'now') {
            if ((window.inbox?.nowCount || 0) >= 2) { 
                message = 'いま枠が埋まっています。まとめ処理に振り分けました';
                messageType = 'warning';
                act = 'am'; 
            } else { 
                window.inbox.nowCount = (window.inbox?.nowCount || 0) + 1;
                message = `「${item.text}」を今すぐ対応に設定しました`;
            }
        } else if (act === 'am') {
            message = `「${item.text}」を午前のまとめ処理に追加しました`;
        } else if (act === 'pm') {
            message = `「${item.text}」を午後のまとめ処理に追加しました`;
        } else if (act === 'later') {
            message = `「${item.text}」を後で対応に設定しました`;
        } else if (act === 'delegate') {
            message = `「${item.text}」の委譲用テンプレートを作成しました`;
        }
        
        // アイテムをInboxから除去
        window.inbox.items = window.inbox.items.filter(x => x.id !== item.id);
        window.inbox.save();
        window.inbox.render();
        
        // 通知表示
        this.showNotification(message, messageType);
        
        this.hide();
        
        // 簡易反映: HUD更新、バッチへは一覧に表示
        if (act === 'am' || act === 'pm') {
            window.batch?.enqueue(item, act);
        }
        if (act === 'now') {
            window.residentWindow?.updateCurrentTask({ 
                id: item.id, 
                text: item.text, 
                priority: 'high', 
                energy: 2 
            });
            // 常駐ウィンドウをハイライト
            window.residentWindow?.window.classList.add('status-updated');
            setTimeout(() => {
                window.residentWindow?.window.classList.remove('status-updated');
            }, 400);
        }
        if (act === 'delegate') {
            // 委譲用テンプレート表示（デモ用）
            setTimeout(() => {
                alert(`委譲用メッセージ:\n\n件名: ${item.text}について\n\n${item.text}の件でお疲れ様です。\n\nこちらの件について、お時間のある時に\n対応いただけますでしょうか。\n\n何かご不明点があれば、お気軽にお声がけください。\n\nよろしくお願いします。`);
            }, 800);
        }
    }
}

class BatchPanel {
    constructor() {
        this.panel = document.getElementById('batch-panel');
        this.list = document.getElementById('batch-list');
        this.timerEl = document.getElementById('batch-timer');
        this.startBtn = document.getElementById('batch-start');
        this.stopBtn = document.getElementById('batch-stop');
        this.closeBtn = document.getElementById('batch-close');
        this.queue = [];
        this.interval = null;
        this.bind();
    }
    bind() {
        this.startBtn?.addEventListener('click', () => this.start());
        this.stopBtn?.addEventListener('click', () => this.stop());
        this.closeBtn?.addEventListener('click', () => this.hide());
    }
    enqueue(item, when) {
        this.queue.push({ ...item, when });
        this.render();
        this.show();
    }
    render() {
        if (!this.list) return;
        this.list.innerHTML = '';
        this.queue.forEach(q => {
            const row = document.createElement('div');
            row.className = 'batch-item';
            row.innerHTML = `<div>${q.text}</div><button class="batch-btn" data-id="${q.id}">完了</button>`;
            row.querySelector('button').addEventListener('click', () => this.complete(q.id));
            this.list.appendChild(row);
        });
    }
    start() {
        let total = 20 * 60; // 20分
        clearInterval(this.interval);
        this.interval = setInterval(() => {
            const m = String(Math.floor(total / 60)).padStart(2, '0');
            const s = String(total % 60).padStart(2, '0');
            this.timerEl.textContent = `${m}:${s}`;
            if (--total < 0) this.stop();
        }, 1000);
    }
    stop() { clearInterval(this.interval); this.interval = null; }
    complete(id) { this.queue = this.queue.filter(x => x.id !== id); this.render(); }
    show() { this.panel.classList.remove('hidden'); }
    hide() { this.panel.classList.add('hidden'); }
}

class ContextInput {
    constructor() {
        this.modal = document.getElementById('context-modal');
        this.closeBtn = document.getElementById('context-close');
        this.analyzeBtn = document.getElementById('context-analyze');
        this.resultEl = document.getElementById('context-result');
        this.fields = {
            title: document.getElementById('cx-title'),
            purpose: document.getElementById('cx-purpose'),
            importance: document.getElementById('cx-importance'),
            urgency: document.getElementById('cx-urgency'),
            quality: document.getElementById('cx-quality'),
            deadline: document.getElementById('cx-deadline'),
            deps: document.getElementById('cx-deps'),
            unknowns: document.getElementById('cx-unknowns'),
            link: document.getElementById('cx-link')
        };
        this.bind();
    }
    bind() {
        this.closeBtn?.addEventListener('click', () => this.hide());
        this.analyzeBtn?.addEventListener('click', () => this.analyze());
    }
    show() { this.modal.classList.remove('hidden'); }
    hide() { this.modal.classList.add('hidden'); this.resultEl.classList.add('hidden'); }
    analyze() {
        const cx = Object.fromEntries(Object.entries(this.fields).map(([k, el]) => [k, el.value]));
        localStorage.setItem('context_last', JSON.stringify(cx));
        const est = this.estimate(cx);
        this.resultEl.innerHTML = est.html;
        this.resultEl.classList.remove('hidden');
        // 反映: いま or バッチへ
        const item = { id: `cx-${Date.now()}`, text: `${cx.title}（見積${est.hours}h）` };
        if (est.now) window.residentWindow?.updateCurrentTask({ id: item.id, text: item.text, priority: 'high', energy: 2 });
        else window.batch?.enqueue(item, 'am');
    }
    estimate(cx) {
        const base = 2; // 基本2h
        const imp = Number(cx.importance || 2);
        const urg = Number(cx.urgency || 2);
        const qual = Number(cx.quality || 2);
        const deps = (cx.deps || '').split(',').filter(Boolean).length;
        const unknown = (cx.unknowns || '').trim().length > 0 ? 1 : 0;
        const hours = Math.round((base + deps * 0.5 + unknown * 1) * (1 + (qual - 2) * 0.3));
        const score = imp * 2 + urg * 2 + (3 - qual) + (unknown ? 1 : 0);
        const now = score >= 7; // 高優先は「いま」へ
        const deadline = cx.deadline ? new Date(cx.deadline).toLocaleDateString('ja-JP') : '未設定';
        const wbs = [
            '要件確認', '調査/素材集め', '骨子作成', '初稿', 'レビュー', '修正', '最終化', '共有'
        ];
        const html = `
            <div><strong>見積:</strong> 約${hours}時間</div>
            <div><strong>優先:</strong> ${now ? 'いま対応' : 'まとめ処理'}</div>
            <div><strong>締切提案:</strong> ${deadline} までに終える計画</div>
            <div><strong>分解案:</strong> ${wbs.join(' → ')}</div>
            <div><strong>次の一手:</strong> 骨子作成から着手</div>
        `;
        return { hours, now, html };
    }
}

// 通知システム
class DoneFollowModal {
    constructor() {
        this.modal = document.getElementById('done-modal');
        this.textarea = document.getElementById('done-template');
        this.btnSend = document.getElementById('done-send');
        this.btnClose = document.getElementById('done-close');
        this.bind();
    }
    bind() {
        this.btnClose?.addEventListener('click', () => this.close());
        this.btnSend?.addEventListener('click', () => {
            this.copyToClipboard();
            NotificationSystem.show('完了連絡の文面をコピーしました', 'success');
            this.close();
        });
    }
    open(task) {
        const now = new Date().toLocaleString('ja-JP');
        const body = `お疲れさまです。\n\n「${task.text}」について、${now} に完了しました。\n必要であればご確認ください。\n\n引き続きよろしくお願いします。`;
        this.textarea.value = body;
        this.modal.classList.remove('hidden');
    }
    close() { this.modal.classList.add('hidden'); }
    copyToClipboard() { this.textarea.select(); document.execCommand('copy'); }
}

class WeeklyReviewModal {
    constructor() {
        this.modal = document.getElementById('review-modal');
        this.kpis = document.getElementById('review-kpis');
        this.btnClose = document.getElementById('review-close');
        this.bind();
        this.armAutoOpen();
    }
    bind() { this.btnClose?.addEventListener('click', () => this.close()); }
    open() {
        const kpi = this.generateKPIs();
        this.kpis.innerHTML = `
            <div>連続集中: ${kpi.focus.join(' / ')} 分</div>
            <div>まとめ処理: ${kpi.batchPerDay.toFixed(1)} 回/日</div>
            <div>見積り誤差: ±${kpi.estError}%</div>
            <div>交渉受け入れ: ${kpi.negAccept}%</div>
        `;
        this.modal.classList.remove('hidden');
    }
    close() { this.modal.classList.add('hidden'); }
    generateKPIs() {
        return {
            focus: [70, 65, 80],
            batchPerDay: 2.6,
            estError: 22,
            negAccept: 72
        };
    }
    armAutoOpen() {
        setInterval(() => {
            const d = new Date();
            const isFri = d.getDay() === 5;
            if (isFri && d.getHours() >= 16) {
                this.open();
            }
        }, 5 * 60 * 1000);
    }
}

// 通知システム
class NotificationSystem {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.className = `notification-toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // 自動削除
        setTimeout(() => {
            toast.style.animation = 'toast-out 0.3s ease-in';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, duration);
    }
}

// 全クラスに通知機能を追加
Object.getOwnPropertyNames(window).forEach(name => {
    if (window[name] && window[name].prototype && typeof window[name] === 'function') {
        if (!window[name].prototype.showNotification) {
            window[name].prototype.showNotification = function(message, type, duration) {
                NotificationSystem.show(message, type, duration);
            };
        }
    }
});

// エラーハンドリング
try {
    // ページ読み込み完了後に初期化
    document.addEventListener('DOMContentLoaded', () => {
        window.residentWindow = new ResidentWindow();
        window.commandPalette = new CommandPalette();
        window.pleasureInput = new PleasureInput();
        window.morningRitual = new MorningRitual();
        window.partnerIntelligence = new PartnerIntelligence();
        
        // 新しいUI要素を初期化
        window.menubarHud = new MenubarHUD();
        window.inbox = new InboxPanel();
        window.triage = new TriageOverlay();
        window.batch = new BatchPanel();
        window.contextInput = new ContextInput();
        window.doneFollow = new DoneFollowModal();
        window.weeklyReview = new WeeklyReviewModal();
        
        // 全クラスに通知機能を追加
        [window.residentWindow, window.commandPalette, window.pleasureInput, 
         window.morningRitual, window.partnerIntelligence, window.menubarHud,
         window.inbox, window.triage, window.batch, window.contextInput].forEach(instance => {
            if (instance && !instance.showNotification) {
                instance.showNotification = (message, type, duration) => {
                    NotificationSystem.show(message, type, duration);
                };
            }
        });
        
        // MenuBarクリックイベント
        document.getElementById('mb-now-quota')?.addEventListener('click', () => {
            window.residentWindow?.window.classList.toggle('hidden');
            const isHidden = window.residentWindow?.window.classList.contains('hidden');
            NotificationSystem.show(isHidden ? '常駐ウィンドウを非表示にしました' : '常駐ウィンドウを表示しました', 'info');
        });
        document.getElementById('mb-inbox')?.addEventListener('click', () => {
            window.inbox?.toggle();
        });
        document.getElementById('mb-batch')?.addEventListener('click', () => {
            window.batch?.show();
        });
        document.getElementById('mb-interrupt')?.addEventListener('click', () => {
            window.inbox?.quickInterrupt();
        });
        
        // 朝の時間（6-11時）なら朝の儀式を自動表示
        const hour = new Date().getHours();
        if (hour >= 6 && hour <= 11) {
            setTimeout(() => {
                window.morningRitual.show();
            }, 2000); // 2秒後に表示
        }
        
        // パートナーからの定期的な提案
        setInterval(() => {
            const suggestion = window.partnerIntelligence?.getPersonalizedSuggestion();
            if (suggestion) {
                console.log('[partner] Suggestion:', suggestion);
                // 非侵入的な提案表示（デモ用はConsoleのみ）
            }
        }, 600000); // 10分ごと
        
        // 初期化完了通知
        setTimeout(() => {
            NotificationSystem.show('TaskKiller が起動しました！Cmd+Shift+T でコマンドパレットを開けます', 'success', 4000);
        }, 1000);
        
        console.log('[init] All TaskKiller components initialized');
    });
} catch (err) {
    console.error('[error] exception', err);
}
