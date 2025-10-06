import axios from 'axios'

const GetDataFrind = async (id) => {
    try {
        const res = await axios.post(`http://localhost:497/api/Users/GetFrendData`, { id : id });
        return res.data;
    } catch (err) {
        console.log(err);
        return [false];
    }
}

export default GetDataFrind