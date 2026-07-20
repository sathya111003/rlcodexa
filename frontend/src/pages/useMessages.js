import { useState, useEffect, useCallback, useContext } from 'react';
import { AuthContext } from '../context';
import {
  sendMessage,
  fetchThreads,
  fetchThread,
  markThreadRead,
  fetchTrainerStudents,
  fetchStudentTrainer,
} from '../shared/services/messageService';

const useMessages = () => {
  const { currentUser, isOnline } = useContext(AuthContext);

  const [threads, setThreads] = useState([]);
  const [activeThread, setActiveThread] = useState(null);
  const [messages, setMessages] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const userId = currentUser?.userId;

  const loadThreads = useCallback(async () => {
    if (!isOnline || !userId) return;
    try {
      setLoading(true);
      const data = await fetchThreads(userId);
      if (data?.success) setThreads(data.threads || []);
    } catch { /* ignore */ }
    finally { setLoading(false); }
  }, [isOnline, userId]);

  const loadContacts = useCallback(async () => {
    if (!isOnline || !userId) return;
    const userRole = currentUser?.role;
    try {
      if (userRole === 'student') {
        const sid = currentUser?.id || currentUser?.studentId;
        if (sid) {
          const data = await fetchStudentTrainer(sid);
          if (data?.success && data.trainer) setContacts([data.trainer]);
        }
      } else if (userRole === 'staff' || userRole === 'trainer') {
        const tid = currentUser?.trainerId;
        if (tid) {
          const data = await fetchTrainerStudents(tid);
          if (data?.success) setContacts(data.students || []);
        }
      }
    } catch { /* ignore */ }
  }, [isOnline, userId, currentUser]);

  useEffect(() => {
    loadThreads();
    loadContacts();
  }, [loadThreads, loadContacts]);

  const openThread = useCallback(async (peerId) => {
    setActiveThread(peerId);
    if (!isOnline || !userId) return;
    try {
      const data = await fetchThread(userId, peerId);
      if (data?.success) {
        setMessages(data.messages || []);
        await markThreadRead(userId, peerId);
        setThreads(prev => prev.map(t =>
          t.peerId === peerId ? { ...t, unreadCount: 0 } : t
        ));
      }
    } catch { /* ignore */ }
  }, [isOnline, userId]);

  const send = useCallback(async (receiverId, receiverName, receiverRole, subject, messageText) => {
    if (!isOnline || !userId || !messageText.trim()) return false;
    setSending(true);
    try {
      const senderName = currentUser?.name || 'Unknown';
      const data = await sendMessage({
        senderId: userId,
        senderName,
        senderRole: currentUser?.role === 'staff' ? 'trainer' : currentUser?.role,
        receiverId,
        receiverName,
        receiverRole,
        subject: subject || '',
        message: messageText.trim()
      });
      if (data?.success) {
        const newMsg = {
          messageId: data.data?.messageId || 'MSG' + Date.now(),
          senderId: userId,
          receiverId,
          subject: subject || '',
          message: messageText.trim(),
          isRead: false,
          createdAt: new Date().toISOString()
        };
        setMessages(prev => [...prev, newMsg]);
        setThreads(prev => {
          const existing = prev.find(t => t.peerId === receiverId);
          if (existing) {
            return prev.map(t => t.peerId === receiverId ? {
              ...t,
              lastMessage: messageText.trim(),
              lastMessageAt: new Date().toISOString(),
              totalMessages: t.totalMessages + 1
            } : t).sort((a, b) => new Date(b.lastMessageAt) - new Date(a.lastMessageAt));
          }
          return [{
            threadId: [userId, receiverId].sort().join('_'),
            peerId: receiverId,
            peerName: receiverName,
            peerRole: receiverRole,
            lastMessage: messageText.trim(),
            lastMessageAt: new Date().toISOString(),
            unreadCount: 0,
            totalMessages: 1
          }, ...prev];
        });
        return true;
      }
      return false;
    } catch { return false; }
    finally { setSending(false); }
  }, [isOnline, userId, currentUser]);

  const filteredThreads = threads.filter(t =>
    !searchTerm || t.peerName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredContacts = contacts.filter(c =>
    !searchTerm || c.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const contactsWithThread = filteredContacts.map(c => {
    const thread = threads.find(t => t.peerId === c.userId);
    return {
      ...c,
      hasThread: !!thread,
      lastMessage: thread?.lastMessage || '',
      lastMessageAt: thread?.lastMessageAt || '',
      unreadCount: thread?.unreadCount || 0,
    };
  });

  return {
    currentUser,
    role: currentUser?.role,
    threads: filteredThreads,
    contacts: contactsWithThread,
    activeThread,
    messages,
    loading,
    sending,
    searchTerm,
    setSearchTerm,
    openThread,
    send,
    refreshThreads: loadThreads,
  };
};

export default useMessages;
