import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "",
    });
    const { loading,user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = typeof location.state?.returnTo === "string" && /^\/(jobs|browse|description|profile)(?:[/?]|$)/.test(location.state.returnTo) ? location.state.returnTo : "/";
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                navigate(res.data.user.role === "recruiter" ? "/admin/companies" : returnTo);
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Could not reach the server. Please try again.");
        } finally {
            dispatch(setLoading(false));
        }
    }
    useEffect(()=>{
        if(user){
            navigate(user.role === "recruiter" ? "/admin/companies" : returnTo);
        }
    },[])
    return (
        <div>
            <Navbar />
            <div className='wl-auth-shell'>
                <form onSubmit={submitHandler} className='wl-auth-form'>
                    <h1>Welcome back.</h1><p className='wl-auth-lead'>Sign in to manage your career or recruitment.</p>
                    <div className='my-2'>
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                            id="login-email" type="email"
                            value={input.email}
                            name="email" required autoComplete="email"
                            onChange={changeEventHandler}
                            placeholder="Email"
                        />
                    </div>

                    <div className='my-2'>
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                            id="login-password" type="password"
                            value={input.password}
                            name="password" required autoComplete="current-password"
                            onChange={changeEventHandler}
                            placeholder="Password"
                        />
                    </div>
                    <div className='flex items-center justify-between'>
                        <RadioGroup className="flex items-center gap-4 my-5">
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    id="r1" name="role" required
                                    value="student"
                                    checked={input.role === 'student'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="r1">Student</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Input
                                    type="radio"
                                    id="r2" name="role" required
                                    value="recruiter"
                                    checked={input.role === 'recruiter'}
                                    onChange={changeEventHandler}
                                    className="cursor-pointer"
                                />
                                <Label htmlFor="r2">Recruiter</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    {
                        loading ? <Button disabled className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full my-4">Sign in</Button>
                    }
                    <span className='text-sm'>Don't have an account? <Link to="/signup" className='text-blue-600'>Create account</Link></span>
                </form>
            </div>
        </div>
    )
}

export default Login