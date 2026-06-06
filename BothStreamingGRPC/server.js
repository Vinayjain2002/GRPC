const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDefinition = protoLoader.loadSync("./proto/chat.proto");

const proto = grpc.loadPackageDefinition(packageDefinition).chat;

function chat(call) {

    call.on('data', (message) => {

        console.log(
            `${message.user}: ${message.text}`
        );

        call.write({
            user: "Server",
            text: `Received -> ${message.text}`
        });
    });

    call.on('end', () => {

        console.log("Client disconnected");

        call.end();
    });

    call.on('error', (err) => {
        console.log(err);
    });
}
const server = new grpc.Server();

server.addService(
    proto.ChatService.service,
    {
        Chat: chat
    }
);

server.bindAsync(
    '0.0.0.0:50051',
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("Server Started");
    }
);