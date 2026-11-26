
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './Professores.css'

function Professores() {

    const navegar = useNavigate()

    const [professores, setProfessores] = useState([])
    const [carregando, setCarregando] = useState(true)

    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [editando, setEditando] = useState(null)

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [area, setArea] = useState('')

    // BUSCAR PROFESSORES
    useEffect(() => {

        async function buscarProfessores() {

            const { data, error } = await supabase
                .from('professores')
                .select('*')
                .order('nome')

            if (error) {
                alert('Erro ao buscar professores: ' + error.message)
            } else {
                setProfessores(data)
            }

            setCarregando(false)
        }

        buscarProfessores()

    }, [])

    // ABRIR EDIÇÃO
    function editarProfessor(professor) {
        setNome(professor.nome)
        setEmail(professor.email)
        setArea(professor.area_atuacao)
        setEditando(professor.id)
        setMostrarFormulario(true)
    }

    // SALVAR ALTERAÇÃO
    async function salvarProfessor(e) {
        e.preventDefault()

        const { error } = await supabase
            .from('professores')
            .update({
                nome: nome,
                email: email,
                area_atuacao: area
            })
            .eq('id', editando)

        if (error) {
            alert('Erro ao atualizar professor: ' + error.message)
        } else {
            alert('Professor atualizado com sucesso!')

            setMostrarFormulario(false)
            setEditando(null)
            setNome('')
            setEmail('')
            setArea('')

            const { data } = await supabase
                .from('professores')
                .select('*')
                .order('nome')

            if (data) {
                setProfessores(data)
            }
        }
    }

    // EXCLUIR PROFESSOR
    async function excluirProfessor(id) {

        if (confirm('Deseja realmente excluir este professor?')) {

            const { error } = await supabase
                .from('professores')
                .delete()
                .eq('id', id)

            if (error) {
                alert('Erro ao excluir professor: ' + error.message)
            } else {
                alert('Professor excluído com sucesso!')

                setProfessores(
                    professores.filter(professor => professor.id !== id)
                )
            }
        }
    }

    return (
        <div className="pagina-professores">

            <div className="cabecalho-professores">

                <h1>Professores cadastrados</h1>

                <button
                    className="botao-novo-aluno"
                    onClick={() => navegar('/novo-professor')}
                >
                    Novo professor
                </button>

            </div>

            {/* FORMULÁRIO DE EDIÇÃO */}
            {mostrarFormulario && (

                <form
                    onSubmit={salvarProfessor}
                    className="formulario-professor"
                >

                    <h3>Editar professor</h3>

                    <input
                        type="text"
                        placeholder="Nome do professor"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />

                    <input
                        type="email"
                        placeholder="E-mail do professor"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Área de atuação"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        required
                    />

                    <button type="submit" className="botao-novo-aluno">
                        Salvar alterações
                    </button>

                    <button
                        type="button"
                        className="botao-acao botao-excluir"
                        onClick={() => setMostrarFormulario(false)}
                    >
                        Cancelar
                    </button>

                </form>

            )}

            {carregando ? (

                <p>Carregando professores...</p>

            ) : (

                <table className="tabela-professores">

                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Área de atuação</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>

                        {professores.map((professor) => (

                            <tr key={professor.id}>

                                <td>{professor.nome}</td>
                                <td>{professor.email}</td>
                                <td>{professor.area_atuacao}</td>

                                <td>

                                    <button
                                        className="botao-acao"
                                        onClick={() => editarProfessor(professor)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="botao-acao botao-excluir"
                                        onClick={() => excluirProfessor(professor.id)}
                                    >
                                        Excluir
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    )
}

export default Professores
