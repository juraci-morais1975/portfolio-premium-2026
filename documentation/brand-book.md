# Brand Book Premium — Juraci Morais

## 1. Posicionamento
Especialista em soluções digitais de alto padrão, com foco em arquitetura de sistemas, aplicações web, integrações, automação e inteligência artificial.

## 2. Personalidade
Tecnológica, premium, confiável, inovadora, organizada e escalável. A comunicação visual deve demonstrar domínio técnico sem perder clareza e proximidade.

## 3. Paleta oficial
| Token | Cor | Uso |
|---|---|---|
| Midnight 950 | `#070A14` | Fundo principal |
| Midnight 900 | `#0A0E1A` | Fundo secundário |
| Electric Blue | `#3B82F6` | Ações e destaques |
| Violet | `#7C3AED` | Inovação e profundidade |
| Ice White | `#F8FAFC` | Texto principal |
| Soft Gray | `#AAB7CB` | Texto secundário |
| Success | `#22C55E` | Estados positivos |

Gradiente oficial: `linear-gradient(135deg, #3B82F6, #7C3AED)`.

## 4. Tipografia
- **Sora:** títulos de alto impacto.
- **Manrope:** subtítulos, cards e elementos estruturais.
- **Inter:** textos corridos, descrições e interfaces.
- **Monoespaçada do sistema:** código e tokens.

## 5. Sistema estrutural
- Grid principal: 12 colunas.
- Container máximo: 1280 px.
- Unidade base de espaçamento: 8 px.
- Escala oficial: 8, 16, 24, 32, 48, 64 e 96 px.
- Raio principal dos cards: 24 px.
- Raio de botões: 16 px.
- Badges: raio total de 999 px.

## 6. Glassmorphism
Aplicar fundo branco entre 5% e 9% de opacidade, borda branca de 12%, `backdrop-filter: blur(18px)` e sombra azul-marinho suave. O efeito deve apoiar a hierarquia, nunca comprometer a leitura.

## 7. Componentes base
- Botões: `primary`, `secondary` e `ghost`.
- Cards: superfície glass com borda, sombra e hover controlado.
- Badges: tecnologia, categoria ou status.
- Estados obrigatórios: hover, active, focus-visible e disabled.

## 8. Acessibilidade e uso
- Preservar contraste mínimo AA nos textos essenciais.
- Não usar apenas cor para comunicar status.
- Manter foco visível na navegação por teclado.
- Evitar textos longos em caixa alta.

## 9. Arquivos técnicos
- Tokens: `src/design-system/tokens.css`.
- Componentes base: `src/design-system/components/BaseComponents.tsx`.
- Estilos globais: `src/styles/global.css`.
- Página visual: `src/App.tsx` e `src/styles/app.css`.
