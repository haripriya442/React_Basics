import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const Datatable = () => {
    var data=[
        {name:"Harii",age:19,place:"TSR"},
        {name:"Adhii",age:19,place:"EKM"},
        {name:"Sanu",age:32,place:"TVM"}
    ]
  return (
    <div>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Age</TableCell>
                    <TableCell>Place</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {data.map((val)=>{
                    return(
                        <TableRow>
                            <TableCell>{val.name}</TableCell>
                             <TableCell>{val.age}</TableCell>
                             <TableCell>{val.place}</TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default Datatable
