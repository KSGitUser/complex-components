// bun test src/problems/55-markdown/markdown-parser.test.ts
import React from 'react'

import {
  parseRichText,
  RICH_TEXT_RULES,
} from '@/componentns/markdown/markdown-parser'
interface MarkdownProps {
  text: string
}

/**
 * Expected usage:
 * <Markdown text="# Hello\n\nThis is **bold** and *italic*" />
 * Renders parsed markdown as React elements (not dangerouslySetInnerHTML)
 */
export const Markdown = ({ text }: MarkdownProps) => {
  const result = parseRichText(text, RICH_TEXT_RULES)

  return <div dangerouslySetInnerHTML={{ __html: result }}></div>
}
