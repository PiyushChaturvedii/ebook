  const api_url = import.meta.env.VITE_API_URL


export async function login(authDetail) {
     const requestOptions = {
method:"POST",
      headers: {"content-Type":"application/json"},
      body: JSON.stringify(authDetail)
    }
    
    const response = await fetch(`${api_url}/login`,requestOptions);
        const data = await response.json()
        
        // data.accessToken ? navigate("/products"):toast.error(data)

        if(data.accessToken){
          sessionStorage.setItem("token",JSON.stringify(data.accessToken))
          sessionStorage.setItem("cbid",JSON.stringify(data.user.id))
        }

return data
}

export async function register(authDetail) {
  console.log(api_url);
    const requestOptions = {
method:"POST",
      headers: {"content-Type":"application/json"},
      body: JSON.stringify(authDetail)
    }
    
    const response = await fetch(`${api_url}/register`,requestOptions);
    const data = await response.json()
    if(data.accessToken){
          sessionStorage.setItem("token",JSON.stringify(data.accessToken))
          sessionStorage.setItem("cbid",JSON.stringify(data.user.id))
        }
    return data
}

export function logout(){
    sessionStorage.removeItem("token");
        sessionStorage.removeItem("cbid")
}