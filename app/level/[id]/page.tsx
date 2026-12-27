import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BoardClient } from '@/components/BoardClient'
import { LEVELS } from '@/lib/levels/data'

export function generateStaticParams() {
  return LEVELS.map(level => ({ id: level.id }))
}

export default async function LevelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const index = LEVELS.findIndex(l => l.id === id)
  const level = LEVELS[index]
  const prevId = LEVELS[index - 1]?.id
  const nextId = LEVELS[index + 1]?.id

  if (!level) notFound()

  return (
    <div className="level-page-layout flex min-h-screen flex-col items-center bg-linear-to-b from-zinc-50 to-zinc-100 px-6 py-12 dark:from-transparent dark:to-transparent">
      <div className="level-page-content flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            ← Levels
          </Link>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            {level.regions.length}×{level.regions.length} · {level.regions.length} colors
          </span>
        </div>

        <div>
          <div className="flex flex-wrap gap-4 items-center">
            {prevId && <Link href={`/level/${prevId}`}>←</Link>}
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Level {index + 1}</h1>
            {nextId && <Link href={`/level/${nextId}`}>→</Link>}
          </div>
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            {level.hasUniqueSolution ? 'Unique solution' : 'Multiple solutions'}
          </p>
        </div>

        <BoardClient level={level} levelNumber={index + 1} prevId={LEVELS[index - 1]?.id} nextId={LEVELS[index + 1]?.id} />
      </div>
    </div>
  )
}
