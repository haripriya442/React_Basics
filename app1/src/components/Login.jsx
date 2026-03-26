import React from 'react'
import Typography from '@mui/material/Typography';
import { Button, TextField } from '@mui/material';
const Login = () => {
  return (
    <div>
      {/* <h1>Welcome to Login Page</h1>
      <br></br>
      <form action="">
        <input type="text" placeholder='Enter your Email' />
        <br></br>
        <input type="password" placeholder='Password' />
        <br></br>
        <button>Sign In</button>
        </form> */} 
        <br></br>
        <Typography variant="h3">
            Welcome to Login Page
        </Typography>
        <br></br>
        <TextField variant="outlined" label="Username"/>
        <br></br>
        <TextField variant="filled" label="Email" />
        <br></br>
        <TextField variant="standard" label="Password"/>
        <br></br>
        <br></br>
        <Button  variant="contained">SIGN IN</Button>
    </div>
  )
}

export default Login
