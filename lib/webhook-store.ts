import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'webhook-data.json');

export function saveWebhookData(data: any) {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error saving webhook data:', error);
    }
}

export function getWebhookData() {
    try {
        if (fs.existsSync(DB_FILE)) {
            const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
            return JSON.parse(fileContent);
        }
    } catch (error) {
        console.error('Error reading webhook data:', error);
    }
    return null;
}
