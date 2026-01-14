import React from 'react'
import Memberdetails from './Memberdetails'
import { details } from '../data'

function Member() {
    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "15px",
            justifyItems: "center",
            padding: "10px"
        }}>
            <h6 className='bg-amber-200 '>Member Details</h6>
            {details.map((detail) => (
                <Memberdetails data={detail} key={detail.id} />
            ))}

        </div>
    )
}

export default Member     