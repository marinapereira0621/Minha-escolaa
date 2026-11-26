
import './Botao.css'

function Botao({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      className="botao"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Botao
