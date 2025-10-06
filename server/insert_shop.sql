-- Insert sample data into shop table
INSERT INTO shop (item, type, prix, color, background, icon) VALUES
('Sword', 'weapon', '100', 'red', 'black', '⚔️'),
('Shield', 'armor', '150', 'blue', 'white', '🛡️'),
('Bow', 'weapon', '120', 'green', 'brown', '🏹'),
('Helmet', 'armor', '80', 'gray', 'silver', '⛑️'),
('Potion', 'consumable', '50', 'purple', 'transparent', '🧪'),
('Ring', 'accessory', '200', 'gold', 'yellow', '💍');

-- Insert sample user
INSERT INTO user (name, Email, password, many) VALUES
('Mahmoud', 'mahmoud@example.com', 'password123', 1000),
('Ahmed', 'ahmed@example.com', 'pass', 500),
('TestUser', 'test@example.com', 'test', 200);

-- Insert strength for user 1
INSERT INTO Strength (Strength, Attack, Defense, Health, Income, Jump, Speed, User_id) VALUES
(45, 34, 20, 90, 50, 33, 24, 1);

-- Insert friends
INSERT INTO Frends (name, data) VALUES
('Ahmed', 'A friendly player'),
('Mahmoud', 'The main player'),
('Amin', 'Skilled gamer'),
('hamza', 'Competitive player'),
('omayma', 'Creative mind'),
('rayen', 'Strategic thinker'),
('mohamed', 'Team player');

-- Link friends to user 1
INSERT INTO Frends_has_User (Frends_id, User_id) VALUES
(1, 1), (3, 1), (4, 1), (5, 1), (6, 1), (7, 1);

-- Insert invitations
INSERT INTO Invit (name, User_id, User_Invit) VALUES
('haker3', 2, 1),
('Mai3', 2, 1),
('java', 3, 1),
('python', 3, 1),
('Reby', 3, 1),
('C++', 3, 1),
('domilp', 3, 1);