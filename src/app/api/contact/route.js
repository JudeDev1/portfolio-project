export async function POST(req) {
    //Get the data sent from the form
    const data = await req.json();
    console.log("message received from frontend:", data);

    return Response.json
    ({
        success: true,
        message: "Message received successfully!",
    })
}