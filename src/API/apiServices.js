import axiosInstance from "../axiosInstances";



const apiservices = async (httpmethod, url, reqbody) => {
    const reqConfig = {
        method: httpmethod,
        url,
        data: reqbody
    }

    try {
        const result = await axiosInstance(reqConfig)
        return result
    }
    catch (err) {
        console.log(err);
        return err.response || { status: 500, data: "Something went wrong" }
    }
}

export default apiservices