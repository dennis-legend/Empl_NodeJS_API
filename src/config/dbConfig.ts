export const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'your_username_here',
    password: 'your_password_here',
    database: 'your_database_name_here',
    port: '3306', // Default MySQL port
};