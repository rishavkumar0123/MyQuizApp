import { Link } from "react-router-dom";
import './Home.css'

function Home(){
    return(
        <main>
            <Link className="startQuiz" to={'/quizPage'}>Start Quiz</Link>
        </main>
    )
}
export default Home