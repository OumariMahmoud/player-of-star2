import axios from "axios"

const RemoveInvit = async (userId, invitId) => {
    try {
        const res = await axios.delete(`http://localhost:497/api/Users/Invit/${userId}/${invitId}`);
        return res.data;
    } catch (err) {
        console.log(err);
        return [false];
    }
}

export default RemoveInvit