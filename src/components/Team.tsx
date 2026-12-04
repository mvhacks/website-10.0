import Table from '@mui/joy/Table';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import e from '../images/email.png';
import g from '../images/github.png';

function addPerson(name: string, image: string, role: string, link: string, type: string) {
    let typeImage = type === "Github" ? g : e;
    return { name, image, role, link, type, typeImage};
}

const directors = [
    addPerson('Cinty Lin', '/TeamImages/MVHacks 10.0/cinty-lin.jpg', 'Head Director', 'mailto:cinty@mvhacks.io','Email'),
    addPerson('Kaitlyn Yoon', '/TeamImages/MVHacks 10.0/kaitlyn-yoon.jpg', 'Tech Director', 'mailto:kaitlyny@mvhacks.io','Email'),
    addPerson('Mirabel Wang', '/TeamImages/MVHacks 10.0/mirabel-wang.jpg', 'Outreach Director', 'mailto:mirabelw@mvhacks.io','Email'),
    addPerson('Kirati Bollineni', '/TeamImages/MVHacks 10.0/kirati-bollineni.jpg', 'Sponsorship Director', 'mailto:kiratib@mvhacks.io', 'Email'),
    addPerson('Shradha Lakshman', '/TeamImages/MVHacks 10.0/shradha-lakshman.jpg', 'Design Director', 'mailto:shradha@mvhacks.io', 'Email'),
];

const tech = [
    addPerson('Kaitlyn Yoon', '/TeamImages/MVHacks 10.0/kaitlyn-yoon.jpg', 'Tech Director', 'mailto:kaitlyny@mvhacks.io','Email'),
    addPerson('Olivia Nam', '/TeamImages/MVHacks 10.0/olivia-nam.jpg', 'Member', 'mailto:olivian@mvhacks.io','Email'),
    addPerson('Jeremy Yu', '/TeamImages/MVHacks 10.0/jeremy-yu.jpg', 'Member', 'mailto:jeremyy@mvhacks.io','Email'),
    addPerson('Tristan Eide', '/TeamImages/MVHacks 10.0/tristan-eide.jpg', 'Member', 'mailto:tristan@mvhacks.io','Email'),
    addPerson('Subani Parajuli', '/TeamImages/MVHacks 10.0/subani.jpg', 'Member', 'mailto:subani@mvhacks.io','Email'),
];

const outreach = [
    addPerson('Mirabel Wang', '/TeamImages/MVHacks 10.0/mirabel-wang.jpg', 'Outreach Director', 'mailto:mirabelw@mvhacks.io', 'Email'),
    addPerson('Jessica Yuan', '/TeamImages/MVHacks 10.0/jessica-yuan.jpg', 'Member', 'mailto:jessica@mvhacks.io', 'Email'),
    addPerson('Gabie Acedillo', '/TeamImages/MVHacks 10.0/gabie-acedillo.jpg', 'Member', 'mailto:gabieace@mvhacks.io', 'Email'),
    addPerson('Kaitlyn Nguyen', '/TeamImages/MVHacks 10.0/kaitlyn-nguyen.jpg', 'Member', 'mailto:kaitlynujen@mvhacks.io', 'Email'),
];

const sponsorship = [
    addPerson('Kirati Bollineni', '/TeamImages/MVHacks 10.0/kirati-bollineni.jpg', 'Sponsorship Director', 'mailto:kiratib@mvhacks.io', 'Email'),
    addPerson('Sean Lin', '/TeamImages/MVHacks 10.0/sean-lin.jpg', 'Member', 'mailto:sean@mvhacks.io','Email'),
    addPerson('Dhiaan Dave', '/TeamImages/MVHacks 10.0/dhiaan-dave.jpg', 'Member', 'mailto:dhiaan@mvhacks.io','Email'),
    addPerson('Graden Nolan', '/TeamImages/MVHacks 10.0/graden-nolan.jpg', 'Member', 'mailto:graden@mvhacks.io','Email'),
    addPerson('Shulini Suresh', '/TeamImages/MVHacks 10.0/shulini-suresh.jpg', 'Member', 'mailto:shulinisuresh@mvhacks.io','Email'),
];

const design = [
    addPerson('Shradha Lakshman', '/TeamImages/MVHacks 10.0/shradha-lakshman.jpg', 'Design Director', 'mailto:shradha@mvhacks.io', 'Email'),
    addPerson('Lucas Nam', '/TeamImages/MVHacks 10.0/lucas-nam.jpg', 'Member', 'mailto:lucas@mvhacks.io', 'Email'),
    addPerson('Andre Fong', '/TeamImages/MVHacks 10.0/andre-fong.jpg', 'Member', 'mailto:andref@mvhacks.io', 'Email'),
    addPerson('Cynthia Xu', '/TeamImages/MVHacks 10.0/cynthia-xu.jpg', 'Member', 'mailto:cynthia.xu@mvhacks.io', 'Email'),
];

const teams = [
    { name:"Directors", members: directors },
    { name:"Tech", members: tech },
    { name:"Outreach", members: outreach },
    { name:"Sponsorship", members: sponsorship },
    { name:"Design", members: design }
];

export default function Team() {
    return (
        <div style={{ padding:'5%' }}>
            <Typography
                level="h2"
                sx={{
                color: "rgba(180, 230, 255, 0.9)",
                marginBottom: "2%",
                marginRight: "0.7%",
                marginLeft: "0.7%",
                textAlign: "center",
                textShadow: "0 1px 0 rgba(255, 255, 255, 0.5), 0 3px 8px rgba(0, 50, 100, 0.5)",
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.3)",
                }}
            >
                TEAM
            </Typography>

            {teams.map((team) => (
                <Table
                    key={team.name}
                    sx={{
                        backgroundColor:'#071b457c',
                        marginTop:'2%',
                        color:'white',
                        border:'6px solid #5f7fc4ff',
                        overflow:'hidden',
                        '& td, & th': { 
                            padding:'12px 16px', 
                            fontSize:'1.1rem', 
                            wordWrap:'break-word', 
                            whiteSpace:'normal' 
                        },
                        '@media (max-width: 700px)': {
                            '& tr > td > div': {
                                display:'flex',
                                flexWrap:'wrap',
                                justifyContent:'space-evenly',
                                gap:'12px' 
                            },
                            '& tr > td > div > div': {
                                width:'46% !important',
                                margin:'0px !important',
                                display:'flex',
                                flexDirection:'column',
                                alignItems:'center',
                                gap:'2px'
                            },
                            '& tr > td > div > div img': {
                                height:'90px',
                                width:'90px',
                                objectFit:'cover'
                            },
                            '& tr > td > div > div > div:first-of-type': {
                                fontSize:'13px !important',
                                fontWeight:'bold',
                                color:'white',
                            },
                            '& tr > td > div > div > div:nth-of-type(2)': {
                                fontSize:'10px !important',
                                color:'white',
                            }
                        }
                    }}
                >
                    <tbody> 
                        <tr>
                            <td
                                style={{
                                    fontSize:'20px',
                                    textTransform:'uppercase',
                                    padding:'12px 16px'
                                }}
                            >
                                {team.name}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div
                                    style={{
                                        display:'flex',
                                        flexWrap:'wrap',
                                        justifyContent:'center',
                                        gap:'16px'
                                    }}
                                >
                                    {team.members.map((member, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                textAlign:'center',
                                                justifyContent:'center',
                                                alignItems:'center',
                                                width:'45%',
                                                maxWidth:'180px',
                                                margin:'5px'
                                            }}
                                        >
                                            <img
                                                src={member.image}
                                                height="170px"
                                                width="170px"
                                                id="member"
                                                alt="member-image"
                                                style={{ objectFit: 'cover' }}
                                            />
                                            <div
                                                style={{
                                                    fontSize:'17px',
                                                    fontWeight:'bold',
                                                    color:'white'
                                                }}
                                            >
                                                {member.name}
                                            </div>
                                            <div
                                                style={{
                                                    fontSize:'15px',
                                                    color:'white'
                                                }}
                                            >
                                                {member.role}
                                            </div>
                                            <div>
                                                <Button
                                                    className="liquidGlass-container"
                                                    sx={{
                                                        borderRadius:'10px',
                                                        marginTop:'3%',
                                                        backgroundColor:'transparent',
                                                        height:'30px',
                                                        width:'170px',
                                                        zIndex: 1,
                                                        '&:hover': {
                                                            backgroundColor:'#779ef128'
                                                        },
                                                        '@media (max-width: 700px)': {
                                                            height:'20px', 
                                                            width:'90px',
                                                            fontSize:'13px',
                                                            padding:'0 8px',
                                                            '& img': {
                                                                height:'18px !important',
                                                                width:'18px !important'
                                                            }
                                                        }
                                                    }}
                                                    id="link"
                                                    component="a"
                                                    href={member.link}
                                                >
                                                    <div className="liquidGlass-effect" style={{ pointerEvents: 'none' }} />
                                                    <div className="liquidGlass-tint" style={{ pointerEvents: 'none' }} />
                                                    <div className="liquidGlass-shine" style={{ pointerEvents: 'none' }} />
                                                    
                                                    <img
                                                        src={member.typeImage}
                                                        height="25"
                                                        width="25"
                                                        id="member"
                                                        alt="member-link"
                                                        style={{ paddingRight: '10px' }} 
                                                    />
                                                    {member.type}
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </Table>
            ))}
        </div>
    );
}
