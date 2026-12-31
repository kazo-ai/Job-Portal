import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Button } from './ui/button'
import { Contact, Mail, Pen } from 'lucide-react'
import { Badge } from './ui/badge'
import { Label } from './ui/label'
import Footer from './shared/Footer'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import { Navigate, useLocation, Link } from 'react-router-dom'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'

// const skills = ["Html", "Css", "Javascript", "Reactjs"]
const isResume = true;

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const {user} = useSelector(store=>store.auth);

    const location=useLocation();
    if(!user) return <Navigate to="/login" state={{returnTo:location.pathname}} replace/>;
    return (
        <div className="wl-account">
            <Navbar />
            <main className='shell wl-admin-page'><div className='directory-heading'><h1>Your workspace.</h1><p>Manage your profile, skills and applications.</p></div>
            <div className='bg-white border border-gray-200 rounded-lg my-5 p-8'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-4'>
                        <Avatar className="h-24 w-24">
                            <AvatarImage src={user?.profile?.profilePhoto} alt="Profile photo" /><AvatarFallback>{user?.fullname?.slice(0,1)||"U"}</AvatarFallback>
                        </Avatar>
                        <div>
                            <h1 className='font-medium text-xl'>{user?.fullname}</h1>
                            <p>{user?.profile?.bio}</p>
                        </div>
                    </div>
                    <Button onClick={() => setOpen(true)} className="text-right" variant="outline"><Pen size={15}/> Edit profile</Button>
                </div>
                <div className='my-5'>
                    <div className='flex items-center gap-3 my-2'>
                        <Mail />
                        <span>{user?.email}</span>
                    </div>
                    <div className='flex items-center gap-3 my-2'>
                        <Contact />
                        <span>{user?.phoneNumber}</span>
                    </div>
                </div>
                <div className='my-5'>
                    <h1>Skills</h1>
                    <div className='flex items-center gap-1'>
                        {
                            (user?.profile?.skills?.length || 0) !== 0 ? user?.profile?.skills?.map((item, index) => <Badge key={index}>{item}</Badge>) : <span className="text-muted-foreground">Not added</span>
                        }
                    </div>
                </div>
                <div className='grid w-full max-w-sm items-center gap-1.5'>
                    <Label className="text-md font-bold">Resume</Label>
                    {
                        user?.profile?.resume ? <a target='blank' href={user?.profile?.resume} className='text-blue-500 w-full hover:underline cursor-pointer'>{user?.profile?.resumeOriginalName}</a> : <span className="text-muted-foreground">Not added</span>
                    }
                </div>
            </div>
            <div className='rounded-lg my-8'>
                <div className='wl-section-title'><h2>Applications.</h2><Link className='text-link' to='/jobs'>Browse roles →</Link></div>
                {/* Applied Job Table   */}
                <AppliedJobTable />
            </div>
            </main><Footer/><UpdateProfileDialog open={open} setOpen={setOpen}/>
        </div>
    )
}

export default Profile