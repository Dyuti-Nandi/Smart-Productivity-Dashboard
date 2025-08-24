import React from 'react'

const JobApplicationDetails = () => {
  
  return (
    <div className='flex flex-col items-center justify-centre h-screen'>
        <h1 className='text-center p-5 text-blue-950 text-xl font-bold'>Job Application Details</h1>
        <div className='overflow-x-auto w-full px-9'>
          <table className='border border-black w-full table-fixed'>
            <thead>
            <tr>
            <th className='border border-black px-9 py-2'>Company/Startup</th>
            <th className='border border-black px-9 py-2'>Position</th>
            <th className='border border-black px-9 py-2'>Application Date</th>
            <th className='border border-black px-9 py-2'>Link</th>
            <th className='border border-black px-9 py-2'>Status</th>
            <th className='border border-black px-9 py-2'>Interview Stage</th>
            <th className='border border-black px-9 py-2'>Interview Date</th>
          </tr>
          </thead>

          <tbody>
          <tr>
            <td className='border border-black px-9 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='text' placeholder='Company name....'></input></td>
            <td className='border border-black px-9 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='text' placeholder='Position....'></input></td>
            <td className='border border-black px-9 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='date' placeholder='Application Date'></input></td>
            <td className='border border-black px-9 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='text' placeholder='Link Website/Career....'></input></td>
            <td className='border border-black px-9 py-2'><select name='Status'>
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="rejected">Rejected</option>
            </select></td>
            <td className='border border-black px-8 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='text' placeholder='Interview Stage....'></input></td>
            <td className='border border-black px-8 py-2'><input className='overflow-x-auto max-w-[150px] p-1' type='date' placeholder='Interview Date'></input></td>
          </tr>
          </tbody>

          </table>
        </div>
    </div>
  )
}

export default JobApplicationDetails