import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {Link} from 'react-router-dom'
import './Singin.css';

function Signin() {
    
    const[userid, setUserid] = useState('');
    const[password, setPassword] = useState('');

    const handleUserid = (e) => {
        setUserid(e.target.value)
    }
    const handlePassword = (e) => {
        setPassword(e.target.value)
    }
    const navigate = useNavigate();
    const handleCancel = () => {
        navigate('/')
    }

    const handleLogin = () => {
        alert('로그인이 완료되었습니다')
        navigate('/')

    }
    

   return(
        <div>
            <div className="login-form-area"> 
                <div className="input-group"> 
                    <label>아이디</label>
                    <input 
                        type="text" 
                        value={userid} 
                        onChange={handleUserid}
                    />
                </div>
                <div className="input-group"> 
                    <label>비밀번호</label>
                    <input 
                        type="password"    
                        value={password}
                        onChange={handlePassword}
                    />
                </div>
                <div className="button-group"> 
                    <button onClick={handleLogin}>로그인</button>
                    <button onClick={handleCancel}>취소</button>
                </div>
            </div>

            <div className="link-area"> 
                <Link to="/">홈으로</Link>
                <Link to="/signup">회원가입</Link>
            </div>    
        </div>
    )
}
export default Signin;