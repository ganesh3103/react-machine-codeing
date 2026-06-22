import React from 'react'

function ApiRetry() {
    const apiCall =async()=>{
        return new Promise((resolve,rejected)=>{
            const sucess = Math.random()>0.5
            if(sucess){
                resolve("promise resolve")
            }else{
                rejected("promise rejected")
            }
        })
    }
    async function retry(apiFn,retryTime){
        try{
            return await apiFn()
        }
        catch (error){
            if(retryTime ===0){
                 throw error
            }else{
                return retry(apiFn,retryTime-1)
            }
        }
    }
    retry(apiCall,3).then(console.log).catch(console.error)
  return (
    <div>ApiRetry</div>
  )
}

export default ApiRetry