const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');
require('dotenv').config();

// Create DynamoDB client
const client = new DynamoDBClient({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

// Create DynamoDB Document client (simpler API)
const docClient = DynamoDBDocumentClient.from(client);

// Table names (match the names created by scripts/createDynamoDBTables.js)
const TABLES = {
    USERS: 'EasyG_Users',
    EASYGJSON: 'EasyG_EasyGjson',
    DEVICE_SETTINGS: 'EasyG_DeviceSettings',
    COUNTER: 'EasyG_Counter',
    DEVICE_PARAMETERS_VERSION: 'EasyG_DeviceParametersVersion',
    // Table for storing arbitrary system JSON blobs (ML/AI profiles, datasets, etc.)
    SYSTEM_JSON: 'EasyG_SystemJson'
};

module.exports = {
    docClient,
    TABLES
};
