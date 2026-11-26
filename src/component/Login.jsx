
import CampoTexto from './CampoTexto'
import Botao from './Botao'
import './Login.css'
import { supabase } from '../supabase'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    useEffect(() => {
        async function testarConexao() {
            const { data, error } = await supabase.auth.getSession()

            if (error) {
                console.log('Erro ao consultar o Supabase:', error.message)
            } else {
                console.log('Cliente Supabase inicializado!')
                console.log('Sessão atual:', data.session)
            }
        }

        testarConexao()
    }, [])

    async function entrar(evento) {
        evento.preventDefault()

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            alert('E-mail ou senha incorretos!')
            console.log(error.message)
            return
        }

        navegar('/dashboard')
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1>Sistema de Qualidade do Ensino</h1>
                <h2>Entrar no sistema</h2>

                <CampoTexto
                    label="E-mail"
                    tipo="email"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={(evento) => setSenha(evento.target.value)}
                />

                <Botao type="submit">Entrar</Botao>
            </form>
        </div>
    )
}

export default Login
