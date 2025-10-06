import axios from 'axios'

const GetAllFrinds = async (userId) => {
    try {
        const res = await axios.get(`http://localhost:497/api/Users/GetFrends/${userId}`);
        return res.data;
    } catch (err) {
        console.log(err);
        return [false];
    }
}

export default GetAllFrinds