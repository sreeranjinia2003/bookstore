import axios from "axios"

const axiosInstance=axios.create({
    baseURL:"https://bookstore-server-1-lro1.onrender.com",
    timeout:5000
})
// response interceptors:Handling Token append to headers
axiosInstance.interceptors.request.use(
    (config)=>{
        const token=sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error)
    }

)

// response interceptors:handling global/common error
  axiosInstance.interceptors.response.use(
    (response)=>{return response},
    (error)=>{
        if(error.response){
            const status=error.response.status
            if(status==401){
                console.log("un-autherized access...please login");
                
            }
            else if(status==404){
                 console.log("api not found");

            }
            else if(status==500){
                console.log("server error !!!");
                
            }
            else if(error.request){
                return error.request
                
            }
            else{
            console.log("Error:"+error.massage);
            
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance