import api from "../../utils/axios.js"

export const getCurrentUser = async (req,
    res) => {
    try {
        const {data} = await api.get("/api/me")
        return data
    } catch(error) {
       return null
    }
}

export default getCurrentUser