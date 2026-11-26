
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Aluno.css'
function Alunos() {

  const navegar = useNavigate()

  const [alunos, setAlunos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function buscarAlunos() {

      const { data, error } = await supabase
        .from('alunos')
        .select('*')
        .order('nome')

      if (error) {
        alert('Erro ao consultar alunos: ' + error.message)
      } else {
        setAlunos(data)
      }

      setCarregando(false)
    }

    buscarAlunos()
  }, [])

  function editarAluno(aluno) {
    navegar(`/editar-aluno/${aluno.id}`)
}

  function excluirAluno(id) {
    if (confirm('Deseja realmente excluir este aluno?')) {
      setAlunos(alunos.filter(aluno => aluno.id !== id))
    }
  }

  return (
    <div className="pagina-alunos">

      <div className="cabecalho-alunos">
        <h1>Alunos cadastrados</h1>

        <button
          className="botao-novo-aluno"
          onClick={() => navegar('/novo-aluno')}
        >
          Novo aluno
        </button>
      </div>

      <table className="tabela-alunos">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="3">Carregando alunos...</td>
            </tr>
          ) : alunos.length === 0 ? (
            <tr>
              <td colSpan="3">Nenhum aluno cadastrado.</td>
            </tr>
          ) : (
            alunos.map((aluno) => (
              <tr key={aluno.id}>
                <td>{aluno.nome}</td>
                <td>{aluno.email}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => editarAluno(aluno)}
                  >
                    Editar
                  </button>

                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirAluno(aluno.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  )
}

export default Alunos
