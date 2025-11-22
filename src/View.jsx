import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import './View.css';


    const data = [
        {
            id: 1,
            title: '가',
            story: '아이브가 화려한 전면전에 나선다, 새로운 설레운 곡으로 여러분을 찾아갑니다',
            author: '장원영'
        },
        {
            id: 2,
            title: '나',
            story: '역시 에스파, 여전히 강렬한 쇠맛 비트 올해도 차가운 겨울을 뜨겁게 달아오르게 한다',
            author: '카리나'
        },
        {
            id: 3,
            title: '다',
            story: '엔믹스 일냈다! 현재 신곡은 음원차트 올킬 중...',
            author: '설윤'
        }

    ]
    

function View( ){

    const {postId} = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const id = parseInt(postId)
        
        const foundPost = data.find(p=>p.id === id) 
    
        if(foundPost) {
            setPost(foundPost)
        }else{
            navigate("/404")
        }
    },[postId, navigate])

   if (!post) {
        return (
            <div className="post-view-container">
                <div className="not-found-message">
                    게시글을 찾을 수 없습니다.
                </div>
                <button onClick={() => navigate('/')} className="back-button">
                    목록으로 돌아가기
                </button>
            </div>
        );
    }
    
  return(
        <div className="view-container">
           
            
            <nav className="header-nav">
                <Link to = "/">홈으로</Link>
                <Link to = "/signin">로그인</Link>
                <Link to = "/Signup">회원가입</Link>
            </nav>

            <h1 className="post-title">제목 : {post.title}</h1>
            
            <p className="post-author">작성자: {post.author}</p>
            
            <div className="post-story-wrapper">
                <p>내용: {post.story}</p>
            </div>
            

            <div className="action-buttons">
                <button className="delete-button" onClick={() => console.log('삭제 버튼 클릭')}>삭제</button>
                <button className="edit-button" onClick={() => console.log('수정 버튼 클릭')}>수정</button>
            </div>
        </div>

    )
}
export default View;