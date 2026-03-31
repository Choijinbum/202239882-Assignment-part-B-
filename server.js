const app = require('./app');

// Define the port (Assignment requirement: 3500)
const PORT = process.env.PORT || 3500;

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`-----------------------------------------`);
    console.log(`Assignment Part-B (MVC) completed by Choi Jin-bum`);
    console.log(`Student ID: 202239882`);
    console.log(`-----------------------------------------`);
});