const signup = async (req, res) => {
    const { email, password, name } = req.body;
    try {
        if (!email || !password || !name) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const userAlreadyExists = await User.findOne({ email });
        if (userAlreadyExists) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const newUser = await User.create({ email, password, name });
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}
const login = async (req, res) => {
    res.send('Login route');
}
const logout = async (req, res) => {
    res.send('Logout route');
}
export { signup, login, logout };