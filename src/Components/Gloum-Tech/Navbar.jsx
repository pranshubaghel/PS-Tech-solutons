import React, { useState } from 'react';
import { Typography, Button, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import { NavLink } from 'react-router-dom';
const Navbar = () => {
    const [hoveredServices, setHoveredServices] = useState(false);
    const [hoveredBranches, setHoveredBranches] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(null);

    const handleDropdownToggle = (type) => {
        setDropdownOpen(dropdownOpen === type ? null : type);
    };

    return (
        <Box sx={{
            height: { lg: "5rem", md: "7rem", sm: "7rem" },
            width: "100%",
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)" // Adding box-shadow
        }}>
            <Box
                sx={{
                    height: { lg: "5rem", md: "7rem", sm: "7rem" },
                    width: { lg: "85%", md: "100%", sm: "100%" },
                    margin: "auto",
                    display: 'flex',
                    justifyContent: "space-between",
                    alignItems: 'center',
                    flexDirection: { xs: 'column', sm: 'row' },
                }}
            >
                {/* Logo and Menu Icon Container */}
                <Box sx={{ display: 'flex', alignItems: 'center', width: { lg: "20%", xs: '100%', } }}>
                    <Box sx={{ display: 'flex', width: { xs: 'auto', sm: '30%' }, alignItems: 'center' }}>
                        <Typography>LOGO</Typography>
                    </Box>

                    {/* Mobile menu toggle button */}
                    <Box
                        sx={{
                            display: { xs: 'flex', sm: 'flex', md: "flex", lg: "none" },
                            alignItems: 'center',
                            ml: 'auto',
                            backgroundColor: "red",
                            padding: "4px",
                        }}
                    >
                        {mobileMenuOpen ? (
                            <CloseIcon
                                onClick={() => setMobileMenuOpen(false)}
                                sx={{ cursor: 'pointer' }}
                            />
                        ) : (
                            <MenuIcon
                                onClick={() => setMobileMenuOpen(true)}
                                sx={{ cursor: 'pointer' }}
                            />
                        )}
                    </Box>
                </Box>

                {/* Desktop menu */}
                <Box
                    sx={{
                        display: { xs: 'none', sm: 'none', lg: "flex" },
                        flexDirection: 'row',
                        alignItems: 'center',
                        width: { lg: "75%", md: "100%", sm: "100%" },
                        justifyContent: "space-between",
                    }}
                >
                    {/* <NavLink to={"/"}> */}
                    <Button
                        sx={{
                            '&:hover': {
                                texDecoration: 'none',
                                boxShadow: 'inset 0 -3px 0  red',
                            },
                            fontWeight: '600', fontSize: "14px", color: "#000000"
                        }}
                    >
                        Home
                    </Button>

                    {/* </NavLink> */}

                    {/* -------- --      our services-------------- */}

                    <Box
                        sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}
                        onMouseEnter={() => setHoveredServices(true)}
                        onMouseLeave={() => setHoveredServices(false)}
                    >
                        <Button sx={{
                        '&:hover': {
                            texDecoration: 'none',
                            boxShadow: 'inset 0 -3px 0  red',
                        },
                        fontWeight: '600', fontSize: "14px", color: "#000000"
                    }}>
                        

                            Our Services
                        </Button>

                        {hoveredServices && (
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '60%',
                                    left: 0,
                                    width: '13vw',
                                    backgroundColor: '#fff',
                                    border: '3px solid #ddd',
                                    borderRadius: '4px',
                                    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
                                    display: 'block',
                                    mt: 1,
                                    zIndex: 2000
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontWeight: '600',
                                        fontSize: "12px",
                                        padding: '8px 16px',
                                        cursor: 'pointer',
                                        '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                    }}
                                >
                                    Hire Developer
                                </Typography>
                                <Typography
                                    sx={{
                                        fontWeight: '600',
                                        fontSize: "12px",
                                        padding: '8px 16px',
                                        cursor: 'pointer',
                                        '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                    }}
                                >
                                    Our Product
                                </Typography>
                                <Typography
                                    sx={{
                                        fontWeight: '600',
                                        fontSize: "12px",
                                        padding: '8px 16px',
                                        cursor: 'pointer',
                                        '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                    }}
                                >
                                    In Sight
                                </Typography>
                                <Typography
                                    sx={{
                                        fontWeight: '600',
                                        fontSize: "12px",
                                        padding: '8px 16px',
                                        cursor: 'pointer',
                                        '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                    }}
                                >
                                    Our Company
                                </Typography>
                            </Box>
                        )}
                    </Box>



                    {/* <NavLink to={"/about"}> */}
                    <Button sx={{
                        '&:hover': {
                            texDecoration: 'none',
                            boxShadow: 'inset 0 -3px 0  red',
                        },
                        fontWeight: '600', fontSize: "14px", color: "#000000"
                    }}>
                        About US
                    </Button>
                    {/* </NavLink> */}

                    {/* <NavLink to={'/contactus'}> */}
                    <Button sx={{
                        '&:hover': {
                            texDecoration: 'none',
                            boxShadow: 'inset 0 -3px 0  red',
                        },
                        fontWeight: '600', fontSize: "14px", color: "#000000"
                    }}>
                        Contact US
                    </Button>
                    {/* </NavLink> */}


                    <Button sx={{
                        '&:hover': {
                            texDecoration: 'none',
                            boxShadow: 'inset 0 -3px 0  red',
                        },
                        fontWeight: '600', fontSize: "14px", color: "#000000"
                    }}>
                        Career
                    </Button>

                    <Button sx={{
                        '&:hover': {
                            texDecoration: 'none',
                            boxShadow: 'inset 0 -3px 0  red',
                        },
                        fontWeight: '600', fontSize: "14px", color: "#000000"
                    }}>
                        Our Team
                    </Button>

                </Box>
            </Box>
            {/* Mobile menu */}
            <Box
                sx={{
                    display: { xs: mobileMenuOpen ? 'flex' : 'none' },
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: '100%',
                    color: "white",
                    backgroundColor: '#343a40',
                    position: 'absolute',
                    top: '5rem',
                    left: 0,
                    zIndex: 1000,
                    height: "14rem"
                }}
            >
                <Box sx={{ width: "95%", padding: "2px", height: "14rem" }}>
                    {/* <NavLink to={"/"}> */}
                    <Typography sx={{ fontWeight: '600', '&:hover': { color: 'red' }, fontSize: "14px", borderBottom: "2px solid #8C8C8C", height: "1.7rem", color: "#ffffff" }}>
                        Home
                    </Typography>

                    {/* </NavLink> */}



                    <Box
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            justifyContent: "space-between",
                            borderBottom: "2px solid #8C8C8C",
                            width: '100%',
                            alignItems: 'center'
                        }}
                        onClick={() => handleDropdownToggle('services')}
                    >
                        <Typography
                            sx={{
                                fontWeight: '600',
                                fontSize: "14px",
                                cursor: 'pointer',
                                '&:hover': { color: 'red' },
                            }}
                        >
                            Our Services
                        </Typography>

                        <ArrowDropUpIcon
                            sx={{
                                cursor: 'pointer',
                                transition: 'transform 0.6s',
                                transform: dropdownOpen === 'services' ? 'rotate(180deg)' : 'rotate(0deg)',
                            }}
                        />

                        <Box
                            sx={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                width: '100%',
                                color: "black",
                                backgroundColor: '#F5F5F5',
                                borderRadius: '4px',
                                boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
                                mt: 1,
                                zIndex: 2000,
                                overflow: 'hidden',
                                maxHeight: dropdownOpen === 'services' ? '300px' : '0px',
                                opacity: dropdownOpen === 'services' ? 1 : 0,
                                transition: 'max-height 0.9s ease, opacity 0.3s ease',
                            }}
                        >
                            <Typography
                                sx={{
                                    fontWeight: '600',
                                    fontSize: "12px",
                                    padding: '8px 16px',
                                    cursor: 'pointer',
                                    '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                }}
                            >
                                Hire Developer
                            </Typography>
                            <Typography
                                sx={{
                                    fontWeight: '600',
                                    fontSize: "12px",
                                    padding: '8px 16px',
                                    cursor: 'pointer',
                                    '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                }}
                            >
                                Our Product
                            </Typography>
                            <Typography
                                sx={{
                                    fontWeight: '600',
                                    fontSize: "12px",
                                    padding: '8px 16px',
                                    cursor: 'pointer',
                                    '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                }}
                            >
                                In Site
                            </Typography>
                            <Typography
                                sx={{
                                    fontWeight: '600',
                                    fontSize: "12px",
                                    padding: '8px 16px',
                                    cursor: 'pointer',
                                    '&:hover': { color: 'red', backgroundColor: '#f0f0f0' },
                                }}
                            >
                                Our Company
                            </Typography>
                        </Box>
                    </Box>
                        <Typography sx={{ fontWeight: '600', '&:hover': { color: 'red' }, fontSize: "14px", borderBottom: "2px solid #8C8C8C", height: "1.7rem", color: "#ffffff" }}>
                            About Us
                        </Typography>

                    {/* <NavLink to={"/contactus"}> */}
                    <Typography sx={{ fontWeight: '600', '&:hover': { color: 'red' }, fontSize: "14px", borderBottom: "2px solid #8C8C8C", height: "1.7rem", color: "#ffffff" }}>
                        Contact Us
                    </Typography>
                    {/* </NavLink> */}

                    <Typography sx={{ fontWeight: '600', '&:hover': { color: 'red' }, fontSize: "14px", borderBottom: "2px solid #8C8C8C", height: "1.7rem" }}>
                        Career
                    </Typography>

                    <Typography sx={{ fontWeight: '600', '&:hover': { color: 'red' }, fontSize: "14px", borderBottom: "2px solid #8C8C8C", height: "1.7rem" }}>
                        Our Company
                    </Typography>


                </Box>
            </Box>
        </Box>
    );
};

export default Navbar;