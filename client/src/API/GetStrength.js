import axios from "axios"

const GetStrength = async (userId) => {
    try {
        const res = await axios.get(`http://localhost:497/api/Users/strength/${userId}`);
        return res.data;
    } catch (err) {
        console.log(err);
        return [false, "error"];
    }
}

export default GetStrength