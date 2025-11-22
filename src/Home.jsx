import { Link, useNavigate } from "react-router-dom";
import {useState} from 'react';
import './Home.css';



function Home(){
    const [posts, setPosts] = useState(
        [
            {
                id: 1,
                title: '가',
                author: '장원영',
                viewer: 20,
                likes: 1
            },
            {
                id: 2,
                title: '나',
                author: '카리나',
                viewer: 30,
                likes: 4
            },

            {
                id: 3,
                title: '다',
                author: '설윤',
                viewer: 20,
                likes: 3
            }
        ]
    )

    const navigate = useNavigate();

    const handleWrite = () => {
        navigate("/write")
    }

    const handleRowClick = (postId) =>{
        navigate(`/post/${postId}`);
    }

    return(
        <>
        <header className="header-nav">
        <Link to="/signin">로그인</Link>
        <Link to="/signup">회원가입</Link>
        </header>    
            <div>
                <main className="board-main">
                <table className="post-table"> 
                    <thead>
                        <tr>
                            <th>번호</th>
                            <th>제목</th>
                            <th>작성자</th>
                            <th>조회수</th>
                            <th>좋아요</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => (
                            <tr 
                                key={post.id} 
                                className="post-row"
                                onClick={() => handleRowClick(post.id)} 
                            >
                                <td>{post.id}</td>
                                <td>{post.title}</td>
                                <td>{post.author}</td>
                                <td>{post.viewer}</td>
                                <td>{post.likes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </main>    
            </div>        
            
            <button onClick={handleWrite}>글쓰기</button>
        </>
    )
}
export default Home;