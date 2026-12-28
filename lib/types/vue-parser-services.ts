import type { RuleContext, SourceCode } from './eslint'
import type { AST as VAST } from 'vue-eslint-parser'
import type { TokenStore } from './types'

export interface TemplateListener {
  [key: string]: ((node: never) => void) | undefined
}

export interface RuleListener {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: ((...args: any[]) => void) | undefined
}
export interface VueParserServices {
  getTemplateBodyTokenStore: () => TokenStore
  defineTemplateBodyVisitor?: (
    templateBodyVisitor: TemplateListener,
    scriptVisitor?: RuleListener
  ) => RuleListener
  defineCustomBlocksVisitor?: (
    context: RuleContext,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    parser: { parseForESLint: (code: string, options: any) => any },
    rule: {
      target:
        | string
        | string[]
        | ((lang: string | null, customBlock: VAST.VElement) => boolean)
      create: CustomBlockVisitorFactory
    },
    scriptVisitor?: RuleListener
  ) => RuleListener
  getDocumentFragment?: () => VAST.VDocumentFragment | null
}

export type CustomBlockVisitorFactory = (
  context: RuleContext & {
    parserServices: SourceCode['parserServices'] & {
      customBlock: VAST.VElement
    }
  }
) => RuleListener
