import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined';
import AssignmentTurnedInOutlined from '@mui/icons-material/AssignmentTurnedInOutlined';

const metrics = [
  { Icon: TrendingUpRounded, value: '$184k', label: 'Open value' },
  { Icon: AssignmentTurnedInOutlined, value: '24', label: 'Active jobs' },
  { Icon: Inventory2Outlined, value: '7', label: 'Needs action' },
];
const rows = [
  ['JOB-1048', 'North plant retrofit', 'In production'],
  ['JOB-1047', 'Field installation', 'Scheduled'],
  ['JOB-1046', 'Fabrication run', 'Costing review'],
];

export default function ERPVisual() {
  return <Box aria-label="TernOak ERP operations dashboard preview" sx={{ p:{xs:1.4,sm:2}, borderRadius:{xs:3,md:5}, bgcolor:'#28171D', boxShadow:'0 35px 80px rgba(40,23,29,.24)', transform:{md:'perspective(1200px) rotateY(-3deg) rotateX(1deg)'} }}>
    <Box sx={{display:'flex',gap:1,mb:1.5}}>{['#B84F2D','#F0B66E','#FBF5EB'].map(c=><Box key={c} sx={{width:9,height:9,borderRadius:'50%',bgcolor:c}}/>)}</Box>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',sm:'150px 1fr'},minHeight:{xs:390,md:500},borderRadius:3,overflow:'hidden',bgcolor:'#FBF5EB'}}>
      <Box sx={{display:{xs:'none',sm:'block'},bgcolor:'#231B18',p:2}}><Typography sx={{color:'#fff',fontWeight:800,mb:3}}>Operations</Typography>{['Overview','Customers','Sales','Jobs','Purchasing','Accounting'].map((x,i)=><Typography key={x} sx={{color:i===3?'#fff':'#C1ABA2',bgcolor:i===3?'rgba(240,182,110,.16)':'transparent',borderLeft:i===3?'2px solid #F0B66E':'2px solid transparent',p:1,fontSize:'.78rem',fontWeight:700}}>{x}</Typography>)}</Box>
      <Box sx={{p:{xs:2,md:3}}}>
        <Box sx={{display:'flex',justifyContent:'space-between',mb:2}}><Box><Typography sx={{color:'#28171D',fontWeight:800,fontSize:'1.2rem'}}>Operations overview</Typography><Typography sx={{color:'#756861',fontSize:'.75rem'}}>Current company workspace</Typography></Box><Box sx={{width:34,height:34,borderRadius:'50%',bgcolor:'#fff',border:'1px solid #E8DDD0',display:'grid',placeItems:'center'}}><Box component="img" src="/brand/ternoak-symbol.svg" alt="TernOak" width={18} height={22} sx={{objectFit:'contain'}} /></Box></Box>
        <Box sx={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:1.2,mb:2}}>{metrics.map(({Icon,value,label})=><Box key={label} sx={{bgcolor:'#fff',p:1.5,borderRadius:2,border:'1px solid #E8DDD0'}}><Icon sx={{color:'#B84F2D',fontSize:18}}/><Typography sx={{color:'#28171D',fontWeight:800,fontSize:{xs:'1rem',md:'1.25rem'}}}>{value}</Typography><Typography sx={{color:'#756861',fontSize:'.68rem'}}>{label}</Typography></Box>)}</Box>
        <Box sx={{bgcolor:'#fff',p:2,borderRadius:2,border:'1px solid #E8DDD0'}}><Typography sx={{color:'#28171D',fontWeight:800,fontSize:'.88rem',mb:1.5}}>Work in motion</Typography>{rows.map((r,i)=><Box key={r[0]} sx={{display:'grid',gridTemplateColumns:'.8fr 1.5fr 1fr',gap:1,py:1.3,borderTop:i?'1px solid #F1E8DC':'none'}}>{r.map((c,j)=><Typography key={c} sx={{color:j===2?'#237a5d':'#65534C',fontSize:{xs:'.62rem',md:'.76rem'},fontWeight:j===0||j===2?700:500}}>{c}</Typography>)}</Box>)}</Box>
        <Box sx={{mt:2,bgcolor:'#fff',borderRadius:2,p:1.5,display:'flex',alignItems:'center',gap:1.2,border:'1px solid #E8DDD0'}}><Box sx={{width:30,height:30,borderRadius:2,bgcolor:'#e8f6f1',display:'grid',placeItems:'center',color:'#237a5d',fontWeight:900}}>M</Box><Box><Typography sx={{color:'#28171D',fontWeight:800,fontSize:'.75rem'}}>Morgan found 3 jobs awaiting cost review</Typography><Typography sx={{color:'#756861',fontSize:'.65rem'}}>Review suggested next steps before taking action</Typography></Box></Box>
      </Box>
    </Box>
  </Box>;
}
