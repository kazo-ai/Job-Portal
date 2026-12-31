import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setSingleCompany } from '@/redux/companySlice'

const CompanyCreate = () => {
    const navigate = useNavigate();
    const [companyName, setCompanyName] = useState("");
    const [loading,setLoading] = useState(false);
    const dispatch = useDispatch();
    const registerNewCompany = async (event) => {
        event.preventDefault();
        if(!companyName.trim()||loading)return;
        setLoading(true);
        try {
            const res = await axios.post(`${COMPANY_API_END_POINT}/register`, {companyName}, {
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            });
            if(res?.data?.success){
                dispatch(setSingleCompany(res.data.company));
                toast.success(res.data.message);
                const companyId = res?.data?.company?._id;
                navigate(`/admin/companies/${companyId}`);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to register company.");
        } finally { setLoading(false); }
    }
    return (
        <div>
            <Navbar />
            <main className='shell wl-admin-page'><form className='wl-auth-form max-w-xl' onSubmit={registerNewCompany}>
                <div className='mb-5'>
                    <h1>Add a company.</h1>
                    <p className='text-gray-500'>Enter your organization's name to create its recruitment profile.</p>
                </div>

                <Label htmlFor="company-name">Company name</Label>
                <Input
                    id="company-name" type="text" required
                    className="my-2"
                    placeholder="Organization name"
                    onChange={(e) => setCompanyName(e.target.value)}
                />
                <div className='flex items-center gap-2 my-10'>
                    <Button type="button" variant="outline" onClick={() => navigate("/admin/companies")}>Cancel</Button>
                    <Button type="submit" disabled={loading || !companyName.trim()}>{loading?"Creating…":"Continue"}</Button>
                </div>
            </form></main>
        </div>
    )
}

export default CompanyCreate