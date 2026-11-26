
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import { supabase } from './supabase'
import RotaProtegida from './RotaProtegida'
import Cabecalho from './component/cabecalho'
import MenuLateral from './component/MenuLateral'
import Botao from './component/Botao'
import CampoTexto from './component/CampoTexto'
import CartaoIndicador from './component/Cartaoindicador'
import Alunos from './pages/Aluno'
import Professores from './pages/Professores'
import NovoAluno from './pages/NovoAluno'
import Login from './component/Login'
import EditarAluno from './pages/EditarAluno'
import NovoProfessor from './pages/NovoProfessor'
function Dashboard() {
  const navegar = useNavigate()

  return (
    <>
      <h2>Dashboard</h2>
      <p>Bem-vindo ao sistema!</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Total de alunos" valor="120" />
        <CartaoIndicador titulo="Total de professores" valor="15" />
        <CartaoIndicador titulo="Avaliações realizadas" valor="85" />
      </div>

      <Botao onClick={() => navegar('/dashboard')}>
        Entrar
      </Botao>

      <Botao onClick={() => navegar('/novo-aluno')}>
        Novo aluno
      </Botao>

      <Botao onClick={() => navegar('/professores')}>
        Cadastrar professores
      </Botao>

      <CampoTexto
        label="Cadastre seu E-mail para receber nossas novidades"
        tipo="email"
      />
    </>
  )
}

function App() {

  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {

    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()

      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }

  }, [])

  if (carregando) {
    return <p>Carregando...</p>
  }

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="*"
          element={
            <RotaProtegida sessao={sessao}>
              <>
                <Cabecalho />

                <div className="layout">
                  <MenuLateral />

                  <main className="conteudo">
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/alunos" element={<Alunos />} />
                      <Route path="/novo-aluno" element={<NovoAluno />} />
                      <Route path="/editar-aluno/:id" element={<EditarAluno />} />
                      <Route path="/professores" element={<Professores />} />
                      <Route path="/novo-professor" element={<NovoProfessor />} />
                      <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Routes>
                  </main>
                </div>
              </>
            </RotaProtegida>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
