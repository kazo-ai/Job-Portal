import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setAllJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';

export default function useGetAllJobs(){
  const dispatch=useDispatch();
  const user=useSelector(s=>s.auth.user);
  const [status,setStatus]=useState(user?'loading':'auth');
  const [retry,setRetry]=useState(0);
  const id=user?._id;
  useEffect(()=>{
    if(!id){setStatus('auth');dispatch(setAllJobs([]));return}
    const controller=new AbortController();
    setStatus('loading');
    axios.get(`${JOB_API_END_POINT}/get`,{withCredentials:true,signal:controller.signal,timeout:30000})
      .then(res=>{if(controller.signal.aborted)return;if(res.data.success&&Array.isArray(res.data.jobs)){dispatch(setAllJobs(res.data.jobs));setStatus('ready')}else{dispatch(setAllJobs([]));setStatus('error')}})
      .catch(err=>{if(controller.signal.aborted)return;dispatch(setAllJobs([]));setStatus(err.response?.status===401?'auth':'error')});
    return()=>controller.abort();
  },[id,dispatch,retry]);
  return { status, retry:()=>setRetry(n=>n+1) };
}
