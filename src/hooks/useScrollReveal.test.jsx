import { describe, expect, it } from 'vitest'
import { act, render } from '@testing-library/react'
import { useScrollReveal } from './useScrollReveal.js'
import { intersectionObservers } from '../test/setup.js'

function Page() {
  useScrollReveal()
  return <p className="reveal">conteúdo</p>
}

describe('useScrollReveal', () => {
  it('só ativa o modo oculto depois que o JS assume e revela ao entrar na tela', () => {
    const { container, unmount } = render(<Page />)
    const el = container.querySelector('.reveal')
    expect(document.documentElement).toHaveClass('reveal-ready')
    expect(el).not.toHaveClass('visible')
    act(() => [...intersectionObservers].forEach((io) => io.trigger(true)))
    expect(el).toHaveClass('visible')
    unmount()
    // Sem o hook, nada fica escondido
    expect(document.documentElement).not.toHaveClass('reveal-ready')
  })
})
