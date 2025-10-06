import { Shop, User } from '../database/index.js'

const getShopGrouped = (req, res) => {
  Shop.findAll()
    .then((shops) => {
      const grouped = {};

      shops.forEach((shop) => {
        const type = shop.type;

        if (!grouped[type]) grouped[type] = [];

        grouped[type].push({
          item1: shop.item,
          id: `ID-${shop.id}`,
          prix: parseFloat(shop.prix),
          color: shop.color,
          background: shop.background,
          icon: shop.icon || "⚔️",
        });
      });

      const result = Object.keys(grouped).map((type) => ({
        type,
        items: grouped[type],
      }));

      res.json([true,result]);
    })
    .catch((error) => {
      console.error("Error fetching shop items:", error);
      res.status(500).json([true,{ error: "Internal Server Error" }]);
    });
}

const buyItem = async (req, res) => {
  const { itemId, userId } = req.body;
  try {
    const user = await User.findByPk(userId);
    const item = await Shop.findByPk(itemId);
    if (!user || !item) {
      return res.json([false, "User or item not found"]);
    }
    if (user.many >= parseFloat(item.prix)) {
      user.many -= parseFloat(item.prix);
      await user.save();
      res.json([true, "Purchase successful"]);
    } else {
      res.json([false, "Not enough money"]);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json([false, "Error"]);
  }
}

export default getShopGrouped;
export { buyItem };