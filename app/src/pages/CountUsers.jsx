import React, {useEffect , useState} from 'react';
import axios from 'axios';

const UserCount =()=>{
    const[count, setCount]= useState(0);
    const[load,setLoad]=useState(true);

    useEffect(()=> {
        const fetchUser= async()=>{
            try{
                const response= await axios.get('/api/users/count');
                setCount(response.data.count);
                setLoad(false);
            }catch(error){
                console.error('failed to fetch the count of users:', error);
                setLoad(false);
            }
        };
        fetchUser();

    }, []);
    if(load) return <p> Load..</p>
    return (
        <div>
        <h1> Total users </h1>
        <p>There are {count} users now in DB</p>
        </div>
    );
};
export default UserCount;