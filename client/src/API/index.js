import LongIn from "./LongIn.js"
import GetAllFrinds from "./GetAllFrinds.js"
import GetDataFrind from "./GetDataFrind.js"
import GetInvit from "./GetInvit.js"
import AddFrend from "./AddFrend.js"
import RemoveInvit from "./RemoveInvit.js"
import useShop from "./Shop.js"
import buy from "./buy.js"
import GetStrength from "./GetStrength.js"
const API = {}
API.LongIn = LongIn
API.Frinds = GetAllFrinds
API.HisFrind = GetDataFrind
API.Invit = GetInvit
API.AddFrend = AddFrend
API.RemoveInvit = RemoveInvit
API.Shop = useShop
API.buy = buy
API.Strength = GetStrength
export default API