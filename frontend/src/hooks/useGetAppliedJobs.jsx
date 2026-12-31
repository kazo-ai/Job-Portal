import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function useGetAppliedJobs(){
  const dispatch=useDispatch();
  const user=useSelector(state=>state.auth.user);
  useEffect(()=>{
    dispatch(setAllAppliedJobs([]));
    if(!user?._id)return;
    const controller=new AbortController();
    axios.get(`${APPLICATION_API_END_POINT}/get`,{withCredentials:true,signal:controller.signal,timeout:30000})
      .then(response=>{if(!controller.signal.aborted&&response.data.success&&Array.isArray(response.data.application))dispatch(setAllAppliedJobs(response.data.application))})
      .catch(()=>{});
    return()=>controller.abort();
  },[user?._id,dispatch]);
}
