import React, { memo, useState, useRef, useEffect, useCallback } from 'react';
import { MessageSquare, Search, Send, ArrowLeft, Megaphone, X } from 'lucide-react';
import useMessages from './useMessages';
import { sendAlert } from '../shared/services/messageService';
import S from './MessagesStyle';

const formatTime = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return 'Today';
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
};

const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

const Messages = memo(() => {
  const h = useMessages();
  const messagesEndRef = useRef(null);
  const [composeSubject, setComposeSubject] = useState('');
  const [composeMessage, setComposeMessage] = useState('');
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const activeContact = h.contacts.find(c => c.userId === h.activeThread)
    || h.threads.find(t => t.peerId === h.activeThread);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [h.messages]);

  const handleSend = useCallback(async () => {
    if (!composeMessage.trim() || !h.activeThread) return;
    const contact = h.contacts.find(c => c.userId === h.activeThread);
    const thread = h.threads.find(t => t.peerId === h.activeThread);
    const receiverName = contact?.name || thread?.peerName || 'Unknown';
    const receiverRole = contact?.role || thread?.peerRole || 'trainer';
    const sent = await h.send(h.activeThread, receiverName, receiverRole, composeSubject, composeMessage);
    if (sent) {
      setComposeMessage('');
      setComposeSubject('');
    }
  }, [composeMessage, composeSubject, h]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleSelectThread = useCallback((peerId) => {
    h.openThread(peerId);
    setMobileShowChat(true);
  }, [h]);

  const handleBack = useCallback(() => {
    setMobileShowChat(false);
    h.openThread(null);
  }, [h]);

  const isTrainer = h.role === 'staff' || h.role === 'trainer';

  const [alertOpen, setAlertOpen] = useState(false);
  const [alertSubject, setAlertSubject] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSending, setAlertSending] = useState(false);

  const handleSendAlert = useCallback(async () => {
    if (!alertMessage.trim()) return;
    const studentIds = h.contacts.map(c => c.userId).filter(Boolean);
    if (studentIds.length === 0) {
      alert('No students available to broadcast to.');
      return;
    }
    setAlertSending(true);
    try {
      const res = await sendAlert({
        senderId: h.currentUser?.userId,
        senderName: h.currentUser?.name || 'Trainer',
        senderRole: 'trainer',
        subject: alertSubject || 'Alert',
        message: alertMessage.trim(),
        studentIds,
      });
      if (res?.success) {
        alert(`Alert sent to ${studentIds.length} student(s).`);
        setAlertOpen(false);
        setAlertSubject('');
        setAlertMessage('');
      } else {
        alert(res?.message || 'Failed to send alert.');
      }
    } catch {
      alert('Failed to send alert.');
    }
    setAlertSending(false);
  }, [alertMessage, alertSubject, h]);

  const allItems = isTrainer ? h.contacts : [...h.contacts, ...h.threads.filter(t => !h.contacts.find(c => c.userId === t.peerId))];

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <MessageSquare size={12} style={{ marginRight: '4px' }} /> {isTrainer ? 'STUDENT MESSAGING' : 'MENTOR MESSAGING'}
          </div>
          <h1 className="page-title">
            Messages <span style={{ color: 'var(--primary-blue)' }}>&</span> Communication
          </h1>
        </div>
        {isTrainer && (
          <button style={S.alertBtn} onClick={() => setAlertOpen(true)}>
            <Megaphone size={14} style={{ marginRight: '6px' }} /> Broadcast Alert
          </button>
        )}
      </div>

      {alertOpen && (
        <div style={S.modalOverlay} onClick={() => !alertSending && setAlertOpen(false)}>
          <div style={S.modal} onClick={(e) => e.stopPropagation()}>
            <div style={S.modalHeader}>
              <span style={{ fontWeight: 'bold', fontSize: '13px' }}>
                <Megaphone size={13} style={{ marginRight: '6px', color: '#f97316' }} />
                Broadcast Alert to {h.contacts.length} Student(s)
              </span>
              <button style={S.modalClose} onClick={() => setAlertOpen(false)} disabled={alertSending}>
                <X size={16} />
              </button>
            </div>
            <div style={S.modalBody}>
              <input
                style={S.modalInput}
                placeholder="Subject (defaults to Alert)"
                value={alertSubject}
                onChange={(e) => setAlertSubject(e.target.value)}
                disabled={alertSending}
              />
              <textarea
                style={{ ...S.modalInput, minHeight: '100px', resize: 'vertical' }}
                placeholder="Type your alert message to all assigned students..."
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                disabled={alertSending}
              />
              <button
                style={S.alertSendBtn(!alertMessage.trim() || alertSending)}
                onClick={handleSendAlert}
                disabled={!alertMessage.trim() || alertSending}
              >
                <Send size={13} style={{ marginRight: '6px' }} />
                {alertSending ? 'Sending...' : `Send Alert (${h.contacts.length})`}
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={S.page}>
        {/* Thread/Contact sidebar */}
        <div style={{ ...S.sidebar, display: mobileShowChat ? 'none' : 'flex' }}>
          <div style={S.sidebarHeader}>
            <h3 style={S.sidebarTitle}>{isTrainer ? 'Students' : 'My Trainer'}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={14} color="#64748b" />
              <input
                style={S.searchBox}
                placeholder="Search..."
                value={h.searchTerm}
                onChange={(e) => h.setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div style={S.threadList}>
            {allItems.length === 0 && (
              <div style={S.emptyState}>
                <div style={S.emptyIcon}>💬</div>
                <p style={S.emptyTitle}>{isTrainer ? 'No students assigned' : 'No trainer assigned'}</p>
                <p style={S.emptyDesc}>
                  {isTrainer
                    ? 'Assign students to your department to start messaging.'
                    : 'Contact your administrator to get a trainer assigned.'}
                </p>
              </div>
            )}
            {allItems.map((item) => {
              const peerId = item.userId || item.peerId;
              const isActive = h.activeThread === peerId;
              const hasUnread = (item.unreadCount || 0) > 0;
              return (
                <div
                  key={peerId}
                  style={S.threadItem(isActive)}
                  onClick={() => handleSelectThread(peerId)}
                >
                  <div style={S.avatar(hasUnread)}>{getInitials(item.name || item.peerName)}</div>
                  <div style={S.threadInfo}>
                    <p style={S.threadName(hasUnread)}>{item.name || item.peerName}</p>
                    <div style={S.threadRole}>{isTrainer ? 'Student' : 'Trainer'}</div>
                    {item.lastMessage && (
                      <p style={S.threadPreview(hasUnread)}>{item.lastMessage}</p>
                    )}
                  </div>
                  <div style={S.threadMeta}>
                    {item.lastMessageAt && (
                      <span style={S.threadTime}>{formatTime(item.lastMessageAt)}</span>
                    )}
                    {hasUnread && (
                      <span style={S.unreadBadge}>{item.unreadCount}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat area */}
        <div style={{ ...S.chatArea, display: !mobileShowChat && !h.activeThread ? 'none' : 'flex' }}>
          {!h.activeThread ? (
            <div style={S.emptyState}>
              <div style={S.emptyIcon}>📨</div>
              <p style={S.emptyTitle}>Select a conversation</p>
              <p style={S.emptyDesc}>
                {isTrainer
                  ? 'Choose a student from the list to start messaging.'
                  : 'Click on your trainer to send a message.'}
              </p>
            </div>
          ) : (
            <>
              <div style={S.chatHeader}>
                <button
                  onClick={handleBack}
                  style={{ background: 'none', border: 'none', color: 'var(--primary-blue)', cursor: 'pointer', padding: '4px', display: 'none' }}
                  className="mobile-back-btn"
                >
                  <ArrowLeft size={20} />
                </button>
                <div style={S.chatHeaderAvatar}>
                  {getInitials(activeContact?.name || activeContact?.peerName)}
                </div>
                <div>
                  <div style={S.chatHeaderName}>{activeContact?.name || activeContact?.peerName}</div>
                  <div style={S.chatHeaderRole}>{isTrainer ? 'Student' : 'Trainer'}</div>
                </div>
              </div>

              <div style={S.messagesContainer}>
                {h.messages.length === 0 ? (
                  <div style={S.noMessages}>No messages yet. Start the conversation!</div>
                ) : (
                  h.messages.map((msg, idx) => {
                    const isOwn = msg.senderId === h.currentUser?.userId;
                    const showDate = idx === 0 || formatDate(msg.createdAt) !== formatDate(h.messages[idx - 1]?.createdAt);
                    return (
                      <React.Fragment key={msg.messageId || idx}>
                        {showDate && (
                          <div style={S.dateSeparator}>
                            <div style={S.dateSepLine} />
                            <span style={S.dateSepText}>{formatDate(msg.createdAt)}</span>
                          </div>
                        )}
                        <div style={S.messageBubble(isOwn)}>
                          {msg.subject && <div style={S.messageSubject}>{msg.subject}</div>}
                          <p style={S.messageText}>{msg.message}</p>
                          <div style={S.messageTime(isOwn)}>{formatTime(msg.createdAt)}</div>
                        </div>
                      </React.Fragment>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              <div style={S.composeBar}>
                <input
                  style={S.subjectInput}
                  placeholder="Subject (optional)"
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                />
                <div style={S.composeRow}>
                  <textarea
                    style={S.messageInput}
                    placeholder="Type your message..."
                    value={composeMessage}
                    onChange={(e) => setComposeMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    rows={1}
                  />
                  <button
                    style={S.sendBtn(!composeMessage.trim() || h.sending)}
                    onClick={handleSend}
                    disabled={!composeMessage.trim() || h.sending}
                  >
                    <Send size={14} /> {h.sending ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-back-btn { display: block !important; }
        }
      `}</style>
    </div>
  );
});

Messages.displayName = 'Messages';

export default Messages;
