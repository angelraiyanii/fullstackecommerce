import axios from "axios";
export const fetchDataFromApi=async(url)=>{
    try{

        const{data}=await axios.get("http://localhost:5000"+url)
        return data;

    }
    catch(error){
        console.log("Error",error);
        return error;
    }
}

export const postData = async (url, formData) => {
    try {
        const { data } = await axios.post("http://localhost:5000" + url, formData, {
            headers: {
                "Content-Type": "application/json"
            }
        });
        return data;
    } catch (error) {
        console.error("Post Error:", error.response ? error.response.data : error.message);
        return error.response ? error.response.data : { error: "Network error" };
    }
};
