import axios from "axios"

const AddFrend = async (userId, frendId) => {
    try {
        const res = await axios.post("http://localhost:497/api/Users/AddFrend", { userId, frendId });
        return res.data;
    } catch (err) {
        console.log(err);
        return [false];
    }
}

export default AddFrend