export const dynamic = 'force-dynamic'

export default function TestErrorPage() {
  throw new Error('¡Probando la página de error!')
  return <div>Esta línea nunca se ejecuta</div>
}