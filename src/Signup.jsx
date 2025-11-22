import { Link } from "react-router-dom"
import { useState } from "react";

function Signup(){
    const [userid, setUserid] = useState('')
    const [password, setPassword] = useState('')
    const [pwcheck, setPwcheck]= useState('')
    const [gender,setGender] = useState('')
    const [mobile, setMobile] = useState('')
    const [region, setRegion] = useState('')

    const doChange= e =>{
        setGender(e.target.value)
    }

    const [hobby, setHobby]=useState({
        game:false, 
        movie:false,
        trip:false, 
        food:false, 
        camp:false, 
        sport:false})

    const doChange2 = e=> {
        setHobby(prev=>(
            {
                ...prev, [e.target.name]:e.target.checked
            }
        ))
    }
    
    const [result, setResult] = useState('false')
    
   
    


    return(
        <>
            <div>
                아이디 : <input type="text" value={userid}
                onChange={e=>setUserid(e.target.value)}/><br />
                비밀번호 : <input type="text" value={password}
                onChange={e=>setPassword(e.target.value)}/><br />
                비밀번호 확인 : <input type="text" value={pwcheck}
                onChange={e=>setPwcheck(e.target.value)}/> <br />
                성별 <input type ="radio" name="gender" value="male"
                checked={gender==='male'}
                onChange={e=>doChange(e)}/>남성
                <input type ="radio" name="gender" value="female"
                checked={gender==='female'}
                onChange={e=>doChange(e)}/>여성<br />
                모바일 : <input type ="text" value={mobile}
                onChange={e=>setMobile(e.target.value)}/><br />
                지역 : <select value={region} onChange={e=> setRegion(e.target.value)}>
                        <option value={'강원'}>강원</option>
                        <option value={'경기'}>경기</option>
                        <option value={'경남'}>경남</option>
                        <option value={'경북'}>경북</option>
                        <option value={'서울'}>서울</option>
                        <option value={'전북'}>전북</option>
                        <option value={'전남'}>전남</option>
                        <option value={'충남'}>충남</option>
                        <option value={'충북'}>충북</option>
                        <option value={'제주'}>제주</option>
                    </select><br />    
                관심 분야 : <br />
                        <input type="checkbox" name="game" checked={hobby.game}
                        onChange={doChange2}/>게임
                        <input type="checkbox" name="movie" checked={hobby.movie}
                        onChange={doChange2}/>영화
                        <input type="checkbox" name="trip" checked={hobby.trip}
                        onChange={doChange2}/>여행<br />
                        <input type="checkbox" name="camp" checked={hobby.camp}
                        onChange={doChange2}/>캠핑
                        <input type="checkbox" name="food" checked={hobby.food}
                        onChange={doChange2}/>맛집탐방
                        <input type="checkbox" name="sport" checked={hobby.sport}
                        onChange={doChange2}/>운동<br />
                        <button onClick={()=>setResult(true)}>확인</button>
                        <button onClick={()=>setResult(false)}>취소</button><br /> 
            </div>
          

            <div>
                아이디 : {userid}<br />
                비밀번호 : {password}<br />
                비밀번호 확인 : {pwcheck}<br /> 
                성별 : {gender}<br />
                모바일 : {mobile}<br />
                지역 : {region}<br />
                관심 분야 : {
                    Object.keys(hobby)
                                .filter(key => hobby[key])
                                .map(key => {
                                    if(key === 'game'){return'게임'}
                                    else if(key === 'movie'){return'영화'}
                                    else if(key === 'trip'){return'여행'}
                                    else if(key === 'camp'){return'캠핑'}
                                    else if(key === 'food'){return'맛집'}
                                    else if(key === 'sport'){return'운동'}
                                })
                                .join(', ')
                }<br /> 
                <Link to="/"> 홈으로 가기</Link>
            </div>
        
        
        </>


    )

}
export default Signup