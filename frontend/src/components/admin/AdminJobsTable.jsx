import { useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function AdminJobsTable(){
  const {allAdminJobs,searchJobByText}=useSelector(store=>store.job);
  const filtered=useMemo(()=>allAdminJobs.filter(job=>[job?.title,job?.company?.name].some(name=>(name||'').toLowerCase().includes((searchJobByText||'').toLowerCase()))),[allAdminJobs,searchJobByText]);
  return <Table>
    <TableHeader><TableRow><TableHead>Role</TableHead><TableHead>Company</TableHead><TableHead>Posted</TableHead><TableHead className="text-right">Applicants</TableHead></TableRow></TableHeader>
    <TableBody>{filtered.length?filtered.map(job=><TableRow key={job._id}>
      <TableCell className="font-medium">{job.title}</TableCell><TableCell>{job.company?.name||'—'}</TableCell><TableCell>{job.createdAt?.split('T')[0]||'—'}</TableCell>
      <TableCell className="text-right"><Link className="text-link" to={'/admin/jobs/'+job._id+'/applicants'}>View applicants <ArrowUpRight size={14}/></Link></TableCell>
    </TableRow>):<TableRow><TableCell colSpan={4} className="text-muted-foreground">{searchJobByText?'No matching roles.':'No job postings yet.'}</TableCell></TableRow>}</TableBody>
  </Table>;
}
