import type { Block } from '@/lib/blog'

function renderInline(text: string) {
  // Supports **bold** spans only — enough for emphasis within article prose.
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  )
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} className="font-serif text-2xl md:text-3xl font-bold text-ink mt-12 mb-2 first:mt-0">
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} className="font-serif text-xl font-bold text-ink mt-8 mb-1">
                {block.text}
              </h3>
            )
          case 'p':
            return (
              <p key={i} className="text-base text-ink-soft leading-relaxed">
                {renderInline(block.text)}
              </p>
            )
          case 'ul':
            return (
              <ul key={i} className="space-y-2.5 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-base text-ink-soft leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 flex-shrink-0" />
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            )
          case 'quote':
            return (
              <blockquote key={i} className="border-l-4 border-gold bg-gold-pale/40 rounded-r-xl px-6 py-4 text-ink-mid italic">
                {renderInline(block.text)}
              </blockquote>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
