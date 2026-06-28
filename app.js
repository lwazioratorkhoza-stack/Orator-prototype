// ==========================================
// Orator - Prototype Simulation Engine
// ==========================================

// --- App State ---
const state = {
    currentView: 'chats', // 'chats', 'active-chat', 'wallet', 'hub'
    activeChatId: null,
    networkMode: 'data-free', // 'data-free', 'mesh', 'wifi', 'offline'
    wifiOnlyDownload: true,
    compressImages: true,
    dataSavedMb: 128.4,
    cacheUsedMb: 14.5,
    pendingSyncQueue: [],
    downloadQueue: [], // Files waiting for Wi-Fi sync
    
    // Premium Mode Flags
    isPremium: false,
    activeCallInterval: null,
    callDurationSeconds: 0,
    
    // Database of Mock Chats & Channels
    chats: {
        prof_ndlovu: {
            id: 'prof_ndlovu',
            name: 'Prof. Ndlovu (Chemistry 101)',
            subtitle: 'Zero-Rated Lecture Channel',
            avatarText: 'PN',
            avatarBg: '#4F46E5', // Indigo
            status: 'online',
            isBroadcast: true,
            isGroup: false,
            unread: 0,
            messages: [
                { id: 1, sender: 'PN', text: 'Welcome to Chemistry 101. I will post all notes and practical guides in this channel.', time: 'Yesterday', isSent: false, file: null },
                { id: 2, sender: 'PN', text: 'REMINDER: Practical test tomorrow morning at 08:00 in Lab 3. Please read Chapter 4.', time: '08:15 AM', isSent: false, file: null }
            ]
        },
        dr_smith: {
            id: 'dr_smith',
            name: 'Dr. Smith (Engineering Math)',
            subtitle: 'Zero-Rated Lecture Channel',
            avatarText: 'DS',
            avatarBg: '#0D9488', // Teal
            status: 'online',
            isBroadcast: true,
            isGroup: false,
            unread: 0,
            messages: [
                { id: 1, sender: 'DS', text: 'The assignment solution guide has been uploaded. Make sure you revise it before the exam next week.', time: 'Thursday', isSent: false, file: null }
            ]
        },
        src_study: {
            id: 'src_study',
            name: 'SRC Study Support Group',
            subtitle: '85 active student members',
            avatarText: 'SG',
            avatarBg: '#7C3AED', // Purple
            status: 'online',
            isBroadcast: false,
            isGroup: true,
            unread: 2,
            messages: [
                { id: 1, sender: 'Thabo', text: 'Hey guys, does anyone have the timetable change for tomorrow?', time: '09:12 AM', isSent: false, file: null },
                { id: 2, sender: 'Lerato', text: 'Yes, Dr. Smith said Math class is moved to 11:30. Check the notices!', time: '09:14 AM', isSent: false, file: null }
            ]
        },
        thabo: {
            id: 'thabo',
            name: 'Thabo (Classmate)',
            subtitle: 'Active 5m ago',
            avatarText: 'TB',
            avatarBg: '#E11D48', // Rose
            status: 'online',
            isBroadcast: false,
            isGroup: false,
            unread: 0,
            messages: [
                { id: 1, sender: 'Student', text: 'Hey Thabo, did you get the Chemistry lab slides?', time: 'Yesterday', isSent: true, status: 'read' },
                { id: 2, sender: 'Thabo', text: 'No man, my data finished last night. Waiting to get to campus to download them.', time: 'Yesterday', isSent: false, file: null },
                { id: 3, sender: 'Student', text: 'Ah, I will send them via Bluetooth mesh when we get to the lecture hall.', time: 'Yesterday', isSent: true, status: 'read' }
            ]
        },
        lerato: {
            id: 'lerato',
            name: 'Lerato (Classmate)',
            subtitle: 'Connected via Mesh (2 hops)',
            avatarText: 'LM',
            avatarBg: '#D97706', // Amber
            status: 'mesh',
            isBroadcast: false,
            isGroup: false,
            unread: 0,
            messages: [
                { id: 1, sender: 'Lerato', text: 'Hey, I am off-campus and do not have data, can you send the assignment description here? I am connected to the student mesh network.', time: '09:20 AM', isSent: false, file: null }
            ]
        }
    }
};

// --- DOM Cache ---
const views = {
    chats: document.getElementById('view-chats'),
    activeChat: document.getElementById('view-active-chat'),
    wallet: document.getElementById('view-wallet'),
    hub: document.getElementById('view-hub')
};

// UI Elements
const chatsListContainer = document.getElementById('chats-list-container');
const chatBackBtn = document.getElementById('chat-back-btn');
const walletBackBtn = document.getElementById('wallet-back-btn');
const hubBackBtn = document.getElementById('hub-back-btn');
const openWalletBtn = document.getElementById('open-wallet-btn');

// Chat Room Elements
const chatHeaderName = document.getElementById('chat-header-name');
const chatHeaderSubtitle = document.getElementById('chat-header-subtitle');
const chatHeaderAvatarPlaceholder = document.getElementById('chat-header-avatar-placeholder');
const chatHeaderStatusDot = document.getElementById('chat-header-status-dot');
const chatMessagesContainer = document.getElementById('chat-messages-container');
const chatMessageInput = document.getElementById('chat-message-input');
const chatSendBtn = document.getElementById('chat-send-btn');
const chatAttachBtn = document.getElementById('chat-attach-btn');

// Chat Room Premium Actions
const chatCallVoiceBtn = document.getElementById('chat-call-voice-btn');
const chatCallVideoBtn = document.getElementById('chat-call-video-btn');
const chatSummarizeBtn = document.getElementById('chat-summarize-btn');
const aiSummaryBanner = document.getElementById('ai-summary-banner');
const aiSummaryBody = document.getElementById('ai-summary-body');
const btnCloseSummary = document.getElementById('btn-close-summary');

// Wallet & Premium Elements
const tierBadge = document.getElementById('tier-badge');
const premiumCrown = document.getElementById('premium-crown');
const walletPremiumPromo = document.getElementById('wallet-premium-promo');
const btnUpgradeWallet = document.getElementById('btn-upgrade-wallet');
const activeOperatorLabel = document.getElementById('active-operator-label');
const statDataSaved = document.getElementById('stat-data-saved');
const statDataConsumed = document.getElementById('stat-data-consumed');
const settingWifiOnly = document.getElementById('setting-wifi-only');
const settingCompressImages = document.getElementById('setting-compress-images');
const cacheStorageUsed = document.getElementById('cache-storage-used');
const btnClearCache = document.getElementById('btn-clear-cache');

// Hub Premium Elements
const hubPremiumLock = document.getElementById('hub-premium-lock');
const btnUpgradeHub = document.getElementById('btn-upgrade-hub');
const btnBuildPortfolio = document.getElementById('btn-build-portfolio');
const portfolioResult = document.getElementById('portfolio-result');

// Modal Elements
const premiumUpgradeModal = document.getElementById('premium-upgrade-modal');
const btnUpgradeCancelBar = document.getElementById('btn-upgrade-cancel-bar');
const btnUpgradeConfirm = document.getElementById('btn-upgrade-confirm');
const btnUpgradeCancel = document.getElementById('btn-upgrade-cancel');

// Call Screen Overlay Elements
const callOverlay = document.getElementById('call-overlay');
const callContactName = document.getElementById('call-contact-name');
const callAvatarPlaceholder = document.getElementById('call-avatar-placeholder');
const callStatus = document.getElementById('call-status');
const callDuration = document.getElementById('call-duration');
const videoFeedContainer = document.getElementById('video-feed-container');
const btnHangup = document.getElementById('btn-hangup');

// SMS Fallback Elements
const smsFallbackPopup = document.getElementById('sms-fallback-popup');
const smsSenderTitle = document.getElementById('sms-sender-title');
const smsTextContent = document.getElementById('sms-text-content');

// Simulation Panel Elements
const networkButtons = document.querySelectorAll('.network-btn');
const simMetricCost = document.getElementById('sim-metric-cost');
const simMetricDelay = document.getElementById('sim-metric-delay');
const dataModeBadge = document.getElementById('data-mode-badge');
const networkSignal = document.getElementById('network-signal');
const networkWifi = document.getElementById('network-wifi');
const broadcastForm = document.getElementById('broadcast-form');
const consoleLogsContainer = document.getElementById('console-logs-container');
const btnClearLogs = document.getElementById('btn-clear-logs');

// --- Helper Functions ---

// Get current formatted timestamp for chats
function getChatTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Log message to technical simulator terminal
function addConsoleLog(type, text) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour12: false });
    
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.innerHTML = `<span class="log-time">[${timeStr}]</span> [${type.toUpperCase()}] ${text}`;
    
    consoleLogsContainer.appendChild(entry);
    consoleLogsContainer.scrollTop = consoleLogsContainer.scrollHeight;
}

// Switch between view panes in smartphone
function switchView(viewName) {
    state.currentView = viewName;
    
    Object.keys(views).forEach(key => {
        if (key === viewName) {
            views[key].classList.add('active');
        } else {
            views[key].classList.remove('active');
        }
    });
    
    if (viewName === 'chats') {
        renderChatsList();
    }
}

// Calculate South African Rand equivalent to MB saved
function updateWalletStats() {
    const costPerMb = 1.91; // Average standard out-of-bundle rate in SA is roughly R1.91 per MB
    const moneySaved = state.dataSavedMb * costPerMb;
    
    statDataSaved.textContent = `R ${moneySaved.toFixed(2)}`;
    statDataConsumed.textContent = `${state.dataSavedMb.toFixed(1)} MB`;
    cacheStorageUsed.textContent = `Using ${state.cacheUsedMb.toFixed(1)} MB of 100 MB`;
}

// Render dynamic chat list
function renderChatsList() {
    chatsListContainer.innerHTML = '';
    
    // Sort chats (active/recent messages first)
    const sortedChats = Object.values(state.chats);
    
    sortedChats.forEach(chat => {
        const lastMsg = chat.messages[chat.messages.length - 1];
        let lastMsgText = '';
        if (lastMsg) {
            lastMsgText = lastMsg.file ? `📎 File: ${lastMsg.file.name}` : lastMsg.text;
        }
        
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${state.activeChatId === chat.id ? 'active-item' : ''}`;
        chatItem.dataset.id = chat.id;
        
        // Define status color classes
        let statusDotClass = 'offline';
        if (state.networkMode !== 'offline') {
            if (chat.status === 'online') statusDotClass = 'online';
            if (chat.status === 'mesh') statusDotClass = 'mesh';
        }
        
        const isSelectedBadge = chat.unread > 0 
            ? `<span class="unread-badge">${chat.unread}</span>` 
            : '';
            
        const isBroadcastBadge = chat.isBroadcast 
            ? `<span class="badge-broadcast">Broadcast</span>` 
            : '';
            
        chatItem.innerHTML = `
            <div class="avatar-container">
                <div class="chat-avatar" style="background: ${chat.avatarBg}; display: flex; align-items: center; justify-content: center; font-weight: 700; color: white; border-radius: 50%;">
                    ${chat.avatarText}
                </div>
                ${!chat.isBroadcast ? `<span class="status-dot ${statusDotClass}"></span>` : ''}
            </div>
            <div class="chat-item-info">
                <div class="chat-item-top">
                    <h3>${chat.name}</h3>
                    <span class="chat-time">${lastMsg ? lastMsg.time : ''}</span>
                </div>
                <div class="chat-item-bottom">
                    <span class="last-msg">${lastMsgText}</span>
                    ${isBroadcastBadge || isSelectedBadge}
                </div>
            </div>
        `;
        
        chatItem.addEventListener('click', () => {
            openChatRoom(chat.id);
        });
        
        chatsListContainer.appendChild(chatItem);
    });
}

// Render messages inside the active chat room
function renderActiveChatRoom() {
    const chat = state.chats[state.activeChatId];
    if (!chat) return;
    
    chatMessagesContainer.innerHTML = '';
    
    chat.messages.forEach(msg => {
        const msgWrapper = document.createElement('div');
        const isSentByStudent = msg.sender === 'Student';
        msgWrapper.className = `msg-wrapper ${isSentByStudent ? 'sent' : 'received'}`;
        
        let statusIcon = '<i class="fas fa-check"></i>';
        if (msg.status === 'read') {
            statusIcon = '<i class="fas fa-check-double" style="color: var(--color-secondary);"></i>';
        } else if (msg.status === 'delivered') {
            statusIcon = '<i class="fas fa-check-double"></i>';
        } else if (msg.status === 'pending') {
            statusIcon = '<i class="far fa-clock" style="color: var(--color-warning);"></i>';
        }
        
        let attachmentHtml = '';
        if (msg.file) {
            let fileButtonHtml = `<button class="file-action-btn" onclick="simulateFileDownload('${chat.id}', ${msg.id})"><i class="fas fa-download"></i></button>`;
            
            if (msg.file.isDownloaded) {
                fileButtonHtml = `<span class="file-action-btn downloaded"><i class="fas fa-check"></i></span>`;
            } else if (msg.file.isDownloading) {
                fileButtonHtml = `<span class="file-action-btn downloading"><i class="fas fa-spinner fa-spin"></i></span>`;
            } else if (state.networkMode === 'offline' || (state.networkMode === 'data-free' && state.wifiOnlyDownload)) {
                // Suspended in download queue
                fileButtonHtml = `<button class="file-action-btn" style="background: #374151;" title="Waiting for Campus Wi-Fi" onclick="simulateFileDownload('${chat.id}', ${msg.id})"><i class="fas fa-clock"></i></button>`;
            }
            
            // Format sizes based on compression active state
            let displaySize = msg.file.size;
            if (msg.file.isCompressed) {
                displaySize = `⚡ Compressed (${msg.file.compressedSize})`;
            }
            
            attachmentHtml = `
                <div class="file-attachment">
                    <i class="far fa-file-pdf file-icon"></i>
                    <div class="file-info">
                        <span class="file-name" title="${msg.file.name}">${msg.file.name}</span>
                        <span class="file-size">${displaySize}</span>
                    </div>
                    ${fileButtonHtml}
                </div>
            `;
        }
        
        const senderNameHtml = (chat.isGroup && !isSentByStudent) 
            ? `<span class="msg-sender-name">${msg.sender}</span>` 
            : '';
            
        msgWrapper.innerHTML = `
            ${senderNameHtml}
            <div class="chat-bubble">
                ${msg.text}
                ${attachmentHtml}
                <div class="msg-meta">
                    <span>${msg.time}</span>
                    ${isSentByStudent ? statusIcon : ''}
                </div>
            </div>
        `;
        
        chatMessagesContainer.appendChild(msgWrapper);
    });
    
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// Open active chat room
function openChatRoom(chatId) {
    state.activeChatId = chatId;
    const chat = state.chats[chatId];
    
    chatHeaderName.textContent = chat.name;
    chatHeaderSubtitle.textContent = chat.isBroadcast ? 'Zero-Rated Channel' : chat.subtitle;
    
    // Style virtual avatar
    chatHeaderAvatarPlaceholder.style.background = chat.avatarBg;
    chatHeaderAvatarPlaceholder.textContent = chat.avatarText;
    
    // Define status color classes
    chatHeaderStatusDot.className = 'status-dot';
    if (state.networkMode !== 'offline') {
        if (chat.status === 'online') chatHeaderStatusDot.classList.add('online');
        if (chat.status === 'mesh') chatHeaderStatusDot.classList.add('mesh');
        if (chat.status === 'offline') chatHeaderStatusDot.classList.add('offline');
    } else {
        chatHeaderStatusDot.classList.add('offline');
    }
    
    // Hide status dot if broadcast channel
    if (chat.isBroadcast) {
        chatHeaderStatusDot.style.display = 'none';
        chatCallVoiceBtn.style.display = 'none';
        chatCallVideoBtn.style.display = 'none';
        chatSummarizeBtn.style.display = 'flex';
    } else {
        chatHeaderStatusDot.style.display = 'block';
        chatCallVoiceBtn.style.display = 'flex';
        chatCallVideoBtn.style.display = 'flex';
        chatSummarizeBtn.style.display = 'none';
    }
    
    // Reset unread count
    chat.unread = 0;
    
    // Reset summary banner
    aiSummaryBanner.style.display = 'none';
    
    switchView('active-chat');
    renderActiveChatRoom();
}

// Send message from student chat bar
function sendStudentMessage() {
    const text = chatMessageInput.value.trim();
    if (!text || !state.activeChatId) return;
    
    const timestamp = getChatTimestamp();
    const chat = state.chats[state.activeChatId];
    
    let msgStatus = 'delivered';
    if (state.networkMode === 'offline') {
        msgStatus = 'pending';
    } else if (state.networkMode === 'mesh') {
        msgStatus = 'delivered'; // Delivered to adjacent mesh peer
    } else if (state.networkMode === 'data-free' || state.networkMode === 'wifi') {
        msgStatus = 'read';
    }
    
    const newMsg = {
        id: chat.messages.length + 1,
        sender: 'Student',
        text: text,
        time: timestamp,
        isSent: true,
        status: msgStatus,
        file: null
    };
    
    chat.messages.push(newMsg);
    chatMessageInput.value = '';
    renderActiveChatRoom();
    
    // Handle offline buffering
    if (state.networkMode === 'offline') {
        state.pendingSyncQueue.push({ chatId: chat.id, msgId: newMsg.id });
        addConsoleLog('cache', `Student offline. Message buffered in IndexedDB local queue. Outbox queue size: ${state.pendingSyncQueue.length}`);
    } else if (state.networkMode === 'mesh') {
        let relayLabel = state.isPremium ? 'Relaying packets' : 'Direct search';
        addConsoleLog('sync', `[Mesh Mode] Router found peer: Thabo. ${relayLabel}. Message sent over Bluetooth peer-to-peer. Hops: Student -> Thabo -> Campus Gateway.`);
    } else if (state.networkMode === 'data-free') {
        state.dataSavedMb += 0.05; // 50KB message payload
        updateWalletStats();
        addConsoleLog('network', `Zero-rated session data sent: 50 KB. Charged to business reverse billing contract.`);
    } else if (state.networkMode === 'wifi') {
        addConsoleLog('network', `Message sent over Campus Wi-Fi. Data cost: $0.00.`);
    }
    
    // Simulate interactive replies if student speaks to classmates
    if (!chat.isBroadcast && state.networkMode !== 'offline') {
        simulateChatReply(chat.id);
    }
}

// Simulated dynamic auto-reply after 2 seconds
function simulateChatReply(chatId) {
    setTimeout(() => {
        if (state.currentView === 'active-chat' && state.activeChatId === chatId && state.networkMode !== 'offline') {
            const chat = state.chats[chatId];
            let replyText = '';
            
            if (chatId === 'thabo') {
                replyText = 'Cool, I see it. Thanks for the quick info!';
            } else if (chatId === 'lerato') {
                replyText = 'Got it! The mesh network is working pretty well today in this lecture hall.';
            } else if (chatId === 'src_study') {
                replyText = 'Thanks for updating everyone! Keep posting lecture details here.';
            } else {
                replyText = 'Received. Let\'s coordinate at the library.';
            }
            
            const newMsg = {
                id: chat.messages.length + 1,
                sender: chatId === 'src_study' ? 'Lerato' : chat.name.split(' ')[0],
                text: replyText,
                time: getChatTimestamp(),
                isSent: false,
                file: null
            };
            
            chat.messages.push(newMsg);
            renderActiveChatRoom();
            
            if (state.networkMode === 'mesh') {
                addConsoleLog('sync', `[Mesh Mode] Received incoming reply from ${newMsg.sender} over local peer hop.`);
            } else if (state.networkMode === 'data-free') {
                state.dataSavedMb += 0.05;
                updateWalletStats();
                addConsoleLog('network', `Zero-rated packet received. MNO reverse-billed 50 KB.`);
            }
        }
    }, 2500);
}

// Simulate Network State Change
function handleNetworkChange(mode) {
    state.networkMode = mode;
    
    // Reset active buttons styling
    networkButtons.forEach(btn => {
        if (btn.dataset.network === mode) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Update Badge & Indicators
    dataModeBadge.className = 'data-badge';
    networkSignal.style.display = 'inline-block';
    networkWifi.style.display = 'none';
    
    switch (mode) {
        case 'data-free':
            dataModeBadge.classList.add('data-free');
            dataModeBadge.textContent = 'Data-Free';
            simMetricCost.textContent = 'Free (R 0.00 / MB)';
            simMetricCost.className = 'text-emerald';
            simMetricDelay.textContent = 'Instant (< 1s)';
            activeOperatorLabel.textContent = 'Vodacom / MTN';
            activeOperatorLabel.style.backgroundColor = '#E11D48';
            addConsoleLog('network', 'Network swapped to Data-Free (Zero-Rated). Student mobile balance will not be touched.');
            
            // Sync pending queue
            syncPendingMessages();
            break;
            
        case 'mesh':
            dataModeBadge.classList.add('data-mesh');
            dataModeBadge.textContent = 'Mesh Network';
            simMetricCost.textContent = 'Free (No SIM required)';
            simMetricCost.className = 'text-emerald';
            simMetricDelay.textContent = 'Delayed (5s - 5m)';
            activeOperatorLabel.textContent = 'Local Peer Grid';
            activeOperatorLabel.style.backgroundColor = '#6366F1';
            addConsoleLog('network', 'Network swapped to Bluetooth Mesh. Communication is peer-to-peer between students offline.');
            
            // Sync pending queue
            syncPendingMessages();
            break;
            
        case 'wifi':
            dataModeBadge.classList.add('data-wifi');
            dataModeBadge.textContent = 'Campus Wi-Fi';
            simMetricCost.textContent = 'Free Campus Network';
            simMetricCost.className = 'text-emerald';
            simMetricDelay.textContent = 'Instant (< 1s)';
            networkSignal.style.display = 'none';
            networkWifi.style.display = 'inline-block';
            activeOperatorLabel.textContent = 'Eduroam Wi-Fi';
            activeOperatorLabel.style.backgroundColor = '#06B6D4';
            addConsoleLog('network', 'Connected to Campus Free Wi-Fi. Initiating full background sync & large file downloads.');
            
            // Sync pending queue and resolve downloads waiting for Wi-Fi
            syncPendingMessages();
            processDownloadQueue();
            break;
            
        case 'offline':
            dataModeBadge.classList.add('data-offline');
            dataModeBadge.textContent = 'OFFLINE';
            simMetricCost.textContent = 'R 0.00 (No service)';
            simMetricCost.className = 'text-muted';
            simMetricDelay.textContent = 'Indefinite (Queued)';
            activeOperatorLabel.textContent = 'None';
            activeOperatorLabel.style.backgroundColor = '#4B5563';
            addConsoleLog('network', 'Disconnected from all cellular, mesh and Wi-Fi networks. Messaging offline buffering active.');
            break;
    }
    
    // Re-render UI views to update statuses
    if (state.currentView === 'chats') {
        renderChatsList();
    } else if (state.currentView === 'active-chat') {
        openChatRoom(state.activeChatId);
    }
}

// Synchronize messages accumulated offline
function syncPendingMessages() {
    if (state.pendingSyncQueue.length === 0) return;
    
    const count = state.pendingSyncQueue.length;
    addConsoleLog('sync', `Network connection recovered! Syncing ${count} pending messages from local storage queue...`);
    
    state.pendingSyncQueue.forEach(item => {
        const chat = state.chats[item.chatId];
        if (chat) {
            const msg = chat.messages.find(m => m.id === item.msgId);
            if (msg) {
                msg.status = 'read';
                if (state.networkMode === 'data-free') {
                    state.dataSavedMb += 0.05;
                }
            }
        }
    });
    
    state.pendingSyncQueue = [];
    updateWalletStats();
    
    if (state.currentView === 'active-chat') {
        renderActiveChatRoom();
    }
    
    addConsoleLog('sync', `All local student messages uploaded successfully. Outbox is clear.`);
}

// Lecturer sends a broadcast message to all students
function handleLecturerBroadcast(event) {
    event.preventDefault();
    
    const senderId = document.getElementById('broadcast-sender').value;
    const messageText = document.getElementById('broadcast-message').value.trim();
    const attachmentType = document.getElementById('broadcast-attachment').value;
    
    if (!messageText) return;
    
    const chat = state.chats[senderId];
    if (!chat) return;
    
    const timestamp = getChatTimestamp();
    addConsoleLog('system', `[Lecturer Panel] Broadcast message deployed to university student body.`);
    
    // File info calculation
    let fileObj = null;
    if (attachmentType !== 'none') {
        let originalSizeStr = '';
        let compressedSizeStr = '';
        let fileNameStr = '';
        let originalMb = 0;
        let compressedMb = 0;
        
        switch (attachmentType) {
            case 'pdf_timetable':
                fileNameStr = 'Timetable_Update_Q3.pdf';
                originalSizeStr = '4.8 MB';
                compressedSizeStr = '280 KB';
                originalMb = 4.8;
                compressedMb = 0.28;
                break;
            case 'ppt_chemistry':
                fileNameStr = 'Lecture_Notes_AtomicTheory.pdf';
                originalSizeStr = '15.2 MB';
                compressedSizeStr = '1.2 MB';
                originalMb = 15.2;
                compressedMb = 1.20;
                break;
            case 'jpg_notice':
                fileNameStr = 'SRC_MassMeeting_Notice.jpg';
                originalSizeStr = '2.1 MB';
                compressedSizeStr = '150 KB';
                originalMb = 2.1;
                compressedMb = 0.15;
                break;
        }
        
        // Compression is ONLY active for Premium members
        const isCompressionApplied = state.isPremium && state.compressImages;
        
        fileObj = {
            name: fileNameStr,
            size: originalSizeStr,
            originalSizeMb: originalMb,
            compressedSize: compressedSizeStr,
            compressedSizeMb: compressedMb,
            isCompressed: isCompressionApplied,
            isDownloaded: false,
            isDownloading: false
        };
        
        addConsoleLog('cache', `Server-Side: Auto-compressing document '${fileNameStr}' for low bandwidth...`);
        if (isCompressionApplied) {
            addConsoleLog('cache', `Success: Downscaled resources. Size shrunk from ${originalSizeStr} to ${compressedSizeStr} (${Math.round((1 - compressedMb/originalMb)*100)}% savings)`);
        } else {
            let reason = !state.isPremium ? 'Compression locked (requires Premium Plan)' : 'Compression disabled in settings';
            addConsoleLog('cache', `Auto-compression skipped: ${reason}. Broadcasting original ${originalSizeStr} file.`);
        }
    }
    
    // Append message to lecturer chat
    const newMsg = {
        id: chat.messages.length + 1,
        sender: senderId === 'prof_ndlovu' ? 'PN' : (senderId === 'dr_smith' ? 'DS' : 'REG'),
        text: messageText,
        time: timestamp,
        isSent: false,
        file: fileObj
    };
    
    chat.messages.push(newMsg);
    
    // If the student has this view closed, show unread count
    if (state.currentView !== 'active-chat' || state.activeChatId !== senderId) {
        chat.unread++;
    }
    
    // Handle Offline SMS Fallback routing (PREMIUM ONLY)
    if (state.networkMode === 'offline') {
        if (state.isPremium) {
            triggerSMSFallback(chat.name.split(' (')[0], messageText);
        } else {
            addConsoleLog('error', `Offline student detected. Delivery suspended. SMS Fallback is locked to Premium Tier.`);
        }
    } else if (state.networkMode === 'data-free') {
        const isCompressionApplied = state.isPremium && state.compressImages;
        const payloadSize = fileObj ? (isCompressionApplied ? fileObj.compressedSizeMb : fileObj.originalSizeMb) : 0.05;
        state.dataSavedMb += payloadSize;
        updateWalletStats();
        addConsoleLog('network', `Delivered over Data-Free. MNO billed ${payloadSize.toFixed(2)} MB to university reverse bill.`);
        
        // Auto-download rules
        if (fileObj) {
            if (state.wifiOnlyDownload) {
                state.downloadQueue.push({ chatId: senderId, msgId: newMsg.id });
                addConsoleLog('cache', `Wi-Fi Only rule blocks download. File queued until student connects to Campus Wi-Fi.`);
            } else {
                // Auto-downloads on zero-rated
                simulateFileDownload(senderId, newMsg.id, true);
            }
        }
    } else if (state.networkMode === 'wifi') {
        addConsoleLog('network', `Delivered over Campus Wi-Fi. Direct sync.`);
        if (fileObj) {
            simulateFileDownload(senderId, newMsg.id, true);
        }
    } else if (state.networkMode === 'mesh') {
        addConsoleLog('sync', `Lecturer broadcast injected into campus mesh system. Propagating nodes...`);
        if (fileObj) {
            state.downloadQueue.push({ chatId: senderId, msgId: newMsg.id });
            addConsoleLog('cache', `Mesh bandwidth capped. File holds in queue until fast Wi-Fi connection is available.`);
        }
    }
    
    // Reset form field
    document.getElementById('broadcast-message').value = '';
    document.getElementById('broadcast-attachment').value = 'none';
    
    // Refresh display
    if (state.currentView === 'chats') {
        renderChatsList();
    } else if (state.currentView === 'active-chat' && state.activeChatId === senderId) {
        renderActiveChatRoom();
    }
}

// Trigger simulated SMS fallback alert
function triggerSMSFallback(sender, text) {
    smsSenderTitle.textContent = sender;
    smsTextContent.textContent = text.length > 80 ? text.substring(0, 80) + '...' : text;
    
    smsFallbackPopup.style.display = 'flex';
    addConsoleLog('sync', `[SMS Fallback] Urgent announcement routed offline via cellular SMS network successfully.`);
    
    // Automatically hide after 5 seconds
    setTimeout(() => {
        smsFallbackPopup.style.display = 'none';
    }, 5000);
}

// Download file simulator (respects network constraints)
function simulateFileDownload(chatId, msgId, isAuto = false) {
    const chat = state.chats[chatId];
    if (!chat) return;
    
    const msg = chat.messages.find(m => m.id === msgId);
    if (!msg || !msg.file || msg.file.isDownloaded || msg.file.isDownloading) return;
    
    const file = msg.file;
    const isOffline = state.networkMode === 'offline';
    const isDataFreeWifiOnly = state.networkMode === 'data-free' && state.wifiOnlyDownload;
    const isMesh = state.networkMode === 'mesh';
    
    // Intercept if student triggers manually but has no network or is on zero-rated but wi-fi only setting is active
    if (!isAuto && (isOffline || isDataFreeWifiOnly || isMesh)) {
        let reason = '';
        if (isOffline) reason = 'phone is completely offline';
        else if (isMesh) reason = 'mesh network bandwidth is reserved for text only';
        else reason = 'app settings restrict large downloads to Campus Wi-Fi';
        
        alert(`Download suspended: ${reason}. This file has been added to your offline download queue and will download automatically when you connect to Free Campus Wi-Fi.`);
        
        if (!state.downloadQueue.some(item => item.msgId === msgId)) {
            state.downloadQueue.push({ chatId, msgId });
        }
        return;
    }
    
    // Start download simulation
    file.isDownloading = true;
    if (state.currentView === 'active-chat' && state.activeChatId === chatId) {
        renderActiveChatRoom();
    }
    
    addConsoleLog('cache', `[CACHE] Downloading file '${file.name}' (${file.isCompressed ? file.compressedSize : file.size})...`);
    
    setTimeout(() => {
        file.isDownloading = false;
        file.isDownloaded = true;
        
        const downloadedSize = file.isCompressed ? file.compressedSizeMb : file.originalSizeMb;
        state.cacheUsedMb += downloadedSize;
        
        if (state.networkMode === 'data-free' && !state.wifiOnlyDownload) {
            state.dataSavedMb += downloadedSize;
        }
        
        updateWalletStats();
        
        if (state.currentView === 'active-chat' && state.activeChatId === chatId) {
            renderActiveChatRoom();
        }
        
        addConsoleLog('cache', `[CACHE] Saved '${file.name}' to local persistent memory. Available offline.`);
    }, 2000);
}

// Process pending background downloads when campus Wi-Fi recovers
function processDownloadQueue() {
    if (state.downloadQueue.length === 0) return;
    
    addConsoleLog('sync', `[Wi-Fi Sync] Initiating automatic downloads for ${state.downloadQueue.length} files in background queue...`);
    
    // Copy queue, clear active queue
    const queue = [...state.downloadQueue];
    state.downloadQueue = [];
    
    queue.forEach(item => {
        simulateFileDownload(item.chatId, item.msgId, true);
    });
}

// Clear all simulated downloaded files
function clearSimulatedCache() {
    Object.values(state.chats).forEach(chat => {
        chat.messages.forEach(msg => {
            if (msg.file) {
                msg.file.isDownloaded = false;
                msg.file.isDownloading = false;
            }
        });
    });
    
    state.cacheUsedMb = 0;
    state.downloadQueue = [];
    updateWalletStats();
    addConsoleLog('cache', `[CACHE] Cleared local storage cache. All documents offloaded.`);
    
    if (state.currentView === 'active-chat') {
        renderActiveChatRoom();
    }
}

// --- Premium & Call Controls ---

// Toggle Account Status to Premium
function enablePremiumStatus() {
    state.isPremium = true;
    
    // Update Badges
    tierBadge.textContent = 'PREMIUM TIER';
    tierBadge.className = 'badge badge-gold';
    premiumCrown.style.display = 'inline-block';
    
    // Hide upgrade promos
    walletPremiumPromo.style.display = 'none';
    hubPremiumLock.style.display = 'none';
    
    // Unlock advanced compress setting
    settingCompressImages.removeAttribute('disabled');
    settingCompressImages.closest('.setting-row').classList.remove('locked-setting');
    
    // Update Wallet Card styling
    const wCard = document.querySelector('.wallet-card');
    wCard.classList.add('premium-active');
    
    addConsoleLog('system', `Billing confirmed. Account upgraded to Premium Plan (R29/mo). All advanced tools unlocked.`);
    
    // Hide active modals
    premiumUpgradeModal.style.display = 'none';
    
    // Redraw list if chats view is open
    if (state.currentView === 'chats') {
        renderChatsList();
    }
}

// Display Premium Upgrade pop-up
function showPremiumUpgradeModal() {
    premiumUpgradeModal.style.display = 'flex';
}

function hidePremiumUpgradeModal() {
    premiumUpgradeModal.style.display = 'none';
}

// Trigger Voice/Video Call
function startSimulatedCall(callType) {
    if (!state.isPremium) {
        showPremiumUpgradeModal();
        return;
    }
    
    if (state.networkMode === 'offline') {
        alert('Call Failed: Cannot call while offline.');
        return;
    }
    
    const contact = state.chats[state.activeChatId];
    if (!contact) return;
    
    // Init calling panel details
    callContactName.textContent = contact.name;
    callAvatarPlaceholder.textContent = contact.avatarText;
    callAvatarPlaceholder.style.background = contact.avatarBg;
    callStatus.textContent = 'Ringing...';
    callDuration.style.display = 'none';
    videoFeedContainer.style.display = 'none';
    
    // If video call
    if (callType === 'video') {
        videoFeedContainer.style.display = 'flex';
    }
    
    // Slide up Call overlay
    callOverlay.style.display = 'flex';
    addConsoleLog('network', `[VOIP] Initializing zero-rated WebRTC connection stream... Type: ${callType.toUpperCase()}`);
    
    // Simulate connection delay
    setTimeout(() => {
        callStatus.textContent = 'CONNECTED';
        callDuration.style.display = 'block';
        
        // Start duration timer
        state.callDurationSeconds = 0;
        callDuration.textContent = '00:00';
        
        state.activeCallInterval = setInterval(() => {
            state.callDurationSeconds++;
            const mins = Math.floor(state.callDurationSeconds / 60).toString().padStart(2, '0');
            const secs = (state.callDurationSeconds % 60).toString().padStart(2, '0');
            callDuration.textContent = `${mins}:${secs}`;
            
            // Accumulate mock call zero-rated data (approx 200kb/s video, 30kb/s audio)
            const addedMb = callType === 'video' ? 0.2 : 0.03;
            state.dataSavedMb += addedMb;
            
            if (state.callDurationSeconds % 10 === 0) {
                updateWalletStats();
                addConsoleLog('network', `[VOIP] Zero-rated call stream active. Saved data: ${state.dataSavedMb.toFixed(2)} MB total. Reverse-billed to sponsor.`);
            }
        }, 1000);
        
    }, 2000);
}

// End Ongoing Call
function endSimulatedCall() {
    if (state.activeCallInterval) {
        clearInterval(state.activeCallInterval);
        state.activeCallInterval = null;
    }
    
    callOverlay.style.display = 'none';
    addConsoleLog('network', `[VOIP] Call ended. Duration: ${state.callDurationSeconds}s. All stream tunnels closed.`);
}

// Trigger AI announcement summarizer
function triggerAISummarizer() {
    if (!state.isPremium) {
        showPremiumUpgradeModal();
        return;
    }
    
    const sender = state.activeChatId;
    let summaryHtml = '';
    
    if (sender === 'prof_ndlovu') {
        summaryHtml = `
            <strong>🧪 Key Lecture Updates:</strong>
            <ul>
                <li><strong>Event:</strong> Chemistry 101 Practical Test</li>
                <li><strong>Timing:</strong> Tomorrow morning at <strong>08:00 AM</strong>.</li>
                <li><strong>Venue:</strong> Laboratory 3.</li>
                <li><strong>Action Item:</strong> Revise <strong>Chapter 4</strong> before entering.</li>
            </ul>
        `;
    } else if (sender === 'dr_smith') {
        summaryHtml = `
            <strong>📐 Timetable & Revision Summary:</strong>
            <ul>
                <li><strong>Schedule:</strong> Math 202 class is rescheduled to <strong>11:30 AM</strong> tomorrow.</li>
                <li><strong>Resources:</strong> Download the uploaded solved guide to study for next week's exam.</li>
            </ul>
        `;
    } else {
        summaryHtml = `<p>No structured announcements found in this channel to compile.</p>`;
    }
    
    aiSummaryBody.innerHTML = summaryHtml;
    aiSummaryBanner.style.display = 'flex';
    addConsoleLog('system', `[AI Summary] Compiled announcement thread details using local mobile LLM agent.`);
}

// Generate Media Kit preview in Hub
function generateStudentPortfolio() {
    portfolioResult.style.display = 'block';
    addConsoleLog('system', `[CV Builder] Compiled academic records and verified enrollment badge. Media kit ready to export.`);
}


// --- Event Listeners Bindings ---

// Header / Navigation Actions
openWalletBtn.addEventListener('click', () => {
    updateWalletStats();
    switchView('wallet');
});

chatBackBtn.addEventListener('click', () => {
    switchView('chats');
    state.activeChatId = null;
});

walletBackBtn.addEventListener('click', () => {
    switchView('chats');
});

hubBackBtn.addEventListener('click', () => {
    switchView('chats');
});

// Chat Send Elements
chatSendBtn.addEventListener('click', sendStudentMessage);
chatMessageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        sendStudentMessage();
    }
});

chatAttachBtn.addEventListener('click', () => {
    if (state.networkMode === 'offline') {
        alert('Cannot send files. Your device is currently offline.');
        return;
    }
    
    // Simulate student sending homework
    const timestamp = getChatTimestamp();
    const chat = state.chats[state.activeChatId];
    if (!chat) return;
    
    const fileName = 'My_Assignment_Draft.pdf';
    const originalMb = 2.4;
    const compressedMb = 0.24;
    
    // Image compression toggle is locked behind Premium or requires setting checked
    const isCompressionActive = state.isPremium && state.compressImages;
    
    const fileObj = {
        name: fileName,
        size: '2.4 MB',
        originalSizeMb: originalMb,
        compressedSize: '240 KB',
        compressedSizeMb: compressedMb,
        isCompressed: isCompressionActive,
        isDownloaded: true,
        isDownloading: false
    };
    
    if (isCompressionActive) {
        addConsoleLog('cache', `Compressing attachment '${fileName}'... Saved 90% space.`);
    } else {
        addConsoleLog('cache', `File uploaded uncompressed (Aggressive compression locked on Free Tier).`);
    }
    
    const newMsg = {
        id: chat.messages.length + 1,
        sender: 'Student',
        text: 'Here is my assignment draft to look over.',
        time: timestamp,
        isSent: true,
        status: state.networkMode === 'mesh' ? 'delivered' : 'read',
        file: fileObj
    };
    
    chat.messages.push(newMsg);
    renderActiveChatRoom();
    
    const uploadedSize = isCompressionActive ? compressedMb : originalMb;
    
    if (state.networkMode === 'data-free') {
        state.dataSavedMb += uploadedSize;
        updateWalletStats();
        addConsoleLog('network', `Zero-rated file transfer sent. Billed ${uploadedSize.toFixed(2)} MB to server reverse payment contract.`);
    } else if (state.networkMode === 'mesh') {
        addConsoleLog('sync', `[Mesh Router] Routing attachment '${fileName}' through adjacent student node...`);
    }
});

// Premium call buttons trigger
chatCallVoiceBtn.addEventListener('click', () => startSimulatedCall('audio'));
chatCallVideoBtn.addEventListener('click', () => startSimulatedCall('video'));
chatSummarizeBtn.addEventListener('click', triggerAISummarizer);
btnCloseSummary.addEventListener('click', () => {
    aiSummaryBanner.style.display = 'none';
});

// Modal button binders
btnUpgradeWallet.addEventListener('click', showPremiumUpgradeModal);
btnUpgradeHub.addEventListener('click', showPremiumUpgradeModal);
btnUpgradeCancelBar.addEventListener('click', hidePremiumUpgradeModal);
btnUpgradeCancel.addEventListener('click', hidePremiumUpgradeModal);
btnUpgradeConfirm.addEventListener('click', enablePremiumStatus);

// Hangup button call overlay
btnHangup.addEventListener('click', endSimulatedCall);

// Portfolio Builder action
btnBuildPortfolio.addEventListener('click', generateStudentPortfolio);

// Network buttons configuration
networkButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        handleNetworkChange(btn.dataset.network);
    });
});

// Broadcast Form Submission
broadcastForm.addEventListener('submit', handleLecturerBroadcast);

// Settings Switches
settingWifiOnly.addEventListener('change', (e) => {
    state.wifiOnlyDownload = e.target.checked;
    addConsoleLog('system', `Settings updated: Wi-Fi Only Downloads: ${state.wifiOnlyDownload ? 'Enabled' : 'Disabled'}`);
    
    // If disabled and we are on data-free, automatically process queue
    if (!state.wifiOnlyDownload && state.networkMode === 'data-free') {
        processDownloadQueue();
    }
});

settingCompressImages.addEventListener('change', (e) => {
    state.compressImages = e.target.checked;
    addConsoleLog('system', `Settings updated: Image Compression: ${state.compressImages ? 'Enabled' : 'Disabled'}`);
});

btnClearCache.addEventListener('click', clearSimulatedCache);

btnClearLogs.addEventListener('click', () => {
    consoleLogsContainer.innerHTML = `<div class="log-entry system"><span class="log-time">[${new Date().toLocaleTimeString([], { hour12: false })}]</span> [SYSTEM] Technical console cleared.</div>`;
});

// --- Initialize App ---
function init() {
    // Dynamic Clock in status bar
    setInterval(() => {
        const timeBadge = document.getElementById('status-time');
        if (timeBadge) {
            const now = new Date();
            timeBadge.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        }
    }, 1000);
    
    // Tab filtering trigger
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.tab;
            if (filter === 'hub') {
                switchView('hub');
            } else {
                switchView('chats');
                filterChatsList(filter);
            }
        });
    });
    
    function filterChatsList(filter) {
        const items = chatsListContainer.querySelectorAll('.chat-item');
        items.forEach(item => {
            const chatId = item.dataset.id;
            const chat = state.chats[chatId];
            
            if (filter === 'all') {
                item.style.display = 'flex';
            } else if (filter === 'broadcasts' && chat.isBroadcast) {
                item.style.display = 'flex';
            } else if (filter === 'groups' && chat.isGroup) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Default view
    switchView('chats');
    updateWalletStats();
}

// Run initializer
init();
