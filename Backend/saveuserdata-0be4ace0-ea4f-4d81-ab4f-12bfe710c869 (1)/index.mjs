import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({ region: "ap-south-1" });
const ddb = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    try {
        const body = JSON.parse(event.body);

        const { noteid, notetitle, note } = body;

        if (!noteid || !notetitle || !note) {
            return {
                statusCode: 400,
                headers: corsHeaders(),
                body: JSON.stringify({
                    message: "noteid, notetitle and note are required"
                })
            };
        }

        const params = {
            TableName: "Notesapp",
            Item: {
                noteid: Number(noteid),
                notetitle: notetitle,
                note: note
            }
        };

        await ddb.send(new PutCommand(params));

        return {
            statusCode: 200,
            headers: corsHeaders(),
            body: JSON.stringify({
                message: "Note saved successfully",
                item: params.Item
            })
        };

    } catch (error) {
        console.error("Error saving note:", error);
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
        "Access-Control-Allow-Origin": "https://d1f3rg0rppwhhs.cloudfront.net", // Replace with your CloudFront domain in production
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "OPTIONS,POST,GET"
    };
}