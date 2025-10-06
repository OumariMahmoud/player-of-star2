import { sequelize, User, Strength, Frends, Invit, Shop } from './database/index.js';

const populateDatabase = async () => {
  try {
    // Insert shop items
    await Shop.bulkCreate([
      { item: 'Sword', type: 'weapon', prix: '100', color: 'red', background: 'black', icon: '⚔️' },
      { item: 'Shield', type: 'armor', prix: '150', color: 'blue', background: 'white', icon: '🛡️' },
      { item: 'Bow', type: 'weapon', prix: '120', color: 'green', background: 'brown', icon: '🏹' },
      { item: 'Helmet', type: 'armor', prix: '80', color: 'gray', background: 'silver', icon: '⛑️' },
      { item: 'Potion', type: 'consumable', prix: '50', color: 'purple', background: 'transparent', icon: '🧪' },
      { item: 'Ring', type: 'accessory', prix: '200', color: 'gold', background: 'yellow', icon: '💍' }
    ]);

    // Insert users
    const user1 = await User.create({ name: 'Mahmoud', Email: 'mahmoud@example.com', password: 'password123', many: 1000 });
    const user2 = await User.create({ name: 'Ahmed', Email: 'ahmed@example.com', password: 'pass', many: 500 });
    const user3 = await User.create({ name: 'TestUser', Email: 'test@example.com', password: 'test', many: 200 });

    // Insert strength for user1
    await Strength.create({
      Strength: 45,
      Attack: 34,
      Defense: 20,
      Health: 90,
      Income: 50,
      Jump: 33,
      Speed: 24,
      User_id: user1.id
    });

    // Insert friends
    const friend1 = await Frends.create({ name: 'Ahmed', data: 'A friendly player' });
    const friend2 = await Frends.create({ name: 'Mahmoud', data: 'The main player' });
    const friend3 = await Frends.create({ name: 'Amin', data: 'Skilled gamer' });
    const friend4 = await Frends.create({ name: 'hamza', data: 'Competitive player' });
    const friend5 = await Frends.create({ name: 'omayma', data: 'Creative mind' });
    const friend6 = await Frends.create({ name: 'rayen', data: 'Strategic thinker' });
    const friend7 = await Frends.create({ name: 'mohamed', data: 'Team player' });

    // Associate friends with user1
    await user1.addFrend(friend1);
    await user1.addFrend(friend3);
    await user1.addFrend(friend4);
    await user1.addFrend(friend5);
    await user1.addFrend(friend6);
    await user1.addFrend(friend7);

    // Insert invitations
    await Invit.bulkCreate([
      { name: 'haker3', User_id: user2.id, User_Invit: user1.id },
      { name: 'Mai3', User_id: user2.id, User_Invit: user1.id },
      { name: 'java', User_id: user3.id, User_Invit: user1.id },
      { name: 'python', User_id: user3.id, User_Invit: user1.id },
      { name: 'Reby', User_id: user3.id, User_Invit: user1.id },
      { name: 'C++', User_id: user3.id, User_Invit: user1.id },
      { name: 'domilp', User_id: user3.id, User_Invit: user1.id }
    ]);

    console.log('Database populated successfully!');
  } catch (error) {
    console.error('Error populating database:', error);
  } finally {
    await sequelize.close();
  }
};

populateDatabase();