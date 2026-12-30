import { JobDirectory } from './Jobs';
import { useSelector } from 'react-redux';
export default function Browse(){const q=useSelector(s=>s.job.searchedQuery);return <JobDirectory key={q} browse/>}
