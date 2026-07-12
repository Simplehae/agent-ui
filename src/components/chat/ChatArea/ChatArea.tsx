'use client'

import ChatInput from './ChatInput'
import MessageArea from './MessageArea'
import { useStore } from '@/store'
import { useQueryState } from 'nuqs'
import { Menu } from 'lucide-react'

const ChatArea = () => {
  const { setIsMobileSidebarOpen, mode, agents, teams } = useStore()
  const [agentId] = useQueryState('agent')
  const [teamId] = useQueryState('team')

  const entity =
    mode === 'team'
      ? teams.find((t) => t.id === teamId)
      : agents.find((a) => a.id === agentId)

  return (
    <main className="relative m-1.5 flex flex-grow flex-col rounded-xl bg-background overflow-hidden">
      {/* Top Header Navigation */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-primary/5 px-4 font-geist">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-1 text-primary transition-colors hover:text-primary/80 md:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold text-primary uppercase">
              {entity
                ? entity.name || entity.id
                : mode === 'team'
                  ? 'No Team Selected'
                  : 'No Agent Selected'}
            </h2>
            {entity && (
              <p className="font-dmmono text-[10px] uppercase text-muted">
                {mode === 'team' ? 'Team Mode' : 'Agent Mode'}
              </p>
            )}
          </div>
        </div>
      </header>

      <MessageArea />
      <div className="sticky bottom-0 px-4 pb-2 ml-0 md:ml-9">
        <ChatInput />
      </div>
    </main>
  )
}

export default ChatArea
