import './css/index.css'

export default function Home(){
    return(
        <>
            <div className="home-container">
                <h2>Bem-Vindo ao MyFilms</h2>
                <span>
                    O projeto MyFilms foi criado para estudos, onde a principal finalidade era estudar ReactJs e .Net<br />
                    Aqui utilizamos o Postgres como banco de dados, o Entity Framework como ORM e o React no frontend, além do uso do Identity na criação e login de usuário.<br />
                    Para saber mais sobre o projeto, acesse a página do Github, disponível no Footer
                </span>
            </div>
        </>
    )
}