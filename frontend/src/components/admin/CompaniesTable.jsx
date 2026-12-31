import { useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { ArrowUpRight } from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function CompaniesTable(){
  const {companies,searchCompanyByText}=useSelector(store=>store.company);
  const filtered=useMemo(()=>companies.filter(company=>(company?.name||'').toLowerCase().includes((searchCompanyByText||'').toLowerCase())),[companies,searchCompanyByText]);
  return <Table>
    <TableHeader><TableRow><TableHead>Company</TableHead><TableHead>Date registered</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
    <TableBody>{filtered.length?filtered.map(company=><TableRow key={company._id}>
      <TableCell><div className="flex items-center gap-3"><Avatar><AvatarImage src={company.logo} alt=""/><AvatarFallback>{company.name?.slice(0,2).toUpperCase()}</AvatarFallback></Avatar><strong className="font-medium">{company.name}</strong></div></TableCell>
      <TableCell>{company.createdAt?.split('T')[0]||'—'}</TableCell>
      <TableCell className="text-right"><Link className="text-link" to={'/admin/companies/'+company._id}>Edit company <ArrowUpRight size={14}/></Link></TableCell>
    </TableRow>):<TableRow><TableCell colSpan={3} className="text-muted-foreground">{searchCompanyByText?'No matching companies.':'No companies registered yet.'}</TableCell></TableRow>}</TableBody>
  </Table>;
}
