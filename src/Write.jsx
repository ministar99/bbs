import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './Write.css';

function Write() {
    const [ title, setTitle] = useState();
    const [ story, setStory] = useState();
    
    const handleTitleChange = () => {
        setTitle(e.target.value)
    }

    const handleStoryChange = () => {
        setStory(e.target.value)
    }

    const navigate = useNavigate();
/*
    const [regist, setRegist] = useState();
    const [del, setDel] = useState();
*/    
    const handleReg = () => {
        alert("글이 등록이 완료되었습니다")
        navigate("/")
    }
    
    const handleDel = () =>  {
        alert("작성이 취소되었습니다")
        navigate("/")
    }

return(
        <div className="write-container">
            <nav className="write-nav"> 
                <Link to ="/">홈으로</Link>
                <Link to ="/signin">로그인</Link>
                <Link to="/signup">회원가입</Link>
            </nav>

            <h2>새 글 작성</h2>
            <div className="input-group title-area">
                <label htmlFor="post-title">글쓰기</label>
                <textarea 
                    id="post-title"
                    value={title}
                    onChange={handleTitleChange} 
                    placeholder="제목을 입력해 주세요."
                    rows="1"
                />
            </div>
            
            <div className="input-group story-area">
                <label htmlFor="post-story">내용</label>
                <textarea 
                    id="post-story"
                    value={story}
                    onChange={handleStoryChange} 
                    placeholder="내용을 입력해 주세요."
                />
            </div>

            <div className="button-group">
                <button onClick={handleReg} className="register-button">등록</button>
                <button onClick={handleDel} className="cancel-button">취소</button>
            </div>
        </div>
    )
}
export default Write;