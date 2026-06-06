const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDefinition = protoLoader.loadSync("./proto/chat.proto", {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
})
const proto = grpc.loadPackageDefinition(packageDefinition).chat;

const client = new proto.ChatService(
    "localhost:50051",
    grpc.credentials.createInsecure()
);

const call= client.chat();
call.on("data", (response) => {
    console.log(
        `Server: ${response.text}`
    );
});

// Stream closed by server
call.on("end", () => {
    console.log("Server closed stream");
});

// Error handling
call.on("error", (err) => {
    console.error(err);
});


call.write({
    user: "Vinay",
    text: "Hello Server"
});

call.write({
    user: "Vinay",
    text: "How are you?"
});

call.write({
    user: "Vinay",
    text: "Testing Bidirectional Streaming"
});

// Close client stream
setTimeout(() => {
    call.end();
}, 5000);