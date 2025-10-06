import { User, Strength, Frends, Invit } from '../database/index.js';

const LongIn = async (req, res) => {
    const [Email, PassWord] = req.body;
    try {
        const user = await User.findOne({ where: { Email, password: PassWord } });
        if (user) {
            res.json([true, user.id, user.name]);
        } else {
            res.json([false]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

const getStrength = async (req, res) => {
    const { IDUser } = req.params;
    try {
        const strength = await Strength.findOne({ where: { User_id: IDUser } });
        if (strength) {
            res.json(strength);
        } else {
            res.json([false, "error"]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false, "error"]);
    }
};

const GetFrends = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id, {
            include: [{ model: Frends, through: 'Frends_has_User' }]
        });
        if (user && user.Frends) {
            res.json([true, user.Frends.map(f => f.name)]);
        } else {
            res.json([false]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

const GetFrendData = async (req, res) => {
    const { id } = req.body;
    try {
        const frend = await Frends.findByPk(id);
        if (frend) {
            res.json([true, frend.data]);
        } else {
            res.json([false]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

const GetInvit = async (req, res) => {
    const { IDUser } = req.params;
    try {
        const invits = await Invit.findAll({ where: { User_Invit: IDUser } });
        if (invits.length > 0) {
            res.json([true, invits.map(i => i.name)]);
        } else {
            res.json([false]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

const DeleteInvit = async (req, res) => {
    const { IDUser, IDInvit } = req.params;
    try {
        await Invit.destroy({ where: { id: IDInvit, User_Invit: IDUser } });
        res.json([true]);
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

const AddInvit = async (req, res) => {
    const { userId, frendId } = req.body; 
    try {

        const user = await User.findByPk(userId);
        const frend = await Frends.findByPk(frendId);
        if (user && frend) {
            await user.addFrend(frend);
            res.json([true]);
        } else {
            res.json([false]);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json([false]);
    }
};

export { LongIn, getStrength, GetFrends, GetFrendData, GetInvit, DeleteInvit, AddInvit };