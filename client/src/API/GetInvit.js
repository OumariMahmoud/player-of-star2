import axios from 'axios'

const GetInvit = async (id) => {
    try {
        const res = await axios.get(`http://localhost:497/api/Users/GetInvit/${id}`);
        return res.data;
    } catch (err) {
        console.log(err);
        return [false];
    }
}

export default GetInvit