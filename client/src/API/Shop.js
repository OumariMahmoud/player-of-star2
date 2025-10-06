import axios from "axios"
const useShop =async () => {
    try {
        const res = await axios.get('http://localhost:497/api/Shop/GetAll')
        return res.data
    }catch (err) {
        console.log(err);
        return [false];
    }
}
export default useShop