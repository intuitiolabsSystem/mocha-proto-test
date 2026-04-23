'use client'
import { useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { DemoBanner } from '@/components/layout/DemoBanner'
import { threads, members } from '@/lib/seed-data'
import type { Thread } from '@/types'

export default function MessagesPage() {
  const [activeThread, setActiveThread] = useState<Thread>(threads[0])
  const [reply, setReply] = useState('')
  const [threadMessages, setThreadMessages] = useState(threads)

  function handleSend() {
    if (!reply.trim()) return
    const newMsg = {
      id: `msg-new-${Date.now()}`,
      senderId: 'member-001',
      content: reply,
      timestamp: 'Just now',
      read: true,
    }
    const updated = threadMessages.map(t =>
      t.id === activeThread.id ? { ...t, messages: [...t.messages, newMsg] } : t
    )
    setThreadMessages(updated)
    setActiveThread({ ...activeThread, messages: [...activeThread.messages, newMsg] })
    setReply('')
  }

  return (
    <div className="min-h-screen bg-mocha-bg">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h1 className="font-heading text-2xl font-semibold mb-4">Messages</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 h-[600px]">

          {/* Thread list */}
          <div className="card p-0 overflow-hidden flex flex-col">
            {threadMessages.map(thread => {
              const participant = members.find(m => m.id === thread.participantId)!
              const lastMsg = thread.messages[thread.messages.length - 1]
              const hasUnread = thread.messages.some(m => !m.read && m.senderId !== 'member-001')
              return (
                <button
                  key={thread.id}
                  onClick={() => setActiveThread(thread)}
                  className={`flex items-center gap-3 p-4 text-left border-b border-mocha-border hover:bg-mocha-elevated transition-colors ${activeThread.id === thread.id ? 'bg-mocha-elevated' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <img src={participant.avatar} alt={participant.name} className="w-10 h-10 rounded-full object-cover" />
                    {hasUnread && <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-mocha-accent rounded-full border-2 border-mocha-surface" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{participant.name}</p>
                    <p className="text-xs text-mocha-textMuted truncate">{lastMsg.content}</p>
                    <p className="text-xs text-mocha-textMuted">{lastMsg.timestamp}</p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active thread */}
          <div className="sm:col-span-2 card p-0 flex flex-col overflow-hidden">
            {/* Header */}
            {(() => {
              const participant = members.find(m => m.id === activeThread.participantId)!
              return (
                <div className="flex items-center gap-3 p-4 border-b border-mocha-border">
                  <img src={participant.avatar} alt={participant.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sm">{participant.name}</p>
                    <p className="text-xs text-mocha-textMuted">{participant.title}</p>
                  </div>
                </div>
              )
            })()}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {activeThread.messages.map(msg => {
                const isMe = msg.senderId === 'member-001'
                const sender = members.find(m => m.id === msg.senderId)!
                return (
                  <div key={msg.id} className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                    {!isMe && <img src={sender.avatar} alt={sender.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />}
                    <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${isMe ? 'bg-mocha-accent text-mocha-bg' : 'bg-mocha-elevated text-mocha-textPrimary'}`}>
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                      <p className={`text-xs mt-1 ${isMe ? 'text-mocha-bg/70' : 'text-mocha-textMuted'}`}>{msg.timestamp}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Reply input */}
            <div className="p-4 border-t border-mocha-border flex gap-2">
              <input
                className="input-field flex-1"
                placeholder="Say something..."
                value={reply}
                onChange={e => setReply(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} className="btn-primary px-4">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <DemoBanner />
    </div>
  )
}
