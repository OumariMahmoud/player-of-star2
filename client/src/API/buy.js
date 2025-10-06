import axios from "axios"

const buy = async (itemId, userId) => {
    try {
        const res = await axios.post(`http://localhost:497/api/Shop/buy`, { itemId, userId });
        if (res.data) {
            return "successfully bought";
        } else {
            return "not enough money";
        }
    } catch (err) {
        console.log(err);
        return "error";
    }
}

export default buy