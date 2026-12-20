import dotenv from 'dotenv';

dotenv.config();

export const ENV ={
     baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
     browser: process.env.BROWSER || 'chromium'
}