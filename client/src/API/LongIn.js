import axios from 'axios'

const LongIn = async (Email, PassWord) => {
    try {
        const res = await axios.post("http://localhost:497/api/Users/LongIn", [Email, PassWord]);
        console.log(res.data)
        return res.data;
    } catch (err) {
        console.log('err in long API', err);
        return [false];
    }
}

export default LongIn