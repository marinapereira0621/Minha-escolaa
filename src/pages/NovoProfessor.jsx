
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import './NovoProfessor.css'

function NovoProfessor() {

    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [area, setArea] = useState('')

    async function cadastrarProfessor(e) {
        e.preventDefault()

        if (nome === '' || email === '' || area === '') {
            alert('Preencha todos os campos!')
            return
        }

        const { error } = await supabase
            .from('professores')
            .insert({
                nome: nome,
                email: email,
                area_atuacao: area
            })

        if (error) {
            alert('Erro ao cadastrar professor: ' + error.message)
        } else {
            alert('Professor cadastrado com sucesso!')

            setNome('')
            setEmail('')
            setArea('')

            navegar('/professores')
        }
    }

    return (
        <div className="pagina-novo-professor">

            <h1>Novo professor</h1>

            <form onSubmit={cadastrarProfessor}>

                <div className="campo-professor">
                    <label>Nome completo</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Digite o nome do professor"
                        required
                    />
                </div>

                <div className="campo-professor">
                    <label>E-mail</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite o e-mail"
                        required
                    />
                </div>

                <div className="campo-professor">
                    <label>Área de atuação</label>
                    <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="Digite a área de atuação"
                        required
                    />
                </div>

                <div className="botoes-professor">
                    <button type="submit">
                        Cadastrar
                    </button>

                    <button
                        type="button"
                        onClick={() => navegar('/professores')}
                    >
                        Voltar
                    </button>
                </div>

            </form>

        </div>
    )
}

export default NovoProfessor
