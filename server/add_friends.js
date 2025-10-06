import { sequelize, User, Frends } from './database/index.js';

const addFriends = async () => {
  try {
    const user1 = await User.findByPk(1); // Mahmoud
    const friends = await Frends.findAll();
    for (const friend of friends) {
      await user1.addFrend(friend);
    }
    console.log('Friends added successfully!');
  } catch (error) {
    console.error('Error adding friends:', error);
  } finally {
    await sequelize.close();
  }
};

addFriends();