import React from 'react'
import Typography from '@mui/material/Typography';
import { Button, TextField } from '@mui/material';
const Reg = () => {
  return (
    <div>
      <form action="">
        <Typography variant="h4">
            REGISTRATION FORM
        </Typography>
        <br></br>
        <TextField variant="outlined" label="Name"/>
                <br></br>
                <br></br>
                <TextField variant="outlined" label="Place" />
                <br></br>
                <br></br>
                <TextField variant="outlined" label="Age"/>
                <br></br>
                <br></br>
                <TextField variant="outlined" label="Phone Number"/>
                <br></br>
                <br></br>
                <TextField variant="outlined" label="Father's Name" />
                <br></br>
                <br></br>
                <TextField variant="outlined" label="Mother's Name" />
                <br></br>
                <br></br>
                <Button variant="contained">SIGN IN</Button> 
      </form>
    </div>
  )
}

export default Reg
