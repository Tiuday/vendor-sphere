import { create } from 'zustand';
import type { Message, Conversation, Vendor } from '../types';

interface ChatState {
  isOpen: boolean;
  activeConversation: Conversation | null;
  messages: Message[];
  vendor: Vendor | null;
  isTyping: boolean;
  unreadCount: number;
  openChat: (vendor: Vendor, conversationId?: string) => void;
  closeChat: () => void;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setTyping: (typing: boolean) => void;
  markRead: () => void;
  setUnread: (count: number) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  isOpen: false,
  activeConversation: null,
  messages: [],
  vendor: null,
  isTyping: false,
  unreadCount: 0,
  openChat: (vendor, conversationId) =>
    set({
      isOpen: true,
      vendor,
      activeConversation: conversationId ? { id: conversationId, vendorId: vendor.id, userId: '', createdAt: '' } : null,
    }),
  closeChat: () => set({ isOpen: false }),
  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  setMessages: (messages) => set({ messages }),
  setTyping: (isTyping) => set({ isTyping }),
  markRead: () => set({ unreadCount: 0 }),
  setUnread: (unreadCount) => set({ unreadCount }),
}));
