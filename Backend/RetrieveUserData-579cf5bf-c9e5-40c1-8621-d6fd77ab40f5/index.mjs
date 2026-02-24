import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "ap-south-1" });
const ddb = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    try {
        const noteidParam = event.queryStringParameters?.noteid;
        const notetitle = event.queryStringParameters?.notetitle;

        if (!noteidParam || !notetitle) {
            return {
                statusCode: 400,
                headers: corsHeaders(),
                body: JSON.stringify({
                    message: "noteid and notetitle are required"
                })
            };
        }

        const params = {
            TableName: "Notesapp",
            Key: {
                noteid: Number(noteidParam),
                notetitle: notetitle
            }
        };

        const result = await ddb.send(new GetCommand(params));

        if (!result.Item) {
            return {
                statusCode: 404,
                headers: corsHeaders(),
                body: JSON.stringify({
                    message: "Note not found"
                })
            };
        }

        return {
            statusCode: 200,
            headers: corsHeaders(),
            body: JSON.stringify(result.Item)
        };

    } catch (error) {
        console.error("Error retrieving note:", error);
        return {
            statusCode: 500,
            headers: corsHeaders(),
            body: JSON.stringify({
                message: "Internal server error"
            })
        };
    }
};

function corsHeaders() {
    return {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "https://d1f3rg0rppwhhs.cloudfront.net", // Replace with your CloudFront domain later
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
    };
}