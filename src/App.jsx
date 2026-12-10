import { useState } from 'react'
import Alert from './components/Alert'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'

export default function App() {
  const [nome, setNome] = useState('')
  const [resultado, setResultado] = useState(null)

  function salvar(event) {
    event.preventDefault()
    setResultado(nome.trim() ? 'success' : 'error')
  }

  function limpar() {
    setNome('')
    setResultado('warning')
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="mb-8 text-4xl font-bold">Biblioteca de componentes</h1>
      <div className="grid gap-5 md:grid-cols-2">
        <Card titulo="Formulário de exemplo" descricao="Digite um nome para testar os estados do campo.">
          <form className="space-y-4" onSubmit={salvar}>
            <Input label="Nome" value={nome} onChange={(event) => { setNome(event.target.value); setResultado(null) }} variant={resultado === 'error' ? 'error' : 'default'} />
            <div className="flex flex-wrap gap-3">
              <Button type="submit">Salvar</Button>
              <Button variant="danger" onClick={limpar}>Limpar</Button>
            </div>
            <div aria-live="polite">
              {resultado === 'success' && <Alert variant="success">Nome salvo.</Alert>}
              {resultado === 'error' && <Alert variant="error">Preencha o nome.</Alert>}
              {resultado === 'warning' && <Alert variant="warning">Campo limpo.</Alert>}
            </div>
          </form>
        </Card>
        <Card titulo="Variantes visuais">
          <div className="flex flex-wrap gap-2"><Badge>Rascunho</Badge><Badge variant="success">Publicado</Badge></div>
          <Alert variant="success">Dados salvos com sucesso.</Alert>
          <Alert variant="error">Não foi possível salvar os dados.</Alert>
          <Alert variant="warning">Revise os dados antes de continuar.</Alert>
        </Card>
      </div>
    </main>
  )
}
